# ⚖️ Legal Page Generator

A free, standalone tool that generates the 12 legal & trust pages every website
needs — from one simple form:

1. Privacy Policy *(with Google AdSense + personalised-ads disclosure)*
2. Terms of Service
3. Cookie Policy *(consent, CMP/TCF, GPC)*
4. Disclaimer
5. Refund Policy
6. EULA
7. About Us
8. Contact Us
9. Advertising Disclosure *(AdSense, affiliate transparency, opt-outs)*
10. DMCA Policy *(takedown + counter-notice process)*
11. Accessibility Statement *(WCAG)*
12. Do Not Sell or Share *(CCPA/CPRA opt-out)*

Plus an **ads.txt generator** — paste your `pub-…` publisher ID and download a
valid `ads.txt` for your domain root.

Fill in your site details, preview each page live, then export as **HTML**,
plain **text**, or **PDF** (via print). Everything runs in the browser —
nothing you type is uploaded anywhere.

> Templates are a convenient starting point, **not legal advice**. Review and
> adapt them to your jurisdiction before publishing.

## Google AdSense & monetisation checklist

For AdSense (and most ad networks) approval, publish at least: **Privacy
Policy, Terms, Cookie Policy, Advertising Disclosure, About, Contact** — then:

1. Upload your generated `ads.txt` to your domain root (`yourdomain.com/ads.txt`)
   and verify it in AdSense → Sites.
2. Add a **Google-certified CMP** (e.g. Google Funding Choices) before serving
   personalised ads in the EEA/UK; honour Global Privacy Control signals for
   California opt-outs.
3. Keep ads clearly separated from content/buttons (AdSense policy), no
   accidental clicks, and avoid ads on error/blank pages.
4. Never click your own ads or ask others to — instant ban risk.

The same 12 pages suit other monetisation platforms (affiliate programs,
sponsored posts, Patreon/Ko-fi links) — the Advertising Disclosure covers
affiliate transparency.

## Tech stack

React · TypeScript · Vite · Tailwind CSS · Framer Motion · Lucide

## Run locally

```bash
npm install
npm run dev     # http://localhost:5173
```

## Deploy (Vercel / Netlify / Cloudflare Pages)

All three are configured in this repo — pick any, or all three:

| Platform | Config file | Build command | Output dir |
|---|---|---|---|
| **Vercel** | `vercel.json` | `npm run build` | `dist` |
| **Netlify** | `netlify.toml` + `public/_redirects` | `npm run build` | `dist` |
| **Cloudflare Pages** | `wrangler.toml` | `npm run build` | `dist` |

**Quickest path (any platform):** push this folder as its own GitHub repo →
import it → deploy. SPA routing (`/legal/privacy-policy` etc.) is handled by
each config above.

Manual alternatives:

- **Vercel Drop:** drag the project ZIP into [vercel.com/new/drop](https://vercel.com/new/drop)
- **Netlify Drop:** drag the built `dist` folder into [app.netlify.com/drop](https://app.netlify.com/drop)
- **Cloudflare Pages:** `npx wrangler pages deploy dist` — or connect the repo
  in Workers & Pages → Create → Pages → Connect to Git

## Project structure

```
src/
  lib/legalContent.ts   # templates + HTML/text exporters
  pages/
    Generator.tsx       # "/" — the form + live preview + export
    LegalPage.tsx       # "/legal/:slug" — public readable pages
    Landing.tsx         # hero + feature sections
  components/           # Header, Footer, LegalDocView, ui/*
```
