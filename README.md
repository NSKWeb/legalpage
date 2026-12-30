<div align="center">

<img src="docs/assets/banner.svg" width="100%" alt="LegalPage Generator — draft, preview and export twelve legal pages in your browser">

[![React 18.3.1](docs/assets/badge-react.svg)](package.json)
[![TypeScript 5.6.3](docs/assets/badge-typescript.svg)](package.json)
[![Vite 5.4.x](docs/assets/badge-vite.svg)](vite.config.ts)
[![Tailwind CSS 3.4.x](docs/assets/badge-tailwind.svg)](tailwind.config.ts)
[![All Rights Reserved](docs/assets/badge-rights.svg)](LICENSE)

**A thoughtfully designed legal-document toolkit for websites, creators and digital products.**

[Explore features](#-features) · [Document library](#-document-library) · [Architecture](#-architecture) · [Get started](#-getting-started) · [Deploy](#-deployment) · [License](#-license)

</div>

---

## ⚖️ Overview

**LegalPage Generator** turns website information into editable legal and trust-page drafts. Choose a document, enter the details relevant to that template, preview the result in real time, and save it in the format you need.

It is a browser-based, static React application: no accounts, backend API, database, or AI service is required to generate documents. With responsive layouts and a dark-mode toggle, the interface is designed for both mobile and desktop.

| Documents | Export options | Hosting model | Theme |
| :---: | :---: | :---: | :---: |
| **12** templates | **HTML · TXT · PDF (print)** | **Static SPA** | **Light + Dark** |

> [!IMPORTANT]
> Generated pages are starting-point templates, not legal advice or a guarantee of compliance, platform approval, or accessibility. Review all clauses and customise them for your actual practices and applicable laws before publishing.

## ✨ Features

| Feature | What it does |
|---|---|
| 📚 **12-document library** | Browse legal, policy, transparency and trust documents from one place. |
| 📝 **Guided two-step workflow** | Select the document, then enter common fields and the additional details relevant to it. |
| 👁️ **Live preview** | Update the form and see the document content change before exporting. |
| 📄 **Individual HTML export** | Download a self-contained HTML document with embedded styles. |
| 🗒️ **Plain-text export** | Save the current document as a `.txt` file for editing or publishing. |
| 🖨️ **PDF via print** | Open the browser's print dialog and select **Save as PDF**. |
| 📦 **Batch HTML export** | Download all twelve generated pages in one combined HTML file. |
| 🌗 **Light and dark mode** | Switch between themes; the preference is stored locally. |
| 📱 **Responsive design** | Generate and read pages on phone, tablet, or desktop. |
| 🔒 **Client-side data handling** | Site details remain in the app's React state; document generation has no upload endpoint. |
| ♿ **Accessible interaction features** | Labelled form controls, focus indicators and reduced-motion support; not a formal accessibility certification. |
| 🌐 **Sample legal routes** | Each document can also be read directly as a sample under `/legal/:slug`. |

## 📸 Interface overview

<p align="center">
  <img src="docs/assets/interface.png" width="100%" alt="Illustrated generator interface showing the site-details form, live Privacy Policy preview and HTML, text and PDF export controls">
</p>

<p align="center"><sub>Illustrated product overview based on the implemented interface — not a live screenshot.</sub></p>

### How to use

1. Open the generator at `/#generator`.
2. Choose one of the twelve legal pages.
3. Continue to the form and enter your website-specific information.
4. Review the live preview and select **Generate page**.
5. Download HTML or text, print to PDF, or export all documents as a combined HTML file.
6. Review and adapt your exported draft before publishing it on your site.

## 📚 Document library

The following twelve templates are implemented in [`src/lib/legalContent.ts`](src/lib/legalContent.ts). Routes display sample content; your customised information is handled in the generator.

| # | Legal or trust document | Purpose | Sample route |
|---:|---|---|---|
| 01 | 🔐 **Privacy Policy** | Data collection, use, sharing and privacy choices | `/legal/privacy-policy` |
| 02 | 📜 **Terms of Service** | Rules for using the website or service | `/legal/terms-of-service` |
| 03 | 🍪 **Cookie Policy** | Cookies, tracking and consent-related information | `/legal/cookie-policy` |
| 04 | ⚠️ **Disclaimer** | Information scope and limitations | `/legal/disclaimer` |
| 05 | 💳 **Refund Policy** | Refund windows, eligibility and conditions | `/legal/refund-policy` |
| 06 | 🧾 **EULA** | Software or service licensing terms | `/legal/eula` |
| 07 | 🏢 **About Us** | Organisation description and mission | `/legal/about-us` |
| 08 | 📬 **Contact Us** | Public contact and support details | `/legal/contact-us` |
| 09 | 📢 **Advertising Disclosure** | Advertising, affiliate and sponsored-content transparency | `/legal/advertising-disclosure` |
| 10 | 🛡️ **DMCA Policy** | Copyright notices and counter-notices | `/legal/dmca` |
| 11 | ♿ **Accessibility Statement** | Accessibility commitments and feedback | `/legal/accessibility` |
| 12 | 🚫 **Do Not Sell or Share** | California-related personal-information choices | `/legal/do-not-sell` |

<details>
<summary><strong>🌍 Advertising and privacy considerations</strong></summary>

The relevant templates contain language addressing advertising, affiliate disclosure, Google AdSense, GDPR-related cookie consent, and California privacy choices. These are conditional starting points; change any wording that does not match your actual practices.

The application does **not** install a consent management platform (CMP), generate `ads.txt`, audit accessibility, enforce privacy signals, or automate legal compliance. Configure any required consent and advertising infrastructure separately. No approval by any ad network is promised.

</details>

## 🧩 Architecture

<img src="docs/assets/workflow.svg" width="100%" alt="Client-side architecture infographic: form and React state, typed template engine, shared live document view, and browser-based download and printing">

The template engine and exports run locally inside the SPA. React holds the current form data; `buildLegalDocs()` maps it into structured documents. The same `LegalDocView` component renders both the generator preview and the sample legal routes.

| Layer | Implementation | Responsibility |
|---|---|---|
| Presentation | React, Tailwind CSS, Lucide, Framer Motion | Responsive layout, form controls, theme and transitions |
| Navigation | Wouter | Landing page and individual sample document routes |
| State | React `useState` / `useMemo` | Form input, selected document and generated content |
| Document engine | `src/lib/legalContent.ts` | Typed inputs, templates, document sections and exporters |
| Renderer | `LegalDocView.tsx` | Reusable, structured document preview |
| Output | Blob, object URL, browser print APIs | Local HTML/TXT download; PDF via browser print |
| Hosting | Vite static build | Client-side routing and static assets |

**Network and privacy:** The application has no document-generation API or database. The HTML entry point does request Google Fonts, so loading the app is not entirely network-free. Form values are not sent to a server by the implemented generation flow; only the theme preference is persisted in local storage. Refreshing the page resets the generator form.

## 🛠️ Technology stack

Versions below reflect the declarations in [`package.json`](package.json), not a lockfile. A caret range can resolve to a newer compatible version.

| Technology | Declared version | Used for |
|---|---|---|
| React / React DOM | `^18.3.1` | UI and state |
| TypeScript | `5.6.3` | Typed models and components |
| Vite | `^5.4.14` | Dev server and production build |
| Tailwind CSS | `^3.4.14` | Styling and responsive layout |
| Framer Motion | `^11.13.1` | Transitions and reduced-motion support |
| Lucide React | `^0.453.0` | Interface icons |
| Wouter | `^3.3.5` | SPA routing |
| Radix UI Label | `^2.1.0` | Accessible label primitive |
| PostCSS / Autoprefixer | `^8.4.47` / `^10.4.20` | CSS build tooling |

## 🚀 Getting started

### Prerequisites

- A supported Node.js release and npm
- Git or an authorised copy of the repository

### Local development

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser. No environment variables or API keys are required.

### Available commands

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Compile the static production site into `dist/` |
| `npm run preview` | Preview the production build at port 4173 |

> [!NOTE]
> The project currently has no committed dependency lockfile or automated test script. Use the production build to check compilation, and verify your intended workflows in a browser before deploying.

## ☁️ Deployment

This is a static single-page application. Deployment configuration is provided for the following platforms.

| Platform | Configuration | Build command | Publish directory |
|---|---|---|---|
| [Vercel](https://vercel.com/) | [`vercel.json`](vercel.json) | `npm run build` | `dist` |
| [Netlify](https://www.netlify.com/) | [`netlify.toml`](netlify.toml) + [`_redirects`](public/_redirects) | `npm run build` | `dist` |
| [Cloudflare Pages](https://pages.cloudflare.com/) | [`wrangler.toml`](wrangler.toml) | `npm run build` | `dist` |
| Any static/VPS host | Configure SPA fallback to `index.html` | `npm run build` | `dist` |

For Git-based deployment, import this repository into your hosting dashboard, select **Vite/static site**, and use the settings above. Enable an SPA fallback for direct visits and reloads of `/legal/:slug`.

<details>
<summary><strong>📦 Manual build and deployment</strong></summary>

```bash
npm install
npm run build
npm run preview
```

After review, upload the contents of `dist/` to your static host. For Netlify manual deployment, use [Netlify Drop](https://app.netlify.com/drop). For a VPS, the server must return `index.html` for client-side routes that do not correspond to a static file.

No deployment is automatically performed by the documentation.

</details>

## 🗂️ Project structure

```text
legalpage/
├── docs/
│   └── assets/             # README graphics and interface illustration
├── public/
│   └── _redirects          # SPA hosting fallback
├── src/
│   ├── components/
│   │   ├── Header.tsx      # Navigation and theme toggle
│   │   ├── Footer.tsx
│   │   ├── LegalDocView.tsx # Shared document renderer
│   │   ├── Toaster.tsx
│   │   └── ui/             # Reusable UI primitives
│   ├── hooks/
│   │   └── use-toast.ts
│   ├── lib/
│   │   ├── legalContent.ts # Templates, schema and export helpers
│   │   └── utils.ts
│   ├── pages/
│   │   ├── Generator.tsx   # Two-step document generator
│   │   ├── Landing.tsx     # Homepage and template directory
│   │   └── LegalPage.tsx   # Individual sample document routes
│   ├── App.tsx             # App layout and routing
│   ├── index.css           # Theme and print styles
│   └── main.tsx
├── LICENSE
├── README.md
├── index.html
├── package.json
├── netlify.toml
├── vercel.json
├── wrangler.toml
├── postcss.config.js
├── tailwind.config.ts
└── vite.config.ts
```

### 🔎 Explore source

[Template engine](src/lib/legalContent.ts) · [Generator UI](src/pages/Generator.tsx) · [Document preview](src/components/LegalDocView.tsx) · [Application routes](src/App.tsx) · [Theme styles](src/index.css)

## 🔒 License

**Copyright © 2026 NSKWeb. All Rights Reserved.**

This version of LegalPage Generator is **source-visible, not open source**. The project's original code, documentation and assets do not carry an open-source license; reuse, modification and redistribution require prior permission, subject to applicable law, rights already granted and GitHub's public-repository terms.

Third-party dependencies keep their own licenses. Generated legal drafts are intended for use and review by the person generating them. See the full [LICENSE](LICENSE) notice for details.

For permission or project inquiries, visit [NSKWeb](https://github.com/NSKWeb). For bug reports, see the [issue tracker](https://github.com/NSKWeb/legalpage/issues).

---

<div align="center">

**LegalPage Generator** · Website legal documents, simplified.

[Back to top](#-overview) · [Repository](https://github.com/NSKWeb/legalpage) · [License](LICENSE)

<sub>© 2026 NSKWeb — All Rights Reserved.</sub>

</div>
