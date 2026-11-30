import Link from 'next/link'
import { ArrowRight, Calculator, FileCode2, Search, MapPin, Check } from 'lucide-react'
import { tryPayload } from '@/lib/payload'
import { Button } from '@/components/ui/button'
import { GeometricIcon } from '@/components/marketing/geometric-icon'
import { HomeCharts } from '@/components/marketing/home-charts'

export const revalidate = 600

export default async function HomePage() {
  const data = await tryPayload(async (payload) => {
    const categories = await payload.find({ collection: 'sector-categories', sort: 'sort_order', limit: 20 })
    const counts = await Promise.all(categories.docs.map(async (c) => {
      const r = await payload.find({ collection: 'business-sectors', where: { category: { equals: c.id }, is_active: { equals: true } }, limit: 0, depth: 0 })
      return { id: c.id, slug: c.slug, name: c.name_en, total: r.totalDocs }
    }))
    return { categories: categories.docs, counts, total: counts.reduce((n, c) => n + c.total, 0) }
  })
  return <div>
    <section className="relative overflow-hidden border-b border-border">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-mesh opacity-50" />
      <div className="container-page relative grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-brand">Ethiopian ideas. A clearer starting point.</p>
          <h1 className="mt-6 text-balance font-display text-5xl font-medium leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-7xl">Before you invest,<br /><span className="text-ink-muted">know your next step.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">Explore business activities, understand licensing questions, and build a startup budget. Free tools for founders in Bishoftu, Addis Ababa and across Ethiopia.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg"><Link href="/sectors">Explore business sectors <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="secondary"><Link href="/calculator">Plan my costs <Calculator className="h-4 w-4" /></Link></Button>
          </div>
          <p className="mt-5 text-sm text-ink-muted">Need research for your exact business? <Link className="font-medium text-brand underline underline-offset-4" href="/reports/request">Request a paid research guide</Link>.</p>
        </div>
        <div className="relative rounded-2xl border border-border-strong bg-surface p-6 sm:p-9">
          <p className="font-mono text-xs uppercase tracking-widest text-brand">Your idea → your plan</p>
          <div className="mt-8 space-y-6">
            {[
              ['01', 'Find your activity', 'Search English or Amharic names and source classification codes.'],
              ['02', 'Check the budget', 'Separate setup spending, operating cash and figures still to confirm.'],
              ['03', 'Ask better questions', 'Know which documents, authorities and local requirements to check.'],
            ].map(([n, title, body]) => <div key={n} className="flex gap-4"><span className="font-mono text-sm text-brand pt-1">{n}</span><div><h2 className="text-xl font-semibold">{title}</h2><p className="mt-1 text-sm leading-relaxed text-ink-muted">{body}</p></div></div>)}
          </div>
          <div className="mt-8 border-t border-border pt-5 flex items-center justify-between text-sm"><span className="text-ink-muted">Public tools</span><span className="font-mono text-brand">Free to use</span></div>
        </div>
      </div>
    </section>

    <section className="container-page py-14 sm:py-20">
      <div className="grid gap-5 md:grid-cols-3">
        {[
          { Icon: Search, title: 'Find the right starting point', text: 'Search the sector index, compare activities, and see the codes and authority names recorded in the source documents.', href: '/sectors', link: 'Browse the index' },
          { Icon: Calculator, title: 'Make assumptions visible', text: 'Build an editable cost plan in birr. A planning estimate helps you ask for quotes; it is not a government fee schedule.', href: '/calculator', link: 'Open the calculator' },
          { Icon: FileCode2, title: 'Get research for your situation', text: 'Tell us your activity, city and questions. We agree a scope and price, then prepare your business-intelligence guide manually.', href: '/reports/request', link: 'Request a quote' },
        ].map(({ Icon, title, text, href, link }) => <div key={href} className="rounded-xl border border-border bg-surface p-6"><Icon className="h-7 w-7 text-brand" /><h2 className="mt-5 text-xl font-semibold">{title}</h2><p className="mt-3 text-sm leading-relaxed text-ink-muted">{text}</p><Link href={href} className="mt-5 inline-flex items-center gap-2 font-medium text-brand">{link}<ArrowRight className="h-4 w-4" /></Link></div>)}
      </div>
    </section>

    <section className="border-y border-border bg-surface/50">
      <div className="container-page py-14 sm:py-20 grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-brand">Human research. AI-ready delivery.</p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">Your business context,<br />in one useful file.</h2>
          <p className="mt-5 text-ink-muted leading-relaxed">A custom report can bring together licensing codes, approving authorities, documents, process steps and cost assumptions for your business. Scope and price are agreed before the paid research begins.</p>
          <p className="mt-4 text-ink-muted leading-relaxed">Receive it in Markdown (.md): readable as a document, or usable with an AI assistant to explain the research and help organise your next steps. Sources, dates and unresolved questions stay with the information.</p>
          <Button asChild className="mt-7"><Link href="/reports/request">Describe my business <ArrowRight className="h-4 w-4" /></Link></Button>
        </div>
        <div className="rounded-xl border border-border-strong bg-bg p-6 sm:p-8">
          <p className="font-mono text-sm text-brand">my-business-guide.md</p>
          <p className="mt-2 text-xs text-ink-faint">Example report structure · content depends on the agreed scope</p>
          <ul className="mt-6 space-y-4 text-sm">{['Business activity, city and ownership context', 'License / classification codes and their sources', 'Approving authorities and documents to confirm', 'Steps, dependencies and practical next actions', 'Cost assumptions, source dates and open questions'].map(t => <li key={t} className="flex gap-3"><Check className="h-4 w-4 text-brand shrink-0 mt-0.5" />{t}</li>)}</ul>
          <p className="mt-6 border-t border-border pt-4 text-sm text-ink-muted">AI helps you work with the research. It does not issue licences or verify changing rules on its own.</p>
        </div>
      </div>
    </section>

    <section className="container-page py-14 sm:py-20">
      <div className="flex flex-wrap justify-between gap-5 items-end"><div><p className="font-mono text-xs uppercase tracking-widest text-brand">Explore the source index</p><h2 className="mt-3 text-3xl font-semibold">Start with your business activity.</h2></div><Link href="/sectors" className="text-brand font-medium">Browse all →</Link></div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted">{data ? `${data.total} indexed activities in ${data.categories.length} categories. ` : 'The live index is temporarily unavailable. '}The index includes a legacy classification document; codes and historical authority names need to be checked against current rules. <Link href="/data-notes" className="underline underline-offset-4 text-brand">Read the data notes</Link>.</p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{data?.categories.map(c => <Link key={c.id} href={`/sectors?category=${c.slug}`} className="group flex gap-4 items-center rounded-lg border border-border bg-surface p-5 hover:border-brand"><GeometricIcon slug={c.slug} /><div className="min-w-0"><p className="font-medium group-hover:text-brand">{c.name_en}</p>{c.name_am && <p className="mt-1 font-amharic text-sm text-ink-muted">{c.name_am}</p>}</div><span className="ml-auto font-mono text-sm text-brand">{data.counts.find(x => x.id === c.id)?.total}</span></Link>)}</div>
      {data && data.total > 0 && <div className="mt-10"><HomeCharts categories={data.counts} /></div>}
    </section>

    <section className="border-t border-border bg-surface"><div className="container-page py-16 text-center"><MapPin className="mx-auto h-7 w-7 text-brand" /><h2 className="mt-5 text-3xl sm:text-4xl font-semibold">A café in Bishoftu?<br />A new service in Addis?</h2><p className="mx-auto mt-5 max-w-xl text-ink-muted leading-relaxed">Start with the free tools. When your questions need a closer look, tell us what you are building and request a research quote.</p><Button asChild size="lg" className="mt-7"><Link href="/reports/request">Request business research <ArrowRight className="h-4 w-4" /></Link></Button><p className="mt-5 text-sm text-ink-faint">Independent research support. You apply through the relevant authorities.</p></div></section>
  </div>
}
