# OLE SIKKIM — Agent Guide

OLE SIKKIM is a Sikkim-only marketplace: post anything, find anything. English only.

This is the short index. Detailed rules live in the linked docs.

## Read first

1. `AGENTS.md` — this file.
2. `PLAN.md` — scope, build order, acceptance.
3. `design.md` — public UI rules.
4. `docs/SCHEMA.md` — before any DB/schema work.

Flag conflicts with these docs before coding.

## Locked stack

- Next.js App Router + TypeScript + Tailwind CSS v4 + shadcn/ui
- Vercel
- RDS Postgres
- Auth.js Credentials + JWT
- Drizzle
- Typesense
- S3 + CloudFront
- Custom `/admin`

No Payload, Directus, Supabase, or PostgREST.

## Non-negotiables

1. **Schema:** read `docs/SCHEMA.md` before touching tables, migrations, or queries.
2. **UI:** read `design.md`; use its tokens, Nunito Sans, Lucide, and shadcn/ui.
3. **Assets:** use `assests/main.logo.png`, `assests/secondary.logo.png`, and `assests/Orange Mascot Marketplace Banner-low.webp`; copy them to `public/brand/`, never move the originals.
4. **No `BNBSikkim/ui-refernce/`.** No mascot regeneration. No invented listings, prices, ratings, counts, or verification.
5. **Users are private.** Phone, WhatsApp, and email are server-only; never in Typesense or public HTML. Public social links are outbound only; never fetch or embed them.
6. **Schema shape:** normalized `posts` + `rent_details` / `job_details` / `stay_details` / `event_details`, plus an optional `post_links` row; composite `(post_id, kind)` FK; feed kinds `road` / `offer` / `event`; no wide posts table, no JSONB attributes.
7. **Visibility:** public reads use `status='active' AND expires_at > now()`; a typed post needs its detail row before activation, including an event.
8. **Search:** Postgres is truth; every content write, including link and event-detail changes, inserts `search_outbox`; Typesense is the index; `rev` guards stale writes.
9. **Server-only:** DB, Auth.js, Typesense, S3, and secrets stay on the server; validate inputs with Zod; no `any`.
10. **Scope:** smallest end-to-end diff; no new dependencies, schema/auth changes, or design-token changes without approval; update docs when behavior changes.

## Workflow

- Read the entry point and one similar feature before editing.
- Build one feature at a time, end to end.
- Parallel agents get disjoint write scopes; the Lead reviews the final diff.
- Run typecheck, lint, targeted tests, and build when available.
- Handoff: what changed, how verified, what remains.

## Done

Feature works through its real entry point, access control applied, search sync considered, tests/build pass, docs updated.
