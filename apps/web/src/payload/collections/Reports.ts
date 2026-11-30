import type { CollectionConfig } from 'payload'
import { isAdmin } from '../access'
import { reportReadAccess } from '../../lib/report-access'

export const Reports: CollectionConfig = {
  slug: 'reports',
  upload: {
    mimeTypes: ['application/pdf', 'text/markdown', 'text/x-markdown', 'text/plain'],
    modifyResponseHeaders: ({ headers }) => {
      headers.set('cache-control', 'private, no-store')
      return headers
    },
  },
  admin: {
    useAsTitle: 'title',
    description: 'Published reports. Upload PDF or a manually prepared Markdown (.md) report; use zero prices only for a free public report.',
    group: 'Content',
    defaultColumns: ['title', 'slug', 'sector', 'price_usd', '_status'],
  },
  lockDocuments: false,
  access: {
    read: reportReadAccess,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  versions: {
    drafts: true,
  },
  fields: [
    { name: 'title', type: 'text', required: true, index: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'description', type: 'textarea', required: true },
    {
      name: 'sector',
      type: 'relationship',
      relationTo: 'business-sectors',
      admin: { description: 'Optional — leave blank for cross-sector reports.' },
    },
    { name: 'price_usd', type: 'number', required: true, admin: { step: 0.01 } },
    { name: 'price_birr', type: 'number', required: true, admin: { step: 0.01 } },
    {
      name: 'preview',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Public preview PDF (first few pages).' },
    },
  ],
  timestamps: true,
}
