# BizBridge restoration — 30 November 2026

The public `https://biz.doxaplc.com` returns a Doxa-branded 404 through Cloudflare. This is not the updated Next.js application. GitHub records four older Vercel projects (`bizbridge`, `bizbridge-app`, `bizbridge-web`, `bizbridge1`), with their latest recorded builds failing on 22 July 2026. The current Vercel account/project still needs to be identified by the owner; this session has GitHub access but no signed-in Vercel CLI or hosting secrets.

## Existing Vercel project

Use the existing intended project; do not create duplicate projects or point public DNS at an unverified build.

- Application directory: `apps/web` (Next.js); include files outside the root so workspace packages resolve.
- Build: the web package's `build` script (`next build`).
- Install: `pnpm install --frozen-lockfile` from the monorepo; package manager pinned in root package.json.
- Output: Next.js default for the web directory.
- Runtime: supported Node 22 with the committed lockfile.
- Required production variables: `DATABASE_URL`, `PAYLOAD_SECRET`, `BETTER_AUTH_SECRET`, `NEXT_PUBLIC_APP_URL` (actual public domain).
- Public contact overrides: `NEXT_PUBLIC_CONSULT_EMAIL`, `NEXT_PUBLIC_CONSULT_TELEGRAM`.
- Preserve existing database, authentication secrets, storage, email and other integrations. Do not import local review values.
- R2 configuration is needed for the existing paid-file/payment-upload workflow. The new public research brief drafts and downloads locally and does not require paid-file storage or an account.

Create a preview with the existing project configuration. Verify `/`, `/sectors`, a sector detail, `/calculator`, `/reports/request`, `/data-notes`, and download behaviour before promotion. Check the existing database's migrations without reseeding production content. Source conflicts in the legacy data require editorial resolution; the seeder now skips ambiguous codes on fresh imports and does not modify existing records.

Once the correct deployment is healthy, attach/verify `biz.doxaplc.com` in that Vercel project and use the DNS values Vercel supplies. The domain currently routes elsewhere; changing the app alone may not restore the custom domain.

## Local verification

A separate localhost PostgreSQL review database was used. Production was not accessed or changed. Source code compiles with `next build`; targeted regression and browser checks are recorded in the accompanying review report.

Official setup reference: https://vercel.com/docs/monorepos/turborepo
# Report file privacy review

The Reports collection keeps published catalog metadata public, but anonymous file access now requires a published report with explicit zero prices in both ETB and USD. Paid file delivery checks the signed-in request owner, verified status and expiry, then streams from configured storage without exposing a storage URL. Paid custom research should be uploaded to Reports and attached to the request's `report` field. The legacy `fulfilled_asset` field points to public Media, is now read-only in the admin UI, and is not used by the delivery route. Existing records were preserved; no storage migration was performed.

The older payment-proof workflow also stores screenshots in the public Media collection. This limitation has not been remediated or verified against production storage in this change. The new public research brief creates a file locally and opens a user-controlled contact draft; it does not upload payment proofs or take payment. Treat a private-media migration and any necessary existing-upload access changes as separate work before relying on that older screenshot workflow for sensitive documents.

Local regression checks used disposable fixtures only in `127.0.0.1:55439/bizbridge_review`: free files returned 200; anonymous paid, USD-only-priced and draft files returned 403; verified owners received exact file bytes through the proxy; anonymous, wrong-owner, pending and expired requests were denied. All fixture files, records and temporary authentication tables were removed. Production R2 delivery was not exercised.


