# Edge Biogene website (Next.js 14, App Router, static export)

## Run
```
npm install
npm run dev        # http://localhost:3000
npm run build      # creates ./out  (static HTML for all 19 pages + sitemap.xml + robots.txt + 404.html)
```
Node 18.17 or newer is required.

## Where things are
- `content/html/<page>.html`  – page content (edit text here). `home.html` is the home page.
- `content/pages.json`        – title, meta description, JSON-LD schema and sitemap priority of each page.
- `components/`               – Header, Footer, QuoteProvider (quote list drawer), RfqForm (contact form), Enhancer (animations, filters).
- `lib/site.js`               – phone, e-mail, address, domain (`SITE`), menu and categories.
- `app/globals.css`           – all styles.
- `public/images/`            – logo, favicon, category photos. **Put your product photos here** (swab.jpg, syr.jpg, hepa.jpg ...).

## Deploy on Cloudflare (Workers / Pages)
Build command: `npm run build`   Output directory: `out`
(If you use Workers + `wrangler`: `npx wrangler deploy` – `wrangler.jsonc` already points to `./out`.)

## Domain
`SITE` in `lib/site.js` is `https://edgebiogene.com` (placeholder from the SEO guide). Change it to your real domain before launch;
canonical URLs, sitemap and schema use it. Also update the `https://edgebiogene.com` text inside `content/pages.json` (JSON-LD).

## Not included
The quotation form opens WhatsApp / e-mail. Saving requests on a server or accepting file uploads needs a backend (for example a Cloudflare Worker).
