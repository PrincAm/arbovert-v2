# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn dev          # Start dev server (Next.js)
yarn build        # Build static export to out/
npx serve out     # Serve the static build locally
yarn lint         # ESLint (next lint)
yarn verify       # Check the built out/ directory (run after yarn build)
```

No test framework is configured. `scripts/verify-out.mjs` checks every built page for one `<h1>`, a unique title, a canonical, valid JSON-LD, working internal links and images, a `tel:` link, and the quote form.

## Git Commit Convention

Format: `feat|bug|chore|hotfix(scope): message. TICKET` or `NOTICKET`

Examples: `feat(seo): update keywords. NOTICKET`, `fix(form): button color. DAE-123`

## Architecture

**Static-export Next.js 16 site** (`output: 'export'`) — no server runtime, no API routes. All pages pre-render to static HTML in `out/`. The site is Czech-only (`lang="cs"`), plain JavaScript (no TypeScript).

### Key Directories

- `src/app/` — App Router pages and layouts
- `src/components/` — Page section components. `ui.js` holds the shared pieces (`Container`, `SectionHeading`, `PageHero`, `QuoteButton`, `PhoneButton`, `JsonLd`, icons). `Article.js` is the two-column text layout with the sticky quote card.
- `src/data/` — Static content data files that drive all service, location and realization pages
- `src/hooks/` — Custom hooks (body scroll lock)
- `src/layouts/` — NavBar, Footer
- `src/styles/` — Global CSS with Tailwind v4 + HeroUI imports
- `backup/` — Old Pages Router code (reference only, not active)

### Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/sluzby` | Services index |
| `/sluzby/[slug]` | Service detail (7 services, slugs from `src/data/arbo.js`) |
| `/realizace` | Realizations index |
| `/realizace/[slug]` | Realization detail (slugs from `src/data/realizations.js`) |
| `/[location]` | Location landing page (`/kaceni-stromu-praha`, `/kaceni-stromu-jizni-cechy`, `/kaceni-stromu-vimperk`, slugs from `src/data/locations.js`) |
| `/o-nas` | About us |
| `/kontakt` | Contact (EmailJS form) |
| `/gdpr` | Privacy policy |

### Data-Driven Content

All service and realization content lives in `src/data/`:

- **`arbo.js`** — `serviceContent` object keyed by slug. Each entry has `title`, `description`, `longDescription`, `imageSrc`, `benefits[]`, `seoTitle`, `seoDescription`.
- **`realizations.js`** — `realizations` array. Future entries are commented out with `// --- MONTH N ---` markers, intended to be uncommented one per month for SEO freshness. The sitemap is generated at build time by `src/app/sitemap.js` from this file and `arbo.js` — no manual sitemap edits are needed.

- **`locations.js`** — `locations` object keyed by slug. One entry renders one location landing page through `src/app/[location]/page.js`. To add a town, add an entry. The footer, the homepage and the sitemap read this file.
- **`company.js`** — phone, email, IČO and both office addresses. Never hardcode these in a component.
- **`schema.js`** — JSON-LD builders. The root layout renders the organization graph (two `LocalBusiness` nodes and the `WebSite`) on every page.
- **`clients.js`** — client logos shown by `ClientLogos`. Logo files live in `public/images/clients/`.

### Server vs Client Components

All pages are Server Components. The only client components are `NavBar` (menu state), `ContactForm` (send state) and `Providers` (GTM and the cookie banner). Keep new sections server-rendered so the text is in the static HTML.

### Conversion Path

The root layout renders `ContactSection` (`id="poptavka"`) on every page and `MobileCallBar` on mobile. Every call to action is `QuoteButton` (anchor to `#poptavka`) or `PhoneButton`. Do not add a call to action that links to `/kontakt`.

### Styling

- **Tailwind CSS v4** — configured via CSS (`globals.css`) and PostCSS plugin only. No `tailwind.config.js` file exists.
- **HeroUI v3 beta** (`@heroui/react`) — UI component library.
- Brand colors (`forest-*`, `brand-lime`, `brand-teal`, `paper`) and the Manrope font are defined in the `@theme` block in `globals.css`. Primary CTA: `bg-emerald-700` on light backgrounds, `bg-brand-lime` on dark ones.
- Responsive layout uses CSS breakpoints only. Do not switch layout from JavaScript, because the server render cannot know the viewport.

### Images

- Local images in `public/images/` with `unoptimized: true` (no server for optimization).
- Cloudinary URLs used only for hero background images in `Hero.js`.

### Forms & Analytics

- Contact form uses `@emailjs/browser` (client-side, no backend). Requires `NEXT_PUBLIC_EMAILJS_*` env vars in `.env.local`.
- Google Tag Manager (`GTM-5V7DRKB`) with cookie consent via `js-cookie`.
- The GTM container fires its conversions from the page markup. The "Click Poptávka" tag needs a clicked element whose text contains `Nezávazná poptávka`. The "Send Form" tag needs a click on an element with the class `nextui-checkbox-input` followed by a click on text containing `Odeslat`. Keep both until the container is changed. `ContactForm` also pushes a `generate_lead` event to `dataLayer` after a confirmed send, which is the better trigger to move to.

### SEO Metadata

Each page uses App Router native `export const metadata` or `export async function generateMetadata()`. The `next-seo.config.js` file is a legacy artifact and is not imported anywhere.
