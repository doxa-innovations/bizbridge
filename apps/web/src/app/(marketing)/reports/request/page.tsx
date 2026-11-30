import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { ResearchBriefBuilder } from '@/components/reports/research-brief-builder'

export const metadata: Metadata = {
  title: 'Request business intelligence',
  description: 'Request a manually prepared Ethiopian business intelligence report: activity codes, authorities, processes, costs and sources in an AI-ready Markdown file. Scope and price agreed individually.',
}

export default async function RequestResearchPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const { topic } = await searchParams
  return (
    <div className="container-page py-12 sm:py-16">
      <Link href="/reports" className="inline-flex items-center gap-1 text-sm text-ink-muted hover:text-ink"><ArrowLeft className="h-4 w-4" /> Research reports</Link>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Badge variant="brand">Paid research · quoted to scope</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-crisp sm:text-4xl">A business brief you can act on.</h1>
          <p className="mt-4 text-ink-muted">Tell us what you plan to do and where. We manually research the relevant codes, authorities, steps and cost questions, then deliver a structured Markdown (.md) report.</p>
          <p className="mt-4 text-sm text-ink-muted">Use it directly, share it with your team, or provide it as context to your AI tools. Sources, dates, assumptions and open questions stay with the findings.</p>
          <ol className="mt-6 space-y-4 text-sm text-ink-muted">
            <li><strong className="text-ink">1. Describe the decision.</strong> Prepare a brief or message us directly.</li>
            <li><strong className="text-ink">2. Agree the scope and quote.</strong> The fee and delivery date depend on the work involved.</li>
            <li><strong className="text-ink">3. Receive the researched file.</strong> Verified findings and estimates are clearly separated.</li>
          </ol>
          <p className="mt-6 text-sm text-ink-muted">The <Link href="/sectors" className="text-brand underline">public sector guides</Link> and <Link href="/calculator" className="text-brand underline">cost planning tools</Link> remain free. This service prepares research; you carry out your own registration and applications.</p>
        </div>
        <Card className="p-5 sm:p-7"><ResearchBriefBuilder initialActivity={typeof topic === 'string' ? topic.slice(0, 200) : ''} /></Card>
      </div>
    </div>
  )
}
