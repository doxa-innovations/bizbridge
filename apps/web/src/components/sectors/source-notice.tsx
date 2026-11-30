import Link from 'next/link'
export function SourceNotice() {
  return <aside className="my-6 rounded-lg border border-border-strong bg-surface p-4 text-sm leading-relaxed text-ink-muted"><strong className="text-ink">Source index, not a current licence register.</strong>{' '}These records include a legacy classification and historical authority names. Confirm the current code, fees and approving office for your activity and city. <Link href="/data-notes" className="text-brand underline underline-offset-4">Sources and limitations</Link>.</aside>
}
