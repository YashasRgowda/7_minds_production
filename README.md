# 7minds Production website

Luxury wedding photography & films site for 7minds Production, Bengaluru.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · Tailwind CSS 4 · TypeScript

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
npm run lint
```

## Where things live

| Path | What |
| --- | --- |
| `src/lib/content.ts` | **All copy**: contact details, services, gallery, reviews, FAQ. Edit text here. |
| `src/lib/images.ts` | Index of every photo (static imports → automatic sizes + blur placeholders). |
| `src/assets/img/` | The photos (WebP). Add a file here, then add it to `images.ts`. |
| `src/app/globals.css` | Tailwind theme: colours, fonts, breakpoints, animations. |
| `src/app/layout.tsx` | Fonts (next/font), SEO metadata, LocalBusiness JSON-LD. |
| `src/components/` | One component per section; interactive ones are client components. |
| `static-v1/` | The original plain HTML/CSS/JS version, kept for reference. |

## Pending from the client

- Portrait of Sachin → `src/assets/img/founder.webp`, then swap the placeholder in `About` (`src/components/sections.tsx`)
- Wedding film links for the Cinematic Films section
- Confirm the WhatsApp number and FAQ wording; logo file if one exists

## Deploy

Vercel is the simplest option: import the repo and it builds with no extra settings. Point `7mindsproduction.com` at it. Update `site.url` in `src/lib/content.ts` if the domain changes.
