# OLE SIKKIM — Schema Rules

Read this before any database or schema change. SQL migrations are canonical; the Drizzle schema mirrors them for typed queries.

## Principles

- Postgres is the source of truth.
- Keep the common post envelope separate from kind-specific detail tables.
- Do not use a wide `posts` table or JSONB kind attributes.
- Public reads never see contact data.
- Every content change is searchable through `search_outbox`.
- IDs are UUIDs; money is integer paise; timestamps are `timestamptz`.

## Tables

### `users`

Merged auth, public profile, and private contact.

```text
id              uuid primary key default gen_random_uuid()
email           text not null
password_hash   text not null
display_name    text not null
bio             text
avatar_id       uuid references media(id)
phone           text
whatsapp        text
role            text not null default 'local'
                check (role in ('local','host','business','admin'))
account_status  text not null default 'active'
                check (account_status in ('active','suspended'))
consent_at      timestamptz
verified_at     timestamptz
created_at      timestamptz not null default now()
updated_at      timestamptz not null default now()
```

- Unique case-insensitive email index.
- `users` is never publicly readable.
- Phone, WhatsApp, email, and role are server-only.
- Auth.js uses JWT sessions; no sessions/accounts tables in v1.

### `post_kinds`

```text
slug             text primary key        -- rent | job | stay | misc | road | offer | event
name             text not null
side             text not null check (side in ('local','tourism','shared'))
post_type        text not null check (post_type in ('listing','feed'))
ttl_days         int
terminal_states  text[] not null default '{}'
is_active        boolean not null default true

unique (slug, post_type)
```

Seed: `rent`, `job`, `stay`, `misc`, plus the feed/status kinds below.

Feed/status kinds:

```text
slug    name           side   post_type  ttl_days  terminal_states
road    Road Update    local  feed       2         {expired,removed}
offer   Local Offer    local  feed       14        {expired,removed}
event   Event          local  feed       null      {expired,removed}
```

`ttl_days` is the fallback lifetime for fixed-lifetime kinds. `event` expiry is computed from `event_details`, so its `ttl_days` is null.

### `places` / `place_aliases`

```text
places
  id         uuid primary key default gen_random_uuid()
  parent_id  uuid references places(id)
  slug       text unique not null
  name       text not null
  type       text not null check (type in ('state','district','town','locality'))
  lat        numeric
  lng        numeric
  is_active  boolean not null default true

place_aliases
  id        uuid primary key default gen_random_uuid()
  place_id  uuid not null references places(id) on delete cascade
  alias     text not null unique
```

English only; no `lang`.

### `media` / `post_media`

```text
media
  id           uuid primary key default gen_random_uuid()
  storage_key  text unique not null
  alt          text
  mime         text
  width        int
  height       int
  size         bigint
  created_at   timestamptz not null default now()

post_media
  id        uuid primary key default gen_random_uuid()
  post_id   uuid not null references posts(id) on delete cascade
  media_id  uuid not null references media(id)
  position  int not null default 0 check (position >= 0)
  unique (post_id, media_id)
  unique (post_id, position)
```

`position = 0` is the cover.

### `posts`

```text
id                uuid primary key default gen_random_uuid()
slug              text unique not null
kind              text not null
post_type         text not null check (post_type in ('listing','feed'))
owner_id          uuid not null references users(id)
title             text not null
body              text
place_id          uuid references places(id)
status            text not null default 'draft'
                  check (status in ('draft','active','filled','expired','removed'))
fill_reason       text
price_min         bigint
price_max         bigint
price_unit        text check (price_unit in ('month','night','one_time','hour'))
currency          text not null default 'INR'
price_negotiable  boolean
published_at      timestamptz
expires_at        timestamptz
rev               int not null default 1
search_text       text
content_hash      text
search_sync_status text not null default 'pending'
                  check (search_sync_status in ('pending','synced','failed'))
created_at        timestamptz not null default now()
updated_at        timestamptz not null default now()

unique (id, kind)
foreign key (kind, post_type) references post_kinds(slug, post_type)
```

Checks:

- `price_min is null or price_min >= 0`
- `price_max is null or price_max >= 0`
- `price_min is null or price_max is null or price_min <= price_max`
- `currency = 'INR'`
- `post_type = 'listing' or (price_min is null and price_max is null)`

Rules:

