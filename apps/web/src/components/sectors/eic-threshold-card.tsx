import { ArrowUpRight, Globe2 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import {
  EIC_EXCEPTION_NOTE,
  EIC_SOURCE_URL,
  EIC_SOURCED_AT,
  eicThresholdForCategory,
} from '@/seed/data/eic-thresholds'

/** Category-level reference only; never assigns an exception to a sector. */
export function EicThresholdCard({
  categorySlug,
}: {
  categorySlug: string | null | undefined
}) {
  const threshold = eicThresholdForCategory(categorySlug)
  if (!threshold) return null

  return (
    <Card className="p-6">
      <div className="flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-brand/15 text-brand">
          <Globe2 className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
            Foreign investment · reference only
          </p>
          <h3 className="mt-1 text-lg font-semibold tracking-tightish text-ink">
            General capital baseline
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{threshold.note}</p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <ThresholdTile label="Wholly foreign-owned" usdValue={threshold.foreignSoloUsd} />
            <ThresholdTile label="JV with a domestic investor" usdValue={threshold.jvUsd} />
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-muted">
            These USD figures are separate from a domestic founder’s planning budget,
            licence fees and company share-capital requirements.
          </p>

          <div className="mt-5 rounded-lg border border-border bg-surface p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              Case-specific exceptions
            </p>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">{EIC_EXCEPTION_NOTE}</p>
            <p className="mt-2 text-xs leading-relaxed text-ink-muted">
              EIC also identifies separate rules for trade and special economic/free trade zones.
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-border pt-4">
            <a
              href={EIC_SOURCE_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 font-mono text-[11px] text-bg hover:opacity-90"
            >
              Check EIC requirements <ArrowUpRight className="h-3 w-3" />
            </a>
            <p className="font-mono text-[10px] leading-relaxed text-ink-faint">
              EIC service requirements · checked {EIC_SOURCED_AT} · eligibility not determined
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}

function ThresholdTile({ label, usdValue }: { label: string; usdValue: number }) {
  return (
    <div className="rounded-lg border border-border bg-surface px-4 py-3">
      <p className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">{label}</p>
      <p className="mt-2 font-mono text-xl font-semibold tabular-nums text-ink">
        USD {usdValue.toLocaleString('en-US')}
      </p>
      <p className="mt-1 font-mono text-[10px] text-ink-muted">General baseline</p>
    </div>
  )
}
