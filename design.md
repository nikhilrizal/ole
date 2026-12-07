# OLE SIKKIM — Web App Design Guidelines

> Implementation source of truth for the public OLE SIKKIM web app. Preserve this identity when creating or modifying pages. Payload admin styling is separate.

## 1. Visual foundation

**Design character:** warm, friendly, welcoming, modern, and community-oriented.

The interface should be simple and content-first. Use playful details through rounded shapes, the orange mascot, and occasional illustrations. Avoid corporate dashboard styling, excessive decoration, heavy shadows, and unnecessary gradients.

Core principles:
- White (`#FFFFFF`) is the default background for public pages.
- Orange is the primary action and emphasis color.
- Peach groups friendly or community-focused content.
- Pale blue is a secondary surface color.
- Rounded shapes, subtle borders, and restrained shadows create a consistent interface.
- Real content should remain more prominent than decoration.

## 2. Color system

| Token | Hex | Usage |
|---|---|---|
| `color.page` | `#FFFFFF` | Default public page background |
| `color.surface` | `#FFFFFF` | Cards, menus, inputs, dialogs |
| `color.surface-peach` | `#FFE5D0` | Featured and community panels |
| `color.surface-peach-soft` | `#FFF0E5` | Chips and subtle highlights |
| `color.brand` | `#F05B0F` | Primary actions and active states |
| `color.brand-strong` | `#E94B0B` | Pressed states and strong accents |
| `color.brand-soft` | `#FFD0AE` | Soft badges and decorative accents |
| `color.surface-blue` | `#DCEBFF` | Secondary feature panels |
| `color.blue-soft` | `#BBD7FA` | Secondary blue accents |
| `color.text` | `#241719` | Headings and primary text |
| `color.text-secondary` | `#766B68` | Supporting text and metadata |
| `color.border` | `#F2E4DA` | Borders and separators |
| `color.success` | `#23845B` | Success states |
| `color.warning` | `#B87516` | Warning states |
| `color.error` | `#C43D32` | Error and destructive states |

Color rules:
- Use white as the default public page canvas. Events has its own dark theme. Reserve cream and peach for branded sections and accents.
- Use white for information-dense surfaces such as feed cards, forms, and menus.
- Use peach for selected feature panels, not every card.
- Reserve pale blue for a secondary category or experience.
- Use orange for actions and meaningful emphasis, not long passages of text.
- Use dark brown text for readability; do not rely on orange body text.
- Status colors must communicate meaning consistently.

## 3. Typography

**Typeface:** Nunito Sans. Poppins is an acceptable alternative if already used consistently. Avoid mixing multiple display typefaces.

| Style | Desktop size | Weight | Usage |
|---|---:|---:|---|
| Display | 48–56px | 800 | Landing-page hero |
| H1 | 36–40px | 800 | Main page title |
| H2 | 28–32px | 750–800 | Section heading |
| H3 | 20–24px | 700–750 | Card heading |
| H4 | 16–18px | 700 | Small component heading |
| Body large | 16–18px | 400–500 | Introductory copy |
| Body | 14–16px | 400–500 | Standard interface text |
| Small | 12–13px | 400–500 | Metadata and helper text |
| Label | 13–14px | 600–700 | Form labels and controls |

Typography rules:
- Maintain a clear hierarchy.
- Use comfortable line height for body copy.
- Use bold weights for headings rather than entire paragraphs.
- Keep metadata secondary but legible.
- Prefer sentence case for navigation, buttons, and labels.

## 4. Spacing and layout

Use a 4px base spacing scale.

