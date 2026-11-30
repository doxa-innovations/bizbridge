/**
 * General foreign-investment capital reference, in USD.
 *
 * Source: EIC's current service-requirements page (checked below), under
 * Investment Proclamation 1180/2020. A broad licensing category does not
 * establish eligibility for an exception, foreign participation, or a permit.
 * Trade, special economic zones and regulated activities may have other rules.
 * Do not infer an exception from a category, code prefix or sector-name match.
 */
export const EIC_SOURCE_URL = 'https://www.investinethiopia.gov.et/requirement'
export const EIC_SOURCED_AT = '2026-11-30'

export const EIC_DEFAULT_THRESHOLDS = {
  foreignSoloUsd: 200_000,
  jvUsd: 150_000,
  reducedForeignSoloUsd: 100_000,
  reducedJvUsd: 50_000,
} as const

export const EIC_SCOPE_NOTE =
  'This is a general reference for foreign investment, not a domestic startup budget or a confirmed requirement for this activity. Confirm the applicable rules with EIC and the sector regulator.'

export const EIC_EXCEPTION_NOTE =
  'EIC lists USD 100,000 wholly foreign-owned / USD 50,000 joint-venture exceptions for architectural or engineering work and related technical consultancy, technical testing and analysis, and publishing. Eligibility requires an activity-specific check; this category does not establish it.'

export interface EicThreshold {
  categorySlug: string
  scope: 'general-reference'
  /** General foreign-investment baseline, not a sector-specific determination. */
  foreignSoloUsd: number
  /** General baseline for a joint venture with a domestic investor. */
  jvUsd: number
  /** Broad categories never establish reduced-tier eligibility. */
  reduced: false
  note: string
}

const CATEGORY_NOTES: Record<string, string> = {
  'agriculture-hunting-forestry-fishing': EIC_SCOPE_NOTE,
  'mining-and-quarrying': EIC_SCOPE_NOTE,
  manufacturing: EIC_SCOPE_NOTE,
  'electricity-gas-water-waste': EIC_SCOPE_NOTE,
  construction: EIC_SCOPE_NOTE,
  'wholesale-retail-hotels-import-export':
    'General reference only. EIC directs trade-sector applications to Directive 1001/2024. The figures below do not establish the requirement or foreign-participation eligibility for a particular trade activity.',
  'transport-storage-communication': EIC_SCOPE_NOTE,
  'finance-insurance-real-estate-business':
    'General reference only. Financial services have separate regulator-specific licensing and capital rules. This broad category does not establish foreign-participation eligibility or a capital requirement for a financial institution.',
  'community-social-personal-services': EIC_SCOPE_NOTE,
}

export const EIC_THRESHOLDS: readonly EicThreshold[] = Object.entries(CATEGORY_NOTES).map(
  ([categorySlug, note]) => ({
    categorySlug,
    scope: 'general-reference',
    foreignSoloUsd: EIC_DEFAULT_THRESHOLDS.foreignSoloUsd,
    jvUsd: EIC_DEFAULT_THRESHOLDS.jvUsd,
    reduced: false,
    note,
  }),
)

export function eicThresholdForCategory(slug: string | null | undefined): EicThreshold | null {
  if (!slug) return null
  return EIC_THRESHOLDS.find((threshold) => threshold.categorySlug === slug) ?? null
}
