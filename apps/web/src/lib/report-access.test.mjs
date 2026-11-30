import test from 'node:test'
import assert from 'node:assert/strict'
import { reportReadAccess, reportAttachmentHeader } from './report-access.ts'

test('anonymous catalog read remains limited to published metadata', () => {
  assert.deepEqual(reportReadAccess({ req: { user: null } }), { _status: { equals: 'published' } })
})

test('anonymous file read requires published status and explicit zero in both prices', () => {
  assert.deepEqual(reportReadAccess({ req: { user: null }, isReadingStaticFile: true }), {
    and: [
      { _status: { equals: 'published' } },
      { price_birr: { equals: 0 } },
      { price_usd: { equals: 0 } },
    ],
  })
})

test('Payload administrators can access paid and draft files', () => {
  assert.equal(reportReadAccess({ req: { user: { collection: 'admins', id: 1 } }, isReadingStaticFile: true }), true)
})

test('download headers preserve Unicode filenames without raw non-ASCII or header injection', () => {
  const name = 'ጥናት "report"\r\n.md'
  const header = reportAttachmentHeader(name)
  assert.doesNotMatch(header, /[^\x20-\x7e]/)
  assert.ok(header.includes(`filename*=UTF-8''${encodeURIComponent(name)}`))
  assert.doesNotThrow(() => new Headers({ 'content-disposition': header }))
  assert.equal(reportAttachmentHeader('report.md'), 'attachment; filename="report.md"; filename*=UTF-8\'\'report.md')
})
