# TWENTY-FOURTH

An editorial streetwear storefront concept recreated from the supplied desktop screenshots and screen recording.

## Stack
- Next.js 15 / React 19 / TypeScript
- Tailwind CSS 4 with custom editorial CSS
- Lucide icons
- Framer Motion dependency reserved for future motion work

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Included experience
- Responsive editorial landing page and hero campaign
- Anchor navigation: Home, Shop, Lookbook, Esports and Journal
- Product category filters, quick-view modal and interactive bag counter
- Brand manifesto, lookbook, esports/community and journal sections
- Newsletter interaction and responsive mobile navigation

## Reference package
The supplied ZIP contains:
- `01.png` through `07.png` — seven reference screenshots
- `twenty-fourth-desktop.mp4` — 132-second desktop screen recording

**Binary reference assets are not yet committed to this repository.** The screenshots have been reviewed and the MP4 was inspected as the design basis, but the GitHub file connector available for this task only accepts UTF-8 text files. It cannot transfer PNG/MP4 binary files. The original ZIP therefore remains the source-of-truth and must be uploaded through GitHub's web interface or Git LFS to include the exact originals. The screen recording is about 102 MB, which also exceeds GitHub's normal 100 MB single-file limit; use Git LFS for the original MP4. The website currently uses remote image URLs as temporary visual placeholders.

## Production ideas / next steps
See [PROJECT-IDEAS.md](./PROJECT-IDEAS.md) for the recommended roadmap.

## Before launch
Replace placeholder product names, prices and photos with approved catalogue data. Connect product pages, cart, checkout, inventory and orders to a commerce backend. Wire newsletter signup to an email provider with consent handling. Add shipping, returns, privacy and terms pages. Use licensed local campaign photography, then test accessibility, SEO and Core Web Vitals.
