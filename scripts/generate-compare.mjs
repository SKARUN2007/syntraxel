#!/usr/bin/env node
/**
 * Syntraxel High-RPM "X vs Y" Comparison Hub Generator
 * Generates /compare/index.html and 9 dedicated SEO comparison pages (/compare/<slug>.html).
 * Usage: node scripts/generate-compare.mjs [baseUrl]
 */
import fs from "fs";
import path from "path";

const ROOT = "/Users/skarunamuthan/GP-3";
const CMP_DIR = path.join(ROOT, "compare");
const BASE_URL = (process.argv[2] || "https://syntraxel.vercel.app").replace(/\/+$/, "");
const TODAY = new Date().toISOString().slice(0, 10);

const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const COMPARISONS = [
  {
    slug: "rest-vs-graphql-vs-grpc",
    category: "Tech",
    title: "REST vs GraphQL vs gRPC: Complete API Comparison Guide",
    desc: "Compare REST, GraphQL, and gRPC on payload format, caching, performance, streaming, and real-world use cases to pick the right API architecture.",
    toolId: "api-tester",
    toolName: "Mini API Tester",
    rows: [
      ["Data Format", "JSON / XML", "JSON (typed schema)", "Protocol Buffers (binary)"],
      ["HTTP Caching", "Built-in (GET / ETag)", "Requires client cache", "Not native (POST-based)"],
      ["Over/Under-fetching", "Common on nested UIs", "Eliminated by design", "Strict RPC contracts"],
      ["Best For", "Public APIs & CRUD apps", "Complex frontend dashboards", "Low-latency microservices"]
    ],
    headers: ["Dimension", "REST", "GraphQL", "gRPC"],
    whenA: "Choose REST when building public APIs, simple CRUD backends, or when browser/CDN HTTP caching matters most.",
    whenB: "Choose GraphQL for rich mobile/web clients needing flexible nested data; choose gRPC for high-throughput internal microservice-to-microservice calls.",
    faqs: [{ q: "Can I use REST and GraphQL together?", a: "Yes. Many teams expose REST for webhooks/public integrations and GraphQL as a Backend-for-Frontend (BFF) layer." }]
  },
  {
    slug: "sql-vs-nosql",
    category: "Tech",
    title: "SQL vs NoSQL Databases: Schema, Scaling & When to Use Each",
    desc: "Understand the real differences between relational SQL (PostgreSQL, MySQL) and NoSQL (MongoDB, Redis, DynamoDB) for system design and interviews.",
    toolId: "sql-lab",
    toolName: "Live SQLite Sandbox",
    rows: [
      ["Data Model", "Tables with rows & foreign keys", "Documents, key-value, graph, or wide-column"],
      ["Schema", "Strict predefined schema", "Flexible / schema-less"],
      ["Transactions", "Full multi-row ACID by default", "Usually single-document atomic (eventual consistency)"],
      ["Scaling", "Vertical + read replicas", "Horizontal sharding out of the box"]
    ],
    headers: ["Dimension", "SQL (PostgreSQL / MySQL)", "NoSQL (MongoDB / DynamoDB)"],
    whenA: "Choose SQL by default for 90% of apps — especially payments, inventory, SaaS, and anything requiring complex JOINs or strict ACID consistency.",
    whenB: "Choose NoSQL for massive write throughput, caching (Redis), rapidly changing unstructured schemas, or globally distributed key-value workloads.",
    faqs: [{ q: "Does PostgreSQL support JSON like NoSQL?", a: "Yes! PostgreSQL's JSONB column type gives you fast indexed JSON documents alongside full relational SQL integrity." }]
  },
  {
    slug: "json-vs-yaml-vs-toml",
    category: "Tech",
    title: "JSON vs YAML vs TOML: Which Config Format Should You Use?",
    desc: "Compare JSON, YAML, and TOML on readability, comments, type safety, and speed for APIs, Kubernetes, GitHub Actions, and Python/Rust configs.",
    toolId: "json",
    toolName: "JSON Formatter & Validator",
    rows: [
      ["Comments Allowed?", "No (strict JSON)", "Yes (#)", "Yes (#)"],
      ["Readability", "Medium (braces & quotes)", "High (indentation-based)", "Very High (INI-like sections)"],
      ["Common Pitfall", "No trailing commas", "Whitespace / Norway problem (NO -> false)", "Verbose for deeply nested arrays"],
      ["Best For", "APIs & machine interchange", "Docker, K8s & CI/CD pipelines", "App configs (Cargo.toml, pyproject.toml)"]
    ],
    headers: ["Dimension", "JSON", "YAML", "TOML"],
    whenA: "Use JSON for API payloads and data interchange where strict parsing speed and universal language support matter.",
    whenB: "Use YAML for DevOps/Kubernetes pipelines and TOML for clean, unambiguous human-edited application config files.",
    faqs: [{ q: "Is valid JSON also valid YAML?", a: "Yes — YAML 1.2 is a strict superset of JSON, so any valid JSON file parses cleanly in a YAML 1.2 parser." }]
  },
  {
    slug: "jwt-vs-session-cookies",
    category: "Tech",
    title: "JWT vs Session Cookies: Which Authentication Is Safer?",
    desc: "Compare stateless JSON Web Tokens (JWT) and server-side Session Cookies on security, revocation, scalability, and XSS/CSRF protection.",
    toolId: "jwt",
    toolName: "JWT Decoder",
    rows: [
      ["Where State Lives", "Inside the signed token (client)", "Server memory / Redis / DB"],
      ["Instant Logout / Revoke", "Hard (needs blocklist or short TTL)", "Instant (delete session ID)"],
      ["Token Size", "Larger (200–800 bytes per request)", "Tiny (~32-byte session ID)"],
      ["Best For", "Stateless APIs, SSO & microservices", "Traditional web apps & SaaS dashboards"]
    ],
    headers: ["Dimension", "JWT (Stateless)", "Session Cookies (Stateful)"],
    whenA: "Choose Session Cookies (HttpOnly + Secure + SameSite) for standard web apps where instant logout and simple security are top priorities.",
    whenB: "Choose short-lived JWTs (with rotating refresh tokens) for mobile apps, multi-service SSO, and cross-domain APIs.",
    faqs: [{ q: "Should I store a JWT in localStorage?", a: "Prefer HttpOnly cookies over localStorage whenever possible, since any XSS script can read localStorage." }]
  },
  {
    slug: "docker-vs-virtual-machines",
    category: "Tech",
    title: "Docker Containers vs Virtual Machines (VMs) Explained",
    desc: "Compare Docker containers and Virtual Machines on boot speed, RAM overhead, kernel isolation, and cloud cost.",
    toolId: "docker-compose",
    toolName: "Docker Compose Generator",
    rows: [
      ["Architecture", "Shares host OS kernel", "Full guest OS + Hypervisor"],
      ["Startup Time", "Milliseconds to 1–2 seconds", "30 seconds to minutes"],
      ["Memory Overhead", "Megabytes", "Gigabytes per VM"],
      ["Isolation", "Process-level (namespaces/cgroups)", "Hardware-level (stronger multi-tenant isolation)"]
    ],
    headers: ["Dimension", "Docker Containers", "Virtual Machines"],
    whenA: "Choose Docker for microservices, CI/CD, fast local dev parity, and packing more apps onto cheaper cloud servers.",
    whenB: "Choose VMs when you need to run different OS kernels (e.g. Windows on Linux) or strict multi-tenant security isolation.",
    faqs: [{ q: "Can Docker run inside a Virtual Machine?", a: "Yes — in production cloud environments (AWS EC2, GCP), Docker containers almost always run inside Linux VMs." }]
  },
  {
    slug: "git-merge-vs-rebase",
    category: "Tech",
    title: "Git Merge vs Git Rebase: Visual Difference & Golden Rule",
    desc: "Learn when to use git merge vs git rebase to keep your commit history clean without breaking your teammates' branches.",
    toolId: "git-visualizer",
    toolName: "Git Branch Visualizer",
    rows: [
      ["Commit History", "Preserves branching + merge commit", "Clean, linear history"],
      ["Rewrites Commit Hashes?", "No (safe everywhere)", "Yes (creates new commit SHAs)"],
      ["Conflict Resolution", "Once in the merge commit", "Per replayed commit"],
      ["Best For", "Shared branches (main / develop)", "Updating your private feature branch"]
    ],
    headers: ["Dimension", "git merge", "git rebase"],
    whenA: "Use git merge when integrating completed pull requests into main or any shared branch.",
    whenB: "Use git rebase locally on your own private feature branch before opening a PR so reviewers see a clean, linear diff.",
    faqs: [{ q: "What is the Golden Rule of Git Rebase?", a: "Never rebase commits that have already been pushed to a public/shared branch other teammates are working on." }]
  },
  {
    slug: "sip-vs-lumpsum",
    category: "Finance",
    title: "SIP vs Lumpsum Investing: Which Gives Better Returns?",
    desc: "Compare Systematic Investment Plans (SIP) and Lumpsum investing on market timing risk, rupee cost averaging, and long-term wealth creation.",
    toolId: "sip-calc",
    toolName: "SIP & Compound Interest Calculator",
    rows: [
      ["How You Invest", "Fixed amount every month", "One large amount upfront"],
      ["Market Timing Risk", "Low (Rupee Cost Averaging)", "High if invested at a market peak"],
      ["Best Income Profile", "Salaried / students with monthly savings", "Bonus, inheritance, or idle cash"],
      ["Compounding Power", "Builds steadily over time", "Higher if markets rise immediately"]
    ],
    headers: ["Dimension", "SIP (Monthly)", "Lumpsum (One-Time)"],
    whenA: "Choose SIP when investing from monthly salary or stipend — it builds discipline and removes the stress of timing the market.",
    whenB: "Choose Lumpsum (or staggered STP over 6 months) when you already have a large idle sum ready for a 7+ year horizon.",
    faqs: [{ q: "Can I do both SIP and Lumpsum in the same mutual fund?", a: "Yes! Many investors run an automatic monthly SIP and add extra lumpsum top-ups during major market dips." }]
  },
  {
    slug: "old-vs-new-tax-regime",
    category: "Finance",
    title: "Old vs New Tax Regime (India): Which Saves You More Tax?",
    desc: "Side-by-side comparison of Old vs New Income Tax Regimes on slab rates, Section 80C/HRA deductions, and the breakeven rule for salaried employees.",
    toolId: "salary-calc",
    toolName: "CTC to In-Hand Salary Calculator",
    rows: [
      ["Tax Slab Rates", "Higher rates", "Lower, more granular slabs"],
      ["Deductions (80C, 80D, HRA)", "Fully allowed", "Mostly removed (Standard Deduction still applies)"],
      ["Paperwork & Proofs", "Must submit rent receipts & investments", "Zero proof-collection hassle"],
      ["Best For", "High HRA + Home Loan + full 80C/80D", "Freshers & employees with fewer deductions"]
    ],
    headers: ["Dimension", "Old Tax Regime", "New Tax Regime (Default)"],
    whenA: "Choose the New Tax Regime if your total eligible deductions (HRA + 80C + 80D + Home Loan interest) are below ~₹3.75–4.25 lakh.",
    whenB: "Choose the Old Tax Regime only if your combined HRA, 80C, 80D, NPS, and home loan deductions exceed the breakeven threshold.",
    faqs: [{ q: "Can salaried employees switch between Old and New regimes every year?", a: "Yes, salaried individuals without business income can choose the regime that saves more tax each financial year at filing time." }]
  },
  {
    slug: "renting-vs-buying-home",
    category: "Finance",
    title: "Renting vs Buying a Home: Financial Math & The 5% Rule",
    desc: "Compare renting vs buying a house using EMI interest, rental yield, down-payment opportunity cost, and the 5% rule.",
    toolId: "emi-calc",
    toolName: "Loan & EMI Calculator",
    rows: [
      ["Monthly Outflow", "Lower (2.5%–3.5% rental yield)", "Higher (EMI + maintenance + property tax)"],
      ["Flexibility", "Move cities/jobs easily", "High transaction costs (stamp duty/brokerage)"],
      ["Equity Building", "Invest the saved difference in SIPs", "Builds forced long-term property equity"],
      ["Best Horizon", "Staying < 5–7 years", "Staying 10+ years in the same city"]
    ],
    headers: ["Dimension", "Renting + Investing Difference", "Buying with Home Loan"],
    whenA: "Rent if you are early in your career, may switch cities within 5 years, or if EMI is more than 2× the rent of a similar home.",
    whenB: "Buy when you have a 20% down payment, an emergency fund, and plan to live in the home for 10+ years.",
    faqs: [{ q: "What is the 5% Rule for Renting vs Buying?", a: "Multiply the home's purchase price by 5% and divide by 12. If you can rent a similar home for less than that monthly number, renting is often financially cheaper." }]
  }
];

