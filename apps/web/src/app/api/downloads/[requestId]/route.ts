import { NextRequest, NextResponse } from 'next/server'
import { getPayloadClient } from '@/lib/payload'
import { getCurrentUser } from '@/lib/auth-server'
import { readAuthorizedReportFile, type ReportFile } from '@/lib/report-file'
import { reportAttachmentHeader } from '@/lib/report-access'

/**
 * Auth-gated proxy-stream for a purchased report file (PDF or Markdown).
 *
 * Flow:
 *  1. Look up the ReportRequest by id.
 *  2. Assert request.user_id === session.user.id (owner-only).
 *  3. Assert status === 'verified' and download_expires_at > now.
 *  4. Read through Payload's storage handler (R2) or local report storage.
 *  5. Stream the response back with private cache headers. Never redirects —
 *     the underlying R2/URL is not exposed to the client.
 *  6. Increment download_count.
 */

interface ReportRow {
  id: number | string
  user_id: string
  status: 'pending' | 'verified' | 'rejected'
  download_expires_at: string | null
  download_count: number | null
  report: ReportFile | null
}

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ requestId: string }> },
) {
  const user = await getCurrentUser()
  if (!user) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { requestId } = await ctx.params
  const payload = await getPayloadClient()

  const requestNumericId = Number.isFinite(Number(requestId)) ? Number(requestId) : requestId
  let row: ReportRow | null = null
  try {
    row = (await payload.findByID({
      collection: 'report-requests',
      id: requestNumericId as number,
      depth: 1,
      overrideAccess: true,
    })) as unknown as ReportRow
  } catch {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }
  if (!row) return NextResponse.json({ error: 'not found' }, { status: 404 })

  if (row.user_id !== user.id) {
    return NextResponse.json({ error: 'forbidden' }, { status: 403 })
  }
  if (row.status !== 'verified') {
    return NextResponse.json({ error: 'not verified' }, { status: 403 })
  }
  if (row.download_expires_at && new Date(row.download_expires_at) < new Date()) {
    return NextResponse.json({ error: 'download expired' }, { status: 410 })
  }
  if (!row.report?.filename) {
    return NextResponse.json({ error: 'report file missing' }, { status: 500 })
  }

  // Entitlement has been checked. Read the private bytes directly; do not
  // fetch a public upload URL or expose a signed storage URL to the client.
  let upstream: Response
  try {
    upstream = await readAuthorizedReportFile(payload, row.report, req.signal)
    if (!upstream.ok || !upstream.body) {
      return NextResponse.json({ error: 'report file unavailable' }, { status: 502 })
    }
  } catch {
    return NextResponse.json({ error: 'report file unavailable' }, { status: 502 })
  }

  // Increment download_count (fire-and-forget to keep the response fast)
  const newCount = (row.download_count ?? 0) + 1
  void payload
    .update({
      collection: 'report-requests',
      id: row.id,
      data: { download_count: newCount },
      overrideAccess: true,
    })
    .catch((err) => console.error('[downloads] count update failed:', err))

  const filename = row.report.filename
  const mime = row.report.mimeType ?? 'application/octet-stream'

  return new NextResponse(upstream.body, {
    status: 200,
    headers: {
      'content-type': mime,
      'content-disposition': reportAttachmentHeader(filename),
      'cache-control': 'private, no-store',
      'x-robots-tag': 'noindex',
    },
  })
}
