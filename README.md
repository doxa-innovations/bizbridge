# BizBridge Ethiopia

An independent Ethiopian business research project: free activity exploration and editable cost planning, plus individually quoted, manually prepared business intelligence in AI-ready Markdown. Built with Bishoftu and Addis founders in mind.

Read [DEPLOY-RECOVERY.md](./DEPLOY-RECOVERY.md) for the current hosting audit. Public `/data-notes` documents legacy classification limits, the duplicate-code source issue, and the distinction between estimates and official fees. `/reports/request` creates a client brief locally for manual email/Telegram discussion; it does not automatically deliver a researched report.

> Read [`PROJECT.md`](./PROJECT.md) for the full product spec and architecture, [`SETUP.md`](./SETUP.md) for first-run setup.

## Stack

Turborepo · Next.js 15 · Payload CMS v3 · Fastify · PostgreSQL (Neon) · Drizzle · Better Auth · Chapa · Cloudflare R2

## Workspace

```
apps/
  web/        # Next.js 15 + Payload CMS v3 (embedded admin)
  api/        # Fastify + Drizzle ORM
packages/
  shared/     # Zod schemas, constants, types
  ui/         # Shared React components
  config/     # tsconfig / eslint / tailwind presets
docs/
  mor/        # Ministry of Revenue source documents
```

## Quick start

```bash
pnpm install
cp apps/web/.env.example apps/web/.env
cp apps/api/.env.example apps/api/.env
# Fill DATABASE_URL with your Neon connection string in both .env files
pnpm db:generate         # Generate Drizzle migration SQL
pnpm db:migrate          # Apply Drizzle migrations
pnpm payload:migrate     # Apply Payload migrations
pnpm dev                 # Run web + api in parallel
```
