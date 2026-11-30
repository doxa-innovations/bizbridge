'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, Loader2, MessageCircle, Upload, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/cn'
import { CONSULT_TELEGRAM } from '@/lib/flags'

/**
 * Quote-first research request. An existing agreed payment receipt can
 * still be attached; new requests do not require one.
 */
export function RequestDataForm() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [location, setLocation] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [note, setNote] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    if (!title.trim() || !location.trim()) {
      setError('Tell us the business activity or question, and where it applies.')
      return
    }

    const form = new FormData()
    form.append('requestType', 'custom')
    form.append('customTitle', title.trim())
    form.append('customNotes', [
      `Location / jurisdiction: ${location.trim()}`,
      'Requested output: manually researched Markdown (.md), with relevant codes, authorities, process, costs, sources and open questions.',
      'Scope, fee and delivery date must be agreed before work starts.',
      note.trim(),
    ].filter(Boolean).join('\n\n'))
    // Preserve the existing request schema. Zero is an unquoted amount,
    // not a payment confirmation; the administrator records agreed terms.
    form.append('paymentMethod', 'telebirr')
    form.append('amountEtb', '0')
    if (file) form.append('screenshot', file)

    startTransition(async () => {
      try {
        const res = await fetch('/api/report-requests', { method: 'POST', body: form })
        if (!res.ok) {
          const body = (await res.json().catch(() => ({}))) as { error?: string }
          throw new Error(body.error ?? `Request failed (${res.status})`)
        }
        router.replace('/dashboard/requests')
        router.refresh()
      } catch (err) {
        setError((err as Error).message ?? 'Could not submit request.')
      }
    })
  }

  return (
    <Card className="p-6">
      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <Label htmlFor="title">Business activity or research question</Label>
          <Input
            id="title"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="For example: licensing and setup steps for a café"
            className="mt-1.5"
            maxLength={200}
          />
        </div>

        <div>
          <Label htmlFor="location">Location / jurisdiction</Label>
          <Input id="location" required value={location} onChange={(event) => setLocation(event.target.value)} placeholder="City / woreda and region" className="mt-1.5" maxLength={160} />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <Label htmlFor="screenshot">Receipt for an already agreed quote</Label>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
              Optional
            </span>
          </div>
          <label
            htmlFor="screenshot"
            className={cn(
              'mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed p-4 text-sm transition-colors',
              file
                ? 'border-brand/60 bg-brand/5 text-ink'
                : 'border-border/70 bg-surface text-ink-muted hover:border-brand/40',
            )}
          >
            <Upload className="h-4 w-4" />
            {file ? file.name : 'Attach PNG / JPEG / WebP (up to 5 MB)'}
            <input
              id="screenshot"
              name="screenshot"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="sr-only"
            />
          </label>
          {file ? (
            <button
              type="button"
              onClick={() => setFile(null)}
              className="mt-1 inline-flex items-center gap-1 text-[11px] text-ink-faint hover:text-danger"
            >
              <X className="h-3 w-3" /> Remove
            </button>
          ) : null}
          <div className="mt-2 rounded-md border border-border/60 bg-surface/40 p-3 text-[11px] leading-relaxed text-ink-muted">
            <p className="flex items-center gap-1.5 font-medium text-ink">
              <MessageCircle className="h-3 w-3" /> Requesting a quote?
            </p>
            <p className="mt-1">
              Leave this empty. We agree the scope and fee before research starts. If you
              already paid an agreed quote, you can attach the receipt or send it on{' '}
              <a
                href={CONSULT_TELEGRAM}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-brand hover:underline"
              >
                Telegram
              </a>{' '}
              with your request title so we can match it.
            </p>
          </div>
        </div>

        <details className="rounded-md border border-border/70 bg-surface/50 p-3">
          <summary className="cursor-pointer text-xs text-ink-muted hover:text-ink">
            Anything else we should know? (optional)
          </summary>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            rows={2}
            placeholder="Questions, known codes, sources, budget or preferred timing…"
            maxLength={600}
            className="mt-2 flex w-full rounded-md border border-border bg-bg px-3 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
          />
        </details>

        {error ? (
          <p role="alert" className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
            {error}
          </p>
        ) : null}

        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
            </>
          ) : (
            <>
              Submit request <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </form>
    </Card>
  )
}
