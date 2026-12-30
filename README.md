# Syntraxel — Free, Privacy-First Developer Toolkit

A zero-dependency, 100% client-side developer utility website built for **free-forever static hosting**, **Buy Me a Coffee / Ko-fi** support, and **Google AdSense** monetization.

## Included Tools (100% Client-Side)
1. **JSON Formatter & Validator** — Beautify (2/4 spaces or tabs), minify, validate syntax, and count keys/bytes.
2. **JWT Decoder & Inspector** — Decode Header & Payload claims locally and check `exp`/`iat` timestamps.
3. **Regex Tester** — Real-time match highlighting, capture groups, flags, and presets (Email, URL, IPv4, ISO Date).
4. **Base64, URL & HTML Encoder/Decoder** — Full UTF-8 safe encoding/decoding with one-click swap.
5. **Diff Checker** — Line-by-line LCS diff viewer with `+added` / `-removed` counts.
6. **Hash & UUID Generator** — Web Crypto API SHA-1/256/384/512 hashing, bulk UUID v4, and 256-bit random keys.
7. **Cron Expression Parser** — Plain-English explanation and next 5 local execution times.
8. **Unix Timestamp & Number Base Converter** — Epoch ↔ ISO/UTC/Local + Binary/Octal/Decimal/Hex converter.
9. **IPv4 / CIDR Subnet Calculator** — Network ID, broadcast, usable host range, netmask, and binary view.
10. **Linux `chmod` Permissions Calculator** — Interactive checkboxes synced with octal (`755`) and symbolic (`rwxr-xr-x`) permissions.
11. **Markdown Live Preview & HTML Export** — Side-by-side Markdown editor with live rendered preview and HTML copy.
12. **Color Converter & WCAG Contrast Checker** — HEX ↔ RGB ↔ HSL converter with WCAG 2.1 AA/AAA contrast badges.
13. **SQL Formatter & Minifier** — Clean clause indentation and keyword uppercasing, or single-line minification.
14. **JSON ↔ CSV Converter** — Convert JSON arrays to downloadable CSV and parse CSV back into JSON.

---

## Step 1: Customize Your Details (`config.js`)
Open `config.js` and update:
- `siteName` — Your brand name
- `siteUrl` — Your deployed URL (also update `robots.txt` and `sitemap.xml`)
- `contactEmail` — Your email address
- `buyMeACoffeeUsername` — Your username from [buymeacoffee.com](https://buymeacoffee.com) (or switch `supportPlatform` to `"kofi"` and set `kofiUsername`)

---

## Step 2: Host for Free Forever (Pick Any One)

### Option A: GitHub Pages (100% Free)
1. Create a public repository on GitHub and push this folder.
2. Go to **Repository Settings → Pages → Source: Deploy from a branch (`main` / `/root`)**.
3. Your site goes live at `https://<your-username>.github.io/<repo-name>/`.

### Option B: Cloudflare Pages (100% Free, Unlimited Bandwidth)
1. Push this folder to GitHub (or drag-and-drop via Cloudflare Dashboard).
2. In **Cloudflare Pages**, create a project with **Build command: (empty)** and **Build output directory: `.`**.

### Option C: Vercel or Netlify (100% Free Hobby Tier)
- Drag and drop the folder into [app.netlify.com/drop](https://app.netlify.com/drop), or run `npx vercel` inside this folder.

---

## Step 3: Enable Google AdSense
> **Note:** Google AdSense usually requires a custom top-level domain (e.g., `.com`, `.dev`, `.org`) rather than a free `.github.io` or `.pages.dev` subdomain. Buy Me a Coffee works immediately on free subdomains.

1. Connect your custom domain to GitHub Pages / Cloudflare Pages / Vercel.
2. Update `robots.txt`, `sitemap.xml`, and `config.js` with your real domain.
3. Submit your site to [Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml`.
4. Apply at [Google AdSense](https://www.google.com/adsense/start/).
5. Once approved:
   - Replace `pub-0000000000000000` in `ads.txt` with your Publisher ID.
   - Paste your `adsensePublisherId` (`ca-pub-...`) and ad unit `adSlots` in `config.js`.
   - Ad slots (`topBanner`, `inContent`, `footerBanner`) will activate automatically.

---

## Run Locally
```bash
python3 -m http.server 8080
```
Then open `http://localhost:8080` in your browser.