| Token | Value |
|---|---:|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 20px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-10` | 40px |
| `space-12` | 48px |
| `space-16` | 64px |
| `space-20` | 80px |

Layout rules:
- Use a centered content container with a maximum width of approximately `1200–1280px`.
- Use `24–40px` horizontal padding on desktop and `16–20px` on mobile.
- Use a 12-column grid for complex desktop layouts.
- Keep section spacing consistent, generally `40–64px`.
- Align card edges, headings, and columns to the same grid.
- Avoid fixed heights for text-heavy components.

### Responsive breakpoints

| Breakpoint | Width | Guidance |
|---|---:|---|
| Mobile | `< 640px` | Single-column layouts; compact navigation |
| Tablet | `640–1023px` | Two columns where content allows |
| Desktop | `1024–1279px` | Full navigation and standard grid |
| Wide desktop | `≥ 1280px` | Centered max-width content |

Treat breakpoints as starting points. Components should respond to available space, not just device labels.

## 5. Shape, borders, and elevation

### Corner radius

| Token | Value | Usage |
|---|---:|---|
| `radius-sm` | 8px | Compact elements |
| `radius-md` | 12px | Inputs and small panels |
| `radius-lg` | 16px | Feed cards |
| `radius-xl` | 24px | Feature cards |
| `radius-2xl` | 28–32px | Large feature panels |
| `radius-pill` | 999px | Chips and pill buttons |

### Borders and shadows
- Use `1px solid color.border` for subtle separation.
- Use stronger borders for focus and selected states.
- Prefer soft, low-opacity shadows.
- Menus, popovers, and dialogs may have more elevation than cards.
- Avoid hard offset shadows, heavy drop shadows, and strong neumorphism.

## 6. Iconography and illustration

### Icons
- Use one consistent rounded icon family.
- Prefer simple line icons with consistent stroke weight.
- Use filled icons sparingly for active states.
- Standard icon sizes: `16px`, `20px`, and `24px`.
- Pair icons with text when an action is not immediately recognisable.

### Illustrations
- Use soft, rounded, clay-like 3D forms.
- Use warm lighting, gentle depth, and soft shadows.
- Keep illustrations within the orange, peach, cream, natural green, and pale-blue palette.
- Use local visual references where appropriate: mountains, roads, shops, travel objects, and prayer flags.
- Keep illustrations simple and avoid excessive detail.

### Mascot
- Treat the orange mascot as a brand asset, not a general-purpose UI icon.
- Use it selectively in brand moments, onboarding, empty states, and illustrations.
- Do not add it to every card or beside every action.
- Preserve its proportions and recognisable appearance.

## 7. Component guidelines

### Navigation
- Use a transparent shared top navigation bar with a subtle backdrop blur when content scrolls behind it.
- Keep the logo and navigation consistently aligned.
- Show the active item with a soft peach pill and orange text.
- Define hover, focus, and active states.
- Collapse navigation into a compact mobile pattern on smaller screens.

### Buttons
**Primary:** orange background, white text; used for the main action.

**Secondary:** white or transparent background, subtle border, dark text; used for supporting actions.

**Tertiary:** text-only or icon-and-text treatment; used for low-emphasis actions.

Button rules:
- Keep one visually dominant primary action per component.
- Use consistent heights and horizontal padding.
- Define hover, focus-visible, pressed, disabled, and loading states.
- Never communicate an action through color alone.

### Inputs and search
- Use white surfaces, rounded corners, and subtle warm borders.
- Keep visible labels; placeholders are not labels.
- Provide clear focus, validation, and error states.
- Search fields should have a recognisable search icon and clear submit action.
- Place helper and validation text close to the relevant field.

### Chips and badges
- Use pill shapes and short labels.
- Use pale peach for neutral categories.
- Use orange for selected or active chips.
- Use restrained semantic colors for status badges.
- Avoid unnecessary chip wrapping.

### Cards
- Use white or pale tinted surfaces.
- Apply consistent padding and corner radius within each card family.
- Use subtle borders to define card edges.
- Keep content aligned to a consistent internal spacing system.
- Make clickable areas and hover states clear.
- Do not make a card with multiple independent actions behave like one ambiguous click target.

### Feed and listing cards
- Keep a consistent order for identity, metadata, content, media, and actions.
- Make author and location metadata secondary to the post content.
- Use consistent image aspect ratios within the same feed context.
- Crop images without distorting them.
- Keep engagement actions compact and clearly interactive.

### Dialogs and popovers
- Use white surfaces, rounded corners, and soft elevation.
- Separate the title, content, and actions clearly.
- Provide a visible close action.
- Avoid oversized dialogs for simple tasks.
- Use an appropriate full-screen or bottom-sheet pattern on mobile when needed.

### Community feature card
For the “A Growing Community in Sikkim” component:
- Use a peach surface with large rounded corners.
- Place the heading and supporting copy at the top-left.
- Use small orange decorative rays near the top-right.
- Place a compact overlapping avatar row beneath the copy.
- Show a real, current member count in a small white pill, or use a truthful alternative label.
- Add two or three layered peach/orange hill shapes along the bottom edge.
- Keep the illustration behind the content and preserve text contrast.
- Never invent member counts or unsupported community claims.

## 8. Interaction states

Every interactive component must define its relevant states.

| State | Guideline |
|---|---|
| Default | Calm and clear |
| Hover | Subtle surface or border change |
| Focus-visible | High-visibility focus ring |
| Active/pressed | Stronger brand or surface treatment |
| Selected | Clear persistent selected treatment |
| Disabled | Reduced emphasis but still readable |
| Loading | Show progress and prevent duplicate submission where appropriate |
| Error | Explain the issue and how to correct it |
| Success | Confirm completion without unnecessary interruption |

Apply consistent state behaviour to buttons, inputs, navigation, cards, menus, and filters.

## 9. Accessibility

- Maintain readable text contrast on every surface.
- Do not use color as the only way to communicate state.
- Ensure interactive elements work with a keyboard.
- Provide visible focus indicators.
- Use semantic headings in a logical order.
- Give meaningful images appropriate alternative text; mark decorative images as decorative.
- Provide labels for form fields and accessible names for icon-only buttons.
- Make touch targets comfortably usable, ideally around `44 × 44px`.
- Respect reduced-motion preferences.
- Do not put essential text inside images.

## 10. Responsive behaviour

- Reflow multi-column layouts when content becomes cramped.
- Keep important actions visible and reachable on small screens.
- Reduce decorative illustration size before reducing text readability.
- Let cards grow with their content; do not clip text with fixed heights.
- Preserve the same visual hierarchy across screen sizes.
- Make navigation, search, filters, dialogs, and forms touch-friendly.
- Avoid horizontal scrolling except for intentional, clearly signposted carousels.

## 11. Motion

- On desktop auth screens, the landscape fades in and the decorative clouds drift continuously. Visitors can pause the clouds, and reduced-motion preferences keep the artwork still.

- Keep motion subtle and purposeful.
- Use short transitions for hover, focus, and selection changes.
- Use movement to communicate state or spatial relationships.
- Avoid continuous mascot animation and distracting background motion.
- Respect `prefers-reduced-motion`.
- Never make essential information dependent on animation.
- The local homepage plays the mascot intro once per browser tab session. Returning to Home or refreshing the same tab skips the intro. The translucent cover fades out within 2 seconds. Search and category controls use short color transitions, and link arrows move slightly on hover. Reduced-motion mode skips the intro and hero movement.

## 12. Design consistency checklist

- [ ] Uses the established color tokens.
- [ ] Follows the typography scale and hierarchy.
- [ ] Uses the 4px-based spacing scale.
- [ ] Uses corner radii that match the component family.
- [ ] Keeps borders and shadows subtle.
- [ ] Matches the icon and illustration style.
- [ ] Defines relevant interaction states.
- [ ] Works at mobile, tablet, and desktop widths.
- [ ] Supports keyboard and screen-reader use.
- [ ] Uses genuine, clear content and data.

## 13. Product-specific page rules

OLE is a posting and discovery platform, not a social network. Local and Traveller are two views of the same post inventory, search and account system.

### Local homepage

- Below 640px, use a compact brand and account header, a split hero with the artwork centered on the mascot above a full-width search pill, and horizontal category chips. Below the chips, show “What’s happening in Sikkim” as a single row, followed by a swipeable “Featured around town” row with two full cards and a preview of the third and then “From around Sikkim”.
- On phones, section headings use 16px below 375px and 18px from 375px to 639px. Pair them with 16px icons.
- On the mobile homepage, show a fixed Home, Search, Create, Stays, and Profile navigation bar with a prominent center Create button and safe-area clearance.
- The shared header shows the mascot and wordmark, Search, Create post, and Account. On the mobile homepage, Search and Create move to the bottom navigation.
- Compact hero: one clear heading, one supporting sentence, one search field. Keep the feed visible early on desktop.
- The Discover section groups the homepage category shortcuts. The community section follows with separate cards for Road Updates, Local Offers, and Events. Illustrations sit to the left of their labels and are up to 166px wide. The topics stack below the large breakpoint and link to their category pages. Three featured cards and a link to the full feed follow. Use 36px below the hero and between sections on mobile. From the medium breakpoint, use 48px below the hero and 56px between sections.
- Show a single latest-post feed with category, location and sort controls. Prefer compact horizontal rows on desktop and stacked cards on mobile.
- No oversized promotional panels, duplicate navigation, follower counts, engagement counters or distracting animation.
- Community card is optional and secondary to discovery.

- “From around Sikkim” follows featured posts, links to @olesikkim, and embeds up to three recent posts from that account when its Instagram Login token is configured. See the README for feed setup.

### Status category pages

- Category feeds open directly into the update list or empty state. Event and offer detail pages show expiry.
- Below 640px, show full-width artwork on all three category heroes and keep the headings available to screen readers. Use Safety Mascot Reporting Road Hazard for Road Updates and Neon Sikkim Festival Events for Events at this width. Show the headings and intros visually from 640px.

- `/road-updates`, `/local-offers`, and `/events` share one feed and card system; only the banner, intro, optional note, and category content change.
- Each category page opens with a full-width illustrated hero on the white page canvas directly below the header. Below 640px, fit the complete artwork at its native aspect ratio with 12px of space above and below it. From 640px, keep the heading and intro on the left and the illustration on the right. Use a 176px minimum height from 640px, 320px from 768px, and 500px on desktop. Let the hero grow when copy wraps.
- Road Updates shows the latest community reports without subcategory filters for now. Offers and Events show no invented subcategories in v1.
- Category feeds use compact list rows separated by thin dividers. Put the bold title, place, and relative posting time at left and the rounded cover thumbnail at right. Keep thumbnail sample labels available to screen readers and show them visually on detail images. Text-only rows use the full width, and failed images retain the thumbnail footprint. Full descriptions belong on the detail page.
- Road Update detail uses one reading column with a Road Updates back link, title, optional gallery, body, and optional outbound source link. Event and offer detail retain their metadata, with event date and venue when supplied. Expired or removed updates show a 404 unavailable state with a back link.
- Category pages carry unique titles, descriptions, canonical URLs, breadcrumbs, and JSON-LD. Expired posts are removed from feeds and search.

### Events dark theme

- Scope the midnight theme to the Events feed and visible event detail pages, including the shared header on those routes. The default public theme remains white.
- Use midnight `#0D0B17`, charcoal navigation `#151220`, secondary surfaces `#1C1829`, white text `#F8F7FC`, muted text `#A8A5B5`, and dividers `#2D263D`. Use purple `#A855F7` and pink `#E879F9` for small accents. Retain the original orange OLE Sikkim brand artwork.
- Blend the full-width festival illustration into the page with a bottom fade. Keep the event list compact with white titles, muted location and time, purple pins, and optional right-aligned thumbnails. Event detail keeps the existing gallery, event information, and outbound source link.

