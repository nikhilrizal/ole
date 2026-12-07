# OLE SIKKIM — v1 Implementation Plan

Status: UI scaffold done. Home, search, detail, login, and signup render with mock data. Schema docs now define Road Update, Local Offer, and Event feed posts. Next: create-post form, filtering, auth, then schema/admin/search.

## Goal

Ship a usable Sikkim-only marketplace for rent, jobs, stays, and local status updates:

- Browse and search without login.
- Create a post with images.
- Post short-lived Road/Offer/Event statuses with optional social links.
- Admin creates/edits a post and its details on one screen.
- Contact is hidden until reveal.
- Filled, expired, and removed posts never appear.
- One search box with kind-specific filters.

## Locked stack

| Layer | Choice |
|---|---|
| Public site + admin | Next.js App Router + TypeScript + Tailwind CSS v4 + shadcn/ui |
| Hosting | Vercel |
| Database | RDS Postgres |
| Auth | Auth.js Credentials + JWT |
| ORM | Drizzle |
| Search | Typesense on EC2 |
| Media | S3 + CloudFront |
| Admin | Custom `/admin` |

No Payload, Directus, Supabase, or PostgREST.

## Brand assets

```text
assests/main.logo.png
assests/secondary.logo.png
assests/Orange Mascot Marketplace Banner-low.webp
```

Copy to `public/brand/`; keep originals. Use `design.md` for tokens, type, spacing, and components. Do not use `BNBSikkim/ui-refernce/`.

## UI-first phases

### 1. Scaffold
- Next.js App Router + TypeScript.
- Tailwind CSS v4 + shadcn/ui.
- Nunito Sans via `next/font/google`; Lucide icons.
- React Hook Form + Zod; Sonner; Vaul.
- CSS variables and Tailwind theme from `design.md`.
- Max width 1200–1280; 4px spacing; defined radii.

### 2. Shared components
`AppHeader`, `ExperienceSwitch`, `SearchBar`, `CategoryNav`, `FilterPanel`, `PostCard`, `PostFeed`, `PostDetail`, `DynamicPostForm`, `EmptyState`, `CommunityCard`, `Button`, `Input`, `Select`, `Chip`, `Badge`, `Dialog`, `Skeleton`, `ImageUploader`, `Pagination`.

### 3. Pages with typed mock data
- `/` Local home: header, hero with banner and search, six category shortcuts, three community topic cards, and three featured posts. Featured hearts persist on the current browser.
- `/road-updates`, `/local-offers`, `/events`: category pages with a banner, community note, and a status feed filtered by category.
- `/traveller`: same shell; stays/transport priority.
- `/search`: one search box, filters, sort, URL params, loading/empty/error states.
- `/p/[slug]`: listing detail for rent/job/stay/etc.; status detail for road/offer/event with gallery, event when/where, optional social link, and expired unavailable state.
- `/post/new`: auth-required shell; kind selector; common + kind fields; image upload.
- `/login`, `/signup`: standalone auth screens with mascot and mountain cityscape artwork. Sign-in and account creation are UI previews until auth is wired.
- `/saved`: empty state.

Mock data: sample posts across rent, job, stay, sell, business, misc, road, offer, and event. Real Sikkim places. Edit the fixture data in `src/lib/dummie.json`. Optional `photo` / `photos` values have a URL and alt text. Stock images are labelled “Sample photo”, and failed loads fall back to category art. No fake ratings or verification.

### 4. Codex split
- Lead: tokens, assets, header/hero/home, shared components, fixtures, integration.
- Codex: search, detail, create, auth pages using shared components.
- Disjoint write scopes; Lead reviews against `design.md`.

### 5. UI review
- Check 390px, 768px, 1280px.
- Keyboard, focus, contrast, reduced motion.
- `pnpm typecheck` and `pnpm build`.
- Stop for review before backend.

## Backend phases

### Schema
- Read `docs/SCHEMA.md` first.
- Tables: `users`, `post_kinds`, `places`, `place_aliases`, `media`, `post_media`, `posts`, `rent_details`, `job_details`, `stay_details`, `event_details`, `post_links`, `search_outbox`, `contact_reveals`, `login_attempts`.
- Feed kinds: `road`, `offer`, and `event` (`post_type='feed'`). Road and offer use the post envelope only; event requires `event_details`.
- Per-kind TTL: road 2 days, offer 14 days, event until `coalesce(ends_at, starts_at) + 1 day`.
- `post_links` stores at most one optional public Instagram/Facebook/YouTube link per post; links are outbound only and searchable by platform, domain, URL, and handle.
- Normalized details with composite `(post_id, kind)` FK.
- `users` never public; PII server-only.
- Query guard: `status='active' AND expires_at > now()`.

### Auth
- Auth.js Credentials + JWT.
- bcryptjs; email unique; role gate on `/admin`.
- Signup server action; login rate limiting.

### Admin
- `/admin`, `/admin/posts`, `/admin/posts/new`, `/admin/posts/[id]`, `/admin/places`.
- One-screen rent editor: one transaction for post + detail + media + outbox.
- Activate, mark filled, remove, renew.

### Search
- Typesense collection with common + kind fields.
- Feed fields: `link_platform`, `link_domain`, `link_url`, `link_handle`, `event_starts_at`, `event_ends_at`, `venue`; no contact data.
- Every write inserts `search_outbox`; immediate sync + cron retry.
- `rev` prevents stale writes; nightly reindex.
- Search hydrates from Postgres and re-checks status.

### Deployment
- Vercel env + RDS public endpoint with TLS and a limited user.
- Typesense on EC2 behind HTTPS + API key.
- S3 private + CloudFront.
- Vercel Cron: search sync, expiry, reindex.
- Migrations from CI/local; never app build.
- Seed kinds and Sikkim places.

## Acceptance

- Home, search, detail, create, login render with mock data and match `design.md`.
- Road Updates, Local Offers, and Events render with banners, community notes, and their own status feeds.
- Road subcategory filters are deferred; the categories currently show all active posts of that kind.
- Status detail shows media, body, place, author, expiry, and optional social link; expired updates show the unavailable state.
- Category pages expose canonical URLs, breadcrumbs, JSON-LD, and sitemap entries; search is noindex.
- Mobile nav and filter drawer work; no broken images or horizontal scroll.
- Admin creates a rent post in one save; detail and media rows exist.
- A typed post cannot be active without its detail row, including an event.
- Road/offer/event statuses hide at their TTL; event expiry is end + 1 day (or start + 1 day without an end).
- An optional social link is stored once per post and search matches its platform, domain, URL, or handle.
- Search returns expected rent/job/stay results plus road/offer/event statuses; expired/filled/removed are absent.
- Contact is hidden until reveal and is logged/rate-limited.
- `pnpm typecheck`, `pnpm build`, and relevant tests pass.
- Live Vercel URL works against RDS, Typesense, and S3.

## Non-goals for v1

Bookings, event booking/ticketing, payments, reviews, chat, saved-post backend, enquiries workflow, reports (after launch), imports/claim flow, embeddings, AI, multilingual UI.

## Risks

- RDS is public for Vercel access; TLS, limited DB user, and small pools are required.
- Typesense is a second public service; API key and HTTPS required.
- Custom admin/auth is more code than Payload/Directus; accepted for schema ownership.
- UI uses placeholders until real listing photos exist.
- Vercel Cron requires Pro at launch.
