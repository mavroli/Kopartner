# KoPartner.rent — Production-ready marketing frontend

A responsive React + Vite website for KoPartner, configured for Cloudflare Workers static assets.

## Included
- Responsive marketing homepage
- Service catalogue with category filters and live search
- Partner earning information with earnings disclaimer
- Premium membership feature overview
- City selector and city cards
- FAQ accordion
- Links to the KoPartner Android app and official support email/phone
- SEO title, description and Open Graph metadata
- Cloudflare Workers static asset configuration

## Local development
Requires Node.js 20.19+ or a current supported Node LTS.

```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```
Output: `dist/`

## Deploy to Cloudflare Workers
```bash
npx wrangler login
npm run deploy
```

Or connect this repository to Cloudflare Workers Builds:
- Build command: `npm run build`
- Build output directory: `dist`

## Important production integration notes
This is the production marketing frontend. It does not pretend to provide private account, partner profile database, real-time availability, booking, OTP authentication, payment processing, refunds, or admin functions. Those require the official KoPartner API/backend and payment provider credentials.

Current CTAs for app-based discovery/onboarding point to the KoPartner Android app listing. If you have web app routes or API endpoints, connect them in `src/App.jsx`.

Before publishing:
1. Verify the displayed platform metrics (1,000+ companions, 25+ cities, 4.8/5) and update/remove them if no longer accurate.
2. Verify service availability by city and all membership benefits/fees.
3. Add official Privacy Policy, Terms, Cancellation/Refund, Safety and Contact pages/URLs.
4. Add official Play Store / App Store links and social links.
5. Add a verified testimonials section only when real customer reviews and consent are available.
6. Have the business/legal team review service descriptions and safety policies.

## Project layout
```text
kopartner-rent-production/
├── public/favicon.svg
├── src/App.jsx
├── src/main.jsx
├── src/styles.css
├── index.html
├── package.json
├── vite.config.js
├── wrangler.jsonc
└── README.md
```


## GitHub Pages deployment
This repository is configured for the project site path `/KoPartner/`.
1. Upload **all files and folders**, including `src/`, `public/`, and `.github/workflows/deploy.yml`.
2. In GitHub, open Settings → Pages and set Build and deployment → Source to **GitHub Actions**.
3. Push/commit to `main`. The workflow builds the React app into `dist/` and deploys that folder.
4. Open the published Pages URL shown in the workflow deployment environment.