### Traveller homepage
- Same shell and search system; prioritise stays, transport, food, places and experiences where available.
- Use relevant filters and post-specific pricing units. Do not imply booking functionality until implemented.

### Listing and search
- Below 640px, overlay the search heading and field on the subdued detective artwork. From 640px, place the artwork to the left of the search content.
- One search box across kinds. Show result count only when available, selected filters, clear filters and sort controls.
- Default feed sort: newest; default search sort: relevance, with newest as an alternative.
- Show only active, non-expired posts in public discovery.
- Use category-specific filters only when relevant; preserve search and filters in the URL.
- Provide loading, no results, error and retry states.

### Post cards and detail pages
- Shared card shell: title, kind, location, price with unit when applicable, image if supplied, timestamp and save action.
- Render kind-specific fields from the post schema: rental BHK/deposit, job salary/shift, stay rooms/guests, etc.
- Do not force images for text-only posts. Use genuine listing photos when supplied; category illustrations are placeholders, not evidence of actual properties.
- Detail pages share one layout and show the facts supplied for each kind. A cover photo sits above the content on mobile and beside it on desktop. Text-only posts open directly with the title. The price and contact panel follows the content on mobile and sits below the title and location on desktop. Fixture posts show a disabled Contact unavailable action until the server reveal is wired.

