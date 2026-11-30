import type { Access, AccessResult } from 'payload'

/** Catalog descriptions remain public; paid and draft file bytes do not. */
export const reportReadAccess: Access = ({ req: { user }, isReadingStaticFile }): AccessResult => {
  if (user) return true
  if (!isReadingStaticFile) return { _status: { equals: 'published' } }
  return {
    and: [
      { _status: { equals: 'published' } },
      { price_birr: { equals: 0 } },
      { price_usd: { equals: 0 } },
    ],
  }
}

export function reportAttachmentHeader(filename: string): string {
  const fallback = filename.replace(/[^\x20-\x7e]|["\\]/g, '_')
  const encoded = encodeURIComponent(filename).replace(/['()*]/g, (character) => `%${character.charCodeAt(0).toString(16).toUpperCase()}`)
  return `attachment; filename="${fallback}"; filename*=UTF-8''${encoded}`
}