function navHeader() {
  return `<header class="site-header">
    <div class="header-inner">
      <a href="../index.html#home" class="brand">
        <span class="brand-icon"><img src="../favicon.svg" alt="Syntraxel" /></span>
        <span data-site-name>Syntraxel</span>
      </a>
      <nav class="top-nav" aria-label="Main navigation">
        <a href="../index.html#home">Tools</a>
        <a href="../blog/index.html">Blog</a>
        <a href="../simulators/index.html">Simulators</a>
        <a href="../compare/index.html" class="active">Compare</a>
        <a href="../interview/index.html">Interview</a>
        <a href="../projects/index.html">Projects</a>
      </nav>
      <div class="header-actions">
        <button id="themeToggleBtn" class="icon-btn" type="button" aria-label="Toggle color theme">🌙</button>
        <a data-support-link href="https://buymeacoffee.com/syntraxel" target="_blank" rel="noopener noreferrer" class="coffee-btn">
          <span>☕</span><span data-support-label>Buy me a coffee</span>
        </a>
      </div>
    </div>
  </header>`;
}

function siteFooter() {
  return `<footer class="site-footer">
    <div class="footer-inner">
      <div><strong><span data-site-name>Syntraxel</span></strong> — 150 free browser tools, tutorials, simulators &amp; comparisons.</div>
      <div class="footer-links">
        <a href="../index.html">All Tools</a>
        <a href="../blog/index.html">Blog</a>
        <a href="../simulators/index.html">Simulators</a>
        <a href="../compare/index.html">Compare</a>
        <a href="../projects/index.html">Projects</a>
        <a href="../templates/index.html">Templates</a>
        <a href="../interview/index.html">Interview</a>
        <a href="../daily/index.html">Daily</a>
        <a href="../privacy.html">Privacy</a>
      </div>
    </div>
  </footer>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <script src="../js/site.js"></script>`;
}