### Create post and authentication
- Choose kind, then render common fields and kind-specific fields. Keep basic posting free.
- Use visible labels, inline validation, image upload progress and clear submission feedback. Prevent duplicate submissions.
- Allow public browsing and searching without login. Require authentication for publishing and account-specific actions.
- My posts: edit, close, renew and view status; saved posts are separate.

## 14. Brand assets

- Use `public/brand/ole-sikkim.svg` for the visible OLE SIKKIM wordmark. Keep the brand name in text for page metadata and accessible labels.

- Official mascot: rounded orange dome, two floating rays at upper right, dark oval eyes with white highlights, curved smile and two rounded hands. Preserve the supplied artwork rather than regenerating a different character.
- Use illustrated mountain outlines, subtle contour patterns and layered cream/peach hills for branded backgrounds. No photographic mountain hero backgrounds.
- Use soft clay-like category illustrations sparingly. Keep functional UI icons simple and consistent.
- The local homepage category shortcuts use transparent crops from `public/brand/ole-sikkim-icon-sheet.png`. The display assets live in `public/brand/categories/` and use the visible shortcut labels for accessible names.
- The local homepage main area uses the white surface token.
- The shortcut illustrations use 40px on mobile, 52px from the small breakpoint, and 60px from the large breakpoint. They lift and scale slightly on hover or keyboard focus when reduced motion is off.
- Keep decorative assets separate from HTML text and controls; use responsive sizing and decorative alt treatment.
- The existing guideline uses `#F05B0F` for UI actions; the earlier mascot identity uses `#E93D0D`. Retain both roles pending final palette approval. Test contrast for white text on orange and darken action surfaces where required to meet WCAG AA.

