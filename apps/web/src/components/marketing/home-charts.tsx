'use client'

import { Card } from '@/components/ui/card'
import { Chart } from '@/components/charts/chart'
import { SourceCite } from '@/components/ui/source-cite'

interface CategoryCount {
  id: string | number
  slug: string
  name: string
  total: number
}

interface HomeChartsProps {
  categories: CategoryCount[]
}

/**
 * Monochromatic green ramp used for tonal viz — largest bars/slices get the
 * deepest tone so visual weight tracks data weight. Kept in one place so we
 * can tune the whole palette from a single line.
 */
const GREEN_RAMP = [
  '#0F4234', // 0 — deepest
  '#144F42',
  '#1A5D50',
  '#23705C',
  '#2D8F72', // 4 — brand
  '#3FA085',
  '#5AB89D',
  '#78C9B0',
  '#96D8C2', // 8 — lightest
]

const NEUTRAL_TICK = 'rgb(var(--ink-faint))'
const NEUTRAL_MUTED = 'rgb(var(--ink-muted))'
const NEUTRAL_INK = 'rgb(var(--ink))'
const GRID_LINE = 'rgb(var(--border) / 0.4)'

const CATEGORY_SHORT: Record<string, string> = {
  'agriculture-hunting-forestry-fishing': 'Agriculture & Fishing',
  'mining-and-quarrying': 'Mining & Quarrying',
  manufacturing: 'Manufacturing',
  'electricity-gas-water-waste': 'Utilities & Waste',
  construction: 'Construction',
  'wholesale-retail-hotels-import-export': 'Wholesale & Retail',
  'transport-storage-communication': 'Transport & Storage',
  'finance-insurance-real-estate-business': 'Finance & Business',
  'community-social-personal-services': 'Community Services',
}

function shortLabelFor(slug: string, fallback: string): string {
  return CATEGORY_SHORT[slug] ?? fallback
}

/** Map each entry to a green ramp shade proportional to its rank by count. */
function tonesByRank<T extends { total: number }>(items: T[]): string[] {
  const ranked = items.map((item, i) => ({ i, total: item.total }))
  ranked.sort((a, b) => b.total - a.total)
  const rankFor = new Map<number, number>()
  ranked.forEach((r, order) => rankFor.set(r.i, order))
  return items.map((_, i) => {
    const order = rankFor.get(i) ?? 0
    const stepIdx = Math.min(
      GREEN_RAMP.length - 1,
      Math.round((order / Math.max(1, items.length - 1)) * (GREEN_RAMP.length - 1)),
    )
    return GREEN_RAMP[stepIdx]!
  })
}

