# Petal &amp; Pour — Website

A light-theme, editorial-style static site for a premium specialty coffee bar. A companion piece to the dark "Foundry Coffee Roasters" design — same care, different mood: airy, botanical, paper-toned rather than industrial.

## Structure
- `index.html` — all page content
- `styles.css` — all styling
- `script.js` — mobile menu + scroll-reveal animations
- `vercel.json` — static deployment config

No build step, no dependencies — plain HTML/CSS/JS.

## Deploy to Vercel

**Option A — Vercel CLI**
```bash
npm i -g vercel
cd petal-and-pour
vercel
```
Choose "no framework" / "other" when prompted. Run `vercel --prod` to push to production.

**Option B — GitHub + Vercel dashboard**
1. Push this folder to a GitHub repo.
2. vercel.com → **Add New Project** → import the repo.
3. Framework preset: **Other**. Build command: none. Output directory: `/` (root).
4. Deploy.

**Option C — Drag and drop**
Go to vercel.com/new and drag the `petal-and-pour` folder onto the page.

## Notes
- Images are hotlinked from Unsplash (free-to-use license). For production, download them into an `/images` folder and update the `src` attributes.
- Swap the placeholder address, hours, and email in the "Visit" section of `index.html`.
- Palette, type, and copy live in `styles.css` and `index.html` — no CMS.
