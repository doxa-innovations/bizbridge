'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Download, Printer, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { humanizeSectorName } from '@/lib/humanize-sector-name'
import {
  COST_FIELDS,
  emptyCosts,
  calculateEstimate,
  estimateMarkdown,
  estimateCsv,
  type CostInputs,
} from '@/lib/cost-estimate'
interface SectorHit {
  id: string | number
  slug: string
  mor_code: string
  name_en: string
}
const br = (n: number) => `Br ${n.toLocaleString('en-US', { maximumFractionDigits: 0 })}`
function download(text: string, name: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
export function CalculatorClient({ initialSectorSlug }: { initialSectorSlug: string | null }) {
  const [sector, setSector] = useState<SectorHit | null>(null),
    [location, setLocation] = useState(''),
    [inputs, setInputs] = useState<CostInputs>(emptyCosts),
    [months, setMonths] = useState(3),
    [contingency, setContingency] = useState(10),
    [notes, setNotes] = useState(''),
    [example, setExample] = useState(false)
  useEffect(() => {
    if (!initialSectorSlug) return
    const params = new URLSearchParams({
      'where[slug][equals]': initialSectorSlug,
      limit: '1',
      depth: '0',
    })
    fetch(`/api/business-sectors?${params}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setSector(d?.docs?.[0] ?? null))
      .catch(() => {})
  }, [initialSectorSlug])
  let result: ReturnType<typeof calculateEstimate> | null = null,
    error = ''
  try {
    result = calculateEstimate(inputs, months, contingency)
  } catch (e) {
    error = (e as Error).message
  }
  const context = {
    activity: sector
      ? `${humanizeSectorName(sector.mor_code, sector.name_en)} (source code ${sector.mor_code}; verify current applicability)`
      : 'Not selected',
    location,
    notes,
    date: new Date().toISOString().slice(0, 10),
    months,
    contingency,
  }
  function loadExample() {
    setInputs({
      ...emptyCosts(),
      premises: '60000',
      equipment: '140000',
      stock: '25000',
      rent: '20000',
      payroll: '30000',
      utilities: '5000',
      other: '5000',
    })
    setNotes(
      'Illustrative example inputs only. These are not local quotes or official fees. Fees and professional services remain unknown.',
    )
    setExample(true)
  }
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
      <Card className="p-5 sm:p-7">
        <h2 className="text-xl font-semibold">Your assumptions, in birr</h2>
        <p className="mt-2 text-sm text-ink-muted">
          Leave a cost blank if you do not know it. Enter 0 only when you have confirmed there is no
          cost.
        </p>
        <div className="mt-6 space-y-5">
          <div>
            <Label>Activity (optional)</Label>
            <div className="mt-2">
              <SectorPicker value={sector} onChange={setSector} />
            </div>
          </div>
          <div>
            <Label htmlFor="estimate-location">City / location</Label>
            <Input
              id="estimate-location"
              value={location}
              maxLength={160}
              onChange={(e) => setLocation(e.target.value)}
              className="mt-2"
              placeholder="Bishoftu, Addis Ababa, or your location"
            />
          </div>
        </div>
        {(['setup', 'monthly'] as const).map((kind) => (
          <fieldset key={kind} className="mt-8">
            <legend className="text-sm font-semibold uppercase tracking-wide text-brand">
              {kind === 'setup' ? 'One-time setup spending' : 'Monthly operating spending'}
            </legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {COST_FIELDS.filter((f) => f.kind === kind).map((f) => (
                <div key={f.id}>
                  <Label htmlFor={`cost-${f.id}`}>{f.label}</Label>
                  <div className="relative mt-2">
                    <Input
                      id={`cost-${f.id}`}
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="any"
                      placeholder="Unknown"
                      value={inputs[f.id]}
                      onChange={(e) => setInputs((v) => ({ ...v, [f.id]: e.target.value }))}
                      className="pr-12"
                    />
                    <span className="pointer-events-none absolute right-3 top-3 text-xs text-ink-faint">
                      ETB
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </fieldset>
        ))}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="operating-months">Months of operating cash</Label>
            <Input
              id="operating-months"
              className="mt-2"
              type="number"
              min="0"
              max="24"
              step="1"
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
            />
          </div>
          <div>
            <Label htmlFor="contingency">Contingency (%)</Label>
            <Input
              id="contingency"
              className="mt-2"
              type="number"
              min="0"
              max="100"
              step="1"
              value={contingency}
              onChange={(e) => setContingency(Number(e.target.value))}
            />
          </div>
        </div>
        <div className="mt-6">
          <Label htmlFor="estimate-notes">Quotes, source dates and assumptions</Label>
          <textarea
            id="estimate-notes"
            value={notes}
            maxLength={2000}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            className="mt-2 w-full rounded-md border border-border bg-bg p-3 text-sm"
            placeholder="Record where each amount came from and what you still need to confirm."
          />
        </div>
        <div className="mt-5 flex flex-wrap gap-3 print:hidden">
          <Button type="button" variant="secondary" onClick={loadExample}>
            Load illustrative example
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setInputs(emptyCosts())
              setNotes('')
              setExample(false)
            }}
          >
            Clear amounts
          </Button>
        </div>
        {example && (
          <p className="mt-3 text-sm text-brand">
            Illustrative inputs loaded. Replace them with your own quotes and assumptions.
          </p>
        )}
      </Card>
      <div className="space-y-4">
        <Card className="p-6">
          <p className="text-xs uppercase tracking-wider text-brand">Planning estimate · ETB</p>
          {error ? (
            <p role="alert" className="mt-4 text-sm text-danger">
              {error}
            </p>
          ) : (
            result && (
              <>
                <p className="mt-3 text-4xl font-semibold tracking-tight">{br(result.total)}</p>
                <p className="mt-2 text-sm text-ink-muted">
                  {result.unknown
                    ? `Partial total — ${result.unknown} input${result.unknown === 1 ? '' : 's'} still unknown.`
                    : 'All fields supplied. These are still planning assumptions.'}
                </p>
                <div className="mt-6 space-y-4 text-sm">
                  {[
                    ['Setup spending', result.setup],
                    ['Monthly spending', result.monthly],
                    [`${months} months operating cash`, result.workingCapital],
                    [`${contingency}% contingency`, result.contingencyAmount],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-3">
                      <span className="text-ink-muted">{label}</span>
                      <span className="font-mono">{br(Number(value))}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 space-y-3" aria-label="Budget composition">
                  {[
                    ['Setup', result.setup],
                    ['Operating cash', result.workingCapital],
                    ['Contingency', result.contingencyAmount],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <div className="mb-1 flex justify-between text-xs text-ink-muted">
                        <span>{label}</span>
                        <span>{br(Number(value))}</span>
                      </div>
                      <div className="h-2 rounded-full bg-surface-2">
                        <div
                          className="h-2 rounded-full bg-brand"
                          style={{
                            width: `${result.total ? (Number(value) / result.total) * 100 : 0}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )
          )}
          <p className="mt-6 border-t border-border pt-4 text-sm leading-relaxed text-ink-muted">
            Unknown fees are not free. This is not an official fee schedule or a legal capital
            calculation. Operating cash is a reserve for spending, not a second government fee.
          </p>
        </Card>
        <Card className="p-5 print:hidden">
          <h2 className="font-semibold">Keep the assumptions with the numbers</h2>
          <div className="mt-4 grid gap-2">
            <Button
              disabled={!result}
              onClick={() =>
                result &&
                download(
                  estimateMarkdown(result, context),
                  'bizbridge-planning-estimate.md',
                  'text/markdown;charset=utf-8',
                )
              }
            >
              <Download className="h-4 w-4" />
              Download Markdown
            </Button>
            <Button
              variant="secondary"
              disabled={!result}
              onClick={() =>
                result &&
                download(
                  estimateCsv(result, context),
                  'bizbridge-planning-estimate.csv',
                  'text/csv;charset=utf-8',
                )
              }
            >
              Download CSV
            </Button>
            <Button variant="ghost" onClick={() => window.print()}>
              <Printer className="h-4 w-4" />
              Print / Save PDF
            </Button>
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="font-semibold">Need researched figures and steps?</h2>
          <p className="mt-2 text-sm text-ink-muted">
            Describe your activity and location. Agree a scope and quote for a manually prepared
            guide with sources, authorities and open questions.
          </p>
          <Button asChild className="mt-4 w-full">
            <Link href="/reports/request">Request research</Link>
          </Button>
          <Link href="/data-notes" className="mt-4 block text-sm text-brand underline">
            Read the data notes
          </Link>
        </Card>
      </div>
    </div>
  )
}
function SectorPicker({
  value,
  onChange,
}: {
  value: SectorHit | null
  onChange: (s: SectorHit | null) => void
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [hits, setHits] = useState<SectorHit[]>([])

  useEffect(() => {
    if (!open) return
    const q = query.trim()
    if (q.length < 2) return
    const t = setTimeout(async () => {
      const params = new URLSearchParams()
      params.set('limit', '8')
      params.set('depth', '0')
      params.set('where[or][0][name_en][like]', q)
      params.set('where[or][1][mor_code][like]', q)
      const r = await fetch(`/api/business-sectors?${params.toString()}`)
      if (r.ok) setHits((await r.json()).docs ?? [])
    }, 180)
    return () => clearTimeout(t)
  }, [query, open])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button className="flex h-10 w-full items-center justify-between gap-2 rounded-md border border-border bg-surface px-3 text-left text-sm transition-colors hover:border-brand/40">
          {value ? (
            <span className="flex items-center gap-2 truncate">
              <Badge variant="mono">{value.mor_code}</Badge>
              <span className="truncate text-ink">
                {humanizeSectorName(value.mor_code, value.name_en)}
              </span>
            </span>
          ) : (
            <span className="text-ink-faint">Choose a sector…</span>
          )}
          <Search className="h-4 w-4 shrink-0 text-ink-faint" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-3">
        <Input
          autoFocus
          placeholder="Search activity or source code…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-9"
        />
        <div className="mt-2 max-h-72 overflow-y-auto">
          {hits.map((h) => (
            <button
              key={String(h.id)}
              onClick={() => {
                onChange(h)
                setOpen(false)
                setQuery('')
              }}
              className="flex w-full items-center justify-between gap-2 rounded px-2 py-2 text-left text-sm hover:bg-surface-2"
            >
              <span className="line-clamp-1 text-ink">
                {humanizeSectorName(h.mor_code, h.name_en)}
              </span>
              <span className="font-mono text-xs text-ink-faint">{h.mor_code}</span>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}
