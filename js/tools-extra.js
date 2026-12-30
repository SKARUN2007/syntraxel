/**
 * Syntraxel — Additional Client-Side Developer Utilities (Tools 9–14)
 */
(function () {
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // -------------------- TOOL 9: IPv4 / CIDR SUBNET CALCULATOR --------------------
  function renderSubnetTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">IPv4 / CIDR Subnet Calculator</h1>
          <p class="tool-desc">Calculate network address, broadcast, usable host range, netmask, and binary representation.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button class="btn btn-sm" data-cidr="192.168.1.10/24" type="button">/24 LAN</button>
          <button class="btn btn-sm" data-cidr="10.0.0.1/16" type="button">/16 VPC</button>
          <button class="btn btn-sm" data-cidr="172.16.40.5/28" type="button">/28 Small</button>
          <button class="btn btn-sm" data-cidr="203.0.113.42/30" type="button">/30 P2P</button>
        </div>
      </div>
      <div class="toolbar">
        <input id="subnetInput" class="input" style="flex:1;font-size:1rem" value="192.168.1.10/24" placeholder="e.g. 192.168.1.10/24" />
      </div>
      <div id="subnetResults" class="kv-list"></div>`;

    const input = container.querySelector("#subnetInput");
    const results = container.querySelector("#subnetResults");

    function intToIp(n) {
      return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
    }

    function intToBin(n) {
      return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255]
        .map((o) => o.toString(2).padStart(8, "0"))
        .join(".");
    }

    function ipScope(octets) {
      const [a, b] = octets;
      if (a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168)) return "Private (RFC 1918)";
      if (a === 127) return "Loopback";
      if (a === 169 && b === 254) return "Link-Local (APIPA)";
      return "Public / Routable";
    }

    function calc() {
      const raw = input.value.trim();
      const match = raw.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\/(\d{1,2})$/);
      if (!match) {
        results.innerHTML = `<div class="status-bar status-err">Enter a valid IPv4 CIDR block (e.g. 192.168.1.10/24).</div>`;
        return;
      }
      const octets = match.slice(1, 5).map(Number);
      const prefix = Number(match[5]);
      if (octets.some((o) => o > 255) || prefix < 0 || prefix > 32) {
        results.innerHTML = `<div class="status-bar status-err">IP octets must be 0–255 and prefix must be /0–/32.</div>`;
        return;
      }

      const ipInt = (((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0);
      const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
      const wildcard = (~mask) >>> 0;
      const network = (ipInt & mask) >>> 0;
      const broadcast = (network | wildcard) >>> 0;
      const totalAddresses = Math.pow(2, 32 - prefix);
      const usableHosts = prefix >= 31 ? (prefix === 32 ? 1 : 2) : Math.max(0, totalAddresses - 2);
      const firstHost = prefix >= 31 ? network : (network + 1) >>> 0;
      const lastHost = prefix >= 31 ? broadcast : (broadcast - 1) >>> 0;

      const rows = [
        ["CIDR", `${intToIp(network)}/${prefix}`],
        ["Network ID", intToIp(network)],
        ["Broadcast", intToIp(broadcast)],
        ["Subnet Mask", intToIp(mask)],
        ["Wildcard", intToIp(wildcard)],
        ["Usable Range", `${intToIp(firstHost)} – ${intToIp(lastHost)}`],
        ["Usable Hosts", `${usableHosts.toLocaleString()} (of ${totalAddresses.toLocaleString()} total)`],
        ["Scope", ipScope(octets)],
        ["Binary IP", intToBin(ipInt)],
        ["Binary Mask", intToBin(mask)]
      ];

      results.innerHTML = rows
        .map(
          ([k, v]) => `
          <div class="kv-row">
            <span class="kv-key">${k}</span>
            <span class="kv-val">${escapeHtml(v)}</span>
            <button class="btn btn-sm" data-copy="${escapeHtml(v)}" type="button">Copy</button>
          </div>`
        )
        .join("");

      results.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", () => window.copyText(btn.dataset.copy, "Copied!"));
      });
    }

    container.querySelectorAll("[data-cidr]").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.dataset.cidr;
        calc();
      });
    });
    input.addEventListener("input", calc);
    calc();
  }

  // -------------------- TOOL 10: LINUX CHMOD CALCULATOR --------------------
  function renderChmodTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Linux chmod Permissions Calculator</h1>
          <p class="tool-desc">Convert between interactive Unix permission checkboxes, octal notation (755), and symbolic flags.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button class="btn btn-sm" data-octal="644" type="button">644 (File)</button>
          <button class="btn btn-sm" data-octal="755" type="button">755 (Exec/Dir)</button>
          <button class="btn btn-sm" data-octal="600" type="button">600 (SSH Key)</button>
          <button class="btn btn-sm" data-octal="700" type="button">700 (Private)</button>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:1rem;margin-bottom:1.1rem">
        ${["Owner", "Group", "Public"]
          .map(
            (role, idx) => `
          <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);padding:0.9rem">
            <div style="font-weight:700;margin-bottom:0.55rem">${role}</div>
            <label style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.35rem;cursor:pointer">
              <input type="checkbox" data-role="${idx}" data-bit="4" /> Read (4)
            </label>
            <label style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.35rem;cursor:pointer">
              <input type="checkbox" data-role="${idx}" data-bit="2" /> Write (2)
            </label>
            <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer">
              <input type="checkbox" data-role="${idx}" data-bit="1" /> Execute (1)
            </label>
          </div>`
          )
          .join("")}
      </div>

      <div class="kv-list">
        <div class="kv-row">
          <span class="kv-key">Octal</span>
          <input id="chmodOctal" class="input" style="max-width:140px" value="755" maxlength="3" />
          <button id="copyChmodOctal" class="btn btn-sm" type="button">Copy</button>
        </div>
        <div class="kv-row">
          <span class="kv-key">Symbolic</span>
          <span id="chmodSymbolic" class="kv-val">-rwxr-xr-x</span>
          <button id="copyChmodSym" class="btn btn-sm" type="button">Copy</button>
        </div>
        <div class="kv-row">
          <span class="kv-key">Command</span>
          <span id="chmodCmd" class="kv-val">chmod 755 filename</span>
          <button id="copyChmodCmd" class="btn btn-sm" type="button">Copy</button>
        </div>
      </div>`;

    const octalEl = container.querySelector("#chmodOctal");
    const symEl = container.querySelector("#chmodSymbolic");
    const cmdEl = container.querySelector("#chmodCmd");
    const boxes = Array.from(container.querySelectorAll("input[type='checkbox']"));

    function digitToSym(d) {
      return (d & 4 ? "r" : "-") + (d & 2 ? "w" : "-") + (d & 1 ? "x" : "-");
    }

    function applyOctal(str) {
      if (!/^[0-7]{3}$/.test(str)) return;
      const digits = str.split("").map(Number);
      boxes.forEach((cb) => {
        const r = Number(cb.dataset.role);
        const bit = Number(cb.dataset.bit);
        cb.checked = Boolean(digits[r] & bit);
      });
      const sym = "-" + digits.map(digitToSym).join("");
      symEl.textContent = sym;
      cmdEl.textContent = `chmod ${str} filename`;
    }

    function readBoxes() {
      const digits = [0, 0, 0];
      boxes.forEach((cb) => {
        if (cb.checked) digits[Number(cb.dataset.role)] += Number(cb.dataset.bit);
      });
      const str = digits.join("");
      octalEl.value = str;
      symEl.textContent = "-" + digits.map(digitToSym).join("");
      cmdEl.textContent = `chmod ${str} filename`;
    }

    boxes.forEach((cb) => cb.addEventListener("change", readBoxes));
    octalEl.addEventListener("input", () => applyOctal(octalEl.value.trim()));
    container.querySelectorAll("[data-octal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        octalEl.value = btn.dataset.octal;
        applyOctal(btn.dataset.octal);
      });
    });

    container.querySelector("#copyChmodOctal").addEventListener("click", () => window.copyText(octalEl.value, "Octal copied!"));
    container.querySelector("#copyChmodSym").addEventListener("click", () => window.copyText(symEl.textContent, "Symbolic copied!"));
    container.querySelector("#copyChmodCmd").addEventListener("click", () => window.copyText(cmdEl.textContent, "Command copied!"));

    applyOctal("755");
  }

  // -------------------- TOOL 11: MARKDOWN PREVIEW & HTML EXPORT --------------------
  function renderMarkdownTool(container) {
    const sampleMd = `# Project README

Welcome to **Syntraxel** — a *privacy-first* developer toolkit.

## Quick Start
1. Clone the repository
2. Run \`python3 -m http.server 8080\`
3. Open [localhost](http://localhost:8080)

> Everything runs 100% locally in your browser.

\`\`\`js
const greet = (name) => \`Hello, \${name}!\`;
console.log(greet("Developer"));
\`\`\``;

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Markdown Live Preview &amp; HTML Export</h1>
          <p class="tool-desc">Write Markdown with instant live preview and one-click clean HTML export.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="mdCopyHtml" class="btn btn-primary" type="button">Copy HTML</button>
          <button id="mdCopyRaw" class="btn" type="button">Copy Markdown</button>
          <button id="mdClear" class="btn" type="button">Clear</button>
        </div>
      </div>
      <div class="split-grid">
        <div>
          <div class="field-label"><span>Markdown Input</span><span id="mdStats"></span></div>
          <textarea id="mdInput" class="textarea" style="min-height:310px" spellcheck="false"></textarea>
        </div>
        <div>
          <div class="field-label"><span>Rendered Preview</span></div>
          <div id="mdPreview" class="code-output" style="min-height:310px;font-family:var(--font-sans);white-space:normal"></div>
        </div>
      </div>`;

    const input = container.querySelector("#mdInput");
    const preview = container.querySelector("#mdPreview");
    const stats = container.querySelector("#mdStats");
    let latestHtml = "";

    function mdToHtml(md) {
      const codeBlocks = [];
      let text = md.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => {
        const idx = codeBlocks.length;
        codeBlocks.push(`<pre style="background:var(--bg-elevated);padding:0.75rem;border-radius:8px;overflow-x:auto"><code>${escapeHtml(code.trimEnd())}</code></pre>`);
        return `@@CODEBLOCK_${idx}@@`;
      });

      text = escapeHtml(text);
      text = text.replace(/^### (.+)$/gm, "<h3>$1</h3>");
      text = text.replace(/^## (.+)$/gm, "<h2>$1</h2>");
      text = text.replace(/^# (.+)$/gm, "<h1>$1</h1>");
      text = text.replace(/^&gt; (.+)$/gm, '<blockquote style="border-left:3px solid var(--accent);margin:0.5rem 0;padding-left:0.85rem;color:var(--text-muted)">$1</blockquote>');
      text = text.replace(/^---$/gm, "<hr />");
      text = text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
      text = text.replace(/\*(.+?)\*/g, "<em>$1</em>");
      text = text.replace(/`([^`]+)`/g, '<code style="background:var(--bg-elevated);padding:0.1rem 0.35rem;border-radius:4px">$1</code>');
      text = text.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
      text = text.replace(/^\d+\. (.+)$/gm, "<li>$1</li>");
      text = text.replace(/^- (.+)$/gm, "<li>$1</li>");
      text = text.replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`);
      text = text
        .split(/\n{2,}/)
        .map((block) => (/^<(h[1-3]|ul|blockquote|hr|@@CODEBLOCK)/.test(block.trim()) || block.trim().startsWith("@@CODEBLOCK") ? block : `<p>${block.replace(/\n/g, "<br />")}</p>`))
        .join("\n");

      codeBlocks.forEach((html, idx) => {
        text = text.replace(`@@CODEBLOCK_${idx}@@`, html);
      });
      return text;
    }

    function update() {
      const raw = input.value;
      latestHtml = mdToHtml(raw);
      preview.innerHTML = latestHtml;
      const words = raw.trim() ? raw.trim().split(/\s+/).length : 0;
      stats.textContent = `${words} words · ${raw.length} chars`;
    }

    input.value = sampleMd;
    input.addEventListener("input", update);
    container.querySelector("#mdCopyHtml").addEventListener("click", () => window.copyText(latestHtml, "HTML copied!"));
    container.querySelector("#mdCopyRaw").addEventListener("click", () => window.copyText(input.value, "Markdown copied!"));
    container.querySelector("#mdClear").addEventListener("click", () => {
      input.value = "";
      update();
    });
    update();
  }

  // -------------------- TOOL 12: COLOR CONVERTER & WCAG CONTRAST --------------------
  function renderColorTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Color Converter &amp; WCAG Contrast Checker</h1>
          <p class="tool-desc">Convert HEX, RGB, and HSL values and verify WCAG 2.1 AA/AAA text contrast ratios.</p>
        </div>
      </div>
      <div class="split-grid" style="margin-bottom:1.1rem">
        <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);padding:1rem">
          <div class="field-label"><span>Foreground (Text Color)</span></div>
          <div style="display:flex;gap:0.6rem;align-items:center;margin-bottom:0.75rem">
            <input id="fgPicker" type="color" value="#38bdf8" style="width:46px;height:38px;border:none;background:none;cursor:pointer" />
            <input id="fgHex" class="input" style="flex:1" value="#38bdf8" />
          </div>
          <div id="fgFormats" class="kv-list"></div>
        </div>
        <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);padding:1rem">
          <div class="field-label"><span>Background Color</span></div>
          <div style="display:flex;gap:0.6rem;align-items:center;margin-bottom:0.75rem">
            <input id="bgPicker" type="color" value="#0b0f17" style="width:46px;height:38px;border:none;background:none;cursor:pointer" />
            <input id="bgHex" class="input" style="flex:1" value="#0b0f17" />
          </div>
          <div id="bgFormats" class="kv-list"></div>
        </div>
      </div>

      <div id="contrastBox" style="border-radius:var(--radius-sm);padding:1.25rem;border:1px solid var(--border);margin-bottom:0.9rem">
        <div style="font-size:1.35rem;font-weight:700">The quick brown fox jumps over the lazy dog.</div>
        <div style="font-size:0.95rem;margin-top:0.35rem">Normal body text sample for WCAG accessibility contrast verification.</div>
      </div>
      <div id="contrastStats" class="status-bar"></div>`;

    const fgPicker = container.querySelector("#fgPicker");
    const fgHex = container.querySelector("#fgHex");
    const bgPicker = container.querySelector("#bgPicker");
    const bgHex = container.querySelector("#bgHex");
    const fgFormats = container.querySelector("#fgFormats");
    const bgFormats = container.querySelector("#bgFormats");
    const box = container.querySelector("#contrastBox");
    const stats = container.querySelector("#contrastStats");

    function hexToRgb(hex) {
      const m = hex.trim().replace(/^#/, "");
      if (!/^[0-9a-fA-F]{6}$/.test(m)) return null;
      return { r: parseInt(m.slice(0, 2), 16), g: parseInt(m.slice(2, 4), 16), b: parseInt(m.slice(4, 6), 16) };
    }

    function rgbToHsl(r, g, b) {
      r /= 255; g /= 255; b /= 255;
      const max = Math.max(r, g, b), min = Math.min(r, g, b);
      let h = 0, s = 0, l = (max + min) / 2;
      if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
        else if (max === g) h = (b - r) / d + 2;
        else h = (r - g) / d + 4;
        h /= 6;
      }
      return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
    }

    function luminance({ r, g, b }) {
      const a = [r, g, b].map((v) => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
      });
      return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
    }

    function renderFmt(el, rgb) {
      const rgbStr = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
      const hslStr = rgbToHsl(rgb.r, rgb.g, rgb.b);
      el.innerHTML = [
        ["RGB", rgbStr],
        ["HSL", hslStr]
      ]
        .map(
          ([k, v]) => `
          <div class="kv-row" style="grid-template-columns:52px minmax(0,1fr) auto;padding:0.45rem 0.65rem">
            <span class="kv-key">${k}</span>
            <span class="kv-val">${v}</span>
            <button class="btn btn-sm" data-copy="${v}" type="button">Copy</button>
          </div>`
        )
        .join("");
      el.querySelectorAll("[data-copy]").forEach((btn) =>
        btn.addEventListener("click", () => window.copyText(btn.dataset.copy, "Color copied!"))
      );
    }

    function update() {
      const fg = hexToRgb(fgHex.value);
      const bg = hexToRgb(bgHex.value);
      if (!fg || !bg) return;

      fgPicker.value = `#${fgHex.value.replace(/^#/, "")}`;
      bgPicker.value = `#${bgHex.value.replace(/^#/, "")}`;
      renderFmt(fgFormats, fg);
      renderFmt(bgFormats, bg);

      box.style.color = fgPicker.value;
      box.style.backgroundColor = bgPicker.value;

      const l1 = luminance(fg), l2 = luminance(bg);
      const ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      const badge = (ok, label) => `<span class="pill ${ok ? "pill-success" : "pill-danger"}">${ok ? "✓" : "✕"} ${label}</span>`;
      stats.innerHTML = `
        <strong>Contrast Ratio: ${ratio.toFixed(2)}:1</strong>
        <div style="display:flex;flex-wrap:wrap;gap:0.4rem">
          ${badge(ratio >= 4.5, "AA Normal (4.5:1)")}
          ${badge(ratio >= 3.0, "AA Large (3:1)")}
          ${badge(ratio >= 7.0, "AAA Normal (7:1)")}
        </div>`;
    }

    fgPicker.addEventListener("input", () => { fgHex.value = fgPicker.value; update(); });
    bgPicker.addEventListener("input", () => { bgHex.value = bgPicker.value; update(); });
    fgHex.addEventListener("input", update);
    bgHex.addEventListener("input", update);
    update();
  }

  // -------------------- TOOL 13: SQL FORMATTER --------------------
  function renderSqlTool(container) {
    const sampleSql =
      "select u.id, u.email, count(o.id) as total_orders from users u left join orders o on u.id = o.user_id where u.active = 1 and o.created_at >= '2026-01-01' group by u.id, u.email order by total_orders desc limit 25;";

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">SQL Formatter &amp; Minifier</h1>
          <p class="tool-desc">Format messy SQL queries with clean clause indentation and uppercase keywords, or minify to one line.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="sqlFormatBtn" class="btn btn-primary" type="button">Format SQL</button>
          <button id="sqlMinifyBtn" class="btn" type="button">Minify</button>
          <button id="sqlCopyBtn" class="btn" type="button">Copy Output</button>
          <button id="sqlClearBtn" class="btn" type="button">Clear</button>
        </div>
      </div>
      <div class="split-grid">
        <div>
          <div class="field-label"><span>Input SQL</span></div>
          <textarea id="sqlInput" class="textarea" spellcheck="false"></textarea>
        </div>
        <div>
          <div class="field-label"><span>Formatted SQL</span></div>
          <textarea id="sqlOutput" class="textarea" spellcheck="false" readonly></textarea>
        </div>
      </div>`;

    const input = container.querySelector("#sqlInput");
    const output = container.querySelector("#sqlOutput");

    const KEYWORDS = [
      "SELECT", "FROM", "WHERE", "LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN", "JOIN",
      "ON", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET", "INSERT INTO", "VALUES",
      "UPDATE", "SET", "DELETE FROM", "CREATE TABLE", "AND", "OR", "AS", "DESC", "ASC", "DISTINCT", "UNION ALL", "UNION"
    ];

    function formatSql(sql) {
      let s = sql.replace(/\s+/g, " ").trim();
      KEYWORDS.forEach((kw) => {
        const re = new RegExp(`\\b${kw.replace(/ /g, "\\s+")}\\b`, "gi");
        s = s.replace(re, kw);
      });
      const major = ["SELECT", "FROM", "WHERE", "LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN", "JOIN", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET", "VALUES", "SET", "UNION ALL", "UNION"];
      const majorRe = new RegExp(`\\s+(${major.join("|")})\\b`, "g");
      s = s.replace(majorRe, "\n$1");
      s = s.replace(/\s+(AND|OR)\b/g, "\n  $1");
      s = s.replace(/,\s*/g, ",\n  ");
      return s;
    }

    function minifySql(sql) {
      return sql.replace(/\s+/g, " ").trim();
    }

    input.value = sampleSql;
    output.value = formatSql(sampleSql);

    container.querySelector("#sqlFormatBtn").addEventListener("click", () => (output.value = formatSql(input.value)));
    container.querySelector("#sqlMinifyBtn").addEventListener("click", () => (output.value = minifySql(input.value)));
    container.querySelector("#sqlCopyBtn").addEventListener("click", () => window.copyText(output.value, "SQL copied!"));
    container.querySelector("#sqlClearBtn").addEventListener("click", () => {
      input.value = "";
      output.value = "";
    });
  }

  // -------------------- TOOL 14: JSON <-> CSV CONVERTER --------------------
  function renderCsvTool(container) {
    const sampleJson = JSON.stringify(
      [
        { id: 1, name: "Alice Chen", role: "Backend Engineer", active: true },
        { id: 2, name: "Bob Patel", role: "DevOps, Cloud", active: true },
        { id: 3, name: "Cara Diaz", role: "Security Analyst", active: false }
      ],
      null,
      2
    );

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">JSON ↔ CSV Converter</h1>
          <p class="tool-desc">Convert JSON arrays to RFC 4180 CSV or parse CSV spreadsheets back into clean JSON.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="toCsvBtn" class="btn btn-primary" type="button">JSON → CSV</button>
          <button id="toJsonBtn" class="btn" type="button">CSV → JSON</button>
          <button id="csvCopyBtn" class="btn" type="button">Copy Output</button>
          <button id="csvDownloadBtn" class="btn" type="button">Download</button>
        </div>
      </div>
      <div class="split-grid">
        <div>
          <div class="field-label"><span>Input (JSON Array or CSV)</span></div>
          <textarea id="csvInput" class="textarea" spellcheck="false"></textarea>
        </div>
        <div>
          <div class="field-label"><span>Output</span></div>
          <textarea id="csvOutput" class="textarea" spellcheck="false" readonly></textarea>
        </div>
      </div>
      <div id="csvStatus" class="status-bar">Ready.</div>`;

    const input = container.querySelector("#csvInput");
    const output = container.querySelector("#csvOutput");
    const status = container.querySelector("#csvStatus");
    let lastExt = "csv";

    function csvEscape(v) {
      const s = v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    }

    function jsonToCsv() {
      try {
        const data = JSON.parse(input.value);
        if (!Array.isArray(data) || !data.length || typeof data[0] !== "object") {
          throw new Error("Input must be a non-empty JSON array of objects.");
        }
        const headers = Array.from(new Set(data.flatMap((row) => Object.keys(row || {}))));
        const lines = [headers.map(csvEscape).join(",")];
        data.forEach((row) => lines.push(headers.map((h) => csvEscape(row?.[h])).join(",")));
        output.value = lines.join("\n");
        lastExt = "csv";
        status.className = "status-bar status-ok";
        status.textContent = `✓ Converted ${data.length} rows × ${headers.length} columns to CSV.`;
      } catch (err) {
        status.className = "status-bar status-err";
        status.textContent = `✕ ${err.message}`;
      }
    }

    function parseCsvLine(line) {
      const cells = [];
      let cur = "", inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (inQuotes) {
          if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
          else if (ch === '"') inQuotes = false;
          else cur += ch;
        } else {
          if (ch === '"') inQuotes = true;
          else if (ch === ",") { cells.push(cur); cur = ""; }
          else cur += ch;
        }
      }
      cells.push(cur);
      return cells;
    }

    function csvToJson() {
      try {
        const lines = input.value.trim().split(/\r?\n/).filter(Boolean);
        if (lines.length < 2) throw new Error("CSV must have a header row and at least one data row.");
        const headers = parseCsvLine(lines[0]);
        const rows = lines.slice(1).map((line) => {
          const vals = parseCsvLine(line);
          const obj = {};
          headers.forEach((h, i) => (obj[h] = vals[i] ?? ""));
          return obj;
        });
        output.value = JSON.stringify(rows, null, 2);
        lastExt = "json";
        status.className = "status-bar status-ok";
        status.textContent = `✓ Parsed ${rows.length} CSV rows into JSON.`;
      } catch (err) {
        status.className = "status-bar status-err";
        status.textContent = `✕ ${err.message}`;
      }
    }

    input.value = sampleJson;
    jsonToCsv();

    container.querySelector("#toCsvBtn").addEventListener("click", jsonToCsv);
    container.querySelector("#toJsonBtn").addEventListener("click", csvToJson);
    container.querySelector("#csvCopyBtn").addEventListener("click", () => window.copyText(output.value, "Output copied!"));
    container.querySelector("#csvDownloadBtn").addEventListener("click", () => {
      if (!output.value) return;
      const blob = new Blob([output.value], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `syntraxel-export.${lastExt}`;
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }

  window.EXTRA_TOOLS = [
    {
      id: "subnet",
      icon: "IP",
      name: "Subnet / CIDR",
      desc: "Calculate IPv4 network ID, broadcast address, usable host range, and binary masks.",
      keywords: "ip ipv4 cidr subnet mask network broadcast networking",
      render: renderSubnetTool,
      guide: `
        <h2>Understanding IPv4 CIDR Subnetting</h2>
        <p>CIDR (Classless Inter-Domain Routing) notation appends a prefix length (<code>/0</code> to <code>/32</code>) to an IPv4 address to indicate how many leading bits belong to the network prefix. The remaining <code>32 - prefix</code> bits identify hosts within that subnet.</p>
        <ul>
          <li><code>/24</code> (255.255.255.0) — 256 addresses, 254 usable hosts (standard home/office LAN).</li>
          <li><code>/16</code> (255.255.0.0) — 65,536 addresses (common AWS/GCP VPC range).</li>
          <li><code>/30</code> — 4 addresses, 2 usable hosts (point-to-point router links).</li>
        </ul>`
    },
    {
      id: "chmod",
      icon: "755",
      name: "Chmod Calc",
      desc: "Calculate Linux/Unix file permissions in octal (755) and symbolic (rwxr-xr-x) formats.",
      keywords: "chmod linux unix permissions octal rwx file mode",
      render: renderChmodTool,
      guide: `
        <h2>Linux File Permissions Explained</h2>
        <p>Unix permissions assign <strong>Read (4)</strong>, <strong>Write (2)</strong>, and <strong>Execute (1)</strong> bits independently to the file <strong>Owner</strong>, <strong>Group</strong>, and <strong>Public (Others)</strong>. Adding those values per group yields a 3-digit octal number such as <code>755</code> or <code>644</code>.</p>
        <ul>
          <li><code>644</code> — Standard readable file (owner rw, everyone else r).</li>
          <li><code>755</code> — Executable script or public directory.</li>
          <li><code>600</code> — Private SSH key (<code>~/.ssh/id_ed25519</code>).</li>
        </ul>`
    },
    {
      id: "markdown",
      icon: "MD",
      name: "Markdown Preview",
      desc: "Edit Markdown side-by-side with live rendered preview and clean HTML export.",
      keywords: "markdown md preview readme html editor converter",
      render: renderMarkdownTool,
      guide: `
        <h2>Markdown Quick Syntax</h2>
        <p>Markdown is the universal plain-text formatting language used for GitHub READMEs, technical documentation, and static site blogs. Use <code>#</code> for headings, <code>**bold**</code>, <code>*italic*</code>, triple backticks for fenced code blocks, and <code>[label](url)</code> for links.</p>`
    },
    {
      id: "color",
      icon: "🎨",
      name: "Color & Contrast",
      desc: "Convert HEX, RGB, and HSL colors and test WCAG 2.1 AA/AAA accessibility contrast.",
      keywords: "color hex rgb hsl wcag contrast accessibility picker css",
      render: renderColorTool,
      guide: `
        <h2>WCAG 2.1 Color Contrast Standards</h2>
        <p>Accessible web interfaces require sufficient luminance contrast between foreground text and background colors:</p>
        <ul>
          <li><strong>WCAG AA Normal Text:</strong> Minimum contrast ratio of <strong>4.5:1</strong>.</li>
          <li><strong>WCAG AA Large Text (18pt+ or 14pt bold):</strong> Minimum <strong>3.0:1</strong>.</li>
          <li><strong>WCAG AAA Enhanced:</strong> Minimum <strong>7.0:1</strong> for normal text.</li>
        </ul>`
    },
    {
      id: "sql",
      icon: "SQL",
      name: "SQL Formatter",
      desc: "Beautify and uppercase SQL queries with clean clause line breaks, or minify to one line.",
      keywords: "sql query format beautify minify postgres mysql sqlite",
      render: renderSqlTool,
      guide: `
        <h2>Readable SQL Query Formatting</h2>
        <p>Formatting SQL queries with uppercase reserved keywords (<code>SELECT</code>, <code>FROM</code>, <code>JOIN</code>, <code>WHERE</code>) and consistent line breaks makes complex joins and filters dramatically easier to debug during code reviews and database performance tuning.</p>`
    },
    {
      id: "csv",
      icon: "CSV",
      name: "JSON ↔ CSV",
      desc: "Convert JSON object arrays to downloadable CSV spreadsheets or parse CSV back to JSON.",
      keywords: "json csv convert spreadsheet table export parser",
      render: renderCsvTool,
      guide: `
        <h2>Converting Between JSON and CSV</h2>
        <p>APIs return nested JSON arrays, while data analysts and spreadsheets prefer tabular CSV. This converter automatically collects the union of all object keys as CSV column headers and escapes commas, quotes, and newlines according to RFC 4180.</p>`
    }
  ];
})();