- `kind` and `post_type` are derived from `post_kinds` at create time and immutable after create. The composite `(kind, post_type)` FK keeps a feed kind from being stored as a listing.
- `owner_id`, `status`, `published_at`, `expires_at`, `rev`, price fields, and search fields are server-written.
- `title` and `body` are owner/admin-written with validation.
- An active post requires `expires_at`. Feed posts use the expiry rules in [Status/feed post behavior](#statusfeed-post-behavior).

### `rent_details`

```text
post_id         uuid primary key
kind            text not null default 'rent' check (kind = 'rent')
bedrooms        text not null check (bedrooms in ('1RK','1BHK','2BHK','3BHK','4BHK+'))
monthly_rent    bigint not null check (monthly_rent > 0)
deposit         bigint check (deposit is null or deposit >= 0)
furnishing      text check (furnishing in ('none','semi','full'))
property_type   text
available_from  date
amenities       text[] not null default '{}'
foreign key (post_id, kind) references posts(id, kind) on delete cascade
```

### `job_details`

```text
post_id          uuid primary key
kind             text not null default 'job' check (kind = 'job')
employment_type  text not null check (employment_type in ('full_time','part_time','contract','daily'))
shift            text check (shift in ('day','night','rotating','flexible'))
salary_min       bigint check (salary_min is null or salary_min >= 0)
salary_max       bigint check (salary_max is null or salary_max >= 0)
experience_years numeric check (experience_years is null or experience_years >= 0)
vacancies        int check (vacancies is null or vacancies > 0)
foreign key (post_id, kind) references posts(id, kind) on delete cascade
```

### `stay_details`

```text
post_id          uuid primary key
kind             text not null default 'stay' check (kind = 'stay')
stay_type        text not null check (stay_type in ('hotel','homestay','guesthouse','hostel','camp'))
rooms            int check (rooms is null or rooms > 0)
max_guests       int check (max_guests is null or max_guests > 0)
price_per_night  bigint not null check (price_per_night > 0)
amenities        text[] not null default '{}'
checkin_time     time
meals            boolean
foreign key (post_id, kind) references posts(id, kind) on delete cascade
```

### `event_details`

One-to-one detail row for `event` feed posts. Extend this table with additive columns; never add JSONB attributes.

```text
post_id          uuid primary key
kind             text not null default 'event' check (kind = 'event')
starts_at        timestamptz not null
ends_at          timestamptz check (ends_at is null or ends_at >= starts_at)
venue            text
foreign key (post_id, kind) references posts(id, kind) on delete cascade
```

- `starts_at` is required before activation.
- `ends_at` is optional. Expiry uses `coalesce(ends_at, starts_at) + interval '1 day'`.
- `venue` is optional; the place and caption carry the rest.
- Future fields (organizer, ticket link, lineup) are additive columns. Structured recurrence would become an `event_occurrences` table, not JSONB.

### `post_links`

Optional public social link. At most one row per post.

```text
post_id     uuid primary key references posts(id) on delete cascade
platform    text not null check (platform in ('instagram','facebook','youtube'))
url         text not null check (url ~ '^https://')
handle      text
created_at  timestamptz not null default now()
```

- A row is optional; a post without a link has no row.
- The app validates the platform/host match with Zod and stores a normalized HTTPS URL.
- `handle` is derived from a profile URL; it is never a user-entered claim.
- The link is an outbound reference to the original post. Never fetch, scrape, or embed it server-side.
- One link per post. Multiple links would require changing the primary key to `id` plus `position`.
- Contact data never goes in `url` or `handle`.

### Status/feed post behavior

- `road` and `offer` use the post envelope only: title, body, place, media, and optional link.
- `event` additionally requires an `event_details` row before activation.
- Any signed-in active user can publish a feed post; `owner_id` is required. Admin can remove posts, but there is no pre-approval in v1.
- TTL: road 2 days, offer 14 days, event until `coalesce(ends_at, starts_at) + 1 day`.
- Public reads use the standard visibility guard. Expiry is the only feed lifecycle; there is no `filled` state for feed posts.
- A reopened road is a new road post. An expired event is reposted, not renewed.
- Owners may renew a road/offer by moving `expires_at` to now + TTL. Editing event dates recomputes expiry.
- Feed posts never carry prices; an offer describes the deal in the caption. Structured offer fields (discount, valid until) are a future `offer_details` table.
- Road Updates use `place_id` plus the caption. A precise map point or route is a future `road_details` table (or a link built from `places.lat/lng`); no map columns in v1.
- Link and event-detail changes bump `posts.rev` and insert `search_outbox` in the same transaction.

### `search_outbox`

```text
id           uuid primary key default gen_random_uuid()
post_id      uuid not null references posts(id) on delete cascade
op           text not null check (op in ('upsert','delete'))
rev          int not null
attempts     int not null default 0
last_error   text
created_at   timestamptz not null default now()
processed_at timestamptz
```

Every content write inserts a row. A worker claims with `for update skip locked`, builds the document from current rows, skips if `rev` is stale, and updates Typesense.

### `contact_reveals`

```text
id         uuid primary key default gen_random_uuid()
post_id    uuid not null references posts(id) on delete cascade
viewer_id  uuid references users(id)
ip_hash    text
created_at timestamptz not null default now()
```

### `login_attempts`

```text
id           uuid primary key default gen_random_uuid()
email        text not null
ip_hash      text
success      boolean not null default false
created_at   timestamptz not null default now()
```

Used for login rate limiting.

### `reports` (after launch)

`id`, `post_id`, `reporter_id` nullable, `reason`, `details`, `status`, timestamps.

## Invariants

1. A `posts` row is the only identity for a post. Details are 1:1.
2. A typed post (`rent`, `job`, `stay`, `event`) cannot become `active` without its matching detail row.
3. The composite `(post_id, kind)` FK prevents wrong-kind details.
4. `misc`, `road`, and `offer` posts have no detail row; `event` posts require `event_details`.
5. Listing detail changes update `posts.price_min`, `price_max`, and `price_unit`; feed detail changes never touch price fields.
6. Public reads use `status='active' AND expires_at > now()`.
7. Filled/removed/expired posts are never returned by search or pages.
8. `rev` increments only when envelope content, detail content, link content, or media order changes.
9. Contact data never enters Typesense, public HTML, or logs.
10. Money is stored as integer paise.
11. Feed kinds always have `post_type='feed'`; `posts.post_type` must match `post_kinds.post_type`.
12. Feed posts never carry price fields.
13. `post_links` is optional and holds at most one public social link per post.
14. Public social links are allowed; phone, WhatsApp, email, and other contact data remain server-only.

## Indexes

```text
users: unique lower(email)
posts: (kind, status, published_at desc)
posts: (place_id, status)
posts: (owner_id)
posts: (expires_at) where status = 'active'
post_media: unique (post_id, position)
event_details: (starts_at)
post_links: primary key (post_id)
places: unique slug, (parent_id)
place_aliases: unique alias
search_outbox: (processed_at, created_at), (post_id)
contact_reveals: (post_id, created_at)
login_attempts: (email, created_at)
```

## Migrations

- SQL migrations are canonical in `drizzle/migrations/`.
- Drizzle schema mirrors the SQL for typed queries.
- Do not use `drizzle push` against production.
- Migrations must be transactional and repeatable on an empty database.
- Expand first, backfill, contract later. Never drop a populated column without approval.
- Review generated SQL before applying.
- Seed `post_kinds`, Sikkim places, and aliases separately from schema migrations.
- Feed kinds and their detail/link tables are additive; no existing post needs a backfill. Add the new `post_kinds` rows in the seed step, not the schema migration.

## Search sync

- Postgres is truth; Typesense is disposable.
- Every content write inserts `search_outbox` in the same transaction.
- The worker uses the latest `rev`; stale jobs are skipped.
- Nightly full reindex rebuilds the index from Postgres.
- Typesense documents contain no email, phone, WhatsApp, or other contact data.
- Feed fields in the document: `link_platform`, `link_domain`, `link_url`, `link_handle`, `event_starts_at`, `event_ends_at`, `venue`.
- Include link platform/domain/handle and event venue in `search_text`. A link is searchable by platform, domain, URL, or handle.
- Link, event-detail, and media-order writes insert `search_outbox` alongside the post write.

## Security

- `users` is never public.
- Contact reveal is a server route: active-post check, rate limit, log.
- Public social links are allowed and outbound only. Never fetch, scrape, or embed arbitrary URLs server-side.
- RDS is public for Vercel access; require TLS, a dedicated limited DB user, and a small pool.
- Secrets live in Vercel environment variables; never committed.
- No database credentials in client bundles.

## Schema tests

- Wrong-kind detail insert fails.
- Active typed post without detail fails, including an active event without `event_details`.
- Price derivation from rent/job/stay details is correct.
- A feed post with `price_min` or `price_max` set fails.
- `event_details` attached to a road or offer post fails the composite FK.
- `event_details` with `ends_at < starts_at` fails.
- `posts` with a `kind`/`post_type` mismatch fails.
- `post_links` rejects an unknown platform, a non-HTTPS URL, or a second row for the same post.
- Road/offer TTL and event expiry (`coalesce(ends_at, starts_at) + 1 day`) are computed correctly.
- Expired/filled posts are excluded by the public query.
- `post_media` rejects duplicate position.
- Contact fields are not in the public read path or Typesense document.
- Link and event fields are present in the Typesense document and searchable by platform, domain, URL, and handle.
- `search_outbox` receives one row per content write, including link and event-detail changes.
