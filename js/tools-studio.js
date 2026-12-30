/**
 * Syntraxel — Interactive Studios: Live HTML/CSS/JS Playground, CS Interview Quiz Hub, Saved Snippets Vault
 */
(function () {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // ==================== 1. LIVE HTML / CSS / JS PLAYGROUND (MINI CODEPEN) ====================
  const PLAY_PRESETS = {
    counter: {
      html: `<div class="card">\n  <h2>Interactive Counter</h2>\n  <p id="val">0</p>\n  <div class="row">\n    <button onclick="step(-1)">−1</button>\n    <button class="primary" onclick="step(1)">+1</button>\n  </div>\n</div>`,
      css: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui, sans-serif; background: linear-gradient(135deg, #eef2ff, #e0f2fe); }\n.card { background: #fff; padding: 24px 32px; border-radius: 18px; text-align: center; box-shadow: 0 16px 36px rgba(79,70,229,0.14); }\nh2 { margin: 0 0 8px; font-size: 18px; color: #0f172a; }\n#val { font-size: 46px; font-weight: 800; margin: 8px 0 16px; color: #4f46e5; }\n.row { display: flex; gap: 10px; justify-content: center; }\nbutton { padding: 8px 18px; border-radius: 10px; border: 1px solid #cbd5e1; background: #fff; font-weight: 700; cursor: pointer; }\nbutton.primary { background: linear-gradient(135deg, #4f46e5, #0ea5e9); color: #fff; border: none; }`,
      js: `let count = 0;\nfunction step(n) {\n  count += n;\n  document.getElementById('val').textContent = count;\n}`
    },
    card: {
      html: `<div class="glass">\n  <span class="dot"></span>\n  <h3>Syntraxel UI</h3>\n  <p>Edit HTML, CSS, or JS and watch it update live.</p>\n</div>`,
      css: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui, sans-serif; background: linear-gradient(135deg, #6366f1, #ec4899); }\n.glass { width: 260px; padding: 24px; border-radius: 20px; background: rgba(255,255,255,0.18); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.35); color: #fff; box-shadow: 0 20px 40px rgba(0,0,0,0.2); }\n.dot { display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #34d399; margin-bottom: 8px; }\nh3 { margin: 0 0 6px; }\np { margin: 0; font-size: 14px; opacity: 0.9; }`,
      js: `console.log("Glass card ready!");`
    }
  };

  function renderPlaygroundTool(container) {
    let activeTab = "html";
    const state = { ...PLAY_PRESETS.counter };

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Live HTML / CSS / JS Playground</h1>
          <p class="tool-desc">Prototype HTML, CSS, and JavaScript side-by-side with an instant sandboxed live preview.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="pgPreset" class="select" aria-label="Load preset">
            <option value="counter">Preset: Counter App</option>
            <option value="card">Preset: Glass UI Card</option>
          </select>
          <button id="pgRun" class="btn btn-primary" type="button">▶ Run</button>
          <button id="pgDownload" class="btn" type="button">Download HTML</button>
        </div>
      </div>

      <div class="split-grid" style="align-items:stretch">
        <div style="display:flex;flex-direction:column;gap:0.65rem">
          <div class="toolbar" style="margin:0">
            <button class="cat-pill active" data-pgtab="html" type="button">HTML</button>
            <button class="cat-pill" data-pgtab="css" type="button">CSS</button>
            <button class="cat-pill" data-pgtab="js" type="button">JavaScript</button>
          </div>
          <textarea id="pgEditor" class="textarea" style="min-height:320px;flex:1" spellcheck="false"></textarea>
        </div>
        <div style="display:flex;flex-direction:column;gap:0.65rem">
          <div class="field-label" style="margin:0;padding:0.45rem 0"><span>Sandboxed Live Preview</span></div>
          <iframe id="pgFrame" title="Live code preview" sandbox="allow-scripts" style="width:100%;min-height:320px;flex:1;border:1px solid var(--border);border-radius:14px;background:#ffffff"></iframe>
        </div>
      </div>`;

    const editor = container.querySelector("#pgEditor");
    const frame = container.querySelector("#pgFrame");
    const presetEl = container.querySelector("#pgPreset");
    const tabs = container.querySelectorAll("[data-pgtab]");

    function buildDoc() {
      return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${state.css}</style></head><body>${state.html}<script>${state.js}<\/script></body></html>`;
    }

    function runPreview() {
      frame.srcdoc = buildDoc();
    }

    function switchTab(tab) {
      activeTab = tab;
      tabs.forEach((b) => b.classList.toggle("active", b.dataset.pgtab === tab));
      editor.value = state[tab];
    }

    tabs.forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.pgtab)));
    let timer = null;
    editor.addEventListener("input", () => {
      state[activeTab] = editor.value;
      clearTimeout(timer);
      timer = setTimeout(runPreview, 260);
    });

    presetEl.addEventListener("change", () => {
      Object.assign(state, PLAY_PRESETS[presetEl.value]);
      switchTab(activeTab);
      runPreview();
    });

    container.querySelector("#pgRun").addEventListener("click", runPreview);
    container.querySelector("#pgDownload").addEventListener("click", () => {
      const blob = new Blob([buildDoc()], { type: "text/html;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "syntraxel-playground.html";
      a.click();
      URL.revokeObjectURL(a.href);
      window.showToast("Downloaded HTML file!");
    });

    switchTab("html");
    runPreview();
  }

  // ==================== 2. CS & DEVELOPER INTERVIEW QUIZ HUB ====================
  const QUIZZES = {
    JavaScript: [
      { q: "What does `typeof null` return in JavaScript?", opts: ['"null"', '"object"', '"undefined"', '"boolean"'], ans: 1, exp: "Due to a historic bug in JS v1, `typeof null` evaluates to `'object'`." },
      { q: "Which method creates a new array with elements that pass a test?", opts: ["forEach()", "map()", "filter()", "reduce()"], ans: 2, exp: "`Array.prototype.filter()` returns a new array containing only elements where the callback returns truthy." },
      { q: "What is the output of `[1, 2, 3].map(x => x * 2)`?", opts: ["[2, 4, 6]", "6", "[1, 2, 3]", "undefined"], ans: 0, exp: "`map()` transforms each element and returns a new array of the same length." },
      { q: "Which keyword declares a block-scoped variable that cannot be reassigned?", opts: ["var", "let", "const", "static"], ans: 2, exp: "`const` creates a block-scoped binding whose reference cannot be reassigned." },
      { q: "Which Promise combinator resolves as soon as ALL promises fulfill, or rejects on the first rejection?", opts: ["Promise.race()", "Promise.all()", "Promise.any()", "Promise.allSettled()"], ans: 1, exp: "`Promise.all()` waits for every promise to fulfill and short-circuits on the first rejection." }
    ],
    Python: [
      { q: "Which Python data structure is immutable?", opts: ["list", "dict", "set", "tuple"], ans: 3, exp: "Tuples cannot be modified after creation, making them hashable (if elements are hashable)." },
      { q: "What is the average time complexity of `x in my_dict` in Python?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: 0, exp: "Python dictionaries use hash tables, giving O(1) average-case membership lookup." },
      { q: "What does `[x**2 for x in range(4)]` produce?", opts: ["[1, 4, 9, 16]", "[0, 1, 4, 9]", "[0, 2, 4, 6]", "(0, 1, 4, 9)"], ans: 1, exp: "`range(4)` yields 0, 1, 2, 3 — squared gives `[0, 1, 4, 9]`." },
      { q: "Which keyword is used to create a generator function in Python?", opts: ["return", "async", "yield", "gen"], ans: 2, exp: "`yield` pauses function execution and produces values lazily one at a time." },
      { q: "What does `len({'a': 1, 'b': 2, 'a': 3})` return?", opts: ["3", "2", "1", "Raises KeyError"], ans: 1, exp: "Dictionary keys are unique; the second `'a'` overwrites the first, leaving 2 keys." }
    ],
    SQL: [
      { q: "Which SQL clause filters groups AFTER `GROUP BY`?", opts: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"], ans: 1, exp: "`WHERE` filters rows before grouping; `HAVING` filters aggregated groups afterward." },
      { q: "Which JOIN returns all rows from the left table and matching rows from the right?", opts: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"], ans: 1, exp: "`LEFT JOIN` preserves every left-table row, filling unmatched right columns with `NULL`." },
      { q: "What is the primary purpose of a database B-Tree index?", opts: ["Encrypt data", "Compress rows", "Speed up lookups & range queries", "Prevent SQL injection"], ans: 2, exp: "B-Tree indexes reduce lookup complexity from O(n) full scans to O(log n)." },
      { q: "Which SQL command removes all rows from a table without logging individual row deletions?", opts: ["DELETE", "DROP", "TRUNCATE", "REMOVE"], ans: 2, exp: "`TRUNCATE TABLE` quickly deallocates table data pages while keeping the table schema." },
      { q: "What does `COUNT(*)` count compared to `COUNT(column)`?", opts: ["Identical always", "`COUNT(*)` includes NULLs; `COUNT(col)` skips NULLs", "`COUNT(*)` skips NULLs", "Only distinct rows"], ans: 1, exp: "`COUNT(*)` counts every row, whereas `COUNT(column)` ignores rows where `column IS NULL`." }
    ],
    Linux: [
      { q: "What permissions does `chmod 600 id_ed25519` grant?", opts: ["rwxr-xr-x", "rw-r--r--", "rw-------", "r--------"], ans: 2, exp: "6 = read (4) + write (2) for owner; 0 for group and others (`-rw-------`)." },
      { q: "Which command shows which process is listening on TCP port 8080?", opts: ["chmod 8080", "lsof -i :8080", "df -h 8080", "tar -tzf 8080"], ans: 1, exp: "`lsof -i :8080` lists open network sockets bound to port 8080." },
      { q: "What does the pipe operator `|` do in Bash?", opts: ["Runs commands in parallel", "Passes stdout of left command as stdin to right", "Appends output to a file", "Runs right only on error"], ans: 1, exp: "Pipes connect the standard output of one process directly to the standard input of the next." },
      { q: "Which file stores per-user cron jobs?", opts: ["/etc/hosts", "crontab -e", "/etc/fstab", "~/.bashrc"], ans: 1, exp: "`crontab -e` opens the current user's scheduled cron table for editing." },
      { q: "What does `grep -rn 'TODO' .` do?", opts: ["Deletes TODO files", "Recursively searches for 'TODO' with line numbers", "Renames files to TODO", "Counts disk usage"], ans: 1, exp: "`-r` searches recursively and `-n` prints matching line numbers." }
    ],
    "Networking & Big-O": [
      { q: "How many usable host IPv4 addresses are in a `/24` subnet?", opts: ["256", "254", "255", "128"], ans: 1, exp: "2⁸ = 256 total addresses minus 2 (network ID and broadcast) = 254 usable hosts." },
      { q: "Which HTTP status code means 'Too Many Requests' (rate limited)?", opts: ["403", "409", "429", "503"], ans: 2, exp: "`429 Too Many Requests` signals that the client exceeded its rate limit." },
      { q: "What is the time complexity of Binary Search on a sorted array?", opts: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], ans: 1, exp: "Binary search halves the search space on each step → O(log n)." },
      { q: "Which default TCP port does PostgreSQL use?", opts: ["3306", "5432", "6379", "27017"], ans: 1, exp: "PostgreSQL listens on port 5432 (MySQL=3306, Redis=6379, MongoDB=27017)." },
      { q: "What is the worst-case time complexity of Merge Sort?", opts: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"], ans: 1, exp: "Merge Sort always divides into halves and merges in linear time → guaranteed O(n log n)." }
    ]
  };

  function renderQuizTool(container) {
    const tracks = Object.keys(QUIZZES);
    let track = tracks[0], idx = 0, score = 0, answered = false;

    function render() {
      const list = QUIZZES[track];
      const done = idx >= list.length;

      container.innerHTML = `
        <div class="tool-header">
          <div>
            <h1 class="tool-title">CS &amp; Developer Interview Quiz Hub</h1>
            <p class="tool-desc">Sharpen your JavaScript, Python, SQL, Linux, and Networking skills with instant explanations.</p>
          </div>
          <span class="pill pill-info">Score: ${score} / ${list.length}</span>
        </div>

        <div class="category-bar" style="justify-content:flex-start;margin-bottom:1.2rem">
          ${tracks.map((t) => `<button class="cat-pill ${track === t ? "active" : ""}" data-qtrack="${t}" type="button">${t}</button>`).join("")}
        </div>

        ${
          done
            ? `<div style="text-align:center;padding:2rem 1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:16px">
                <h2 style="margin:0 0 0.5rem;font-family:var(--font-display)">Quiz Complete! 🎉</h2>
                <p style="font-size:1.05rem;color:var(--text-muted);margin:0 0 1.2rem">You scored <strong>${score} out of ${list.length}</strong> in <strong>${track}</strong>.</p>
                <button id="qRetry" class="btn btn-primary" type="button">Try Again</button>
              </div>`
            : `<div style="background:var(--bg-input);border:1px solid var(--border);border-radius:16px;padding:1.35rem">
                <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:var(--text-dim);font-weight:700;margin-bottom:0.6rem">
                  <span>Question ${idx + 1} of ${list.length}</span>
                  <span>${track}</span>
                </div>
                <h2 style="margin:0 0 1rem;font-size:1.15rem;font-family:var(--font-display)">${esc(list[idx].q)}</h2>
                <div id="qOpts" style="display:grid;gap:0.6rem">
                  ${list[idx].opts.map((o, i) => `<button class="btn" data-qopt="${i}" type="button" style="justify-content:flex-start;padding:0.75rem 1rem;font-size:0.9rem">${esc(o)}</button>`).join("")}
                </div>
                <div id="qFeedback" style="margin-top:1rem"></div>
              </div>`
        }`;

      container.querySelectorAll("[data-qtrack]").forEach((b) => {
        b.addEventListener("click", () => {
          track = b.dataset.qtrack; idx = 0; score = 0; answered = false;
          render();
        });
      });

      container.querySelector("#qRetry")?.addEventListener("click", () => {
        idx = 0; score = 0; answered = false; render();
      });

      container.querySelectorAll("[data-qopt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const pick = Number(btn.dataset.qopt);
          const item = list[idx];
          const ok = pick === item.ans;
          if (ok) score++;

          container.querySelectorAll("[data-qopt]").forEach((b, i) => {
            b.disabled = true;
            if (i === item.ans) { b.style.borderColor = "var(--success)"; b.style.background = "var(--success-soft)"; }
            else if (i === pick && !ok) { b.style.borderColor = "var(--danger)"; b.style.background = "var(--danger-soft)"; }
          });

          const fb = container.querySelector("#qFeedback");
          fb.innerHTML = `
            <div class="status-bar" style="margin-top:0">
              <span><strong class="${ok ? "status-ok" : "status-err"}">${ok ? "✓ Correct!" : "✕ Not quite."}</strong> ${esc(item.exp)}</span>
              <button id="qNext" class="btn btn-primary btn-sm" type="button">${idx + 1 < list.length ? "Next →" : "See Score"}</button>
            </div>`;
          fb.querySelector("#qNext").addEventListener("click", () => {
            idx++; answered = false; render();
          });
        });
      });
    }

    render();
  }

  // ==================== 3. SAVED SNIPPETS VAULT ====================
  const STORAGE_KEY = "syntraxel_snippets_v1";
  const DEFAULT_SNIPPETS = [
    { id: "s1", title: "Docker Clean Up", lang: "Bash", code: "docker system prune -af --volumes" },
    { id: "s2", title: "PostgreSQL Active Connections", lang: "SQL", code: "SELECT pid, usename, state, query FROM pg_stat_activity WHERE state = 'active';" }
  ];

  function loadSnippets() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [...DEFAULT_SNIPPETS];
    } catch (_) {
      return [...DEFAULT_SNIPPETS];
    }
  }

  function renderSnippetsTool(container) {
    let snippets = loadSnippets();
    let filter = "";

    function save() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(snippets));
    }

    function render() {
      const q = filter.trim().toLowerCase();
      const visible = snippets.filter(
        (s) => !q || s.title.toLowerCase().includes(q) || s.lang.toLowerCase().includes(q) || s.code.toLowerCase().includes(q)
      );

      container.innerHTML = `
        <div class="tool-header">
          <div>
            <h1 class="tool-title">Saved Snippets Vault</h1>
            <p class="tool-desc">Save, tag, search, and copy your reusable commands, SQL queries, and code snippets locally.</p>
          </div>
          <div class="toolbar" style="margin:0">
            <button id="snExport" class="btn" type="button">Export JSON</button>
          </div>
        </div>

        <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:14px;padding:1rem;margin-bottom:1.25rem">
          <div class="toolbar" style="margin-bottom:0.65rem">
            <input id="snTitle" class="input" style="flex:1;min-width:180px" placeholder="Snippet title (e.g. Git undo last commit)" />
            <select id="snLang" class="select">
              <option>JavaScript</option><option>Python</option><option>SQL</option><option>Bash</option><option>JSON</option><option>Regex</option><option>CSS</option>
            </select>
            <button id="snAdd" class="btn btn-primary" type="button">+ Save Snippet</button>
          </div>
          <textarea id="snCode" class="textarea" style="min-height:95px" spellcheck="false" placeholder="Paste code, command, or query here..."></textarea>
        </div>

        <div class="toolbar">
          <input id="snFilter" class="input" style="flex:1" value="${esc(filter)}" placeholder="Search saved snippets..." />
          <span class="pill pill-info">${snippets.length} saved</span>
        </div>

        <div style="display:grid;gap:0.85rem">
          ${
            visible.length
              ? visible
                  .map(
                    (s) => `
                  <div style="background:var(--bg-elevated);border:1px solid var(--border);border-radius:14px;padding:1rem;box-shadow:var(--shadow-sm)">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:0.6rem;margin-bottom:0.55rem">
                      <div style="display:flex;align-items:center;gap:0.55rem">
                        <strong>${esc(s.title)}</strong>
                        <span class="pill pill-info">${esc(s.lang)}</span>
                      </div>
                      <div style="display:flex;gap:0.4rem">
                        <button class="btn btn-sm" data-sncopy="${s.id}" type="button">Copy</button>
                        <button class="btn btn-sm" data-sndel="${s.id}" type="button">Delete</button>
                      </div>
                    </div>
                    <pre class="code-output" style="min-height:0;margin:0;padding:0.75rem">${esc(s.code)}</pre>
                  </div>`
                  )
                  .join("")
              : `<div class="status-bar">No snippets found. Add one above!</div>`
          }
        </div>`;

      container.querySelector("#snAdd").addEventListener("click", () => {
        const title = container.querySelector("#snTitle").value.trim();
        const lang = container.querySelector("#snLang").value;
        const code = container.querySelector("#snCode").value.trim();
        if (!title || !code) {
          window.showToast("Enter both a title and code");
          return;
        }
        snippets.unshift({ id: `sn_${Date.now()}`, title, lang, code });
        save();
        window.showToast("Snippet saved!");
        render();
      });

      const filterEl = container.querySelector("#snFilter");
      filterEl.addEventListener("input", () => {
        filter = filterEl.value;
        render();
        const nextFilter = container.querySelector("#snFilter");
        nextFilter.focus();
        nextFilter.setSelectionRange(filter.length, filter.length);
      });

      container.querySelector("#snExport").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(snippets, null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "syntraxel-snippets.json";
        a.click();
        URL.revokeObjectURL(a.href);
        window.showToast("Exported snippets backup!");
      });

      container.querySelectorAll("[data-sncopy]").forEach((b) => {
        b.addEventListener("click", () => {
          const item = snippets.find((x) => x.id === b.dataset.sncopy);
          if (item) window.copyText(item.code, "Snippet copied!");
        });
      });

      container.querySelectorAll("[data-sndel]").forEach((b) => {
        b.addEventListener("click", () => {
          snippets = snippets.filter((x) => x.id !== b.dataset.sndel);
          save();
          window.showToast("Snippet deleted");
          render();
        });
      });
    }

    render();
  }

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat([
    {
      id: "playground",
      icon: "LIVE",
      name: "Live Playground",
      category: "Creative & Visual",
      desc: "Write HTML, CSS, and JavaScript side-by-side with an instant sandboxed preview and HTML export.",
      keywords: "playground codepen html css js live preview sandbox editor",
      render: renderPlaygroundTool,
      guide: `<h2>HTML / CSS / JS Live Sandbox</h2><p>Quickly prototype UI components, test CSS layouts, or debug small JavaScript interactions inside an isolated browser iframe — then export the entire prototype as a single self-contained HTML file.</p>`
    },
    {
      id: "quiz",
      icon: "QUIZ",
      name: "CS Interview Quiz",
      category: "Networking & Linux",
      desc: "Practice JavaScript, Python, SQL, Linux, and Networking interview questions with instant explanations.",
      keywords: "quiz interview prep cs javascript python sql linux networking practice",
      render: renderQuizTool,
      guide: `<h2>Technical Interview Practice</h2><p>Test your fundamentals across five core engineering domains. Every question gives immediate feedback and a concise technical explanation.</p>`
    },
    {
      id: "snippets",
      icon: "VAULT",
      name: "Snippets Vault",
      category: "Generators & Mock",
      desc: "Save, tag, search, and export your frequently used code snippets, SQL queries, and CLI commands locally.",
      keywords: "snippets vault scratchpad save code notes localstorage bookmarks",
      render: renderSnippetsTool,
      guide: `<h2>Local Developer Snippets Vault</h2><p>All saved snippets are stored privately in your browser's <code>localStorage</code>. Use the <strong>Export JSON</strong> button anytime to back up your library.</p>`
    }
  ]);
})();