function buildComparePage(c) {
  const url = `${BASE_URL}/compare/${c.slug}.html`;
  const ld = JSON.stringify([
    { "@context": "https://schema.org", "@type": "Article", headline: c.title, description: c.desc, datePublished: TODAY, dateModified: TODAY, author: { "@type": "Organization", name: "Syntraxel" }, mainEntityOfPage: url },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }
  ]);
  const others = COMPARISONS.filter((x) => x.slug !== c.slug).slice(0, 3);

  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(c.title)} | Syntraxel</title>
  <meta name="description" content="${esc(c.desc)}" />
  <link rel="canonical" href="${esc(url)}" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../styles.css" />
  <script type="application/ld+json">${ld}</script>
  <script src="../config.js"></script>
</head>
<body>
  ${navHeader()}
  <main class="article-wrap">
    <div style="margin-bottom:1rem"><a href="index.html" class="btn btn-sm">← All Comparisons</a></div>
    <div class="ad-slot-wrapper" data-ad-slot="topBanner" style="margin-bottom:1.25rem" aria-label="Advertisement"></div>

    <article class="article-card">
      <div class="hub-card-top">
        <span class="hub-tag">${esc(c.category)} Comparison</span>
        <span class="hub-meta">Updated ${TODAY}</span>
      </div>
      <h1>${esc(c.title)}</h1>
      <p style="color:var(--text-muted);font-size:1.04rem">${esc(c.desc)}</p>

      <h2>Side-by-Side Comparison</h2>
      <div style="overflow-x:auto">
        <table>
          <thead><tr>${c.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${c.rows.map((r) => `<tr>${r.map((cell, i) => i === 0 ? `<td><strong>${esc(cell)}</strong></td>` : `<td>${esc(cell)}</td>`).join("")}</tr>`).join("\n            ")}
          </tbody>
        </table>
      </div>

      <h2>When Should You Choose Which?</h2>
      <div class="split-grid" style="margin:1rem 0">
        <div class="hub-card" style="box-shadow:none">
          <span class="hub-tag">Option A</span>
          <p style="color:var(--text)">${esc(c.whenA)}</p>
        </div>
        <div class="hub-card" style="box-shadow:none">
          <span class="hub-tag">Option B</span>
          <p style="color:var(--text)">${esc(c.whenB)}</p>
        </div>
      </div>

      <div class="ad-slot-wrapper" data-ad-slot="inContent" style="margin:1.4rem 0" aria-label="Advertisement"></div>

      <div class="tool-cta-box">
        <div>
          <strong style="display:block">Try the matching interactive tool: ${esc(c.toolName)}</strong>
          <span style="font-size:0.86rem;color:var(--text-muted)">Test and calculate directly in your browser — 100% free.</span>
        </div>
        <a href="../tools/${esc(c.toolId)}.html" class="btn btn-primary btn-sm">Launch ${esc(c.toolName)} →</a>
      </div>

      <h2>Frequently Asked Questions</h2>
      <ul>${c.faqs.map((f) => `<li><strong>${esc(f.q)}</strong> ${esc(f.a)}</li>`).join("")}</ul>
    </article>

    <section style="margin-top:2rem">
      <h2 style="font-size:1.18rem;margin-bottom:0.85rem">More Comparisons</h2>
      <div class="hub-grid" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr))">
        ${others.map((o) => `<a class="hub-card" href="${esc(o.slug)}.html">
          <span class="hub-tag">${esc(o.category)}</span>
          <h3>${esc(o.title)}</h3>
          <p>${esc(o.desc)}</p>
        </a>`).join("")}
      </div>
    </section>
    <div class="ad-slot-wrapper" data-ad-slot="footerBanner" style="margin-top:1.5rem" aria-label="Advertisement"></div>
  </main>
  ${siteFooter()}