export function HomeCharts({ categories }: HomeChartsProps) {
  const safe = categories
  if (safe.length === 0) return null
  const shortLabels = safe.map((c) => shortLabelFor(c.slug, c.name))
  const values = safe.map((c) => c.total)
  const donutColors = tonesByRank(safe)
  const totalSectors = values.reduce((a, b) => a + b, 0)
  const top5 = [...safe].sort((a, b) => b.total - a.total).slice(0, 5)
  const barColors = tonesByRank(top5)

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* DONUT — tonal green ramp; largest slice = deepest tone */}
        <Card className="p-6 sm:p-8">
          <header className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Sector distribution
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tightish sm:text-2xl">
              Across all {safe.length} categories
            </h3>
            <p className="mt-1.5 text-sm text-ink-muted">
              Activities in this source index, grouped by their recorded category.
            </p>
          </header>
          <Chart
            type="donut"
            height={420}
            series={values}
            options={{
              labels: shortLabels,
              chart: { animations: { enabled: true, speed: 500 } },
              plotOptions: {
                pie: {
                  donut: {
                    size: '72%',
                    labels: {
                      show: true,
                      name: {
                        show: true,
                        fontSize: '11px',
                        fontWeight: 500,
                        color: NEUTRAL_MUTED,
                        offsetY: -4,
                      },
                      value: {
                        show: true,
                        fontSize: '36px',
                        fontWeight: 700,
                        color: NEUTRAL_INK,
                        offsetY: 6,
                        formatter: (v) => `${v}`,
                      },
                      total: {
                        show: true,
                        label: 'Total sectors',
                        fontSize: '11px',
                        fontWeight: 500,
                        color: NEUTRAL_MUTED,
                        formatter: () => totalSectors.toLocaleString(),
                      },
                    },
                  },
                  expandOnClick: true,
                },
              },
              legend: {
                position: 'bottom',
                fontSize: '12px',
                fontWeight: 500,
                labels: { colors: NEUTRAL_MUTED },
                itemMargin: { horizontal: 8, vertical: 3 },
                markers: { size: 5, offsetX: -4 },
              },
              stroke: { width: 2, colors: ['rgb(var(--bg))'] },
              colors: donutColors,
              dataLabels: { enabled: false },
              tooltip: {
                y: { formatter: (v) => `${v} sectors` },
                style: { fontSize: '12px' },
                theme: 'dark',
              },
              responsive: [{ breakpoint: 640, options: { chart: { height: 360 } } }],
            }}
          />
          <SourceCite
            className="mt-4"
            sources={[
              { label: 'Classification source and limitations', href: '/data-notes' },
              { label: 'Extracted from official PDF', updated: 'Aug 2026' },
            ]}
            methodology="Counts reflect records currently available in this index. They do not measure businesses, market size or future growth."
          />
        </Card>

        {/* BAR — Top 5 concentration, tonal green */}
        <Card className="p-6 sm:p-8">
          <header className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Concentration
            </p>
            <h3 className="mt-1 text-xl font-semibold tracking-tightish sm:text-2xl">
              Top 5 by sector count
            </h3>
            <p className="mt-1.5 text-sm text-ink-muted">
              Where the {totalSectors.toLocaleString()} sectors cluster — the categories with the
              deepest catalogs of licensable activities.
            </p>
          </header>
          <Chart
            type="bar"
            height={420}
            series={[
              {
                name: 'Sectors',
                data: top5.map((c) => ({
                  x: shortLabelFor(c.slug, c.name),
                  y: c.total,
                })),
              },
            ]}
            options={{
              chart: { toolbar: { show: false }, animations: { enabled: true, speed: 500 } },
              plotOptions: {
                bar: {
                  horizontal: true,
                  borderRadius: 6,
                  borderRadiusApplication: 'end',
                  barHeight: '62%',
                  distributed: true,
                  dataLabels: { position: 'top' },
                },
              },
              dataLabels: {
                enabled: true,
                offsetX: 30,
                style: {
                  fontSize: '13px',
                  fontWeight: 700,
                  colors: [NEUTRAL_INK],
                },
                formatter: (v) => `${v}`,
              },
              xaxis: {
                labels: { show: false },
                axisBorder: { show: false },
                axisTicks: { show: false },
              },
              yaxis: {
                labels: {
                  style: {
                    colors: NEUTRAL_INK,
                    fontSize: '13px',
                    fontWeight: 500,
                  },
                  maxWidth: 220,
                },
              },
              grid: {
                show: true,
                borderColor: GRID_LINE,
                strokeDashArray: 3,
                yaxis: { lines: { show: false } },
                xaxis: { lines: { show: true } },
                padding: { left: 8, right: 40 },
              },
              legend: { show: false },
              tooltip: {
                y: { formatter: (v) => `${v} sectors` },
                style: { fontSize: '12px' },
                theme: 'dark',
              },
              colors: barColors,
              responsive: [
                {
                  breakpoint: 640,
                  options: { chart: { height: 360 }, dataLabels: { offsetX: 20 } },
                },
              ],
            }}
          />
          <SourceCite
            className="mt-4"
            sources={[
              { label: 'Classification source and limitations', href: '/data-notes' },
              { label: 'BizBridge stored index — not a current licence register' },
            ]}
            methodology="Largest categories by indexed activity count. This is a description of the stored dataset, not investment demand."
          />
        </Card>
      </div>

    </div>
  )
}