## 15. Implementation stack and rules

- Next.js + Tailwind CSS v4 for the public interface; shadcn/ui for owned, themeable components; use its accessible primitives consistently.
- Lucide React for functional icons; Nunito Sans for typography.
- React Hook Form and Zod for posting forms; Sonner for transient notifications; Vaul for mobile drawers if needed. Motion is optional, not a default dependency.
- Map the color, spacing and radius tokens above to CSS custom properties and Tailwind theme tokens. Avoid arbitrary per-page colors and inconsistent radii.
- Build shared components: AppHeader, ExperienceSwitch, SearchBar, CategoryFilter, PostCard, PostFeed, FilterPanel, PostDetail, DynamicPostForm, EmptyState and CommunityCard.
- Keep data fetching and post-kind configuration separate from visual components. Do not hardcode example listings, counts, ratings or verification claims into production.
- Prefer semantic HTML, server rendering where appropriate, and client components only for interactive behavior.
- Before adding a component or dependency, check whether the existing design system already solves the need.

## Design principle

**A warm, consistent interface that makes local discovery feel simple and welcoming.**

Search results use a single column of horizontal, borderless, shadow-free cards at every viewport width. Category chips scroll horizontally on mobile. Category, query and sort are shareable in the URL.

Marketplace listing details use an unframed 4:3 gallery above the summary on mobile and a 55/45 photo and text split on desktop. Price precedes key details, description, and host attribution. The contact action stays in a fixed bottom bar with safe-area clearance. Only multi-photo galleries show thumbnails and a counter.
