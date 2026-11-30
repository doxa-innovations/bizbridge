'use client'

import { useState } from 'react'
import { Copy, Download, Mail, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CONSULT_EMAIL, CONSULT_TELEGRAM } from '@/lib/flags'
import { buildResearchBrief, RESEARCH_REPORT_TEMPLATE, RESEARCH_SCOPE } from '@/lib/research-brief'

const textareaClass = 'mt-1.5 w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:ring-2 focus:ring-brand/30'

function downloadMarkdown(text: string, filename: string) {
  const url = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export function ResearchBriefBuilder({ initialActivity = '' }: { initialActivity?: string }) {
  const [activity, setActivity] = useState(initialActivity)
  const [location, setLocation] = useState('')
  const [questions, setQuestions] = useState('')
  const [scope, setScope] = useState<string[]>(['codes', 'authorities', 'process', 'costs'])
  const [deadline, setDeadline] = useState('')
  const [budget, setBudget] = useState('')
  const [references, setReferences] = useState('')
  const [notice, setNotice] = useState('')

  function prepare() {
    return buildResearchBrief({ activity, location, questions, scope, deadline, budget, references }, new Date().toISOString().slice(0, 10))
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(prepare())
      setNotice('Brief copied. Paste it into your message when you are ready.')
    } catch (error) {
      setNotice(error instanceof Error && error.message.includes('business activity')
        ? error.message
        : 'Clipboard access is unavailable. Download the brief and attach it to your message.')
    }
  }

  function emailBrief() {
    try {
      const brief = prepare()
      window.location.href = `mailto:${CONSULT_EMAIL}?subject=${encodeURIComponent(`Research request: ${activity.trim()}`)}&body=${encodeURIComponent(brief)}`
      setNotice('Review and send the draft in your email app. Nothing has been submitted here.')
    } catch (error) {
      setNotice((error as Error).message)
    }
  }

  return (
    <div className="space-y-6">
      <form className="space-y-5" onSubmit={(event) => {
        event.preventDefault()
        try {
          downloadMarkdown(prepare(), 'bizbridge-research-request.md')
          setNotice('Brief downloaded. Send it by email or Telegram to discuss a quote.')
        } catch (error) { setNotice((error as Error).message) }
      }}>
        <div>
          <Label htmlFor="research-activity">Business activity or research topic</Label>
          <Input id="research-activity" required maxLength={200} value={activity} onChange={(event) => setActivity(event.target.value)} className="mt-1.5" placeholder="For example: opening a café and bakery" />
        </div>
        <div>
          <Label htmlFor="research-location">Where will the business operate?</Label>
          <Input id="research-location" required maxLength={160} value={location} onChange={(event) => setLocation(event.target.value)} className="mt-1.5" placeholder="City / woreda, region, and any other relevant location" />
        </div>
        <fieldset>
          <legend className="text-sm font-medium">What should the report cover?</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {RESEARCH_SCOPE.map((item) => (
              <label key={item.id} className="flex items-start gap-2 rounded-md border border-border p-3 text-sm text-ink-muted">
                <input type="checkbox" className="mt-0.5 accent-brand" checked={scope.includes(item.id)} onChange={(event) => setScope((current) => event.target.checked ? [...current, item.id] : current.filter((id) => id !== item.id))} />
                {item.label}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <Label htmlFor="research-questions">Questions or decisions you need help with</Label>
          <textarea id="research-questions" rows={4} maxLength={1200} value={questions} onChange={(event) => setQuestions(event.target.value)} className={textareaClass} placeholder="What do you need to know before deciding? Include any codes you already have and what still needs checking." />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><Label htmlFor="research-deadline">Preferred timing (optional)</Label><Input id="research-deadline" maxLength={120} value={deadline} onChange={(event) => setDeadline(event.target.value)} className="mt-1.5" placeholder="A date, or no fixed deadline" /></div>
          <div><Label htmlFor="research-budget">Budget (optional)</Label><Input id="research-budget" maxLength={120} value={budget} onChange={(event) => setBudget(event.target.value)} className="mt-1.5" placeholder="Your range and currency, if known" /></div>
        </div>
        <div>
          <Label htmlFor="research-references">Existing sources or documents (optional)</Label>
          <textarea id="research-references" rows={2} maxLength={700} value={references} onChange={(event) => setReferences(event.target.value)} className={textareaClass} placeholder="Official links, document names, or information you want checked" />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="submit"><Download className="h-4 w-4" /> Download request .md</Button>
          <Button type="button" variant="secondary" onClick={copyBrief}><Copy className="h-4 w-4" /> Copy brief</Button>
        </div>
        <p className="text-xs text-ink-muted">This creates a request brief on your device. It does not submit an order, make a payment, or produce the researched report.</p>
      </form>
      <div className="border-t border-border pt-5">
        <h2 className="text-lg font-semibold">Send it when you are ready</h2>
        <p className="mt-2 text-sm text-ink-muted">Open an email draft, or copy your brief and paste it into Telegram. We agree the research scope, fee and delivery date before work starts.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="secondary" onClick={emailBrief}><Mail className="h-4 w-4" /> Open email draft</Button>
          <Button asChild variant="secondary"><a href={CONSULT_TELEGRAM} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" /> Open Telegram</a></Button>
        </div>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-brand">{notice}</p>
      <details className="rounded-lg border border-border p-4">
        <summary className="cursor-pointer text-sm font-medium">See the Markdown report structure</summary>
        <p className="mt-3 text-sm text-ink-muted">A format example, with placeholders. The paid report is researched and prepared manually for your agreed scope.</p>
        <Button className="mt-3" variant="ghost" onClick={() => downloadMarkdown(RESEARCH_REPORT_TEMPLATE, 'bizbridge-report-structure.md')}><Download className="h-4 w-4" /> Download structure .md</Button>
        <pre className="mt-4 max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-md bg-bg p-4 text-xs leading-relaxed text-ink-muted">{RESEARCH_REPORT_TEMPLATE}</pre>
      </details>
    </div>
  )
}
