/**
 * Syntraxel — Pro Tools (JSON→Types, cURL→Fetch/Python, Password Generator) + Interactive Cheat Sheets Hub
 */
(function () {
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  function downloadFile(filename, content) {
    if (!content) {
      window.showToast("Nothing to download");
      return;
    }
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
    URL.revokeObjectURL(a.href);
    window.showToast(`Downloaded ${filename}`);
  }

  // -------------------- TOOL 15: JSON -> TYPESCRIPT / PYTHON / GO --------------------
  function renderJsonTypesTool(container) {
    const sample = JSON.stringify(
      {
        id: 1042,
        username: "alex_dev",
        isPro: true,
        score: 98.5,
        tags: ["typescript", "backend"],
        profile: { country: "US", verified: true }
      },
      null,
      2
    );

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">JSON → TypeScript / Python / Go</h1>
          <p class="tool-desc">Instantly infer clean TypeScript interfaces, Python dataclasses, or Go structs from any JSON object.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="jtLang" class="select" aria-label="Target language">
            <option value="ts">TypeScript Interface</option>
            <option value="py">Python Dataclass</option>
            <option value="go">Go Struct</option>
          </select>
          <input id="jtRoot" class="input" style="width:130px" value="RootObject" placeholder="Root name" />
          <button id="jtCopy" class="btn btn-primary" type="button">Copy Code</button>
          <button id="jtDownload" class="btn" type="button">Download</button>
        </div>
      </div>
      <div class="split-grid">
        <div>
          <div class="field-label"><span>Input JSON</span></div>
          <textarea id="jtInput" class="textarea" spellcheck="false"></textarea>
        </div>
        <div>
          <div class="field-label"><span>Generated Types</span></div>
          <textarea id="jtOutput" class="textarea" spellcheck="false" readonly></textarea>
        </div>
      </div>
      <div id="jtStatus" class="status-bar">Ready.</div>`;

    const input = container.querySelector("#jtInput");
    const output = container.querySelector("#jtOutput");
    const langEl = container.querySelector("#jtLang");
    const rootEl = container.querySelector("#jtRoot");
    const status = container.querySelector("#jtStatus");

    const pascal = (s) =>
      String(s)
        .replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())
        .replace(/^[a-z]/, (c) => c.toUpperCase()) || "Item";

    function genTS(obj, rootName) {
      const blocks = [];
      function walk(val, name) {
        if (val === null) return "null";
        if (Array.isArray(val)) {
          if (!val.length) return "any[]";
          const inner = walk(val[0], `${name}Item`);
          return `${inner}[]`;
        }
        if (typeof val === "object") {
          const lines = Object.entries(val).map(([k, v]) => `  ${/^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${walk(v, pascal(k))};`);
          blocks.push(`export interface ${name} {\n${lines.join("\n")}\n}`);
          return name;
        }
        return typeof val;
      }
      walk(obj, pascal(rootName));
      return blocks.reverse().join("\n\n");
    }

    function genPy(obj, rootName) {
      const blocks = [];
      function walk(val, name) {
        if (val === null) return "Optional[Any]";
        if (Array.isArray(val)) return val.length ? `List[${walk(val[0], `${name}Item`)}]` : "List[Any]";
        if (typeof val === "boolean") return "bool";
        if (typeof val === "number") return Number.isInteger(val) ? "int" : "float";
        if (typeof val === "string") return "str";
        if (typeof val === "object") {
          const lines = Object.entries(val).map(([k, v]) => `    ${k}: ${walk(v, pascal(k))}`);
          blocks.push(`@dataclass\nclass ${name}:\n${lines.join("\n") || "    pass"}`);
          return name;
        }
        return "Any";
      }
      walk(obj, pascal(rootName));
      return `from dataclasses import dataclass\nfrom typing import Any, List, Optional\n\n` + blocks.join("\n\n");
    }

    function genGo(obj, rootName) {
      const blocks = [];
      function walk(val, name) {
        if (val === null) return "any";
        if (Array.isArray(val)) return val.length ? `[]${walk(val[0], `${name}Item`)}` : "[]any";
        if (typeof val === "boolean") return "bool";
        if (typeof val === "number") return Number.isInteger(val) ? "int" : "float64";
        if (typeof val === "string") return "string";
        if (typeof val === "object") {
          const lines = Object.entries(val).map(([k, v]) => `\t${pascal(k)} ${walk(v, pascal(k))} \`json:"${k}"\``);
          blocks.push(`type ${name} struct {\n${lines.join("\n")}\n}`);
          return name;
        }
        return "any";
      }
      walk(obj, pascal(rootName));
      return blocks.reverse().join("\n\n");
    }

    function run() {
      try {
        const parsed = JSON.parse(input.value);
        const lang = langEl.value;
        const root = rootEl.value.trim() || "RootObject";
        output.value = lang === "ts" ? genTS(parsed, root) : lang === "py" ? genPy(parsed, root) : genGo(parsed, root);
        status.className = "status-bar status-ok";
        status.textContent = `✓ Generated ${lang.toUpperCase()} definitions.`;
      } catch (err) {
        output.value = "";
        status.className = "status-bar status-err";
        status.textContent = `✕ Invalid JSON: ${err.message}`;
      }
    }

    input.value = sample;
    run();
    [input, langEl, rootEl].forEach((el) => el.addEventListener("input", run));
    langEl.addEventListener("change", run);
    container.querySelector("#jtCopy").addEventListener("click", () => window.copyText(output.value, "Types copied!"));
    container.querySelector("#jtDownload").addEventListener("click", () => {
      const ext = langEl.value === "ts" ? "ts" : langEl.value === "py" ? "py" : "go";
      downloadFile(`types.${ext}`, output.value);
    });
  }

  // -------------------- TOOL 16: cURL -> FETCH / PYTHON REQUESTS --------------------
  function renderCurlTool(container) {
    const sampleCurl = `curl -X POST "https://api.example.com/v1/users" \\
  -H "Authorization: Bearer sk_test_12345" \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Alice","role":"admin"}'`;

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">cURL → Fetch &amp; Python Converter</h1>
          <p class="tool-desc">Convert cURL commands into ready-to-run JavaScript fetch() or Python requests code.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="curlTarget" class="select" aria-label="Output language">
            <option value="fetch">JavaScript (fetch)</option>
            <option value="python">Python (requests)</option>
          </select>
          <button id="curlCopy" class="btn btn-primary" type="button">Copy Code</button>
          <button id="curlDownload" class="btn" type="button">Download</button>
        </div>
      </div>
      <div class="split-grid">
        <div>
          <div class="field-label"><span>cURL Command</span></div>
          <textarea id="curlInput" class="textarea" spellcheck="false"></textarea>
        </div>
        <div>
          <div class="field-label"><span>Converted Code</span></div>
          <textarea id="curlOutput" class="textarea" spellcheck="false" readonly></textarea>
        </div>
      </div>
      <div id="curlStatus" class="status-bar">Ready.</div>`;

    const input = container.querySelector("#curlInput");
    const output = container.querySelector("#curlOutput");
    const targetEl = container.querySelector("#curlTarget");
    const status = container.querySelector("#curlStatus");

    function parseCurl(cmd) {
      const cleaned = cmd.replace(/\\\r?\n/g, " ").trim();
      const urlMatch = cleaned.match(/https?:\/\/[^\s'"]+/);
      const url = urlMatch ? urlMatch[0] : "";
      const methodMatch = cleaned.match(/(?:-X|--request)\s+['"]?([A-Z]+)['"]?/i);
      const headers = {};
      const headerRe = /(?:-H|--header)\s+(['"])(.*?)\1/g;
      let m;
      while ((m = headerRe.exec(cleaned)) !== null) {
        const idx = m[2].indexOf(":");
        if (idx > 0) headers[m[2].slice(0, idx).trim()] = m[2].slice(idx + 1).trim();
      }
      const dataMatch = cleaned.match(/(?:-d|--data|--data-raw|--data-binary)\s+(['"])([\s\S]*?)\1/);
      const body = dataMatch ? dataMatch[2] : null;
      const method = methodMatch ? methodMatch[1].toUpperCase() : body ? "POST" : "GET";
      return { url, method, headers, body };
    }

    function run() {
      const { url, method, headers, body } = parseCurl(input.value);
      if (!url) {
        output.value = "";
        status.className = "status-bar status-err";
        status.textContent = "✕ Could not find an http:// or https:// URL in the cURL command.";
        return;
      }

      if (targetEl.value === "fetch") {
        const opts = { method };
        if (Object.keys(headers).length) opts.headers = headers;
        let code = `const response = await fetch(${JSON.stringify(url)}, {\n  method: ${JSON.stringify(method)},`;
        if (Object.keys(headers).length) {
          code += `\n  headers: ${JSON.stringify(headers, null, 2).replace(/\n/g, "\n  ")},`;
        }
        if (body !== null) {
          let isJson = false;
          try { JSON.parse(body); isJson = true; } catch (_) {}
          code += isJson ? `\n  body: JSON.stringify(${body}),` : `\n  body: ${JSON.stringify(body)},`;
        }
        code += `\n});\n\nconst data = await response.json();\nconsole.log(data);`;
        output.value = code;
      } else {
        let code = `import requests\n\nurl = ${JSON.stringify(url)}\n`;
        if (Object.keys(headers).length) {
          code += `headers = ${JSON.stringify(headers, null, 2)}\n`;
        }
        let bodyArg = "";
        if (body !== null) {
          let isJson = false;
          try { JSON.parse(body); isJson = true; } catch (_) {}
          if (isJson) {
            code += `payload = ${body}\n`;
            bodyArg = ", json=payload";
          } else {
            code += `payload = ${JSON.stringify(body)}\n`;
            bodyArg = ", data=payload";
          }
        }
        const hArg = Object.keys(headers).length ? ", headers=headers" : "";
        code += `\nresponse = requests.${method.toLowerCase()}(url${hArg}${bodyArg})\nprint(response.status_code, response.text)`;
        output.value = code;
      }

      status.className = "status-bar status-ok";
      status.textContent = `✓ Parsed ${method} ${url} (${Object.keys(headers).length} headers)`;
    }

    input.value = sampleCurl;
    run();
    input.addEventListener("input", run);
    targetEl.addEventListener("change", run);
    container.querySelector("#curlCopy").addEventListener("click", () => window.copyText(output.value, "Code copied!"));
    container.querySelector("#curlDownload").addEventListener("click", () => {
      downloadFile(targetEl.value === "fetch" ? "request.js" : "request.py", output.value);
    });
  }

  // -------------------- TOOL 17: PASSWORD STRENGTH & GENERATOR --------------------
  function renderPasswordTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Password Generator &amp; Entropy Analyzer</h1>
          <p class="tool-desc">Generate cryptographically secure passwords locally using Web Crypto and measure bit entropy.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="pwGenBtn" class="btn btn-primary" type="button">Regenerate</button>
          <button id="pwCopyBtn" class="btn" type="button">Copy</button>
        </div>
      </div>
      <div class="toolbar">
        <input id="pwOutput" class="input" style="flex:1;font-size:1.1rem;letter-spacing:0.03em" spellcheck="false" />
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:1.1rem;margin-bottom:1rem;padding:0.85rem;background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm)">
        <label style="display:flex;align-items:center;gap:0.5rem;font-size:0.86rem;font-weight:600">
          Length: <span id="pwLenVal">20</span>
          <input id="pwLen" type="range" min="8" max="64" value="20" />
        </label>
        <label style="display:flex;align-items:center;gap:0.35rem;font-size:0.86rem;cursor:pointer"><input id="pwUpper" type="checkbox" checked /> A-Z</label>
        <label style="display:flex;align-items:center;gap:0.35rem;font-size:0.86rem;cursor:pointer"><input id="pwLower" type="checkbox" checked /> a-z</label>
        <label style="display:flex;align-items:center;gap:0.35rem;font-size:0.86rem;cursor:pointer"><input id="pwNum" type="checkbox" checked /> 0-9</label>
        <label style="display:flex;align-items:center;gap:0.35rem;font-size:0.86rem;cursor:pointer"><input id="pwSym" type="checkbox" checked /> !@#$%</label>
      </div>
      <div id="pwStrength" class="status-bar"></div>`;

    const out = container.querySelector("#pwOutput");
    const lenEl = container.querySelector("#pwLen");
    const lenVal = container.querySelector("#pwLenVal");
    const upper = container.querySelector("#pwUpper");
    const lower = container.querySelector("#pwLower");
    const num = container.querySelector("#pwNum");
    const sym = container.querySelector("#pwSym");
    const strengthEl = container.querySelector("#pwStrength");

    function analyze(pw) {
      let pool = 0;
      if (/[a-z]/.test(pw)) pool += 26;
      if (/[A-Z]/.test(pw)) pool += 26;
      if (/[0-9]/.test(pw)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
      const entropy = pw.length && pool ? Math.round(pw.length * Math.log2(pool)) : 0;
      const tier =
        entropy >= 100
          ? { label: "Very Strong", cls: "pill-success" }
          : entropy >= 65
          ? { label: "Strong", cls: "pill-info" }
          : entropy >= 45
          ? { label: "Fair", cls: "pill-warning" }
          : { label: "Weak", cls: "pill-danger" };
      strengthEl.innerHTML = `
        <span>Entropy: <strong>${entropy} bits</strong> · Length: ${pw.length} chars</span>
        <span class="pill ${tier.cls}">${tier.label}</span>`;
    }

    function generate() {
      let chars = "";
      if (upper.checked) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      if (lower.checked) chars += "abcdefghijklmnopqrstuvwxyz";
      if (num.checked) chars += "0123456789";
      if (sym.checked) chars += "!@#$%^&*()-_=+[]{}?";
      if (!chars) chars = "abcdefghijklmnopqrstuvwxyz0123456789";

      const len = Number(lenEl.value);
      lenVal.textContent = len;
      const arr = new Uint32Array(len);
      crypto.getRandomValues(arr);
      let pw = "";
      for (let i = 0; i < len; i++) pw += chars[arr[i] % chars.length];
      out.value = pw;
      analyze(pw);
    }

    [lenEl, upper, lower, num, sym].forEach((el) => el.addEventListener("input", generate));
    out.addEventListener("input", () => analyze(out.value));
    container.querySelector("#pwGenBtn").addEventListener("click", generate);
    container.querySelector("#pwCopyBtn").addEventListener("click", () => window.copyText(out.value, "Password copied!"));
    generate();
  }

  // -------------------- TOOL 18: INTERACTIVE DEVELOPER CHEAT SHEETS --------------------
  const CHEATS = {
    Git: [
      ["git status -s", "Compact working tree status"],
      ["git checkout -b feat/name", "Create and switch to a new branch"],
      ["git commit --amend --no-edit", "Add staged changes to previous commit"],
      ["git reset --soft HEAD~1", "Undo last commit, keeping changes staged"],
      ["git stash push -m 'wip'", "Temporarily shelve uncommitted changes"],
      ["git log --oneline --graph -n 15", "Visual commit history graph"],
      ["git rebase -i HEAD~3", "Interactive squash/reorder last 3 commits"],
      ["git cherry-pick <hash>", "Apply a specific commit onto current branch"]
    ],
    Linux: [
      ["ls -lah", "List all files with human-readable sizes"],
      ["grep -rnw '.' -e 'pattern'", "Recursive search for exact word in directory"],
      ["find . -name '*.log' -mtime +7 -delete", "Delete .log files older than 7 days"],
      ["lsof -i :8080", "Find which process is listening on port 8080"],
      ["tar -czvf archive.tar.gz folder/", "Compress directory into .tar.gz"],
      ["chmod 600 ~/.ssh/id_ed25519", "Lock down private SSH key permissions"],
      ["df -h && du -sh *", "Check disk free space and folder sizes"],
      ["tail -f /var/log/syslog", "Follow live log output in real time"]
    ],
    Docker: [
      ["docker ps -a", "List all running and stopped containers"],
      ["docker build -t myapp:latest .", "Build image from local Dockerfile"],
      ["docker run -d -p 8080:80 myapp:latest", "Run container detached with port mapping"],
      ["docker exec -it <container> sh", "Open interactive shell inside container"],
      ["docker logs -f --tail 100 <container>", "Stream last 100 lines of container logs"],
      ["docker compose up -d --build", "Rebuild and start services in background"],
      ["docker system prune -af", "Remove unused images, containers, and networks"]
    ],
    "HTTP Codes": [
      ["200 OK", "Request succeeded normally"],
      ["201 Created", "New resource created (typically POST)"],
      ["204 No Content", "Succeeded with empty response body (DELETE/PUT)"],
      ["301 Moved Permanently", "Permanent SEO-friendly URL redirect"],
      ["400 Bad Request", "Malformed syntax or invalid parameters"],
      ["401 Unauthorized", "Missing or invalid authentication credentials"],
      ["403 Forbidden", "Authenticated, but lacking permission"],
      ["404 Not Found", "Requested resource does not exist"],
      ["429 Too Many Requests", "Rate limit exceeded — apply backoff"],
      ["500 Internal Server Error", "Unhandled exception on the server"],
      ["502 Bad Gateway", "Invalid response from upstream server"],
      ["503 Service Unavailable", "Server temporarily overloaded or in maintenance"]
    ],
    "Big-O": [
      ["O(1) — Constant", "Hash table lookup, array index access"],
      ["O(log n) — Logarithmic", "Binary search, balanced BST lookup"],
      ["O(n) — Linear", "Single array scan, linked list traversal"],
      ["O(n log n) — Linearithmic", "Merge sort, Timsort, Heapsort average/worst"],
      ["O(n²) — Quadratic", "Nested loops, Bubble/Insertion sort worst case"],
      ["O(2ⁿ) — Exponential", "Naive recursive Fibonacci, subset generation"]
    ]
  };

  function renderCheatSheetsTool(container) {
    const tabs = Object.keys(CHEATS);
    let activeTab = tabs[0];

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Interactive Developer Cheat Sheets</h1>
          <p class="tool-desc">Quick copyable reference for Git, Linux/Bash, Docker, HTTP Status Codes, and Big-O complexity.</p>
        </div>
      </div>
      <div class="toolbar">
        <div id="csTabs" class="category-bar" style="margin:0;flex:1"></div>
        <input id="csFilter" class="input" style="min-width:210px" placeholder="Filter commands or codes..." />
      </div>
      <div id="csList" class="kv-list"></div>`;

    const tabsEl = container.querySelector("#csTabs");
    const filterEl = container.querySelector("#csFilter");
    const listEl = container.querySelector("#csList");

    function render() {
      const q = filterEl.value.trim().toLowerCase();
      tabsEl.innerHTML = tabs
        .map((t) => `<button class="cat-pill ${activeTab === t ? "active" : ""}" data-tab="${t}" type="button">${t}</button>`)
        .join("");

      tabsEl.querySelectorAll("[data-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTab = btn.dataset.tab;
          render();
        });
      });

      const source = q
        ? Object.entries(CHEATS).flatMap(([cat, rows]) => rows.map(([cmd, desc]) => [cmd, `[${cat}] ${desc}`]))
        : CHEATS[activeTab];

      const filtered = source.filter(
        ([cmd, desc]) => !q || cmd.toLowerCase().includes(q) || desc.toLowerCase().includes(q)
      );

      listEl.innerHTML = filtered.length
        ? filtered
            .map(
              ([cmd, desc]) => `
            <div class="kv-row" style="grid-template-columns:minmax(220px, 1.1fr) minmax(0, 1.4fr) auto">
              <code class="kv-val" style="color:var(--accent);font-weight:600">${escapeHtml(cmd)}</code>
              <span style="color:var(--text-muted);font-size:0.86rem">${escapeHtml(desc)}</span>
              <button class="btn btn-sm" data-copy="${escapeHtml(cmd)}" type="button">Copy</button>
            </div>`
            )
            .join("")
        : `<div class="status-bar">No matching entries found.</div>`;

      listEl.querySelectorAll("[data-copy]").forEach((btn) => {
        btn.addEventListener("click", () => window.copyText(btn.dataset.copy, "Copied!"));
      });
    }

    filterEl.addEventListener("input", render);
    render();
  }

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat([
    {
      id: "json-types",
      icon: "TS",
      name: "JSON → Types",
      category: "Data & JSON",
      desc: "Generate TypeScript interfaces, Python dataclasses, or Go structs from any JSON payload.",
      keywords: "json typescript interface python dataclass go struct codegen",
      render: renderJsonTypesTool,
      guide: `
        <h2>Generating Static Types from JSON</h2>
        <p>When integrating third-party REST APIs, hand-writing TypeScript interfaces, Python dataclasses, or Go structs is tedious and error-prone. Paste any sample JSON response to infer nested types instantly in your browser.</p>`
    },
    {
      id: "curl",
      icon: "API",
      name: "cURL → Fetch/Py",
      category: "Web & Code",
      desc: "Convert cURL commands into clean JavaScript fetch() or Python requests code.",
      keywords: "curl fetch javascript python requests http api convert",
      render: renderCurlTool,
      guide: `
        <h2>Converting cURL to Application Code</h2>
        <p>API documentation and browser DevTools ("Copy as cURL") export requests as shell commands. This converter extracts the HTTP method, URL, headers, and JSON body into idiomatic JavaScript <code>fetch()</code> or Python <code>requests</code> snippets.</p>`
    },
    {
      id: "password",
      icon: "🔑",
      name: "Password Gen",
      category: "Security & Crypto",
      desc: "Generate CSPRNG passwords with live bit-entropy strength analysis.",
      keywords: "password generator entropy random secure key strength crypto",
      render: renderPasswordTool,
      guide: `
        <h2>How Password Entropy Is Measured</h2>
        <p>Password strength depends on unpredictability, measured in <strong>bits of entropy</strong>: <code>length × log₂(character_pool)</code>. A 20-character random password using uppercase, lowercase, digits, and symbols exceeds 120 bits of entropy — resistant to modern brute-force attacks.</p>`
    },
    {
      id: "cheatsheets",
      icon: "📚",
      name: "Cheat Sheets",
      category: "Networking & Linux",
      desc: "Searchable one-click copy cheat sheets for Git, Linux, Docker, HTTP Status Codes, and Big-O.",
      keywords: "cheat sheet git linux bash docker http status codes big-o reference",
      render: renderCheatSheetsTool,
      guide: `
        <h2>Everyday Engineering Reference</h2>
        <p>Keep these high-frequency Git, Linux, Docker, HTTP, and Big-O references one click away. Type in the filter box above to search across all five cheat sheets simultaneously.</p>`
    }
  ]);
})();
