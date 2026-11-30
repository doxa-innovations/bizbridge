import type { Metadata } from 'next'
import { Badge } from '@/components/ui/badge'
import { GridBackdrop } from '@/components/marketing/grid-backdrop'
import { CalculatorClient } from './calculator-client'

export const metadata: Metadata = {
  title: 'Business setup cost calculator',
  description:
    'Build an editable ETB startup budget, keep unknown fees visible, and export your assumptions as Markdown or CSV.',
}

interface PageProps {
  searchParams: Promise<{ sector?: string }>
}

export default async function CalculatorPage({ searchParams }: PageProps) {
  const { sector } = await searchParams
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <GridBackdrop />
        <div className="container-page py-16">
          <Badge variant="brand" className="mb-4 inline-flex">
            Cost calculator
          </Badge>
          <h1 className="text-balance text-4xl font-semibold tracking-crisp sm:text-5xl">
            What should you budget?{' '}
            <span className="text-ink-muted">Start with your assumptions.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-ink-muted">
            Separate one-time setup spending from operating cash. Add your own amounts,
            keep unconfirmed costs visible, and save a planning estimate with its assumptions.
          </p>

        </div>
      </section>
      <section className="container-page py-10">
        <CalculatorClient initialSectorSlug={sector ?? null} />
      </section>
    </div>
  )
}