</body>
</html>`;
}

function buildCompareIndex() {
  const url = `${BASE_URL}/compare/index.html`;
  return `<!DOCTYPE html>
<html lang="en" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Tech &amp; Finance "X vs Y" Comparisons Hub | Syntraxel</title>
  <meta name="description" content="Clear side-by-side comparisons of REST vs GraphQL vs gRPC, SQL vs NoSQL, JSON vs YAML vs TOML, JWT vs Cookies, Docker vs VMs, SIP vs Lumpsum, and Old vs New Tax Regime." />
  <link rel="canonical" href="${esc(url)}" />
  <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../styles.css" />
  <script src="../config.js"></script>
</head>
<body>
  ${navHeader()}
  <main class="hub-shell">
    <section class="hub-hero">
      <h1>Tech &amp; Finance "X vs Y" Comparisons</h1>
      <p>Zero-fluff side-by-side tables and decision rules to help you pick the right architecture, database, or investment strategy — linked directly to Syntraxel's free tools.</p>
      <div class="hub-controls">
        <input id="cmpSearch" class="input hub-search" type="search" placeholder="Search comparisons (e.g. REST, SQL, Docker, SIP, Tax)..." aria-label="Search comparisons" />
        <div class="category-bar" style="margin:0" id="cmpCats">
          <button type="button" class="cat-pill active" data-cat="All">All (9)</button>
          <button type="button" class="cat-pill" data-cat="Tech">Tech &amp; CS (6)</button>
          <button type="button" class="cat-pill" data-cat="Finance">Finance &amp; Tax (3)</button>
        </div>
      </div>
    </section>

    <div class="ad-slot-wrapper" data-ad-slot="topBanner" style="margin-bottom:1.5rem" aria-label="Advertisement"></div>
    <section class="hub-grid" id="cmpGrid">
      ${COMPARISONS.map((c) => `<article class="hub-card" data-cat="${esc(c.category)}" data-search="${esc((c.title + " " + c.desc + " " + c.category).toLowerCase())}">
        <div class="hub-card-top"><span class="hub-tag">${esc(c.category)}</span><span class="hub-meta">Side-by-Side</span></div>
        <h2><a href="${esc(c.slug)}.html" style="text-decoration:none;color:inherit">${esc(c.title)}</a></h2>
        <p>${esc(c.desc)}</p>
        <div class="hub-card-actions">
          <a href="${esc(c.slug)}.html" class="btn btn-primary btn-sm">Compare Now →</a>
          <a href="../tools/${esc(c.toolId)}.html" class="btn btn-sm">Open Tool</a>
        </div>
      </article>`).join("\n      ")}
    </section>
    <div class="ad-slot-wrapper" data-ad-slot="footerBanner" style="margin-top:1.75rem" aria-label="Advertisement"></div>
  </main>
  ${siteFooter()}
  <script>
    (function () {
      let cat = "All";
      const search = document.getElementById("cmpSearch");
      const cards = [...document.querySelectorAll("#cmpGrid .hub-card")];
      function filter() {
        const q = (search.value || "").trim().toLowerCase();
        cards.forEach((c) => {
          c.style.display = (cat === "All" || c.dataset.cat === cat) && (!q || c.dataset.search.includes(q)) ? "" : "none";
        });
      }
      document.querySelectorAll("#cmpCats .cat-pill").forEach((b) => {
        b.addEventListener("click", () => {
          document.querySelectorAll("#cmpCats .cat-pill").forEach((x) => x.classList.remove("active"));
          b.classList.add("active"); cat = b.dataset.cat; filter();
        });
      });
      search.addEventListener("input", filter);
    })();
  </script>
</body>
</html>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fs.mkdirSync(CMP_DIR, { recursive: true });
  fs.writeFileSync(path.join(CMP_DIR, "index.html"), buildCompareIndex(), "utf8");
  for (const c of COMPARISONS) {
    fs.writeFileSync(path.join(CMP_DIR, `${c.slug}.html`), buildComparePage(c), "utf8");
  }
  console.log(`Generated /compare/index.html + ${COMPARISONS.length} comparison SEO pages for ${BASE_URL}`);
}
