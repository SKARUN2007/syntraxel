#!/usr/bin/env node
/**
 * Syntraxel SEO Page & Sitemap Generator
 * Generates 150 dedicated crawlable /tools/<id>.html pages + full 156-URL sitemap.xml.
 * Usage: node scripts/generate-seo-pages.mjs [baseUrl]
 */
import fs from "fs";
import path from "path";
import vm from "vm";
import { ARTICLES } from "./generate-blog.mjs";
import { COMPARISONS } from "./generate-compare.mjs";

const ROOT = "/Users/skarunamuthan/GP-3";
const TOOLS_DIR = path.join(ROOT, "tools");
const BASE_URL = (process.argv[2] || "https://syntraxel.vercel.app").replace(/\/+$/, "");
const TODAY = new Date().toISOString().slice(0, 10);

const esc = (s) =>
  String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Extract all 150 tools cleanly by evaluating the tool modules in a minimal sandbox
function loadAllTools() {
  const ctx = {
    window: { EXTRA_TOOLS: [], SITE_CONFIG: { siteName: "Syntraxel" } },
    document: { addEventListener: () => {} },
    localStorage: { getItem: () => null, setItem: () => {} },
    console
  };
  ctx.globalThis = ctx;
  vm.createContext(ctx);

  // Extract core 8 tools from app.js by running up to TOOLS declaration
  const appSrc = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
  const coreMatches = [...appSrc.matchAll(/\{\s*id:\s*"([^"]+)",\s*icon:\s*"[^"]*",\s*name:\s*"([^"]+)",\s*desc:\s*"([^"]+)",\s*keywords:\s*"([^"]+)"/g)];
  const coreCat = {
    json: "Data & JSON", jwt: "Security & Crypto", regex: "Web & Code", base64: "Web & Code",
    diff: "Web & Code", hash: "Security & Crypto", cron: "Networking & Linux", timestamp: "Networking & Linux"
  };
  const tools = coreMatches.map((m) => ({
    id: m[1], name: m[2], desc: m[3], keywords: m[4], category: coreCat[m[1]] || "Web & Code"
  }));

  const packs = [
    "js/tools-extra.js", "js/tools-pro.js", "js/tools-creative.js",
    "js/tools-pack-1.js", "js/tools-pack-2.js", "js/tools-studio.js",
    "js/tools-visuals.js", "js/tools-everyday.js", "js/tools-compiler.js",
    "js/tools-labs.js", "js/tools-wow.js", "js/tools-pack-3.js"
  ];
  for (const p of packs) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, p), "utf8"), ctx, { filename: p });
  }
  const extraCat = {
    subnet: "Networking & Linux", chmod: "Networking & Linux", markdown: "Web & Code",
    color: "Web & Code", sql: "Data & JSON", csv: "Data & JSON"
  };
  for (const t of ctx.window.EXTRA_TOOLS) {
    tools.push({
      id: t.id,
      name: t.name,
      desc: t.desc,
      keywords: t.keywords || "",
      category: t.category || extraCat[t.id] || "Utilities"
    });
  }
  return tools;
}

function buildToolPage(tool, totalCount) {
  const url = `${BASE_URL}/tools/${tool.id}.html`;
  const title = `${tool.name} — Free Online Tool | Syntraxel`;
  const desc = `${tool.desc} Free, fast, no sign-up required — runs directly in your browser on Syntraxel.`;
  const faqs = [
    {
      q: `Is the ${tool.name} tool on Syntraxel completely free?`,
      a: `Yes, ${tool.name} is 100% free to use with no logins, no watermarks, and no usage limits.`
    },
    {
      q: `Is my data private when using ${tool.name}?`,
      a: `Yes. Syntraxel processes your inputs directly inside your web browser using native Web APIs so your data stays on your device.`
    },
    {
      q: `Can I use ${tool.name} on mobile or offline?`,
      a: `Yes. Syntraxel is mobile-responsive and installable as a Progressive Web App (PWA) for fast access anytime.`
    }
  ];

  const ldJson = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `${tool.name} — Syntraxel`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      url,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      description: desc
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    }
  ]);

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}" />
  <meta name="keywords" content="${esc(tool.keywords)}, ${esc(tool.name.toLowerCase())}, free online tool, syntraxel" />
  <link rel="canonical" href="${esc(url)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(desc)}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${esc(url)}" />
  <meta property="og:image" content="${BASE_URL}/syntraxel-cover-1200x400.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(desc)}" />
  <meta name="twitter:image" content="${BASE_URL}/syntraxel-cover-1200x400.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
  <link rel="manifest" href="../manifest.json" />
  <meta name="theme-color" content="#f4f7fb" />
  <link rel="stylesheet" href="../styles.css" />
  <script type="application/ld+json">${ldJson}</script>
  <script>window.INITIAL_TOOL_ID = ${JSON.stringify(tool.id)};</script>
  <script src="../config.js"></script>
