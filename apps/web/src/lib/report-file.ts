import 'server-only'
import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import path from 'node:path'
import { Readable } from 'node:stream'
import { createLocalReq, type Payload } from 'payload'

export interface ReportFile {
  id: string | number
  title: string
  filename?: string | null
  mimeType?: string | null
  prefix?: string | null
}

/**
 * Internal file reader. The caller MUST first verify request ownership,
 * payment status and expiry. Do not expose this helper through a public route.
 * Use the configured storage handler directly rather than fetching a public URL.
 */
export async function readAuthorizedReportFile(payload: Payload, report: ReportFile, signal?: AbortSignal): Promise<Response> {
  const filename = report.filename
  if (!filename || filename === '.' || filename === '..' || /[\\/\0]/.test(filename)) {
    throw new Error('Invalid report filename')
  }
  const upload = payload.collections.reports.config.upload
  if (!upload) throw new Error('Report storage is unavailable')

  if (upload.handlers?.length) {
    const req = await createLocalReq({ req: { headers: new Headers(), signal } }, payload)
    for (const handler of upload.handlers) {
      const response = await handler(req, {
        doc: report,
        headers: new Headers(),
        params: { collection: 'reports', filename, prefix: report.prefix ?? undefined },
      })
      if (response instanceof Response) return response
    }
  }
  if (upload.disableLocalStorage) throw new Error('Report storage did not return the file')

  const directory = path.resolve(upload.staticDir || 'reports')
  const filePath = path.resolve(directory, filename)
  if (!filePath.startsWith(`${directory}${path.sep}`)) throw new Error('Invalid report path')
  const info = await stat(filePath)
  if (!info.isFile()) throw new Error('Report file is unavailable')
  const stream = Readable.toWeb(createReadStream(filePath, { signal })) as ReadableStream<Uint8Array>
  return new Response(stream, {
    headers: {
      'content-type': report.mimeType || 'application/octet-stream',
      'content-length': String(info.size),
    },
  })
}
