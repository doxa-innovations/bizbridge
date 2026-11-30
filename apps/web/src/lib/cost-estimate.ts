export const COST_FIELDS = [
  { id: 'premises', label: 'Premises deposit / fit-out', kind: 'setup' },
  { id: 'equipment', label: 'Equipment and furniture', kind: 'setup' },
  { id: 'stock', label: 'Opening stock', kind: 'setup' },
  { id: 'fees', label: 'Registration / licence fees to confirm', kind: 'setup' },
  { id: 'services', label: 'Professional services', kind: 'setup' },
  { id: 'rent', label: 'Monthly rent', kind: 'monthly' },
  { id: 'payroll', label: 'Monthly payroll', kind: 'monthly' },
  { id: 'utilities', label: 'Monthly utilities', kind: 'monthly' },
  { id: 'other', label: 'Other monthly spending', kind: 'monthly' },
] as const
export type CostId = (typeof COST_FIELDS)[number]['id']
export type CostInputs = Record<CostId, string>
export function emptyCosts(): CostInputs {
  return Object.fromEntries(COST_FIELDS.map((f) => [f.id, ''])) as CostInputs
}
export function calculateEstimate(inputs: CostInputs, months: number, contingency: number) {
  if (
    !Number.isInteger(months) ||
    months < 0 ||
    months > 24 ||
    !Number.isFinite(contingency) ||
    contingency < 0 ||
    contingency > 100
  )
    throw new Error('Use 0–24 months and 0–100% contingency.')
  const lines = COST_FIELDS.map((field) => {
    const raw = inputs[field.id]?.trim() ?? ''
    const amount = raw === '' ? null : Number(raw)
    if (amount !== null && (!Number.isFinite(amount) || amount < 0))
      throw new Error(`${field.label}: enter a non-negative amount or leave it unknown.`)
    return { ...field, amount }
  })
  const setup = lines.filter((l) => l.kind === 'setup').reduce((sum, l) => sum + (l.amount ?? 0), 0)
  const monthly = lines
    .filter((l) => l.kind === 'monthly')
    .reduce((sum, l) => sum + (l.amount ?? 0), 0)
  const workingCapital = monthly * months
  const contingencyAmount = ((setup + workingCapital) * contingency) / 100
  const total = setup + workingCapital + contingencyAmount
  if (!Number.isFinite(total)) throw new Error('The amounts are too large to calculate.')
  return {
    lines,
    setup,
    monthly,
    workingCapital,
    contingencyAmount,
    total,
    unknown: lines.filter((l) => l.amount === null).length,
  }
}
export interface EstimateContext {
  activity: string
  location: string
  notes: string
  date: string
  months: number
  contingency: number
}
const quote = (s: string) =>
  (s.trim() || 'Not supplied')
    .split(/\r?\n/)
    .map((x) => `> ${x}`)
    .join('\n')
const amount = (n: number | null) => (n === null ? 'Unknown — confirm' : n.toFixed(2))
export function estimateMarkdown(
  result: ReturnType<typeof calculateEstimate>,
  context: EstimateContext,
) {
  return [
    '# BizBridge planning estimate',
    '',
    `Prepared on: ${context.date}`,
    'Currency: ETB. Basis: user-entered assumptions, not an official fee schedule.',
    '',
    '## Activity',
    quote(context.activity),
    '',
    '## Location',
    quote(context.location),
    '',
    '## Inputs',
    '| Item | Frequency | ETB |',
    '| --- | --- | --- |',
    ...result.lines.map((l) => `| ${l.label} | ${l.kind} | ${amount(l.amount)} |`),
    '',
    `Setup subtotal: ETB ${amount(result.setup)}`,
    `Operating cash: ${context.months} months × ETB ${amount(result.monthly)} = ETB ${amount(result.workingCapital)}`,
    `Contingency: ${context.contingency}% = ETB ${amount(result.contingencyAmount)}`,
    `Known-input planning total: ETB ${amount(result.total)}`,
    `Unknown input lines: ${result.unknown}`,
    '',
    '## Assumptions / sources supplied by the user',
    quote(context.notes),
    '',
    '## Before spending',
    '- Unknown entries are not zero-cost services. Obtain current fee schedules and local quotes.',
    '- Working capital is cash set aside for operations, not a government fee or a second capital-deposit charge.',
    '- The tool does not determine legal capital, eligibility or the full licensing process.',
    '- If using AI, preserve these assumptions and unknowns; do not invent codes, authorities or fees.',
    '',
  ].join('\n')
}
function csvCell(s: string) {
  const safe = /^[=+@\-\t\r]/.test(s) ? `'${s}` : s
  return `"${safe.replaceAll('"', '""')}"`
}
export function estimateCsv(
  result: ReturnType<typeof calculateEstimate>,
  context: EstimateContext,
) {
  const rows = [
    ['BizBridge planning estimate'],
    ['As of', context.date],
    ['Basis', 'User-entered assumptions; not official fees'],
    ['Activity', context.activity],
    ['Location', context.location],
    ['Notes', context.notes],
    ['Item', 'Frequency', 'ETB'],
    ...result.lines.map((l) => [l.label, l.kind, amount(l.amount)]),
    ['Operating months', String(context.months)],
    ['Working capital', amount(result.workingCapital)],
    ['Contingency percent', String(context.contingency)],
    ['Contingency amount', amount(result.contingencyAmount)],
    ['Known-input planning total', amount(result.total)],
    ['Unknown inputs', String(result.unknown)],
  ]
  return rows.map((r) => r.map(csvCell).join(',')).join('\n')
}