</head>
<body>
  <header class="site-header">
    <div class="header-inner">
      <a href="../index.html#home" class="brand">
        <span class="brand-icon"><img src="../favicon.svg" alt="Syntraxel" /></span>
        <span data-site-name>Syntraxel</span>
      </a>
      <nav class="top-nav" aria-label="Main navigation">
        <a href="../index.html#home" class="active">Tools</a>
        <a href="../blog/index.html">Blog</a>
        <a href="../templates/index.html">Templates</a>
        <a href="../interview/index.html">Interview</a>
        <a href="../daily/index.html">Daily</a>
        <a href="../resources/index.html">Resources</a>
      </nav>
      <div class="header-actions">
        <button id="openSearchBtn" class="search-trigger" type="button" aria-label="Quick switch tool" title="Quick switch (⌘K)">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          <span class="kbd">⌘K</span>
        </button>
        <button id="openShortcutsBtn" class="icon-btn" type="button" aria-label="Keyboard shortcuts" title="Keyboard shortcuts (?)">?</button>
        <button id="themeToggleBtn" class="icon-btn" type="button" aria-label="Toggle color theme" title="Switch to dark mode">🌙</button>
        <a data-support-link href="https://buymeacoffee.com/syntraxel" target="_blank" rel="noopener noreferrer" class="coffee-btn">
          <span>☕</span>
          <span data-support-label>Buy me a coffee</span>
        </a>
      </div>
    </div>
  </header>

  <div class="app-shell">
    <aside class="sidebar" aria-label="Tools navigation">
      <div class="sidebar-search-wrap">
        <input id="sidebarSearch" class="sidebar-search" type="search" placeholder="Filter ${totalCount} tools..." aria-label="Filter tools" />
      </div>
      <div class="sidebar-label">Navigation</div>
      <nav id="toolNav" class="tool-nav"></nav>
    </aside>

    <main class="main-content">
      <div class="ad-slot-wrapper" data-ad-slot="topBanner" aria-label="Advertisement"></div>

      <section id="toolWorkspace" class="tool-panel" aria-live="polite">
        <div class="tool-header">
          <div>
            <h1 class="tool-title">${esc(tool.name)}</h1>
            <p class="tool-desc">${esc(tool.desc)}</p>
          </div>
        </div>
        <p style="color:var(--text-muted)">Loading ${esc(tool.name)}...</p>
      </section>

      <div class="support-banner">
        <div>
          <strong>Saved you a few minutes?</strong>
          <span>Keep <span data-site-name>Syntraxel</span> 100% free, fast, and login-free forever.</span>
        </div>
        <a data-support-link href="https://buymeacoffee.com/syntraxel" target="_blank" rel="noopener noreferrer" class="coffee-btn">
          <span>☕</span>
          <span data-support-label>Buy me a coffee</span>
        </a>
      </div>

      <div class="ad-slot-wrapper" data-ad-slot="inContent" aria-label="Advertisement"></div>

      <article id="toolGuide" class="guide-section">
        <h2>About ${esc(tool.name)}</h2>
        <p>${esc(desc)}</p>
        <h3>Frequently Asked Questions</h3>
        <ul>
          ${faqs.map((f) => `<li><strong>${esc(f.q)}</strong> ${esc(f.a)}</li>`).join("\n          ")}
        </ul>
      </article>

      <div class="ad-slot-wrapper" data-ad-slot="footerBanner" aria-label="Advertisement"></div>
    </main>
  </div>

  <footer class="site-footer">
    <div class="footer-inner">
      <div><strong><span data-site-name>Syntraxel</span></strong> — ${totalCount} free browser tools for developers, students &amp; creators.</div>
      <div class="footer-links">
        <a href="../index.html">All Tools</a>
        <a href="../blog/index.html">Blog</a>
        <a href="../templates/index.html">Templates</a>
        <a href="../interview/index.html">Interview</a>
        <a href="../shortcuts/index.html">Shortcuts</a>
        <a href="../glossary/index.html">Glossary</a>
        <a href="../daily/index.html">Daily</a>
        <a href="../resources/index.html">Resources</a>
        <a href="../privacy.html">Privacy</a>
        <a href="../contact.html">Contact</a>
        <a data-support-link href="https://buymeacoffee.com/syntraxel" target="_blank" rel="noopener noreferrer">☕ Support</a>
      </div>
    </div>
  </footer>

  <div id="searchModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Switch tool">
    <div class="modal-box">
      <input id="modalSearchInput" class="modal-input" type="text" placeholder="Type a tool name (e.g. json, emi, resume, compiler, qr)..." autocomplete="off" />
      <div id="modalToolList" class="modal-list"></div>
    </div>
  </div>

  <div id="shortcutsModal" class="modal-backdrop" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts">
    <div class="modal-box" style="padding:1.25rem">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.85rem">
        <strong>Keyboard Shortcuts</strong>
        <button id="closeShortcutsBtn" class="btn btn-sm" type="button">Esc</button>
      </div>
      <div class="kv-list">
        <div class="kv-row" style="grid-template-columns:100px 1fr"><span class="kbd">⌘K / Ctrl+K</span><span style="font-size:0.86rem;color:var(--text-muted)">Open quick tool switcher</span></div>
        <div class="kv-row" style="grid-template-columns:100px 1fr"><span class="kbd">/</span><span style="font-size:0.86rem;color:var(--text-muted)">Focus sidebar tool filter</span></div>
        <div class="kv-row" style="grid-template-columns:100px 1fr"><span class="kbd">?</span><span style="font-size:0.86rem;color:var(--text-muted)">Toggle shortcuts help</span></div>
        <div class="kv-row" style="grid-template-columns:100px 1fr"><span class="kbd">Esc</span><span style="font-size:0.86rem;color:var(--text-muted)">Close modal / exit Focus Mode</span></div>
      </div>
    </div>
  </div>

  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <script src="../js/site.js"></script>
  <script src="../js/icons.js"></script>
  <script src="../js/tools-extra.js"></script>
  <script src="../js/tools-pro.js"></script>
  <script src="../js/tools-creative.js"></script>
  <script src="../js/tools-pack-1.js"></script>
  <script src="../js/tools-pack-2.js"></script>
  <script src="../js/tools-studio.js"></script>
  <script src="../js/tools-visuals.js"></script>
  <script src="../js/tools-everyday.js"></script>
  <script src="../js/tools-compiler.js"></script>
  <script src="../js/tools-labs.js"></script>
  <script src="../js/tools-wow.js"></script>
  <script src="../js/tools-pack-3.js"></script>
  <script src="../js/app.js"></script>
  <script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;
}

