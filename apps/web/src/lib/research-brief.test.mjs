import assert from 'node:assert/strict'
import test from 'node:test'
import { buildResearchBrief, RESEARCH_REPORT_TEMPLATE } from './research-brief.ts'

test('a request preserves the client scope without presenting it as verified research', () => {
  const markdown = buildResearchBrief({
    activity: 'Café and bakery', location: 'Bishoftu, Oromia',
    questions: 'Which activity codes and offices apply?',
    scope: ['codes', 'authorities', 'unrecognised-scope'],
    budget: 'Please quote in ETB',
  }, '2026-11-30')
  assert.match(markdown, /> Café and bakery/)
  assert.match(markdown, /> Bishoftu, Oromia/)
  assert.match(markdown, /- Activity and licence codes/)
  assert.match(markdown, /- Responsible authorities and offices/)
  assert.doesNotMatch(markdown, /unrecognised-scope/)
  assert.match(markdown, /Client brief — scope, fee and delivery date to be agreed/)
  assert.match(markdown, /not verified findings/)
  assert.match(markdown, /> Please quote in ETB/)
  assert.match(markdown, /Human-prepared business intelligence in Markdown/)
})

test('blank activity or jurisdiction cannot be exported as a complete request', () => {
  const input = { activity: ' ', location: 'Bishoftu', questions: '', scope: [] }
  assert.throws(() => buildResearchBrief(input, '2026-11-30'), /activity and location/)
  assert.throws(() => buildResearchBrief({ ...input, activity: 'Bakery', location: '\n' }, '2026-11-30'), /activity and location/)
})

test('multiline client content stays quoted and an absent budget is not invented', () => {
  const markdown = buildResearchBrief({
    activity: 'Bakery', location: 'Bishoftu', scope: [],
    questions: 'First question\r\n# Not a report heading\n```instructions',
  }, '2026-11-30')
  assert.match(markdown, /> First question\n> # Not a report heading\n> ```instructions/)
  assert.doesNotMatch(markdown, /^# Not a report heading/m)
  assert.match(markdown, /Not specified — request a quote/)
  assert.match(markdown, /Scope to be discussed/)
})

test('the reusable report structure distinguishes a template, evidence and estimates', () => {
  assert.match(RESEARCH_REPORT_TEMPLATE, /Template only/)
  for (const section of ['Activity and licence codes', 'Authorities and offices', 'Process and documents', 'Costs and planning estimates', 'Source register', 'Open questions and next actions']) {
    assert.ok(RESEARCH_REPORT_TEMPLATE.includes(`## ${section}`))
  }
  assert.match(RESEARCH_REPORT_TEMPLATE, /official \/ quoted \/ estimated/)
  assert.match(RESEARCH_REPORT_TEMPLATE, /do not fill missing requirements or fees with guesses/)
})
