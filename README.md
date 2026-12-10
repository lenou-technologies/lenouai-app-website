# app.lenouai.com

The LeNouAI app website: Home, About and Guide. Moved here from lenouai.com on 10/12/2026, when lenouai.com became the LeNou Technologies company site (repo `lenou-technologies/lenouai-website`).

- Support, Contact, Privacy Policy and Terms stay on **lenouai.com** (the App Store, Google Play and Twilio point there). This site links to them, and its `/support`, `/contact`, `/privacy` and `/terms` pages send the browser there (`src/pages/moved.tsx`, `redirect` in `src/config/page-meta.json`).
- React + Vite, prerendered to plain HTML (`scripts/finalize-static.mjs`), so every page works without JavaScript and search engines can read it.
- No database, no secrets, no sign-in, no trackers.
- Every push to `main` builds the site and publishes it on **GitHub Pages** (`.github/workflows/deploy.yml`). The custom domain is `app.lenouai.com` (`public/CNAME`); DNS stays at Porkbun (a CNAME record `app` → `lenou-technologies.github.io`).
- Page titles: `src/config/page-meta.json`. Guide text: `src/data/lenouai-guide-content.json`.

Local: `npm install`, then `npm run dev` (or `npm run build` → `dist/public`).