fs.mkdirSync(TOOLS_DIR, { recursive: true });
const tools = loadAllTools();

for (const tool of tools) {
  fs.writeFileSync(path.join(TOOLS_DIR, `${tool.id}.html`), buildToolPage(tool, tools.length), "utf8");
}

// Build complete sitemap.xml with all core pages + 10 hubs + 12 blog + 9 compare + 150 tool pages
const staticUrls = [
  ["/", "1.0"],
  ["/blog/index.html", "0.95"],
  ["/simulators/index.html", "0.95"],
  ["/compare/index.html", "0.95"],
  ["/projects/index.html", "0.95"],
  ["/templates/index.html", "0.95"],
  ["/interview/index.html", "0.95"],
  ["/shortcuts/index.html", "0.9"],
  ["/glossary/index.html", "0.9"],
  ["/daily/index.html", "0.9"],
  ["/resources/index.html", "0.9"],
  ["/guides.html", "0.85"],
  ["/about.html", "0.6"],
  ["/privacy.html", "0.5"],
  ["/terms.html", "0.5"],
  ["/contact.html", "0.5"]
];

const sitemapEntries = [
  ...staticUrls.map(([p, prio]) => `  <url><loc>${BASE_URL}${p}</loc><lastmod>${TODAY}</lastmod><priority>${prio}</priority></url>`),
  ...ARTICLES.map((a) => `  <url><loc>${BASE_URL}/blog/${a.slug}.html</loc><lastmod>${TODAY}</lastmod><priority>0.85</priority></url>`),
  ...COMPARISONS.map((c) => `  <url><loc>${BASE_URL}/compare/${c.slug}.html</loc><lastmod>${TODAY}</lastmod><priority>0.85</priority></url>`),
  ...tools.map((t) => `  <url><loc>${BASE_URL}/tools/${t.id}.html</loc><lastmod>${TODAY}</lastmod><priority>0.8</priority></url>`)
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");
console.log(`Generated ${tools.length} SEO tool pages in /tools/ and ${sitemapEntries.length}-URL sitemap.xml for ${BASE_URL}`);
