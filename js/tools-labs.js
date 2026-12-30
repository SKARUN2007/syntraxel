/**
 * Syntraxel — Flagship Interactive Labs: Flowchart/Mermaid Studio, Live SQLite Sandbox, System Design Whiteboard
 */
(function () {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // ==================== 1. FLOWCHART & DIAGRAM STUDIO (MERMAID LIVE) ====================
  const MERMAID_PRESETS = {
    flowchart: `flowchart LR\n  A[User Request] --> B{Authenticated?}\n  B -- Yes --> C[Load Dashboard]\n  B -- No --> D[Login Page]\n  C --> E[(Database)]\n  D --> B`,
    sequence: `sequenceDiagram\n  participant Client\n  participant API\n  participant DB\n  Client->>API: POST /login\n  API->>DB: Verify Credentials\n  DB-->>API: User Record\n  API-->>Client: 200 OK + JWT`,
    er: `erDiagram\n  USER ||--o{ ORDER : places\n  ORDER ||--|{ LINE_ITEM : contains\n  PRODUCT ||--o{ LINE_ITEM : includes`,
    arch: `flowchart TD\n  Client[Browser / PWA] --> CDN[Vercel Edge CDN]\n  CDN --> API[API Gateway]\n  API --> Cache[(Redis Cache)]\n  API --> DB[(PostgreSQL)]`
  };

  let mermaidReady = null;
  function loadMermaid() {
    if (mermaidReady) return mermaidReady;
    mermaidReady = new Promise((resolve, reject) => {
      if (window.mermaid) return resolve(window.mermaid);
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js";
      s.onload = () => {
        window.mermaid.initialize({ startOnLoad: false, theme: "default", securityLevel: "loose" });
        resolve(window.mermaid);
      };
      s.onerror = () => { mermaidReady = null; reject(new Error("Could not load Mermaid.js CDN.")); };
      document.head.appendChild(s);
    });
    return mermaidReady;
  }

  function renderDiagramStudio(c) {
    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Flowchart &amp; Diagram Studio (Mermaid)</h1>
          <p class="tool-desc">Write simple text to generate crisp Flowcharts, Sequence Diagrams, and ER Diagrams with SVG &amp; PNG download.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="dgPreset" class="select">
            <option value="flowchart">Flowchart</option>
            <option value="sequence">Sequence Diagram</option>
            <option value="er">ER Diagram</option>
            <option value="arch">System Architecture</option>
          </select>
          <button id="dgSvg" class="btn btn-primary" type="button">Download SVG</button>
          <button id="dgPng" class="btn" type="button">Download PNG</button>
        </div>
      </div>
      <div class="split-grid" style="align-items:stretch">
        <div>
          <div class="field-label"><span>Mermaid Diagram Code</span></div>
          <textarea id="dgCode" class="textarea" style="min-height:300px" spellcheck="false"></textarea>
        </div>
        <div>
          <div class="field-label"><span>Live Vector Diagram</span></div>
          <div id="dgPreview" style="min-height:300px;padding:1.2rem;background:#ffffff;border:1px solid var(--border);border-radius:14px;display:flex;align-items:center;justify-content:center;overflow:auto">Loading diagram renderer...</div>
        </div>
      </div>
      <div id="dgStatus" class="status-bar">Ready.</div>`;

    const presetEl = c.querySelector("#dgPreset");
    const codeEl = c.querySelector("#dgCode");
    const prevEl = c.querySelector("#dgPreview");
    const statusEl = c.querySelector("#dgStatus");
    let latestSvg = "";
    let renderCount = 0;

    async function render() {
      const code = codeEl.value.trim();
      if (!code) { prevEl.innerHTML = "Enter Mermaid syntax on the left."; latestSvg = ""; return; }
      try {
        const m = await loadMermaid();
        const id = `mmd_${Date.now()}_${++renderCount}`;
        const { svg } = await m.render(id, code);
        latestSvg = svg;
        prevEl.innerHTML = svg;
        statusEl.className = "status-bar status-ok";
        statusEl.textContent = "✓ Diagram rendered";
      } catch (e) {
        statusEl.className = "status-bar status-err";
        statusEl.textContent = `✕ Syntax error: ${e.message || e}`;
      }
    }

    codeEl.value = MERMAID_PRESETS.flowchart;
    let timer = null;
    codeEl.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(render, 280); });
    presetEl.addEventListener("change", () => { codeEl.value = MERMAID_PRESETS[presetEl.value]; render(); });

    c.querySelector("#dgSvg").addEventListener("click", () => {
      if (!latestSvg) return;
      const blob = new Blob([latestSvg], { type: "image/svg+xml;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob); a.download = "syntraxel-diagram.svg"; a.click();
      URL.revokeObjectURL(a.href); window.showToast("Downloaded SVG diagram!");
    });

    c.querySelector("#dgPng").addEventListener("click", () => {
      if (!latestSvg) return;
      const svgEl = prevEl.querySelector("svg");
      const rect = svgEl ? svgEl.getBoundingClientRect() : { width: 800, height: 500 };
      const w = Math.max(400, Math.ceil(rect.width * 2)), h = Math.max(300, Math.ceil(rect.height * 2));
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const a = document.createElement("a");
        a.download = "syntraxel-diagram.png"; a.href = canvas.toDataURL("image/png"); a.click();
        window.showToast("Downloaded 2× PNG diagram!");
      };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(latestSvg);
    });

    render();
  }

  // ==================== 2. LIVE SQL SANDBOX (REAL SQLITE WEBASSEMBLY) ====================
  const SQL_SEED = `
    CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, plan TEXT, country TEXT);
    INSERT INTO users VALUES (1,'Alice Chen','Pro','US'),(2,'Bob Patel','Free','IN'),(3,'Cara Diaz','Pro','ES'),(4,'David Kim','Enterprise','KR'),(5,'Elena Silva','Free','BR');
    CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, product TEXT, amount REAL, created_at TEXT);
    INSERT INTO orders VALUES (101,1,'Cloud Pack',49.00,'2026-01-12'),(102,1,'API Add-on',19.00,'2026-02-04'),(103,3,'Cloud Pack',49.00,'2026-02-18'),(104,4,'Enterprise Suite',299.00,'2026-03-01'),(105,2,'Starter Kit',9.00,'2026-03-10');
  `;

  const SQL_SAMPLES = {
    join: `SELECT u.name, u.plan, COUNT(o.id) AS orders, ROUND(SUM(o.amount), 2) AS total_spent\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY u.id\nORDER BY total_spent DESC;`,
    users: `SELECT * FROM users ORDER BY id;`,
    orders: `SELECT * FROM orders WHERE amount >= 20 ORDER BY amount DESC;`,
    schema: `SELECT name, sql FROM sqlite_master WHERE type = 'table';`
  };

  let sqlJsPromise = null;
  function loadSqlJs() {
    if (sqlJsPromise) return sqlJsPromise;
    sqlJsPromise = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-wasm.js";
      s.onload = async () => {
        try {
          const SQL = await window.initSqlJs({ locateFile: (f) => `https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/${f}` });
          resolve(SQL);
        } catch (e) { sqlJsPromise = null; reject(e); }
      };
      s.onerror = () => { sqlJsPromise = null; reject(new Error("Could not load sql.js WebAssembly.")); };
      document.head.appendChild(s);
    });
    return sqlJsPromise;
  }

  function renderSqlSandbox(c) {
    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Live SQL Sandbox (SQLite WebAssembly)</h1>
          <p class="tool-desc">Run real SQLite queries locally against preloaded <code>users</code> and <code>orders</code> tables — ideal for SQL practice and interviews.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button class="btn btn-sm" data-sql="join" type="button">JOIN + GROUP BY</button>
          <button class="btn btn-sm" data-sql="users" type="button">SELECT users</button>
          <button class="btn btn-sm" data-sql="orders" type="button">Filter orders</button>
          <button id="sqReset" class="btn btn-sm" type="button">Reset DB</button>
          <button id="sqRun" class="btn btn-primary" type="button">▶ Run SQL</button>
        </div>
      </div>
      <textarea id="sqIn" class="textarea" style="min-height:130px;margin-bottom:0.85rem" spellcheck="false"></textarea>
      <div id="sqStatus" class="status-bar" style="margin-top:0;margin-bottom:0.85rem">Initializing SQLite WebAssembly...</div>
      <div id="sqOut" style="overflow-x:auto"></div>`;

    const inEl = c.querySelector("#sqIn"), statusEl = c.querySelector("#sqStatus"), outEl = c.querySelector("#sqOut");
    let db = null;

    async function initDb() {
      const SQL = await loadSqlJs();
      if (db) db.close();
      db = new SQL.Database();
      db.run(SQL_SEED);
    }

    async function runQuery() {
      try {
        if (!db) await initDb();
        const t0 = performance.now();
        const results = db.exec(inEl.value);
        const ms = (performance.now() - t0).toFixed(1);
        if (!results.length) {
          outEl.innerHTML = `<div class="status-bar">Query executed cleanly (0 rows returned).</div>`;
          statusEl.className = "status-bar status-ok";
          statusEl.textContent = `✓ Executed in ${ms} ms`;
          return;
        }
        const totalRows = results.reduce((s, r) => s + r.values.length, 0);
        outEl.innerHTML = results.map((r) => `
          <table style="width:100%;border-collapse:collapse;background:var(--bg-elevated);border:1px solid var(--border);border-radius:12px;overflow:hidden;font-family:var(--font-mono);font-size:0.84rem;margin-bottom:0.8rem">
            <thead><tr style="background:var(--bg-input)">${r.columns.map((col) => `<th style="padding:0.65rem 0.85rem;text-align:left;border-bottom:1px solid var(--border);color:var(--accent)">${esc(col)}</th>`).join("")}</tr></thead>
            <tbody>${r.values.map((row) => `<tr>${row.map((cell) => `<td style="padding:0.55rem 0.85rem;border-bottom:1px solid var(--border)">${cell === null ? '<em style="opacity:0.5">NULL</em>' : esc(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
          </table>`).join("");
        statusEl.className = "status-bar status-ok";
        statusEl.textContent = `✓ ${totalRows} row${totalRows === 1 ? "" : "s"} returned in ${ms} ms`;
      } catch (e) {
        statusEl.className = "status-bar status-err";
        statusEl.textContent = `✕ SQL Error: ${e.message}`;
      }
    }

    inEl.value = SQL_SAMPLES.join;
    c.querySelectorAll("[data-sql]").forEach((b) => b.addEventListener("click", () => { inEl.value = SQL_SAMPLES[b.dataset.sql]; runQuery(); }));
    c.querySelector("#sqRun").addEventListener("click", runQuery);
    c.querySelector("#sqReset").addEventListener("click", async () => { await initDb(); window.showToast("SQLite database reset!"); runQuery(); });
    runQuery();
  }

  // ==================== 3. SYSTEM DESIGN WHITEBOARD / SKETCHPAD ====================
  function renderWhiteboard(c) {
    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">System Design Whiteboard &amp; Sketchpad</h1>
          <p class="tool-desc">Sketch architectures, flowcharts, wireframes, or quick notes with pen, boxes, arrows, undo, and PNG export.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="wbUndo" class="btn btn-sm" type="button">↩ Undo</button>
          <button id="wbClear" class="btn btn-sm" type="button">Clear</button>
          <button id="wbExport" class="btn btn-primary btn-sm" type="button">Export PNG</button>
        </div>
      </div>
      <div class="toolbar" style="padding:0.65rem 0.85rem;background:var(--bg-input);border:1px solid var(--border);border-radius:12px">
        <button class="cat-pill active" data-wbtool="pen" type="button">✏️ Pen</button>
        <button class="cat-pill" data-wbtool="rect" type="button">▭ Box</button>
        <button class="cat-pill" data-wbtool="arrow" type="button">↗ Arrow</button>
        <button class="cat-pill" data-wbtool="eraser" type="button">⌫ Eraser</button>
        <input id="wbColor" type="color" value="#4f46e5" style="width:34px;height:30px;border:none;background:none;cursor:pointer" />
        <label style="font-size:0.82rem;font-weight:600;display:flex;align-items:center;gap:0.35rem">Size <input id="wbSize" type="range" min="2" max="14" value="3" style="width:75px" /></label>
      </div>
      <div style="border:1px solid var(--border);border-radius:16px;overflow:hidden;background:#ffffff;box-shadow:var(--shadow-sm)">
        <canvas id="wbCanvas" width="960" height="460" style="width:100%;height:auto;display:block;cursor:crosshair;touch-action:none"></canvas>
      </div>`;

    const canvas = c.querySelector("#wbCanvas");
    const ctx = canvas.getContext("2d");
    const colorEl = c.querySelector("#wbColor");
    const sizeEl = c.querySelector("#wbSize");
    let tool = "pen", drawing = false, startX = 0, startY = 0;
    const history = [];

    function fillWhite() {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    fillWhite();
    history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));

    function pos(e) {
      const r = canvas.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      return [(pt.clientX - r.left) * (canvas.width / r.width), (pt.clientY - r.top) * (canvas.height / r.height)];
    }

    function drawArrow(x1, y1, x2, y2) {
      const head = 14, ang = Math.atan2(y2 - y1, x2 - x1);
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(ang - Math.PI / 6), y2 - head * Math.sin(ang - Math.PI / 6));
      ctx.lineTo(x2 - head * Math.cos(ang + Math.PI / 6), y2 - head * Math.sin(ang + Math.PI / 6));
      ctx.closePath(); ctx.fillStyle = ctx.strokeStyle; ctx.fill();
    }

    let snapshot = null;
    function down(e) {
      drawing = true;
      [startX, startY] = pos(e);
      snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.strokeStyle = tool === "eraser" ? "#ffffff" : colorEl.value;
      ctx.lineWidth = tool === "eraser" ? Number(sizeEl.value) * 4 : Number(sizeEl.value);
      if (tool === "pen" || tool === "eraser") { ctx.beginPath(); ctx.moveTo(startX, startY); }
    }

    function move(e) {
      if (!drawing) return;
      const [x, y] = pos(e);
      if (tool === "pen" || tool === "eraser") {
        ctx.lineTo(x, y); ctx.stroke();
      } else {
        ctx.putImageData(snapshot, 0, 0);
        if (tool === "rect") ctx.strokeRect(startX, startY, x - startX, y - startY);
        else if (tool === "arrow") drawArrow(startX, startY, x, y);
      }
    }

    function up() {
      if (!drawing) return;
      drawing = false;
      history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (history.length > 30) history.shift();
    }

    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);

    c.querySelectorAll("[data-wbtool]").forEach((b) => {
      b.addEventListener("click", () => {
        tool = b.dataset.wbtool;
        c.querySelectorAll("[data-wbtool]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
      });
    });

    c.querySelector("#wbUndo").addEventListener("click", () => {
      if (history.length > 1) { history.pop(); ctx.putImageData(history[history.length - 1], 0, 0); }
    });
    c.querySelector("#wbClear").addEventListener("click", () => {
      fillWhite(); history.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
    });
    c.querySelector("#wbExport").addEventListener("click", () => {
      const a = document.createElement("a");
      a.download = "syntraxel-whiteboard.png"; a.href = canvas.toDataURL("image/png"); a.click();
      window.showToast("Exported whiteboard PNG!");
    });
  }

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat([
    {
      id: "diagrams", name: "Diagram Studio", category: "Creative & Visual",
      desc: "Create Flowcharts, Sequence Diagrams, ER Diagrams, and Architecture charts from text with SVG/PNG export.",
      keywords: "mermaid flowchart sequence er diagram architecture chart svg png",
      render: renderDiagramStudio,
      guide: `<h2>Text-to-Diagram with Mermaid</h2><p>Describe flowcharts, API sequence flows, and database ER schemas in plain text—ideal for GitHub READMEs, design docs, and technical interviews.</p>`
    },
    {
      id: "sql-sandbox", name: "Live SQL Sandbox", category: "Data & JSON",
      desc: "Execute real SQLite queries (SELECT, JOIN, GROUP BY, CREATE TABLE) locally in your browser via WebAssembly.",
      keywords: "sql sqlite sandbox playground database query join webassembly practice",
      render: renderSqlSandbox,
      guide: `<h2>Real SQLite in Your Browser</h2><p>Powered by <strong>sql.js (SQLite compiled to WebAssembly)</strong>. Experiment safely with JOINs, aggregates, CTEs, and schema changes without installing a database server.</p>`
    },
    {
      id: "whiteboard", name: "Whiteboard Studio", category: "Creative & Visual",
      desc: "Draw system design diagrams, boxes, arrows, and freehand sketches with Undo and 1-click PNG export.",
      keywords: "whiteboard sketchpad draw canvas system design diagram png",
      render: renderWhiteboard,
      guide: `<h2>Quick System Design Sketchpad</h2><p>Use Box and Arrow tools to sketch architecture diagrams or Pen for quick freehand notes, then export a crisp PNG image.</p>`
    }
  ]);
})();
