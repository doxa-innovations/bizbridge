export const RESEARCH_SCOPE = [
  { id: 'codes', label: 'Activity and licence codes' },
  { id: 'authorities', label: 'Responsible authorities and offices' },
  { id: 'process', label: 'Steps, documents and dependencies' },
  { id: 'costs', label: 'Costs, assumptions and estimates' },
  { id: 'market', label: 'Market or location questions' },
] as const

export interface ResearchBriefInput {
  activity: string
  location: string
  questions: string
  scope: string[]
  deadline?: string
  budget?: string
  references?: string
}

function quote(value: string | undefined, fallback = 'Not specified') {
  return (value?.trim() || fallback).replace(/\r\n?/g, '\n').split('\n').map((line) => `> ${line}`).join('\n')
}

/** A client-supplied request, never a completed or verified research report. */
export function buildResearchBrief(input: ResearchBriefInput, preparedOn: string): string {
  if (!input.activity.trim() || !input.location.trim()) {
    throw new Error('Add the business activity and location before saving your brief.')
  }
  const scope = RESEARCH_SCOPE.filter((item) => input.scope.includes(item.id))
  return [
    '# BizBridge research request',
    '',
    `Prepared on: ${preparedOn}`,
    'Status: Client brief — scope, fee and delivery date to be agreed.',
    'Requested deliverable: Human-prepared business intelligence in Markdown (.md).',
    '',
    '## Business activity', quote(input.activity), '',
    '## Location and jurisdiction', quote(input.location), '',
    '## Questions to answer', quote(input.questions), '',
    '## Requested scope',
    ...(scope.length ? scope.map((item) => `- ${item.label}`) : ['- Scope to be discussed']), '',
    '## Preferred timing', quote(input.deadline), '',
    '## Client budget, if supplied', quote(input.budget, 'Not specified — request a quote'), '',
    '## Client-provided references', quote(input.references, 'None supplied'), '',
    '## Delivery requirements',
    '- Identify relevant activity/licence codes and explain why they apply.',
    '- Identify responsible authorities, jurisdiction and process dependencies.',
    '- Separate verified requirements, quoted fees, estimates and unresolved questions.',
    '- Record sources, links, dates checked and assumptions alongside findings.',
    '- Provide a structured Markdown file that can be read directly or used as AI context.',
    '',
    'This brief contains client input, not verified findings. It does not place an order or confirm payment.',
    '',
  ].join('\n')
}

export const RESEARCH_REPORT_TEMPLATE = `# Business intelligence report — structure example

Status: Template only. No business requirements or fees have been researched here.

## Scope
- Business activity: [agreed activity]
- Location / jurisdiction: [city, region and relevant jurisdiction]
- Questions and exclusions: [agreed scope]
- Prepared by / reviewed on: [researcher and date]

## Executive findings
[Key findings, decision points and remaining uncertainty.]

## Activity and licence codes
| Code | Official activity name | Relevance to this business | Source | Checked on |
| --- | --- | --- | --- | --- |
| [verified code] | [official name] | [reason] | [source link] | [date] |

## Authorities and offices
| Responsibility | Authority / office | Jurisdiction | Contact or official link | Checked on |
| --- | --- | --- | --- | --- |
| [responsibility] | [verified authority] | [jurisdiction] | [source link] | [date] |

## Process and documents
| Step | Action | Prerequisites / documents | Responsible office | Source / uncertainty |
| --- | --- | --- | --- | --- |
| 1 | [action] | [documents and prior steps] | [office] | [source or open question] |

## Costs and planning estimates
| Item | Amount or range | Currency | Basis: official / quoted / estimated | Assumptions | As of / source |
| --- | --- | --- | --- | --- | --- |
| [cost] | [verified amount or estimate] | [currency] | [basis] | [assumptions] | [date and link] |

## Source register
| Reference | Publisher | Link / document | Publication date | Date checked |
| --- | --- | --- | --- | --- |
| [reference] | [publisher] | [link] | [date or unknown] | [date] |

## Open questions and next actions
- [What still needs confirmation, by whom, and before which decision.]

## Reuse with AI
Use the findings and cited sources as context. Keep estimates separate from verified facts, preserve dates and uncertainty, and do not fill missing requirements or fees with guesses.
`
