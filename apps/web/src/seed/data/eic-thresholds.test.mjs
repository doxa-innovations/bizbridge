import assert from 'node:assert/strict'
import test from 'node:test'
import { EIC_DEFAULT_THRESHOLDS, EIC_THRESHOLDS, eicThresholdForCategory } from './eic-thresholds.ts'

// Regression: a broad code family previously gave unrelated construction,
// financial, business and personal-service activities the reduced legal tier.
for (const category of [
  'construction',
  'finance-insurance-real-estate-business',
  'community-social-personal-services',
]) {
  test(`${category} does not grant a reduced capital threshold`, () => {
    const result = eicThresholdForCategory(category)
    assert.ok(result)
    assert.equal(result.scope, 'general-reference')
    assert.equal(result.reduced, false)
    assert.equal(result.foreignSoloUsd, 200_000)
    assert.equal(result.jvUsd, 150_000)
  })
}

test('every supported broad category remains a general reference, including trade and finance', () => {
  assert.equal(EIC_THRESHOLDS.length, 9)
  assert.equal(new Set(EIC_THRESHOLDS.map((item) => item.categorySlug)).size, 9)
  for (const category of EIC_THRESHOLDS) {
    assert.equal(category.scope, 'general-reference')
    assert.equal(category.reduced, false)
    assert.equal(category.foreignSoloUsd, EIC_DEFAULT_THRESHOLDS.foreignSoloUsd)
    assert.equal(category.jvUsd, EIC_DEFAULT_THRESHOLDS.jvUsd)
  }
})

test('missing categories, code prefixes and activity names cannot infer eligibility', () => {
  for (const input of [undefined, null, '', 'unknown', '8', '39141', 'publishing', 'engineering']) {
    assert.equal(eicThresholdForCategory(input), null)
  }
})
