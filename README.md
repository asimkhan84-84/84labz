# Eighty4Labs Brand Website

Production-ready company showcase website for Eighty4Labs and its responsible AI solutions for software delivery.

The visual system uses a premium light palette: cloud canvas (`#F7F9FC`), white surfaces,
deep navy text (`#14213D`), intelligence blue (`#356AE6`), and collaboration teal (`#26A69A`).
All interface colors are exposed as semantic Tailwind tokens.

## Technology

- Next.js 14 App Router
- React 18 and TypeScript
- Tailwind CSS
- Framer Motion
- Lucide icons
- `next/font` with Manrope and Inter
- Static HTML export

## Routes

- `/` — Home
- `/platform` — AI-powered software delivery solutions
- `/about` — Company purpose, philosophy, and direction
- `/contact` — Validated contact form and inquiry information
- `/privacy` — Privacy Policy pending final legal review
- Custom static 404 page
- `/robots.txt`
- `/sitemap.xml`

## Project structure

```text
public/                   Favicons, app icons, manifest, and Open Graph assets
scripts/                  Repeatable launch-asset generation
src/
  app/                    Routes, metadata, loading, robots, and sitemap
  components/
    about/                About page
    analytics/            Disabled-by-default analytics integrations
    contact/              Contact page, form, and visual
    home/                 Home page and shared section introduction
    layout/               Navbar and footer
    platform/             Platform page
    ui/                   Shared design-system primitives
  lib/                    Site, navigation, and contact configuration
```

## Development

Requirements:

- Node.js 20 or newer
- npm

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Copy `.env.example` to `.env.local`. Only variables used by the website are documented.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production origin used by metadata, robots, and sitemap |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | For message delivery | Approved server-side contact endpoint |
| `NEXT_PUBLIC_GA_ID` | No | Enables Google Analytics when provided |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | No | Enables Plausible when provided |
| `NEXT_PUBLIC_POSTHOG_KEY` | No | Enables PostHog when provided |

Analytics integrations emit no scripts while their values are blank. Review privacy and consent requirements before enabling any provider.

## Production build and static export

```bash
npm run build
```

The deployable static website is generated in `out/`. Deploy that directory to a static host such as Cloudflare Pages, Netlify, Vercel static hosting, S3, or another CDN-backed host.

Set `NEXT_PUBLIC_SITE_URL` before the production build so canonical URLs, robots, and sitemap reference the final origin.

## Contact form integration

The form validates entirely in the browser and calls `submitContact()` in `src/lib/contact.ts`.

When `NEXT_PUBLIC_CONTACT_ENDPOINT` is blank, the form clearly reports that delivery is not configured and does not simulate success.

The configured endpoint must:

1. Accept a JSON `POST` request.
2. Validate and sanitize all fields server-side.
3. Apply appropriate rate limiting and abuse protection.
4. Forward data to the approved email service, CRM, database, serverless function, or form provider.
5. Return an HTTP success status only after the inquiry has been accepted.

Never place API secrets in `NEXT_PUBLIC_*` variables.

## Metadata and SEO

- Unique titles and descriptions per route
- Canonical URLs
- Page-specific 1200×630 Open Graph and X images
- Favicons, Apple touch icon, and Android icons
- Web manifest and theme color
- Static robots and sitemap
- Semantic headings and accessible landmarks

Launch assets can be regenerated on Windows with:

```powershell
powershell.exe -ExecutionPolicy Bypass -File scripts/generate-logo-variants.ps1
powershell.exe -ExecutionPolicy Bypass -File scripts/generate-launch-assets.ps1
```

The first script preserves the approved logo geometry while generating primary, white,
monochrome navy, and symbol-only color variants. The second rebuilds favicons, app icons,
and all 1200×630 Open Graph images in the light visual system.

## Analytics

`src/components/analytics/Analytics.tsx` supports:

- Google Analytics
- Plausible
- PostHog

Each integration is build-time configurable and disabled by default. If more than one provider is configured, each configured provider loads.

## Deployment checklist

Complete every item in [LAUNCH_CHECKLIST.md](./LAUNCH_CHECKLIST.md), with particular attention to:

- Contact delivery
- Legal review
- Consent requirements
- Final domain configuration
- Browser and mobile QA
- Lighthouse verification on the deployed origin
