import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { requireUser } from '@/lib/require-user'
import { Card } from '@/components/ui/card'
import { RequestDataForm } from './request-data-form'

export const metadata: Metadata = {
  title: 'Request business research',
  description:
    'Request manually prepared business intelligence: activity codes, authorities, processes and costs, delivered in Markdown with sources and assumptions.',
}

export const dynamic = 'force-dynamic'

export default async function RequestDataPage() {
  await requireUser()

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to dashboard
      </Link>

      <header>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          Custom business research
        </p>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tightish text-ink sm:text-3xl">
          What do you need to know before your next decision?
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Describe the activity, location and questions. We review the scope and agree a fee
          and delivery date with you before preparing the research. No payment is needed to
          submit this request.
        </p>
      </header>

      <Card className="p-4 text-sm text-ink">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          Your researched deliverable
        </p>
        <p className="mt-2 text-sm text-ink-muted">
          A manually prepared Markdown (.md) report covering the agreed codes, authorities,
          steps and cost questions. Sources, dates, assumptions and open questions stay with
          the findings so you can read it directly or use it as AI context.
        </p>
        <Link href="/reports/request" className="mt-3 inline-block text-xs text-brand underline">See the format or download a request brief</Link>
      </Card>

      <RequestDataForm />

      <p className="text-center text-[11px] text-ink-faint">
        Track status on <Link href="/dashboard/requests" className="hover:text-ink">requests</Link>.
      </p>
    </div>
  )
}
