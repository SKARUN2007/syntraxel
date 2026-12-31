/**
 * Syntraxel — 8 Client-Side Developer Utilities
 */
(function () {
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const TOOLS = [
    {
      id: "json",
      icon: "{}",
      name: "JSON Formatter",
      desc: "Format, validate, minify, and inspect JSON payloads with exact syntax error diagnostics.",
      keywords: "json format beautify minify validate lint",
      render: renderJsonTool,
      guide: `
        <h2>About the JSON Formatter &amp; Validator</h2>
        <p>JSON (JavaScript Object Notation) is the standard data interchange format for REST APIs, configuration files, and NoSQL databases. This tool parses your JSON directly in your browser so sensitive API responses or config secrets are never uploaded to any server.</p>
        <h3>Common JSON Syntax Mistakes</h3>
        <ul>
          <li><strong>Trailing commas:</strong> Standard JSON does not allow a comma after the last item in an array or object.</li>
          <li><strong>Single quotes:</strong> Property names and string values must use double quotes (<code>"key"</code>), not single quotes.</li>
          <li><strong>Comments:</strong> Standard JSON (RFC 8259) does not support <code>//</code> or <code>/* */</code> comments.</li>
        </ul>`
    },
    {
      id: "jwt",
      icon: "JWT",
      name: "JWT Decoder",
      desc: "Decode JSON Web Token headers and payloads locally, with automatic expiry (exp/iat) inspection.",
      keywords: "jwt token decode auth bearer header payload claims",
      render: renderJwtTool,
      guide: `
        <h2>How JSON Web Tokens (JWT) Work</h2>
        <p>A JWT consists of three Base64URL-encoded segments separated by dots: <code>Header.Payload.Signature</code>. Because the header and payload are only encoded (not encrypted), anyone holding the token can inspect its claims — which is why you should never put passwords or secrets inside a JWT payload.</p>
        <h3>Standard Registered Claims</h3>
        <ul>
          <li><code>iss</code> — Issuer of the token</li>
          <li><code>sub</code> — Subject (usually the user ID)</li>
          <li><code>exp</code> — Expiration timestamp (Unix seconds)</li>
          <li><code>iat</code> — Issued-at timestamp</li>
        </ul>`
    },
    {
      id: "regex",
      icon: ".*",
      name: "Regex Tester",
      desc: "Test regular expressions in real time with match highlighting, capture groups, and common patterns.",
      keywords: "regex regexp regular expression match pattern test",
      render: renderRegexTool,
      guide: `
        <h2>Regular Expression Quick Reference</h2>
        <p>Regular expressions (RegExp) let you match, validate, and extract structured text. This tester uses your browser's native ECMAScript RegExp engine for instant feedback.</p>
        <ul>
          <li><code>\\d</code> matches any digit (0–9), <code>\\w</code> matches word characters, <code>\\s</code> matches whitespace.</li>
          <li><code>+</code> means 1 or more, <code>*</code> means 0 or more, <code>?</code> means optional (0 or 1).</li>
          <li>Flags: <code>g</code> (global), <code>i</code> (case-insensitive), <code>m</code> (multiline <code>^</code>/<code>$</code>), <code>s</code> (dot matches newline).</li>
        </ul>`
    },
    {
      id: "base64",
      icon: "64",
      name: "Base64 & URL",
      desc: "Encode and decode UTF-8 text to Base64, URL-encoded strings, or escaped HTML entities.",
      keywords: "base64 url encode decode uri html entities utf8",
      render: renderBase64Tool,
      guide: `
        <h2>When to Use Base64 vs. URL Encoding</h2>
        <p><strong>Base64</strong> converts arbitrary binary or UTF-8 text into safe ASCII characters (<code>A-Z</code>, <code>a-z</code>, <code>0-9</code>, <code>+</code>, <code>/</code>) for embedding in JSON, emails, data URIs, or HTTP Basic Auth headers. Unlike naive implementations, this tool handles full UTF-8/Unicode characters safely.</p>
        <p><strong>URL Encoding (Percent-Encoding)</strong> escapes reserved characters like spaces, <code>&amp;</code>, <code>=</code>, and <code>?</code> so values can be safely transmitted in query strings.</p>`
    },
    {
      id: "diff",
      icon: "+-",
      name: "Diff Checker",
      desc: "Compare two blocks of code or text line-by-line to spot additions, deletions, and changes.",
      keywords: "diff compare text code patch changes",
      render: renderDiffTool,
      guide: `
        <h2>Line-by-Line Code &amp; Text Comparison</h2>
        <p>Paste an original snippet on the left and a modified version on the right. The diff engine computes the Longest Common Subsequence (LCS) locally in your browser to highlight exact added (<code>+</code>) and removed (<code>-</code>) lines — ideal for reviewing config changes, JSON responses, or SQL queries without installing CLI tools.</p>`
    },
    {
      id: "hash",
      icon: "#",
      name: "Hash & UUID",
      desc: "Generate cryptographic SHA-1/256/384/512 hashes, bulk UUID v4 identifiers, and secure random keys.",
      keywords: "hash sha256 sha512 sha1 uuid guid password key generator crypto",
      render: renderHashTool,
      guide: `
        <h2>Cryptographic Hashing &amp; UUID v4</h2>
        <p>All digests are computed using the browser's hardware-accelerated <strong>Web Crypto API</strong> (<code>crypto.subtle.digest</code>), and UUIDs / random keys use <code>crypto.getRandomValues</code> (CSPRNG).</p>
        <ul>
          <li><strong>SHA-256:</strong> Industry standard for file checksums, API signatures, and integrity verification.</li>
          <li><strong>UUID v4:</strong> 128-bit random identifier with negligible collision probability for database primary keys and distributed tracing.</li>
        </ul>`
    },
    {
      id: "cron",
      icon: "⏱",
      name: "Cron Parser",
      desc: "Translate 5-field cron schedules into plain English and preview the next 5 execution times.",
      keywords: "cron crontab schedule job timer expression parser",
      render: renderCronTool,
      guide: `
        <h2>5-Field Cron Expression Syntax</h2>
        <p>Standard Unix/Linux cron schedules consist of five space-separated fields: <code>minute hour day-of-month month day-of-week</code>.</p>
        <ul>
          <li><code>*</code> — Every value (e.g. every minute)</li>
          <li><code>*/n</code> — Every <code>n</code> intervals (e.g. <code>*/15</code> = every 15 minutes)</li>
          <li><code>a-b</code> — Range of values (e.g. <code>1-5</code> = Monday through Friday)</li>
          <li><code>a,b</code> — Specific list of values (e.g. <code>0,30</code>)</li>
        </ul>`
    },
    {
      id: "timestamp",
      icon: "0x",
      name: "Timestamp & Base",
      desc: "Convert Unix timestamps to human-readable UTC/Local dates and convert Binary, Octal, Decimal, and Hex.",
      keywords: "unix epoch timestamp date binary hex octal decimal converter",
      render: renderTimestampTool,
      guide: `
        <h2>Unix Timestamps &amp; Computer Number Bases</h2>
        <p>A <strong>Unix Epoch timestamp</strong> counts the seconds (or milliseconds) elapsed since <code>1970-01-01T00:00:00Z</code>. It is timezone-independent, making it ideal for logs, databases, and APIs.</p>
        <p>Use the <strong>Number Base Converter</strong> below it to instantly translate integers across Binary (base 2), Octal (base 8), Decimal (base 10), and Hexadecimal (base 16) for debugging bitmasks, memory addresses, and permissions.</p>`
    }
  ];

  // -------------------- TOOL 1: JSON FORMATTER --------------------
  function renderJsonTool(container) {
    const sample = JSON.stringify(
      {
        service: "Syntraxel API",
        version: "2.4.0",
        privacyFirst: true,
        endpoints: ["/v1/health", "/v1/tools"],
        limits: { ratePerMinute: 120, timeoutMs: 3000 }
      },
      null,
      2
    );

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">JSON Formatter &amp; Validator</h1>
          <p class="tool-desc">Beautify, minify, and validate JSON locally with instant error reporting.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="jsonIndent" class="select" aria-label="Indentation">
            <option value="2">2 spaces</option>
            <option value="4">4 spaces</option>
            <option value="tab">Tab</option>
          </select>
          <button id="jsonFormatBtn" class="btn btn-primary" type="button">Format</button>
          <button id="jsonMinifyBtn" class="btn" type="button">Minify</button>
          <button id="jsonFixBtn" class="btn" type="button" title="Fix trailing commas, single quotes &amp; unquoted keys">Auto-Fix</button>
          <button id="jsonTreeBtn" class="btn" type="button">Tree View</button>
          <button id="jsonSampleBtn" class="btn" type="button">Sample</button>
          <button id="jsonCopyBtn" class="btn" type="button">Copy</button>
          <button id="jsonDownloadBtn" class="btn" type="button">Download</button>
          <button id="jsonClearBtn" class="btn" type="button">Clear</button>
        </div>
      </div>
      <div class="split-grid">
        <div>
          <div class="field-label"><span>Input JSON</span><span id="jsonInputSize">0 bytes</span></div>
          <textarea id="jsonInput" class="textarea" spellcheck="false" placeholder='Paste raw JSON here, e.g. {"hello": "world"}'></textarea>
        </div>
        <div>
          <div class="field-label"><span id="jsonOutLabel">Formatted Output</span><span id="jsonOutputSize">0 bytes</span></div>
          <textarea id="jsonOutput" class="textarea" spellcheck="false" readonly placeholder="Formatted JSON will appear here..."></textarea>
          <div id="jsonTreeBox" class="code-output" style="display:none;min-height:265px;max-height:360px;overflow:auto"></div>
        </div>
      </div>
      <div class="status-bar">
        <span id="jsonStatus">Ready — paste JSON to validate.</span>
        <span id="jsonStats"></span>
      </div>`;

    const input = container.querySelector("#jsonInput");
    const output = container.querySelector("#jsonOutput");
    const indentEl = container.querySelector("#jsonIndent");
    const status = container.querySelector("#jsonStatus");
    const stats = container.querySelector("#jsonStats");
    const inSize = container.querySelector("#jsonInputSize");
    const outSize = container.querySelector("#jsonOutputSize");
    const treeBox = container.querySelector("#jsonTreeBox");
    const treeBtn = container.querySelector("#jsonTreeBtn");
    const outLabel = container.querySelector("#jsonOutLabel");
    let showTree = false;

    function buildTreeHtml(val, path = "$") {
      if (val === null) return `<span style="color:#94a3b8" data-jpath="${escapeHtml(path)}">null</span>`;
      if (typeof val === "boolean") return `<span style="color:#ec4899" data-jpath="${escapeHtml(path)}">${val}</span>`;
      if (typeof val === "number") return `<span style="color:#0ea5e9" data-jpath="${escapeHtml(path)}">${val}</span>`;
      if (typeof val === "string") return `<span style="color:#059669" data-jpath="${escapeHtml(path)}">"${escapeHtml(val)}"</span>`;
      const isArr = Array.isArray(val);
      const entries = isArr ? val.map((v, i) => [i, v]) : Object.entries(val);
      if (!entries.length) return `<span>${isArr ? "[]" : "{}"}</span>`;
      return `<details open style="margin-left:0.85rem"><summary style="cursor:pointer;font-weight:600;color:var(--accent)" data-jpath="${escapeHtml(path)}">${isArr ? `Array [${entries.length}]` : `Object {${entries.length}}`}</summary>${entries.map(([k, v]) => {
        const childPath = isArr ? `${path}[${k}]` : `${path}.${k}`;
        return `<div style="margin:0.15rem 0 0.15rem 0.75rem"><span style="color:var(--text-muted);cursor:pointer" data-jpath="${escapeHtml(childPath)}" title="Click to copy path ${escapeHtml(childPath)}">${isArr ? `[${k}]` : `"${escapeHtml(k)}"`}</span>: ${buildTreeHtml(v, childPath)}</div>`;
      }).join("")}</details>`;
    }

    function countKeys(obj) {
      if (obj === null || typeof obj !== "object") return 0;
      if (Array.isArray(obj)) return obj.reduce((acc, item) => acc + countKeys(item), 0);
      return Object.keys(obj).length + Object.values(obj).reduce((acc, v) => acc + countKeys(v), 0);
    }

    function run(minify = false) {
      const raw = input.value.trim();
      inSize.textContent = `${new Blob([input.value]).size} bytes`;
      if (!raw) {
        output.value = "";
        outSize.textContent = "0 bytes";
        status.className = "";
        status.textContent = "Ready — paste JSON to validate.";
        stats.textContent = "";
        return;
      }
      try {
        const parsed = JSON.parse(raw);
        const space = minify ? 0 : indentEl.value === "tab" ? "\t" : Number(indentEl.value);
        const formatted = JSON.stringify(parsed, null, space);
        output.value = formatted;
        outSize.textContent = `${new Blob([formatted]).size} bytes`;
        status.className = "status-ok";
        status.textContent = "✓ Valid JSON";
        const type = Array.isArray(parsed) ? `Array (${parsed.length} items)` : typeof parsed;
        stats.textContent = `Type: ${type} · Keys: ${countKeys(parsed)}`;
        if (treeBox) {
          treeBox.innerHTML = buildTreeHtml(parsed, "$");
          treeBox.querySelectorAll("[data-jpath]").forEach((el) => {
            el.addEventListener("click", (e) => {
              e.stopPropagation();
              window.copyText(el.dataset.jpath, `Copied path: ${el.dataset.jpath}`);
            });
          });
        }
      } catch (err) {
        output.value = "";
        outSize.textContent = "0 bytes";
        status.className = "status-err";
        status.textContent = `✕ Invalid JSON: ${err.message}`;
        stats.textContent = "";
        if (treeBox) treeBox.innerHTML = `<span class="status-err">Fix JSON syntax (or click Auto-Fix) to inspect Tree View.</span>`;
      }
    }

    container.querySelector("#jsonFormatBtn").addEventListener("click", () => run(false));
    container.querySelector("#jsonMinifyBtn").addEventListener("click", () => run(true));
    container.querySelector("#jsonFixBtn").addEventListener("click", () => {
      let s = input.value.trim();
      if (!s) return;
      s = s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
      s = s.replace(/,\s*([}\]])/g, "$1");
      s = s.replace(/([{,]\s*)([a-zA-Z_$][\w$-]*)(\s*:)/g, '$1"$2"$3');
      s = s.replace(/'([^'\\]*(?:\\.[^'\\]*)*)'/g, (_, inner) => `"${inner.replace(/"/g, '\\"')}"`);
      input.value = s;
      run(false);
      window.showToast("Auto-Fix applied!");
    });
    treeBtn.addEventListener("click", () => {
      showTree = !showTree;
      treeBtn.classList.toggle("active", showTree);
      output.style.display = showTree ? "none" : "block";
      treeBox.style.display = showTree ? "block" : "none";
      outLabel.textContent = showTree ? "Interactive Tree View (click any key to copy JSONPath)" : "Formatted Output";
    });
    container.querySelector("#jsonSampleBtn").addEventListener("click", () => {
      input.value = sample;
      run(false);
    });
    container.querySelector("#jsonCopyBtn").addEventListener("click", () => window.copyText(output.value, "JSON copied!"));
    container.querySelector("#jsonDownloadBtn").addEventListener("click", () => {
      if (!output.value) return;
      const blob = new Blob([output.value], { type: "application/json;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "formatted.json";
      a.click();
      URL.revokeObjectURL(a.href);
      window.showToast("Downloaded formatted.json");
    });
    container.querySelector("#jsonClearBtn").addEventListener("click", () => {
      input.value = "";
      run(false);
    });
    input.addEventListener("input", () => run(false));
    indentEl.addEventListener("change", () => run(false));

    input.value = sample;
    run(false);
  }

  // -------------------- TOOL 2: JWT DECODER --------------------
  function renderJwtTool(container) {
    const sampleJwt =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfOTgyMzEiLCJuYW1lIjoiQWxpY2UgRGV2Iiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzM1MzAwMDAwLCJleHAiOjE5MjQ5MDU2MDB9.signature_placeholder_not_verified";

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">JWT Decoder &amp; Inspector</h1>
          <p class="tool-desc">Inspect JSON Web Token header, payload claims, and expiration timestamps locally.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="jwtSampleBtn" class="btn" type="button">Load Sample</button>
          <button id="jwtClearBtn" class="btn" type="button">Clear</button>
        </div>
      </div>
      <div style="margin-bottom:1rem">
        <div class="field-label"><span>Encoded JWT Token</span><span id="jwtBadge"></span></div>
        <textarea id="jwtInput" class="textarea" style="min-height:110px" spellcheck="false" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."></textarea>
      </div>
      <div class="split-grid">
        <div>
          <div class="field-label">
            <span>Header (Algorithm &amp; Type)</span>
            <button id="copyJwtHeader" class="btn btn-sm" type="button">Copy</button>
          </div>
          <pre id="jwtHeader" class="code-output"></pre>
        </div>
        <div>
          <div class="field-label">
            <span>Payload (Claims)</span>
            <button id="copyJwtPayload" class="btn btn-sm" type="button">Copy</button>
          </div>
          <pre id="jwtPayload" class="code-output"></pre>
        </div>
      </div>
      <div id="jwtMeta" class="status-bar">Paste a JWT above to inspect its claims.</div>`;

    const input = container.querySelector("#jwtInput");
    const headerEl = container.querySelector("#jwtHeader");
    const payloadEl = container.querySelector("#jwtPayload");
    const badgeEl = container.querySelector("#jwtBadge");
    const metaEl = container.querySelector("#jwtMeta");

    function base64UrlDecode(str) {
      let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
      while (b64.length % 4) b64 += "=";
      const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    }

    function decode() {
      const token = input.value.trim();
      if (!token) {
        headerEl.textContent = "";
        payloadEl.textContent = "";
        badgeEl.innerHTML = "";
        metaEl.textContent = "Paste a JWT above to inspect its claims.";
        return;
      }
      const parts = token.split(".");
      if (parts.length < 2) {
        headerEl.textContent = "";
        payloadEl.textContent = "";
        badgeEl.innerHTML = `<span class="pill pill-danger">Invalid format</span>`;
        metaEl.textContent = "A valid JWT must contain at least Header.Payload separated by dots.";
        return;
      }
      try {
        const header = JSON.parse(base64UrlDecode(parts[0]));
        const payload = JSON.parse(base64UrlDecode(parts[1]));
        headerEl.textContent = JSON.stringify(header, null, 2);
        payloadEl.textContent = JSON.stringify(payload, null, 2);

        const nowSec = Math.floor(Date.now() / 1000);
        const notes = [];
        if (payload.iat) notes.push(`Issued: ${new Date(payload.iat * 1000).toLocaleString()}`);
        if (payload.exp) {
          const expired = payload.exp < nowSec;
          badgeEl.innerHTML = expired
            ? `<span class="pill pill-danger">Expired</span>`
            : `<span class="pill pill-success">Active</span>`;
          notes.push(`Expires: ${new Date(payload.exp * 1000).toLocaleString()}`);
        } else {
          badgeEl.innerHTML = `<span class="pill pill-info">No Expiry</span>`;
        }
        metaEl.textContent = notes.length ? notes.join("  ·  ") : "Decoded successfully (signature is not verified client-side).";
      } catch (err) {
        headerEl.textContent = "";
        payloadEl.textContent = "";
        badgeEl.innerHTML = `<span class="pill pill-danger">Decode Error</span>`;
        metaEl.textContent = `Could not decode Base64URL/JSON: ${err.message}`;
      }
    }

    input.addEventListener("input", decode);
    container.querySelector("#jwtSampleBtn").addEventListener("click", () => {
      input.value = sampleJwt;
      decode();
    });
    container.querySelector("#jwtClearBtn").addEventListener("click", () => {
      input.value = "";
      decode();
    });
    container.querySelector("#copyJwtHeader").addEventListener("click", () => window.copyText(headerEl.textContent, "JWT header copied!"));
    container.querySelector("#copyJwtPayload").addEventListener("click", () => window.copyText(payloadEl.textContent, "JWT payload copied!"));

    input.value = sampleJwt;
    decode();
  }

  // -------------------- TOOL 3: REGEX TESTER --------------------
  function renderRegexTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Regex Tester &amp; Highlighter</h1>
          <p class="tool-desc">Test JavaScript regular expressions with real-time match highlighting and capture groups.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button class="btn btn-sm" data-preset="email" type="button">Email</button>
          <button class="btn btn-sm" data-preset="url" type="button">URL</button>
          <button class="btn btn-sm" data-preset="ipv4" type="button">IPv4</button>
          <button class="btn btn-sm" data-preset="date" type="button">ISO Date</button>
        </div>
      </div>
      <div class="toolbar">
        <input id="regexPattern" class="input" style="flex:1;min-width:220px" value="[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}" placeholder="Enter regex pattern..." />
        <input id="regexFlags" class="input" style="width:90px" value="gi" placeholder="flags" title="Flags: g, i, m, s, u" />
        <span id="regexCount" class="pill pill-info">0 matches</span>
      </div>
      <div class="split-grid">
        <div>
          <div class="field-label"><span>Test String</span></div>
          <textarea id="regexTest" class="textarea" style="min-height:190px" spellcheck="false">Contact support@syntraxel.dev or admin@example.org for API access.
Invalid: user@localhost, hello@.com
Backup: dev.team+alerts@cloud.io</textarea>
        </div>
        <div>
          <div class="field-label"><span>Highlighted Matches</span></div>
          <div id="regexPreview" class="regex-preview" style="min-height:190px"></div>
        </div>
      </div>
      <div style="margin-top:1rem">
        <div class="field-label"><span>Match Details &amp; Capture Groups</span></div>
        <pre id="regexDetails" class="code-output" style="min-height:80px"></pre>
      </div>`;

    const patternEl = container.querySelector("#regexPattern");
    const flagsEl = container.querySelector("#regexFlags");
    const testEl = container.querySelector("#regexTest");
    const previewEl = container.querySelector("#regexPreview");
    const detailsEl = container.querySelector("#regexDetails");
    const countEl = container.querySelector("#regexCount");

    const presets = {
      email: { p: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}", f: "gi" },
      url: { p: "https?:\\/\\/[\\w.-]+(?:\\.[\\w.-]+)+[\\w\\-._~:/?#[\\]@!$&'()*+,;=]*", f: "gi" },
      ipv4: { p: "\\b(?:(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\.){3}(?:25[0-5]|2[0-4]\\d|[01]?\\d\\d?)\\b", f: "g" },
      date: { p: "\\b(\\d{4})-(\\d{2})-(\\d{2})\\b", f: "g" }
    };

    function run() {
      const pat = patternEl.value;
      const flags = flagsEl.value.replace(/[^gimsuy]/g, "");
      const text = testEl.value;

      if (!pat) {
        previewEl.textContent = text;
        detailsEl.textContent = "Enter a pattern to see matches.";
        countEl.textContent = "0 matches";
        countEl.className = "pill pill-info";
        return;
      }

      try {
        const re = new RegExp(pat, flags);
        const matches = [];
        if (flags.includes("g")) {
          for (const m of text.matchAll(re)) {
            matches.push({ value: m[0], index: m.index, groups: m.slice(1) });
            if (matches.length >= 200) break;
          }
        } else {
          const m = text.match(re);
          if (m) matches.push({ value: m[0], index: m.index, groups: m.slice(1) });
        }

        let html = "";
        let lastIndex = 0;
        for (const m of matches) {
          html += escapeHtml(text.slice(lastIndex, m.index));
          html += `<mark class="regex-match">${escapeHtml(m.value || "∅")}</mark>`;
          lastIndex = m.index + m.value.length;
        }
        html += escapeHtml(text.slice(lastIndex));
        previewEl.innerHTML = html;

        countEl.textContent = `${matches.length} match${matches.length === 1 ? "" : "es"}`;
        countEl.className = matches.length ? "pill pill-success" : "pill pill-warning";

        detailsEl.textContent = matches.length
          ? matches
              .map(
                (m, i) =>
                  `#${i + 1} [index ${m.index}]: "${m.value}"` +
                  (m.groups.length ? `  |  Groups: ${JSON.stringify(m.groups)}` : "")
              )
              .join("\n")
          : "No matches found.";
      } catch (err) {
        previewEl.textContent = text;
        countEl.textContent = "Syntax Error";
        countEl.className = "pill pill-danger";
        detailsEl.textContent = err.message;
      }
    }

    container.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pr = presets[btn.dataset.preset];
        patternEl.value = pr.p;
        flagsEl.value = pr.f;
        run();
      });
    });

    [patternEl, flagsEl, testEl].forEach((el) => el.addEventListener("input", run));
    run();
  }

  // -------------------- TOOL 4: BASE64 & URL ENCODER --------------------
  function renderBase64Tool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Base64, URL &amp; HTML Encoder / Decoder</h1>
          <p class="tool-desc">UTF-8 safe Base64, URL percent-encoding, and HTML entity escaping.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="encMode" class="select" aria-label="Encoding mode">
            <option value="base64">Base64 (UTF-8)</option>
            <option value="url">URL Component</option>
            <option value="html">HTML Entities</option>
          </select>
          <button id="encEncodeBtn" class="btn btn-primary" type="button">Encode →</button>
          <button id="encDecodeBtn" class="btn" type="button">Decode →</button>
          <button id="encSwapBtn" class="btn" type="button">⇄ Swap</button>
          <button id="encCopyBtn" class="btn" type="button">Copy Output</button>
        </div>
      </div>
      <div class="split-grid">
        <div>
          <div class="field-label"><span>Input</span></div>
          <textarea id="encInput" class="textarea" spellcheck="false" placeholder="Enter text to encode or decode...">Hello, Syntraxel!</textarea>
        </div>
        <div>
          <div class="field-label"><span>Output</span></div>
          <textarea id="encOutput" class="textarea" spellcheck="false" readonly></textarea>
        </div>
      </div>
      <div id="encStatus" class="status-bar">Ready.</div>`;

    const modeEl = container.querySelector("#encMode");
    const input = container.querySelector("#encInput");
    const output = container.querySelector("#encOutput");
    const status = container.querySelector("#encStatus");

    function utf8ToBase64(str) {
      const bytes = new TextEncoder().encode(str);
      let bin = "";
      bytes.forEach((b) => (bin += String.fromCharCode(b)));
      return btoa(bin);
    }

    function base64ToUtf8(b64) {
      const bin = atob(b64.trim());
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    }

    function decodeHtml(str) {
      const ta = document.createElement("textarea");
      ta.innerHTML = str;
      return ta.value;
    }

    function transform(direction) {
      const mode = modeEl.value;
      const val = input.value;
      try {
        if (mode === "base64") {
          output.value = direction === "encode" ? utf8ToBase64(val) : base64ToUtf8(val);
        } else if (mode === "url") {
          output.value = direction === "encode" ? encodeURIComponent(val) : decodeURIComponent(val);
        } else {
          output.value = direction === "encode" ? escapeHtml(val) : decodeHtml(val);
        }
        status.className = "status-bar status-ok";
        status.textContent = `✓ ${direction === "encode" ? "Encoded" : "Decoded"} (${mode.toUpperCase()}) — ${output.value.length} chars`;
      } catch (err) {
        output.value = "";
        status.className = "status-bar status-err";
        status.textContent = `✕ Error: ${err.message}`;
      }
    }

    container.querySelector("#encEncodeBtn").addEventListener("click", () => transform("encode"));
    container.querySelector("#encDecodeBtn").addEventListener("click", () => transform("decode"));
    container.querySelector("#encSwapBtn").addEventListener("click", () => {
      const tmp = input.value;
      input.value = output.value;
      output.value = tmp;
    });
    container.querySelector("#encCopyBtn").addEventListener("click", () => window.copyText(output.value, "Output copied!"));
    transform("encode");
  }

  // -------------------- TOOL 5: DIFF CHECKER --------------------
  function renderDiffTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Text &amp; Code Diff Checker</h1>
          <p class="tool-desc">Compare two versions of text or code line-by-line with additions and deletions highlighted.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="diffRunBtn" class="btn btn-primary" type="button">Compare</button>
          <button id="diffClearBtn" class="btn" type="button">Clear</button>
        </div>
      </div>
      <div class="split-grid" style="margin-bottom:1rem">
        <div>
          <div class="field-label"><span>Original Text</span></div>
          <textarea id="diffLeft" class="textarea" style="min-height:180px" spellcheck="false">server:
  host: 127.0.0.1
  port: 8080
  debug: true
  timeout: 30</textarea>
        </div>
        <div>
          <div class="field-label"><span>Modified Text</span></div>
          <textarea id="diffRight" class="textarea" style="min-height:180px" spellcheck="false">server:
  host: 0.0.0.0
  port: 8080
  debug: false
  timeout: 30
  tls: enabled</textarea>
        </div>
      </div>
      <div class="field-label"><span>Unified Diff Result</span><span id="diffStats"></span></div>
      <div id="diffOut" class="diff-container"></div>`;

    const leftEl = container.querySelector("#diffLeft");
    const rightEl = container.querySelector("#diffRight");
    const outEl = container.querySelector("#diffOut");
    const statsEl = container.querySelector("#diffStats");

    function computeDiff(aLines, bLines) {
      const m = aLines.length;
      const n = bLines.length;
      const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
      for (let i = m - 1; i >= 0; i--) {
        for (let j = n - 1; j >= 0; j--) {
          dp[i][j] = aLines[i] === bLines[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
      const res = [];
      let i = 0, j = 0;
      while (i < m && j < n) {
        if (aLines[i] === bLines[j]) {
          res.push({ type: "same", text: aLines[i] });
          i++; j++;
        } else if (dp[i + 1][j] >= dp[i][j + 1]) {
          res.push({ type: "del", text: aLines[i++] });
        } else {
          res.push({ type: "add", text: bLines[j++] });
        }
      }
      while (i < m) res.push({ type: "del", text: aLines[i++] });
      while (j < n) res.push({ type: "add", text: bLines[j++] });
      return res;
    }

    function run() {
      const a = leftEl.value.split("\n");
      const b = rightEl.value.split("\n");
      const diff = computeDiff(a, b);
      let added = 0, removed = 0;
      outEl.innerHTML = diff
        .map((row, idx) => {
          if (row.type === "add") added++;
          if (row.type === "del") removed++;
          const cls = row.type === "add" ? "diff-add" : row.type === "del" ? "diff-del" : "";
          const sign = row.type === "add" ? "+" : row.type === "del" ? "-" : " ";
          return `<div class="diff-line ${cls}"><span class="diff-num">${idx + 1}</span><span>${sign}</span><span>${escapeHtml(row.text)}</span></div>`;
        })
        .join("");
      statsEl.innerHTML = `<span class="pill pill-success">+${added} added</span> <span class="pill pill-danger">-${removed} removed</span>`;
    }

    container.querySelector("#diffRunBtn").addEventListener("click", run);
    container.querySelector("#diffClearBtn").addEventListener("click", () => {
      leftEl.value = "";
      rightEl.value = "";
      run();
    });
    leftEl.addEventListener("input", run);
    rightEl.addEventListener("input", run);
    run();
  }

  // -------------------- TOOL 6: HASH & UUID GENERATOR --------------------
  function renderHashTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Hash, UUID v4 &amp; Secure Key Generator</h1>
          <p class="tool-desc">Compute SHA-1/256/384/512 digests and generate cryptographically secure UUIDs &amp; keys.</p>
        </div>
      </div>
      <div style="margin-bottom:1rem">
        <div class="field-label"><span>Text to Hash (Web Crypto API)</span></div>
        <textarea id="hashInput" class="textarea" style="min-height:95px" spellcheck="false" placeholder="Type text to hash...">Syntraxel</textarea>
      </div>
      <div id="hashList" class="kv-list" style="margin-bottom:1.5rem"></div>

      <div style="border-top:1px solid var(--border);padding-top:1.15rem">
        <div class="toolbar">
          <strong style="margin-right:auto">UUID v4 &amp; Random Secret Generator</strong>
          <select id="uuidCount" class="select" aria-label="UUID count">
            <option value="1">1 UUID</option>
            <option value="5" selected>5 UUIDs</option>
            <option value="10">10 UUIDs</option>
            <option value="20">20 UUIDs</option>
          </select>
          <button id="genUuidBtn" class="btn btn-primary" type="button">Generate UUIDs</button>
          <button id="genSecretBtn" class="btn" type="button">Generate 256-bit Key</button>
          <button id="copyUuidBtn" class="btn" type="button">Copy</button>
        </div>
        <pre id="uuidOutput" class="code-output" style="min-height:110px"></pre>
      </div>`;

    const hashInput = container.querySelector("#hashInput");
    const hashList = container.querySelector("#hashList");
    const uuidOut = container.querySelector("#uuidOutput");
    const uuidCount = container.querySelector("#uuidCount");

    async function digest(algo, text) {
      const data = new TextEncoder().encode(text);
      const buf = await crypto.subtle.digest(algo, data);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }

    async function updateHashes() {
      const text = hashInput.value;
      const algos = ["SHA-1", "SHA-256", "SHA-384", "SHA-512"];
      const results = await Promise.all(algos.map(async (a) => ({ algo: a, val: await digest(a, text) })));
      hashList.innerHTML = results
        .map(
          (r) => `
          <div class="kv-row">
            <span class="kv-key">${r.algo}</span>
            <span class="kv-val">${r.val}</span>
            <button class="btn btn-sm" data-copy="${r.val}" type="button">Copy</button>
          </div>`
        )
        .join("");
      hashList.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", () => window.copyText(btn.dataset.copy, "Hash copied!"));
      });
    }

    function genUuids() {
      const count = Number(uuidCount.value);
      const list = [];
      for (let i = 0; i < count; i++) {
        list.push(crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
          const r = (crypto.getRandomValues(new Uint8Array(1))[0] & 15) >> (c === "x" ? 0 : 2);
          return (c === "x" ? r : (r & 3) | 8).toString(16);
        }));
      }
      uuidOut.textContent = list.join("\n");
    }

    function genSecret() {
      const bytes = crypto.getRandomValues(new Uint8Array(32));
      const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
      const b64 = btoa(String.fromCharCode(...bytes));
      uuidOut.textContent = `HEX (256-bit):    ${hex}\nBase64 (256-bit): ${b64}`;
    }

    hashInput.addEventListener("input", updateHashes);
    container.querySelector("#genUuidBtn").addEventListener("click", genUuids);
    container.querySelector("#genSecretBtn").addEventListener("click", genSecret);
    container.querySelector("#copyUuidBtn").addEventListener("click", () => window.copyText(uuidOut.textContent, "Copied!"));

    updateHashes();
    genUuids();
  }

  // -------------------- TOOL 7: CRON PARSER --------------------
  function renderCronTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Cron Expression Parser</h1>
          <p class="tool-desc">Explain 5-field cron schedules in plain English and calculate the next 5 run times.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button class="btn btn-sm" data-cron="*/5 * * * *" type="button">Every 5m</button>
          <button class="btn btn-sm" data-cron="0 * * * *" type="button">Hourly</button>
          <button class="btn btn-sm" data-cron="0 9 * * 1-5" type="button">Weekdays 9 AM</button>
          <button class="btn btn-sm" data-cron="0 0 1 * *" type="button">Monthly</button>
        </div>
      </div>
      <div class="toolbar">
        <input id="cronInput" class="input" style="flex:1;font-size:1.05rem" value="0 9 * * 1-5" placeholder="* * * * *" />
        <button id="cronCopyBtn" class="btn" type="button">Copy</button>
      </div>
      <div id="cronHuman" class="status-bar" style="font-size:0.95rem;color:var(--text)"></div>
      <div style="margin-top:1rem">
        <div class="field-label"><span>Next 5 Scheduled Executions (Local Time)</span></div>
        <pre id="cronRuns" class="code-output"></pre>
      </div>`;

    const input = container.querySelector("#cronInput");
    const humanEl = container.querySelector("#cronHuman");
    const runsEl = container.querySelector("#cronRuns");

    function matchField(expr, value, min, max) {
      for (const part of expr.split(",")) {
        if (part === "*") return true;
        if (part.startsWith("*/")) {
          const step = Number(part.slice(2));
          if (step > 0 && (value - min) % step === 0) return true;
        } else if (part.includes("-")) {
          const [start, end] = part.split("-").map(Number);
          if (value >= start && value <= end) return true;
        } else if (Number(part) === value) {
          return true;
        }
      }
      return false;
    }

    function describeCron(parts) {
      const [min, hr, dom, mon, dow] = parts;
      const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      const timeDesc =
        min === "*" && hr === "*"
          ? "Every minute"
          : min.startsWith("*/") && hr === "*"
          ? `Every ${min.slice(2)} minutes`
          : hr === "*"
          ? `At minute ${min} of every hour`
          : `At ${hr.padStart(2, "0")}:${min.padStart(2, "0")}`;
      const domDesc = dom === "*" ? "" : `, on day ${dom} of the month`;
      const monDesc = mon === "*" ? "" : `, in month ${mon}`;
      const dowDesc =
        dow === "*"
          ? ""
          : dow === "1-5"
          ? ", Monday through Friday"
          : `, on day-of-week ${days[Number(dow)] || dow}`;
      return `${timeDesc}${domDesc}${monDesc}${dowDesc}.`;
    }

    function evaluate() {
      const parts = input.value.trim().split(/\s+/);
      if (parts.length !== 5) {
        humanEl.innerHTML = `<span class="status-err">✕ Enter exactly 5 space-separated fields: minute hour day-of-month month day-of-week</span>`;
        runsEl.textContent = "";
        return;
      }
      humanEl.innerHTML = `<span class="status-ok">✓</span> <strong>${escapeHtml(describeCron(parts))}</strong>`;

      const [minE, hrE, domE, monE, dowE] = parts;
      const next = [];
      const cursor = new Date();
      cursor.setSeconds(0, 0);
      cursor.setMinutes(cursor.getMinutes() + 1);

      let guard = 0;
      while (next.length < 5 && guard < 525600) {
        guard++;
        if (
          matchField(monE, cursor.getMonth() + 1, 1, 12) &&
          matchField(domE, cursor.getDate(), 1, 31) &&
          matchField(dowE, cursor.getDay(), 0, 6) &&
          matchField(hrE, cursor.getHours(), 0, 23) &&
          matchField(minE, cursor.getMinutes(), 0, 59)
        ) {
          next.push(cursor.toLocaleString());
        }
        cursor.setMinutes(cursor.getMinutes() + 1);
      }

      runsEl.textContent = next.length
        ? next.map((d, i) => `${i + 1}.  ${d}`).join("\n")
        : "No matching execution found within the next 12 months.";
    }

    container.querySelectorAll("[data-cron]").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.dataset.cron;
        evaluate();
      });
    });
    container.querySelector("#cronCopyBtn").addEventListener("click", () => window.copyText(input.value, "Cron copied!"));
    input.addEventListener("input", evaluate);
    evaluate();
  }

  // -------------------- TOOL 8: TIMESTAMP & NUMBER BASE CONVERTER --------------------
  function renderTimestampTool(container) {
    const nowSec = Math.floor(Date.now() / 1000);
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Unix Timestamp &amp; Number Base Converter</h1>
          <p class="tool-desc">Convert Unix epoch timestamps to ISO/UTC/Local dates, and convert Binary, Octal, Decimal, and Hex.</p>
        </div>
        <button id="tsNowBtn" class="btn btn-primary" type="button">Use Current Time</button>
      </div>
      <div class="toolbar">
        <input id="tsInput" class="input" style="flex:1" value="${nowSec}" placeholder="Unix timestamp (seconds or ms)" />
      </div>
      <div id="tsResults" class="kv-list" style="margin-bottom:1.5rem"></div>

      <div style="border-top:1px solid var(--border);padding-top:1.15rem">
        <div class="field-label"><strong>Number Base Converter (BIN / OCT / DEC / HEX)</strong></div>
        <div class="split-grid" style="margin-top:0.5rem">
          <div>
            <div class="field-label"><span>Decimal (Base 10)</span></div>
            <input id="baseDec" class="input" style="width:100%" value="255" />
          </div>
          <div>
            <div class="field-label"><span>Hexadecimal (Base 16)</span></div>
            <input id="baseHex" class="input" style="width:100%" value="FF" />
          </div>
          <div>
            <div class="field-label"><span>Binary (Base 2)</span></div>
            <input id="baseBin" class="input" style="width:100%" value="11111111" />
          </div>
          <div>
            <div class="field-label"><span>Octal (Base 8)</span></div>
            <input id="baseOct" class="input" style="width:100%" value="377" />
          </div>
        </div>
      </div>`;

    const tsInput = container.querySelector("#tsInput");
    const tsResults = container.querySelector("#tsResults");

    function updateTs() {
      const raw = tsInput.value.trim();
      const num = Number(raw);
      if (!raw || Number.isNaN(num)) {
        tsResults.innerHTML = `<div class="status-bar status-err">Enter a valid numeric Unix timestamp.</div>`;
        return;
      }
      const ms = raw.length > 11 ? num : num * 1000;
      const d = new Date(ms);
      if (Number.isNaN(d.getTime())) {
        tsResults.innerHTML = `<div class="status-bar status-err">Timestamp out of range.</div>`;
        return;
      }
      const rows = [
        ["ISO 8601", d.toISOString()],
        ["UTC", d.toUTCString()],
        ["Local Time", d.toLocaleString()],
        ["Seconds", String(Math.floor(ms / 1000))],
        ["Milliseconds", String(ms)]
      ];
      tsResults.innerHTML = rows
        .map(
          ([k, v]) => `
          <div class="kv-row">
            <span class="kv-key">${k}</span>
            <span class="kv-val">${escapeHtml(v)}</span>
            <button class="btn btn-sm" data-copy="${escapeHtml(v)}" type="button">Copy</button>
          </div>`
        )
        .join("");
      tsResults.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", () => window.copyText(btn.dataset.copy, "Copied!"));
      });
    }

    tsInput.addEventListener("input", updateTs);
    container.querySelector("#tsNowBtn").addEventListener("click", () => {
      tsInput.value = Math.floor(Date.now() / 1000);
      updateTs();
    });
    updateTs();

    const dec = container.querySelector("#baseDec");
    const hex = container.querySelector("#baseHex");
    const bin = container.querySelector("#baseBin");
    const oct = container.querySelector("#baseOct");

    function syncBase(source, radix) {
      const val = source.value.trim();
      if (!val) {
        [dec, hex, bin, oct].forEach((el) => { if (el !== source) el.value = ""; });
        return;
      }
      const parsed = parseInt(val, radix);
      if (Number.isNaN(parsed)) return;
      if (source !== dec) dec.value = parsed.toString(10);
      if (source !== hex) hex.value = parsed.toString(16).toUpperCase();
      if (source !== bin) bin.value = parsed.toString(2);
      if (source !== oct) oct.value = parsed.toString(8);
    }

    dec.addEventListener("input", () => syncBase(dec, 10));
    hex.addEventListener("input", () => syncBase(hex, 16));
    bin.addEventListener("input", () => syncBase(bin, 2));
    oct.addEventListener("input", () => syncBase(oct, 8));
  }

  // -------------------- NAVIGATION, DASHBOARD, FAVORITES & COMMAND PALETTE --------------------
  const CATEGORY_MAP = {
    json: "Data & JSON",
    csv: "Data & JSON",
    sql: "Data & JSON",
    jwt: "Security & Crypto",
    hash: "Security & Crypto",
    base64: "Web & Code",
    regex: "Web & Code",
    diff: "Web & Code",
    markdown: "Web & Code",
    color: "Web & Code",
    cron: "Networking & Linux",
    timestamp: "Networking & Linux",
    subnet: "Networking & Linux",
    chmod: "Networking & Linux"
  };

  function getFavorites() {
    try {
      return new Set(JSON.parse(localStorage.getItem("devkit_favorites") || "[]"));
    } catch (_) {
      return new Set();
    }
  }

  function saveFavorites(set) {
    localStorage.setItem("devkit_favorites", JSON.stringify(Array.from(set)));
  }

  function getRecent() {
    try {
      return JSON.parse(localStorage.getItem("devkit_recent") || "[]");
    } catch (_) {
      return [];
    }
  }

  function recordRecent(id) {
    if (!id || id === "home") return;
    const list = [id, ...getRecent().filter((x) => x !== id)].slice(0, 5);
    localStorage.setItem("devkit_recent", JSON.stringify(list));
  }

  function initApp() {
    const navEl = document.getElementById("toolNav");
    const workspaceEl = document.getElementById("toolWorkspace");
    const guideEl = document.getElementById("toolGuide");
    const modal = document.getElementById("searchModal");
    const modalInput = document.getElementById("modalSearchInput");
    const modalList = document.getElementById("modalToolList");
    const openSearchBtn = document.getElementById("openSearchBtn");
    const sidebarSearch = document.getElementById("sidebarSearch");

    if (!navEl || !workspaceEl) return;

    // Merge any additional tool modules (e.g. js/tools-extra.js)
    if (Array.isArray(window.EXTRA_TOOLS)) {
      TOOLS.push(...window.EXTRA_TOOLS);
    }

    TOOLS.forEach((t) => {
      t.category = t.category || CATEGORY_MAP[t.id] || "Utilities";
    });

    const favorites = getFavorites();
    const appShell = document.querySelector(".app-shell");
    let currentToolId = "home";
    let activeCategory = "All";
    let heroQuery = "";

    function toggleFavorite(id) {
      if (favorites.has(id)) {
        favorites.delete(id);
        window.showToast("Removed from favorites");
      } else {
        favorites.add(id);
        window.showToast("Pinned to favorites ★");
      }
      saveFavorites(favorites);
      renderSidebar(sidebarSearch ? sidebarSearch.value : "");
      if (currentToolId === "home") {
        if (appShell) appShell.classList.remove("focus-mode");
        const relBox = document.getElementById("relatedToolsBox");
        if (relBox) relBox.style.display = "none";
        renderDashboard();
      } else {
        const favBtn = workspaceEl.querySelector("#activeToolFavBtn");
        if (favBtn) {
          const isFav = favorites.has(id);
          favBtn.classList.toggle("active", isFav);
          favBtn.textContent = isFav ? "★ Pinned" : "☆ Pin";
        }
      }
    }

    function renderSidebar(query = "") {
      const q = query.trim().toLowerCase();
      const filtered = TOOLS.filter(
        (t) =>
          !q ||
          t.name.toLowerCase().includes(q) ||
          t.keywords.includes(q) ||
          t.category.toLowerCase().includes(q)
      );

      // Show pinned favorites first
      const sorted = [...filtered].sort((a, b) => Number(favorites.has(b.id)) - Number(favorites.has(a.id)));

      const homeBtn = `
        <button class="tool-nav-btn ${currentToolId === "home" ? "active" : ""}" data-tool="home" type="button">
          ${window.getToolIconHtml("home", "tool-nav-icon")}
          <span>All Tools (${TOOLS.length})</span>
        </button>
        <div class="nav-divider"></div>`;

      const items = sorted
        .map(
          (t) => `
        <button class="tool-nav-btn ${currentToolId === t.id ? "active" : ""}" data-tool="${t.id}" type="button">
          ${window.getToolIconHtml(t.id, "tool-nav-icon")}
          <span style="flex:1;overflow:hidden;text-overflow:ellipsis">${t.name}</span>
          ${favorites.has(t.id) ? '<span style="color:var(--warning);font-size:0.8rem" title="Pinned">★</span>' : ""}
        </button>`
        )
        .join("");

      navEl.innerHTML = homeBtn + (items || `<div style="padding:0.65rem;font-size:0.82rem;color:var(--text-dim)">No matching tools</div>`);
      navEl.querySelectorAll(".tool-nav-btn").forEach((btn) => {
        btn.addEventListener("click", () => selectTool(btn.dataset.tool));
      });
    }

    function renderDashboard() {
      const siteName = (window.SITE_CONFIG && window.SITE_CONFIG.siteName) || "Syntraxel";
      const categories = [
        "All",
        ...(favorites.size ? ["★ Favorites"] : []),
        "Career & PDF",
        "Finance & Money",
        "Daily & Student",
        "Creative & Visual",
        "Data & JSON",
        "Text & Strings",
        "Web & Code",
        "Security & Crypto",
        "Networking & Linux",
        "Math & Units",
        "Generators & Mock"
      ];
      if (!categories.includes(activeCategory)) activeCategory = "All";

      function countCat(cat) {
        if (cat === "All") return TOOLS.length;
        if (cat === "★ Favorites") return favorites.size;
        return TOOLS.filter((t) => t.category === cat).length;
      }

      const recentIds = getRecent().filter((id) => TOOLS.some((t) => t.id === id));
      const recentHtml = recentIds.length
        ? `<div class="recent-bar">
            <span class="recent-label">Recently used:</span>
            ${recentIds
              .map((id) => {
                const rt = TOOLS.find((t) => t.id === id);
                return `<button class="btn btn-sm" data-open-tool="${rt.id}" type="button">${window.getToolIconHtml(rt.id, "inline-tool-icon")} ${rt.name}</button>`;
              })
              .join("")}
          </div>`
        : "";

      const CAT_THEME = {
        "Career & PDF":      { color: "#e11d48", soft: "rgba(225, 29, 72, 0.11)", glow: "rgba(225, 29, 72, 0.25)", grad: "linear-gradient(90deg, #f43f5e, #f97316)" },
        "Finance & Money":   { color: "#059669", soft: "rgba(5, 150, 105, 0.11)", glow: "rgba(5, 150, 105, 0.25)", grad: "linear-gradient(90deg, #10b981, #06b6d4)" },
        "Daily & Student":   { color: "#2563eb", soft: "rgba(37, 99, 235, 0.11)", glow: "rgba(37, 99, 235, 0.25)", grad: "linear-gradient(90deg, #3b82f6, #8b5cf6)" },
        "Creative & Visual": { color: "#db2777", soft: "rgba(219, 39, 119, 0.11)", glow: "rgba(219, 39, 119, 0.25)", grad: "linear-gradient(90deg, #ec4899, #8b5cf6)" },
        "Data & JSON":       { color: "#0284c7", soft: "rgba(2, 132, 199, 0.11)", glow: "rgba(2, 132, 199, 0.25)", grad: "linear-gradient(90deg, #38bdf8, #2563eb)" },
        "Text & Strings":    { color: "#059669", soft: "rgba(5, 150, 105, 0.11)", glow: "rgba(5, 150, 105, 0.25)", grad: "linear-gradient(90deg, #34d399, #0d9488)" },
        "Web & Code":        { color: "#4f46e5", soft: "rgba(79, 70, 229, 0.11)", glow: "rgba(79, 70, 229, 0.25)", grad: "linear-gradient(90deg, #6366f1, #0ea5e9)" },
        "Security & Crypto": { color: "#7c3aed", soft: "rgba(124, 58, 237, 0.11)", glow: "rgba(124, 58, 237, 0.25)", grad: "linear-gradient(90deg, #a855f7, #6366f1)" },
        "Networking & Linux":{ color: "#0891b2", soft: "rgba(8, 145, 178, 0.11)", glow: "rgba(8, 145, 178, 0.25)", grad: "linear-gradient(90deg, #22d3ee, #2563eb)" },
        "Math & Units":      { color: "#d97706", soft: "rgba(217, 119, 6, 0.11)", glow: "rgba(217, 119, 6, 0.25)", grad: "linear-gradient(90deg, #fbbf24, #ea580c)" },
        "Generators & Mock": { color: "#9333ea", soft: "rgba(147, 51, 234, 0.11)", glow: "rgba(147, 51, 234, 0.25)", grad: "linear-gradient(90deg, #c084fc, #ec4899)" }
      };

      const featuredHtml = !heroQuery.trim() && activeCategory === "All"
        ? `<div class="featured-row">
            <div class="featured-card" data-open-tool="code-shot" role="button" tabindex="0" style="--feat-accent:#8b5cf6;--feat-glow:rgba(139,92,246,0.24)">
              <div class="featured-visual" style="background:linear-gradient(135deg, rgba(236,72,153,0.14) 0%, rgba(139,92,246,0.18) 100%)">
                <div class="mini-code-win">
                  <div class="mini-dots"><span style="background:#ff5f56"></span><span style="background:#ffbd2e"></span><span style="background:#27c93f"></span></div>
                  <div><span style="color:#c084fc">const</span> <span style="color:#38bdf8">kit</span> = <span style="color:#34d399">"Syntraxel"</span>;</div>
                  <div><span style="color:#f472b6">export</span>(kit, { scale: <span style="color:#fbbf24">2</span> });</div>
                </div>
              </div>
              <div class="featured-body">
                <div>
                  <h3>Code-to-Image Studio</h3>
                  <p>Export crisp 2× Retina macOS code screenshots.</p>
                </div>
                <span class="featured-arrow">↗</span>
              </div>
            </div>

            <div class="featured-card" data-open-tool="sorting" role="button" tabindex="0" style="--feat-accent:#0284c7;--feat-glow:rgba(2,132,199,0.24)">
              <div class="featured-visual" style="background:linear-gradient(135deg, rgba(6,182,212,0.14) 0%, rgba(59,130,246,0.18) 100%)">
                <div class="mini-bars">
                  <span style="height:26%;background:linear-gradient(180deg,#6366f1,#0ea5e9)"></span>
                  <span style="height:48%;background:linear-gradient(180deg,#6366f1,#0ea5e9)"></span>
                  <span style="height:36%;background:linear-gradient(180deg,#f43f5e,#e11d48)"></span>
                  <span style="height:74%;background:linear-gradient(180deg,#6366f1,#0ea5e9)"></span>
                  <span style="height:60%;background:linear-gradient(180deg,#f43f5e,#e11d48)"></span>
                  <span style="height:88%;background:linear-gradient(180deg,#34d399,#059669)"></span>
                  <span style="height:100%;background:linear-gradient(180deg,#34d399,#059669)"></span>
                </div>
              </div>
              <div class="featured-body">
                <div>
                  <h3>Sorting Visualizer</h3>
                  <p>Animate Quick, Merge, Insertion &amp; Bubble Sort live.</p>
                </div>
                <span class="featured-arrow">↗</span>
              </div>
            </div>

            <div class="featured-card" data-open-tool="qrcode" role="button" tabindex="0" style="--feat-accent:#059669;--feat-glow:rgba(16,185,129,0.24)">
              <div class="featured-visual" style="background:linear-gradient(135deg, rgba(16,185,129,0.14) 0%, rgba(14,165,233,0.16) 100%)">
                <div class="mini-qr-card">
                  <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="3" width="7" height="7" rx="1.2" fill="rgba(16,185,129,0.2)"/>
                    <rect x="14" y="3" width="7" height="7" rx="1.2" fill="rgba(16,185,129,0.2)"/>
                    <rect x="3" y="14" width="7" height="7" rx="1.2" fill="rgba(16,185,129,0.2)"/>
                    <rect x="14" y="14" width="3" height="3" fill="#059669" stroke="none"/>
                    <rect x="18" y="18" width="3" height="3" fill="#0f172a" stroke="none"/>
                    <rect x="18" y="14" width="3" height="2.5" fill="#0f172a" stroke="none"/>
                    <rect x="14" y="18.5" width="2.5" height="2.5" fill="#0f172a" stroke="none"/>
                  </svg>
                </div>
              </div>
              <div class="featured-body">
                <div>
                  <h3>QR Code Generator</h3>
                  <p>Custom SVG &amp; PNG QR codes for URLs and Wi-Fi.</p>
                </div>
                <span class="featured-arrow">↗</span>
              </div>
            </div>
          </div>`
        : "";

      workspaceEl.innerHTML = `
        <div class="hero-banner">
          <h1 class="hero-title">Every developer tool you need,<br /><span class="hero-gradient-text">crafted for speed.</span></h1>
          <p class="hero-sub">Explore ${TOOLS.length} instant utilities for JSON, JWT, Regex, SQL, Networking, Cryptography, Algorithms, and Design — right in your browser.</p>
          <div class="hero-search-wrap">
            <span class="hero-search-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </span>
            <input id="heroSearchInput" class="hero-search" type="search" value="${escapeHtml(heroQuery)}" placeholder="Search ${TOOLS.length} tools (e.g. JSON, QR, JWT, Regex, Subnet, SQL, Git)..." autocomplete="off" />
          </div>
        </div>
        ${recentHtml}
        ${featuredHtml}
        <div class="category-bar" role="tablist" aria-label="Filter tools by category">
          ${categories
            .map(
              (cat) => `
            <button class="cat-pill ${activeCategory === cat ? "active" : ""}" data-cat="${cat}" type="button">${cat} <span style="opacity:0.72;font-size:0.76rem">(${countCat(cat)})</span></button>`
            )
            .join("")}
        </div>
        <div id="dashboardGrid" class="tool-grid"></div>`;

      function renderGrid() {
        const q = heroQuery.trim().toLowerCase();
        const visible = TOOLS.filter((t) => {
          const matchCat =
            activeCategory === "All"
              ? true
              : activeCategory === "★ Favorites"
              ? favorites.has(t.id)
              : t.category === activeCategory;
          const matchQuery =
            !q ||
            t.name.toLowerCase().includes(q) ||
            t.desc.toLowerCase().includes(q) ||
            t.keywords.includes(q) ||
            t.category.toLowerCase().includes(q);
          return matchCat && matchQuery;
        }).sort((a, b) => Number(favorites.has(b.id)) - Number(favorites.has(a.id)));

        const grid = workspaceEl.querySelector("#dashboardGrid");
        if (!grid) return;

        grid.innerHTML = visible.length
          ? visible
              .map(
                (t) => {
                  const th = CAT_THEME[t.category] || CAT_THEME["Web & Code"];
                  return `
              <div class="tool-card" data-open-tool="${t.id}" role="button" tabindex="0" style="--cat-color:${th.color};--cat-soft:${th.soft};--cat-glow:${th.glow};--cat-grad:${th.grad}">
                <div class="tool-card-top">
                  ${window.getToolIconHtml(t.id, "tool-card-icon")}
                  <button class="fav-btn ${favorites.has(t.id) ? "active" : ""}" data-fav="${t.id}" type="button" title="${favorites.has(t.id) ? "Unpin tool" : "Pin to favorites"}" aria-label="Toggle favorite">
                    ${favorites.has(t.id) ? "★" : "☆"}
                  </button>
                </div>
                <h2 class="tool-card-title">${t.name}</h2>
                <p class="tool-card-desc">${t.desc}</p>
                <div class="tool-card-footer">
                  <span class="cat-badge">${t.category}</span>
                  <span class="tool-card-arrow">Open →</span>
                </div>
              </div>`;
                }
              )
              .join("")
          : `<div style="grid-column:1/-1;text-align:center;padding:2.5rem;color:var(--text-muted)">No tools match "<strong>${escapeHtml(heroQuery)}</strong>". Try clearing your search.</div>`;

        grid.querySelectorAll("[data-fav]").forEach((btn) => {
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleFavorite(btn.dataset.fav);
          });
        });

        grid.querySelectorAll("[data-open-tool]").forEach((card) => {
          const open = () => selectTool(card.dataset.openTool);
          card.addEventListener("click", open);
          card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              open();
            }
          });
        });
      }

      const heroInput = workspaceEl.querySelector("#heroSearchInput");
      heroInput?.addEventListener("input", () => {
        heroQuery = heroInput.value;
        renderGrid();
      });

      workspaceEl.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCategory = btn.dataset.cat;
          renderDashboard();
        });
      });

      workspaceEl.querySelectorAll(".recent-bar [data-open-tool], .featured-card[data-open-tool]").forEach((btn) => {
        btn.addEventListener("click", () => selectTool(btn.dataset.openTool));
      });

      renderGrid();

      const basePfx = location.pathname.includes("/tools/") ? "../" : "";
      guideEl.classList.add("highlights-mode");
      guideEl.innerHTML = `
        <div class="highlights-head">
          <div>
            <h2>Explore Learning, Templates &amp; Daily Hubs</h2>
            <p>Go beyond ${TOOLS.length} tools — read formula-backed guides, copy production templates, prep for interviews, and keep your daily streak alive.</p>
          </div>
          <div class="highlights-stats">
            <span class="stat-chip"><strong>${TOOLS.length}</strong> Tools</span>
            <span class="stat-chip"><strong>10</strong> Hubs</span>
            <span class="stat-chip"><strong>0</strong> Sign-Ups</span>
          </div>
        </div>
        <div class="hubs-bento">
          <a class="hub-mini-card hub-wide" href="${basePfx}blog/index.html" style="--hub-color:#4f46e5;--hub-glow:rgba(79,70,229,0.34);--hub-grad:linear-gradient(135deg,#6366f1,#3b82f6);--hub-tint:rgba(99,102,241,0.045);--hub-badge-bg:rgba(79,70,229,0.1)">
            <div class="hub-mini-top">
              <span class="hub-mini-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" fill="rgba(255,255,255,0.18)"/><path d="M8 7h8M8 11h6"/></svg></span>
              <span class="hub-mini-badge">12 Guides</span>
            </div>
            <strong>Blog &amp; Tutorials</strong>
            <p>Formula-backed guides on EMI, SIP vs FD, ATS resumes, GST, JWT, SQL &amp; CIDR.</p>
            <div class="hub-mini-cta">Read guides <span>→</span></div>
          </a>

          <a class="hub-mini-card hub-wide" href="${basePfx}simulators/index.html" style="--hub-color:#2563eb;--hub-glow:rgba(37,99,235,0.34);--hub-grad:linear-gradient(135deg,#3b82f6,#06b6d4);--hub-tint:rgba(59,130,246,0.045);--hub-badge-bg:rgba(37,99,235,0.1)">
            <div class="hub-mini-top">
              <span class="hub-mini-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" fill="rgba(255,255,255,0.18)"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg></span>
              <span class="hub-mini-badge">4 Visualizers</span>
            </div>
            <strong>CS Visual Simulators</strong>
            <p>CPU Scheduling Gantt charts, Page Replacement, Big-O Grapher &amp; TCP/TLS Handshake.</p>
            <div class="hub-mini-cta">Launch simulators <span>→</span></div>
          </a>

          <a class="hub-mini-card hub-wide" href="${basePfx}compare/index.html" style="--hub-color:#db2777;--hub-glow:rgba(219,39,119,0.32);--hub-grad:linear-gradient(135deg,#ec4899,#8b5cf6);--hub-tint:rgba(236,72,153,0.045);--hub-badge-bg:rgba(219,39,119,0.1)">
            <div class="hub-mini-top">
              <span class="hub-mini-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg></span>
              <span class="hub-mini-badge">9 Guides</span>
            </div>
            <strong>X vs Y Comparisons</strong>
            <p>REST vs GraphQL, SQL vs NoSQL, Docker vs VMs, SIP vs Lumpsum &amp; Tax Regimes.</p>
            <div class="hub-mini-cta">Compare now <span>→</span></div>
          </a>

          <a class="hub-mini-card hub-wide" href="${basePfx}templates/index.html" style="--hub-color:#059669;--hub-glow:rgba(16,185,129,0.34);--hub-grad:linear-gradient(135deg,#10b981,#0d9488);--hub-tint:rgba(16,185,129,0.045);--hub-badge-bg:rgba(16,185,129,0.1)">
            <div class="hub-mini-top">
              <span class="hub-mini-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" fill="rgba(255,255,255,0.18)"/><path d="M9 12h6M9 16h4"/></svg></span>
              <span class="hub-mini-badge">16 Templates</span>
            </div>
            <strong>Free Templates Library</strong>
            <p>Copy-paste Dockerfile, .gitignore, README, cold emails, cover letters &amp; ATS bullets.</p>
            <div class="hub-mini-cta">Browse templates <span>→</span></div>
          </a>

          <a class="hub-mini-card hub-wide" href="${basePfx}interview/index.html" style="--hub-color:#7c3aed;--hub-glow:rgba(124,58,237,0.34);--hub-grad:linear-gradient(135deg,#8b5cf6,#6366f1);--hub-tint:rgba(139,92,246,0.045);--hub-badge-bg:rgba(124,58,237,0.1)">
            <div class="hub-mini-top">
              <span class="hub-mini-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" fill="rgba(255,255,255,0.16)"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg></span>
              <span class="hub-mini-badge">28 Q&amp;A · 5 Paths</span>
            </div>
            <strong>Interview &amp; Roadmaps</strong>
            <p>High-frequency CS questions plus 5 interactive career roadmaps with saved progress.</p>
            <div class="hub-mini-cta">Start prep <span>→</span></div>
          </a>

          <a class="hub-mini-card hub-wide" href="${basePfx}projects/index.html" style="--hub-color:#ea580c;--hub-glow:rgba(234,88,12,0.32);--hub-grad:linear-gradient(135deg,#f97316,#eab308);--hub-tint:rgba(249,115,22,0.045);--hub-badge-bg:rgba(234,88,12,0.1)">
            <div class="hub-mini-top">
              <span class="hub-mini-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" fill="rgba(255,255,255,0.2)"/></svg></span>
              <span class="hub-mini-badge">50 Ideas</span>
            </div>
            <strong>50+ Project Ideas</strong>
            <p>Portfolio projects across Web, Python, AI/ML, SQL &amp; DevOps with copyable ATS bullets.</p>
            <div class="hub-mini-cta">Explore ideas <span>→</span></div>
          </a>

          <a class="hub-mini-card" href="${basePfx}shortcuts/index.html" style="--hub-color:#0284c7;--hub-glow:rgba(2,132,199,0.32);--hub-grad:linear-gradient(135deg,#0ea5e9,#2563eb);--hub-tint:rgba(14,165,233,0.045);--hub-badge-bg:rgba(2,132,199,0.1)">
            <div class="hub-mini-top">
              <span class="hub-mini-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5" fill="rgba(255,255,255,0.18)"/><path d="M6 9h.01M10 9h.01M14 9h.01M18 9h.01M8 13h8"/></svg></span>
              <span class="hub-mini-badge">6 Apps</span>
            </div>
            <strong>Shortcuts</strong>
            <p>VS Code, Chrome, Mac, Win, Excel, Figma &amp; Git keys.</p>
            <div class="hub-mini-cta">View keys <span>→</span></div>
          </a>

          <a class="hub-mini-card" href="${basePfx}glossary/index.html" style="--hub-color:#d97706;--hub-glow:rgba(217,119,6,0.32);--hub-grad:linear-gradient(135deg,#f59e0b,#ea580c);--hub-tint:rgba(245,158,11,0.045);--hub-badge-bg:rgba(217,119,6,0.1)">
            <div class="hub-mini-top">
              <span class="hub-mini-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5V4.5A2.5 2.5 0 0 1 6.5 2H19v18H6.5a2.5 2.5 0 0 0-2.5 2.5z" fill="rgba(255,255,255,0.18)"/><path d="M9 7h6M9 11h4"/></svg></span>
              <span class="hub-mini-badge">36 Terms</span>
            </div>
            <strong>A–Z Glossary</strong>
            <p>1-minute definitions of API, CORS, Docker, CAGR &amp; Big-O.</p>
            <div class="hub-mini-cta">Explore A–Z <span>→</span></div>
          </a>

          <a class="hub-mini-card" href="${basePfx}daily/index.html" style="--hub-color:#e11d48;--hub-glow:rgba(225,29,72,0.32);--hub-grad:linear-gradient(135deg,#f43f5e,#f97316);--hub-tint:rgba(244,63,94,0.045);--hub-badge-bg:rgba(225,29,72,0.1)">
            <div class="hub-mini-top">
              <span class="hub-mini-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.5 3.5-2 5.5-2 8.5a4 4 0 1 0 8 0c0-3-2-5.5-2-8.5 2.5 1.8 5 5.2 5 9a9 9 0 1 1-18 0c0-3.8 2.5-7.2 5-9z" fill="rgba(255,255,255,0.2)"/></svg></span>
              <span class="hub-mini-badge">Streak</span>
            </div>
            <strong>Daily Challenge</strong>
            <p>Daily code puzzle, typing sprint &amp; shareable scorecard.</p>
            <div class="hub-mini-cta">Play today <span>→</span></div>
          </a>

          <a class="hub-mini-card" href="${basePfx}resources/index.html" style="--hub-color:#0f766e;--hub-glow:rgba(15,118,110,0.32);--hub-grad:linear-gradient(135deg,#14b8a6,#06b6d4);--hub-tint:rgba(20,184,166,0.045);--hub-badge-bg:rgba(15,118,110,0.1)">
            <div class="hub-mini-top">
              <span class="hub-mini-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="rgba(255,255,255,0.2)"/></svg></span>
              <span class="hub-mini-badge">24 Picks</span>
            </div>
            <strong>Free Resources</strong>
            <p>Best free APIs, icons, student perks &amp; free hosting.</p>
            <div class="hub-mini-cta">Open list <span>→</span></div>
          </a>
        </div>
        <div class="highlights-grid">
          <div class="highlight-card" style="--hl-color:#10b981;--hl-glow:rgba(16,185,129,0.34);--hl-grad:linear-gradient(135deg,#34d399,#059669)">
            <span class="highlight-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5 4.5 5.8v5.7c0 5 3.2 8.7 7.5 10 4.3-1.3 7.5-5 7.5-10V5.8L12 2.5z" fill="rgba(255,255,255,0.2)"/><path d="m9 12.2 2 2 4.2-4.2"/></svg>
            </span>
            <h3>Private by Design</h3>
            <p>Every calculation runs locally using native Web APIs, keeping your production configs, JWTs, and snippets strictly on your device.</p>
          </div>
          <div class="highlight-card" style="--hl-color:#4f46e5;--hl-glow:rgba(79,70,229,0.34);--hl-grad:linear-gradient(135deg,#6366f1,#0ea5e9)">
            <span class="highlight-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="rgba(255,255,255,0.24)"/></svg>
            </span>
            <h3>Keyboard-First Speed</h3>
            <p>Press <span class="kbd">⌘K</span> anywhere to jump across tools, <span class="kbd">/</span> to search instantly, and pin your favorites with <span class="kbd">★</span>.</p>
          </div>
          <div class="highlight-card" style="--hl-color:#ec4899;--hl-glow:rgba(236,72,153,0.34);--hl-grad:linear-gradient(135deg,#ec4899,#8b5cf6)">
            <span class="highlight-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10H12V2z" fill="rgba(255,255,255,0.2)"/><path d="M21.2 8A10 10 0 0 0 16 2.8V8h5.2z"/></svg>
            </span>
            <h3>Offline &amp; Free Forever</h3>
            <p>No accounts, no paywalls, and installable as a lightweight PWA so your entire toolkit keeps working even without Wi-Fi.</p>
          </div>
        </div>`;

      document.title = `${siteName} — Developer Toolkit (${TOOLS.length} Free Tools)`;
    }

    function syncTopNav(id) {
      document.querySelectorAll(".top-nav a").forEach((link) => {
        const href = link.getAttribute("href") || "";
        const target = href.includes("#") ? href.split("#")[1] : "";
        if (!target) return;
        const isSpecial = ["compiler", "playground", "quiz", "cheatsheets"].includes(id);
        const shouldBeActive = isSpecial ? target === id : target === "home";
        link.classList.toggle("active", shouldBeActive);
      });
    }

    function selectTool(id, pushHash = true) {
      currentToolId = id === "home" ? "home" : (TOOLS.find((t) => t.id === id) ? id : "home");
      if (appShell) {
        appShell.classList.toggle("home-mode", currentToolId === "home");
      }
      syncTopNav(currentToolId);
      renderSidebar(sidebarSearch ? sidebarSearch.value : "");

      if (currentToolId === "home") {
        if (appShell) appShell.classList.remove("focus-mode");
        const relBox = document.getElementById("relatedToolsBox");
        if (relBox) relBox.style.display = "none";
        renderDashboard();
        if (pushHash && location.hash && location.hash !== "#home") {
          history.replaceState(null, "", "#home");
        }
        return;
      }

      const tool = TOOLS.find((t) => t.id === currentToolId);
      recordRecent(tool.id);
      workspaceEl.innerHTML = "";
      tool.render(workspaceEl);

      // 1. Enable Drag-and-Drop file loading on every editable textarea in the tool
      workspaceEl.querySelectorAll("textarea:not([readonly])").forEach((ta) => {
        ta.addEventListener("dragover", (e) => { e.preventDefault(); ta.classList.add("drop-active"); });
        ta.addEventListener("dragleave", () => ta.classList.remove("drop-active"));
        ta.addEventListener("drop", (e) => {
          e.preventDefault();
          ta.classList.remove("drop-active");
          const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            ta.value = String(reader.result || "");
            ta.dispatchEvent(new Event("input", { bubbles: true }));
            window.showToast(`Loaded ${file.name}`);
          };
          reader.readAsText(file);
        });
      });

      // 2. Inject Focus Mode (⛶), Pin (★), and 1-Click Social Share menu into the tool header
      const header = workspaceEl.querySelector(".tool-header");
      if (header) {
        let actionBar = header.querySelector(".toolbar");
        if (!actionBar) {
          actionBar = document.createElement("div");
          actionBar.className = "toolbar";
          actionBar.style.margin = "0";
          header.appendChild(actionBar);
        }

        const focusBtn = document.createElement("button");
        focusBtn.type = "button";
        focusBtn.className = "btn btn-sm";
        const updateFocusLabel = () => {
          const on = appShell && appShell.classList.contains("focus-mode");
          focusBtn.textContent = on ? "✕ Exit Focus" : "⛶ Focus";
        };
        updateFocusLabel();
        focusBtn.addEventListener("click", () => {
          if (!appShell) return;
          appShell.classList.toggle("focus-mode");
          updateFocusLabel();
        });

        const isFav = favorites.has(tool.id);
        const favBtn = document.createElement("button");
        favBtn.id = "activeToolFavBtn";
        favBtn.type = "button";
        favBtn.className = `btn btn-sm ${isFav ? "active" : ""}`;
        favBtn.textContent = isFav ? "★ Pinned" : "☆ Pin";
        favBtn.addEventListener("click", () => toggleFavorite(tool.id));

        const shareBtnUrl = window.INITIAL_TOOL_ID && tool.id === window.INITIAL_TOOL_ID
          ? `${location.origin}${location.pathname}`
          : `${location.origin}/tools/${tool.id}.html`;
        const toolUrl = shareBtnUrl;
        const shareText = `Check out ${tool.name} on Syntraxel — free browser tool!`;
        const shareWrap = document.createElement("div");
        shareWrap.className = "share-wrap";
        shareWrap.innerHTML = `
          <button class="btn btn-sm" type="button" aria-haspopup="true">🔗 Share ▾</button>
          <div class="share-menu">
            <button class="share-item" data-sh-copy type="button">📋 Copy Direct Link</button>
            <button class="share-item" data-sh-state type="button">✨ Copy Link With Input</button>
            <a class="share-item" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=${encodeURIComponent(shareText + " " + toolUrl)}">💬 Share on WhatsApp</a>
            <a class="share-item" target="_blank" rel="noopener noreferrer" href="https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(toolUrl)}">𝕏 Share on X</a>
            <a class="share-item" target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(toolUrl)}">in Share on LinkedIn</a>
          </div>`;
        const shareToggle = shareWrap.querySelector("button");
        const shareMenu = shareWrap.querySelector(".share-menu");
        shareToggle.addEventListener("click", (e) => {
          e.stopPropagation();
          shareMenu.classList.toggle("open");
        });
        shareWrap.querySelector("[data-sh-copy]").addEventListener("click", () => {
          window.copyText(toolUrl, "Direct tool link copied!");
          shareMenu.classList.remove("open");
        });
        shareWrap.querySelector("[data-sh-state]").addEventListener("click", () => {
          const snap = {};
          workspaceEl.querySelectorAll("input[id]:not([type='file']):not([readonly]), textarea[id]:not([readonly]), select[id]").forEach((el) => {
            snap[el.id] = el.type === "checkbox" ? el.checked : el.value;
          });
          try {
            const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(snap))));
            const stateUrl = `${toolUrl}?state=${encodeURIComponent(encoded)}`;
            window.copyText(stateUrl, "Shareable link with your current input copied!");
          } catch (_) {
            window.copyText(toolUrl, "Direct tool link copied!");
          }
          shareMenu.classList.remove("open");
        });
        document.addEventListener("click", () => shareMenu.classList.remove("open"), { once: false });

        const embedUrl = `${location.origin}/tools/${tool.id}.html?embed=1`;
        const embedCode = `<iframe src="${embedUrl}" width="100%" height="620" style="border:1px solid #e2e8f0;border-radius:14px" loading="lazy" title="${tool.name} — Syntraxel"></iframe>\n<p style="font-size:12px;margin:4px 0">Powered by <a href="${toolUrl}" target="_blank" rel="noopener">Syntraxel ${tool.name}</a></p>`;

        const embedBtn = document.createElement("button");
        embedBtn.type = "button";
        embedBtn.className = "btn btn-sm";
        embedBtn.textContent = "</> Embed";
        embedBtn.title = "Embed this tool on your blog or Notion page";
        embedBtn.addEventListener("click", () => {
          let modal = document.getElementById("embedToolModal");
          if (!modal) {
            modal = document.createElement("div");
            modal.id = "embedToolModal";
            modal.className = "modal-backdrop";
            modal.innerHTML = `<div class="modal-box" style="padding:1.35rem;max-width:600px">
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.65rem">
                <strong id="embedModalTitle">Embed Tool on Your Site or Notion</strong>
                <button id="closeEmbedModalBtn" class="btn btn-sm" type="button">Esc</button>
              </div>
              <p style="font-size:0.84rem;color:var(--text-muted);margin:0 0 0.75rem">Paste this HTML snippet on any website/blog, or paste the Notion URL into a Notion <code>/embed</code> block:</p>
              <div class="field-label"><span>HTML &lt;iframe&gt; Snippet</span><button id="copyEmbedHtmlBtn" class="btn btn-primary btn-sm" type="button">Copy HTML</button></div>
              <textarea id="embedHtmlOut" class="textarea" style="min-height:110px;font-family:var(--font-mono);font-size:0.8rem" readonly></textarea>
              <div class="field-label" style="margin-top:0.75rem"><span>Direct Notion / Widget URL</span><button id="copyEmbedUrlBtn" class="btn btn-sm" type="button">Copy URL</button></div>
              <input id="embedUrlOut" class="input" style="font-family:var(--font-mono);font-size:0.82rem" readonly />
            </div>`;
            document.body.appendChild(modal);
            modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
            modal.querySelector("#closeEmbedModalBtn").addEventListener("click", () => modal.classList.remove("open"));
          }
          modal.querySelector("#embedModalTitle").textContent = `Embed ${tool.name}`;
          modal.querySelector("#embedHtmlOut").value = embedCode;
          modal.querySelector("#embedUrlOut").value = embedUrl;
          modal.querySelector("#copyEmbedHtmlBtn").onclick = () => window.copyText(embedCode, "Embed HTML copied!");
          modal.querySelector("#copyEmbedUrlBtn").onclick = () => window.copyText(embedUrl, "Notion embed URL copied!");
          modal.classList.add("open");
        });

        const resetDraftBtn = document.createElement("button");
        resetDraftBtn.type = "button";
        resetDraftBtn.className = "btn btn-sm";
        resetDraftBtn.textContent = "↺ Reset";
        resetDraftBtn.title = "Clear saved local draft and restore default values";
        resetDraftBtn.addEventListener("click", () => {
          try { localStorage.removeItem(`syntraxel_draft_${tool.id}`); } catch (_) {}
          if (location.search.includes("state=")) history.replaceState(null, "", location.pathname + location.hash);
          selectTool(tool.id, false);
          window.showToast("Restored default values");
        });

        actionBar.appendChild(focusBtn);
        actionBar.appendChild(favBtn);
        actionBar.appendChild(resetDraftBtn);
        actionBar.appendChild(embedBtn);
        actionBar.appendChild(shareWrap);
      }

      // 2a. Universal Auto-Save Drafts + ?state= URL hydration across all 150 tools
      (function wireDraftState() {
        const draftKey = `syntraxel_draft_${tool.id}`;
        const fields = [...workspaceEl.querySelectorAll("input[id]:not([type='file']):not([readonly]), textarea[id]:not([readonly]), select[id]")];
        if (!fields.length) return;
        let restored = null;
        try {
          const urlState = new URLSearchParams(location.search).get("state");
          if (urlState) restored = JSON.parse(decodeURIComponent(escape(atob(urlState))));
          else {
            const raw = localStorage.getItem(draftKey);
            if (raw) restored = JSON.parse(raw);
          }
        } catch (_) {}
        if (restored && typeof restored === "object") {
          fields.forEach((el) => {
            if (!(el.id in restored)) return;
            if (el.type === "checkbox") el.checked = Boolean(restored[el.id]);
            else el.value = restored[el.id];
            el.dispatchEvent(new Event("input", { bubbles: true }));
            el.dispatchEvent(new Event("change", { bubbles: true }));
          });
        }
        let saveTimer = null;
        const persist = () => {
          clearTimeout(saveTimer);
          saveTimer = setTimeout(() => {
            const snap = {};
            fields.forEach((el) => { snap[el.id] = el.type === "checkbox" ? el.checked : el.value; });
            try { localStorage.setItem(draftKey, JSON.stringify(snap)); } catch (_) {}
          }, 300);
        };
        fields.forEach((el) => {
          el.addEventListener("input", persist);
          el.addEventListener("change", persist);
        });
      })();

      // 2b. If loaded in ?embed=1 widget mode, apply clean embed chrome + Powered by Syntraxel backlink
      if (new URLSearchParams(location.search).get("embed") === "1") {
        document.body.classList.add("embed-mode");
        let eFoot = workspaceEl.querySelector(".embed-footer-bar");
        if (!eFoot) {
          eFoot = document.createElement("div");
          eFoot.className = "embed-footer-bar";
          eFoot.innerHTML = `<span>⚡ Powered by <a href="https://syntraxel.vercel.app/tools/${tool.id}.html" target="_blank" rel="noopener">Syntraxel</a> — Free Browser Tools</span><a href="https://syntraxel.vercel.app/tools/${tool.id}.html" target="_blank" rel="noopener">Open full tool ↗</a>`;
          workspaceEl.appendChild(eFoot);
        }
      }

      // 3. Inject Quick Prev / Next Tool Navigation Bar at bottom of tool workspace
      const idx = TOOLS.findIndex((t) => t.id === tool.id);
      const prevTool = TOOLS[(idx - 1 + TOOLS.length) % TOOLS.length];
      const nextTool = TOOLS[(idx + 1) % TOOLS.length];
      const pager = document.createElement("div");
      pager.className = "tool-pager";
      pager.innerHTML = `
        <button class="btn btn-sm" data-nav-id="${prevTool.id}" type="button">← ${escapeHtml(prevTool.name)}</button>
        <button class="btn btn-sm" data-nav-id="home" type="button">⌂ All ${TOOLS.length} Tools</button>
        <button class="btn btn-sm" data-nav-id="${nextTool.id}" type="button">${escapeHtml(nextTool.name)} →</button>`;
      pager.querySelectorAll("[data-nav-id]").forEach((b) => b.addEventListener("click", () => selectTool(b.dataset.navId)));
      workspaceEl.appendChild(pager);

      // 4. Render Smart "Related Tools" row right below the tool
      let relBox = document.getElementById("relatedToolsBox");
      if (!relBox) {
        relBox = document.createElement("section");
        relBox.id = "relatedToolsBox";
        relBox.className = "related-section";
        workspaceEl.insertAdjacentElement("afterend", relBox);
      }
      const siblings = TOOLS.filter((t) => t.category === tool.category && t.id !== tool.id).slice(0, 4);
      relBox.style.display = siblings.length ? "block" : "none";
      relBox.innerHTML = `
        <div class="related-head">
          <h3>More in ${escapeHtml(tool.category)}</h3>
          <button class="btn btn-sm" id="relAllBtn" type="button">Browse All →</button>
        </div>
        <div class="related-grid">
          ${siblings
            .map(
              (s) => `
            <button class="related-card" data-rel-id="${s.id}" type="button">
              ${window.getToolIconHtml(s.id, "tool-nav-icon")}
              <div style="min-width:0">
                <strong>${escapeHtml(s.name)}</strong>
                <span>${escapeHtml(s.desc)}</span>
              </div>
            </button>`
            )
            .join("")}
        </div>`;
      relBox.querySelectorAll("[data-rel-id]").forEach((b) => b.addEventListener("click", () => selectTool(b.dataset.relId)));
      relBox.querySelector("#relAllBtn")?.addEventListener("click", () => {
        activeCategory = tool.category;
        selectTool("home");
      });

      guideEl.classList.remove("highlights-mode");
      guideEl.innerHTML = tool.guide;

      const siteName = (window.SITE_CONFIG && window.SITE_CONFIG.siteName) || "Syntraxel";
      document.title = `${tool.name} — ${siteName}`;
      if (pushHash && location.hash !== `#${tool.id}`) {
        history.replaceState(null, "", `#${tool.id}`);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (sidebarSearch) {
      sidebarSearch.addEventListener("input", () => renderSidebar(sidebarSearch.value));
    }

    // Command palette
    function renderModalList(query = "") {
      const q = query.trim().toLowerCase();
      const filtered = TOOLS.filter(
        (t) => !q || t.name.toLowerCase().includes(q) || t.keywords.includes(q) || t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      );
      modalList.innerHTML = filtered.length
        ? filtered
            .map(
              (t) => `
              <button class="modal-item" data-pick="${t.id}" type="button">
                <span style="display:flex;align-items:center;gap:0.6rem">${window.getToolIconHtml(t.id, "inline-tool-icon")} <strong>${t.name}</strong> <span style="color:var(--text-dim);font-size:0.78rem">${t.category}</span></span>
              </button>`
            )
            .join("")
        : `<div style="padding:1rem;color:var(--text-dim);font-size:0.9rem">No matching tool found.</div>`;

      modalList.querySelectorAll("[data-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectTool(btn.dataset.pick);
          closeModal();
        });
      });
    }

    function openModal() {
      modal.classList.add("open");
      modalInput.value = "";
      renderModalList("");
      modalInput.focus();
    }

    function closeModal() {
      modal.classList.remove("open");
    }

    openSearchBtn?.addEventListener("click", openModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    modalInput.addEventListener("input", () => renderModalList(modalInput.value));

    const shortcutsModal = document.getElementById("shortcutsModal");
    const openShortcutsBtn = document.getElementById("openShortcutsBtn");
    const closeShortcutsBtn = document.getElementById("closeShortcutsBtn");

    function toggleShortcuts(force) {
      if (!shortcutsModal) return;
      const show = typeof force === "boolean" ? force : !shortcutsModal.classList.contains("open");
      shortcutsModal.classList.toggle("open", show);
    }

    openShortcutsBtn?.addEventListener("click", () => toggleShortcuts(true));
    closeShortcutsBtn?.addEventListener("click", () => toggleShortcuts(false));
    shortcutsModal?.addEventListener("click", (e) => {
      if (e.target === shortcutsModal) toggleShortcuts(false);
    });

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleShortcuts(false);
        modal.classList.contains("open") ? closeModal() : openModal();
      } else if (e.key === "Escape") {
        if (modal.classList.contains("open")) closeModal();
        if (appShell && appShell.classList.contains("focus-mode")) appShell.classList.remove("focus-mode");
        toggleShortcuts(false);
      } else if (!typing && e.key === "?") {
        e.preventDefault();
        toggleShortcuts();
      } else if (!typing && e.key === "/") {
        e.preventDefault();
        sidebarSearch?.focus();
      }
    });

    window.addEventListener("hashchange", () => {
      const id = location.hash.replace("#", "") || "home";
      selectTool(id, false);
    });

    const initial = location.hash.replace("#", "") || window.INITIAL_TOOL_ID || "home";
    selectTool(initial, false);
  }

  document.addEventListener("DOMContentLoaded", initApp);
})();
