/**
 * Syntraxel — Mini API Tester, CSS Flexbox/Grid Visual Builder, and BFS/DFS Pathfinding Visualizer
 */
(function () {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // ==================== 1. MINI API TESTER (BROWSER POSTMAN) ====================
  function renderApiTester(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Mini API Request Tester</h1>
          <p class="tool-desc">Send live HTTP requests (GET, POST, PUT, DELETE) to CORS-enabled APIs and inspect status, latency, and JSON responses.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button class="btn btn-sm" data-sample-url="https://jsonplaceholder.typicode.com/todos/1" data-sample-method="GET" type="button">Sample GET</button>
          <button class="btn btn-sm" data-sample-url="https://jsonplaceholder.typicode.com/posts" data-sample-method="POST" type="button">Sample POST</button>
        </div>
      </div>

      <div class="toolbar">
        <select id="apiMethod" class="select" style="width:110px">
          <option>GET</option><option>POST</option><option>PUT</option><option>PATCH</option><option>DELETE</option>
        </select>
        <input id="apiUrl" class="input" style="flex:1;min-width:220px" value="https://jsonplaceholder.typicode.com/todos/1" placeholder="https://api.example.com/v1/resource" />
        <button id="apiSend" class="btn btn-primary" type="button">Send Request</button>
      </div>

      <div class="split-grid" style="margin-bottom:1rem">
        <div>
          <div class="field-label"><span>Request Headers (JSON)</span></div>
          <textarea id="apiHeaders" class="textarea" style="min-height:110px" spellcheck="false">{\n  "Content-Type": "application/json"\n}</textarea>
        </div>
        <div>
          <div class="field-label"><span>Request Body (JSON — for POST/PUT/PATCH)</span></div>
          <textarea id="apiBody" class="textarea" style="min-height:110px" spellcheck="false">{\n  "title": "Syntraxel API Test",\n  "completed": false\n}</textarea>
        </div>
      </div>

      <div id="apiMeta" class="status-bar" style="margin-top:0;margin-bottom:0.85rem">Click <strong>Send Request</strong> to test an endpoint.</div>
      <div class="field-label">
        <span>Response Body</span>
        <button id="apiCopyRes" class="btn btn-sm" type="button">Copy Response</button>
      </div>
      <pre id="apiRes" class="code-output" style="min-height:180px"></pre>`;

    const methodEl = container.querySelector("#apiMethod");
    const urlEl = container.querySelector("#apiUrl");
    const headersEl = container.querySelector("#apiHeaders");
    const bodyEl = container.querySelector("#apiBody");
    const metaEl = container.querySelector("#apiMeta");
    const resEl = container.querySelector("#apiRes");
    const sendBtn = container.querySelector("#apiSend");

    async function send() {
      const url = urlEl.value.trim();
      const method = methodEl.value;
      if (!url) {
        metaEl.innerHTML = `<span class="status-err">✕ Enter a valid URL.</span>`;
        return;
      }
      let headers = {};
      try {
        if (headersEl.value.trim()) headers = JSON.parse(headersEl.value);
      } catch (e) {
        metaEl.innerHTML = `<span class="status-err">✕ Invalid Headers JSON: ${esc(e.message)}</span>`;
        return;
      }

      const opts = { method, headers };
      if (!["GET", "HEAD"].includes(method) && bodyEl.value.trim()) {
        opts.body = bodyEl.value;
      }

      sendBtn.disabled = true;
      sendBtn.textContent = "Sending...";
      const t0 = performance.now();
      try {
        const res = await fetch(url, opts);
        const ms = Math.round(performance.now() - t0);
        const text = await res.text();
        let formatted = text;
        try { formatted = JSON.stringify(JSON.parse(text), null, 2); } catch (_) {}
        resEl.textContent = formatted || "(empty response body)";
        const ok = res.ok;
        metaEl.innerHTML = `
          <span><span class="pill ${ok ? "pill-success" : "pill-danger"}">${res.status} ${esc(res.statusText || "")}</span></span>
          <span>Latency: <strong>${ms} ms</strong> · Size: <strong>${new Blob([text]).size} bytes</strong></span>`;
      } catch (err) {
        resEl.textContent = "";
        metaEl.innerHTML = `<span class="status-err">✕ Request failed (check CORS or network): ${esc(err.message)}</span>`;
      } finally {
        sendBtn.disabled = false;
        sendBtn.textContent = "Send Request";
      }
    }

    container.querySelectorAll("[data-sample-url]").forEach((b) => {
      b.addEventListener("click", () => {
        urlEl.value = b.dataset.sampleUrl;
        methodEl.value = b.dataset.sampleMethod;
        send();
      });
    });

    sendBtn.addEventListener("click", send);
    container.querySelector("#apiCopyRes").addEventListener("click", () => window.copyText(resEl.textContent, "Response copied!"));
  }

  // ==================== 2. CSS FLEXBOX & GRID VISUAL BUILDER ====================
  function renderFlexboxStudio(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">CSS Flexbox &amp; Grid Visual Builder</h1>
          <p class="tool-desc">Experiment with Flexbox and CSS Grid properties interactively and copy clean production CSS.</p>
        </div>
        <button id="flCopy" class="btn btn-primary" type="button">Copy CSS</button>
      </div>

      <div class="split-grid" style="align-items:start">
        <div style="display:grid;gap:0.75rem;padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px">
          <label class="field-label" style="margin:0"><span>Display Mode</span>
            <select id="flDisplay" class="select"><option value="flex">display: flex</option><option value="grid">display: grid</option></select>
          </label>
          <label class="field-label" style="margin:0" id="flDirRow"><span>flex-direction</span>
            <select id="flDir" class="select"><option>row</option><option>row-reverse</option><option>column</option><option>column-reverse</option></select>
          </label>
          <label class="field-label" style="margin:0;display:none" id="flColsRow"><span>Columns</span>
            <select id="flCols" class="select"><option value="2">2 Columns</option><option value="3" selected>3 Columns</option><option value="4">4 Columns</option></select>
          </label>
          <label class="field-label" style="margin:0"><span>justify-content</span>
            <select id="flJustify" class="select"><option>flex-start</option><option selected>center</option><option>space-between</option><option>space-around</option><option>space-evenly</option><option>flex-end</option></select>
          </label>
          <label class="field-label" style="margin:0"><span>align-items</span>
            <select id="flAlign" class="select"><option>stretch</option><option selected>center</option><option>flex-start</option><option>flex-end</option></select>
          </label>
          <label class="field-label" style="margin:0"><span>gap (<span id="flGapV">12px</span>)</span>
            <input id="flGap" type="range" min="0" max="36" value="12" style="width:140px" />
          </label>
          <label class="field-label" style="margin:0"><span>Items (<span id="flCountV">5</span>)</span>
            <input id="flCount" type="range" min="2" max="9" value="5" style="width:140px" />
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.9rem">
          <div id="flStage" style="min-height:220px;padding:1rem;border-radius:14px;background:var(--bg-input);border:1px solid var(--border)"></div>
          <pre id="flCss" class="code-output" style="min-height:115px"></pre>
        </div>
      </div>`;

    const disp = container.querySelector("#flDisplay");
    const dir = container.querySelector("#flDir");
    const dirRow = container.querySelector("#flDirRow");
    const cols = container.querySelector("#flCols");
    const colsRow = container.querySelector("#flColsRow");
    const justify = container.querySelector("#flJustify");
    const align = container.querySelector("#flAlign");
    const gap = container.querySelector("#flGap");
    const count = container.querySelector("#flCount");
    const stage = container.querySelector("#flStage");
    const cssOut = container.querySelector("#flCss");

    const COLORS = ["#6366f1", "#0ea5e9", "#ec4899", "#10b981", "#f59e0b", "#8b5cf6", "#06b6d4", "#f43f5e", "#14b8a6"];

    function update() {
      const isGrid = disp.value === "grid";
      dirRow.style.display = isGrid ? "none" : "flex";
      colsRow.style.display = isGrid ? "flex" : "none";
      container.querySelector("#flGapV").textContent = `${gap.value}px`;
      container.querySelector("#flCountV").textContent = count.value;

      stage.style.display = disp.value;
      stage.style.flexDirection = isGrid ? "" : dir.value;
      stage.style.flexWrap = isGrid ? "" : "wrap";
      stage.style.gridTemplateColumns = isGrid ? `repeat(${cols.value}, minmax(0, 1fr))` : "";
      stage.style.justifyContent = justify.value;
      stage.style.alignItems = align.value;
      stage.style.gap = `${gap.value}px`;

      stage.innerHTML = Array.from({ length: Number(count.value) }, (_, i) =>
        `<div style="min-width:58px;min-height:52px;padding:0.65rem 0.9rem;border-radius:10px;background:${COLORS[i % COLORS.length]};color:#fff;font-family:var(--font-display);font-weight:800;display:flex;align-items:center;justify-content:center;box-shadow:var(--shadow-sm)">${i + 1}</div>`
      ).join("");

      const lines = [`.container {`, `  display: ${disp.value};`];
      if (isGrid) lines.push(`  grid-template-columns: repeat(${cols.value}, minmax(0, 1fr));`);
      else { lines.push(`  flex-direction: ${dir.value};`); lines.push(`  flex-wrap: wrap;`); }
      lines.push(`  justify-content: ${justify.value};`, `  align-items: ${align.value};`, `  gap: ${gap.value}px;`, `}`);
      cssOut.textContent = lines.join("\n");
    }

    [disp, dir, cols, justify, align, gap, count].forEach((e) => { e.addEventListener("input", update); e.addEventListener("change", update); });
    container.querySelector("#flCopy").addEventListener("click", () => window.copyText(cssOut.textContent, "CSS copied!"));
    update();
  }

  // ==================== 3. BFS / DFS GRAPH PATHFINDING VISUALIZER ====================
  function renderPathfinder(container) {
    const ROWS = 11, COLS = 21;
    const start = [5, 2], goal = [5, 18];
    const walls = new Set(["2,10", "3,10", "4,10", "5,10", "6,10", "7,10", "8,10", "3,6", "4,6", "5,6", "6,14", "7,14", "8,14"]);
    let running = false;

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">BFS &amp; DFS Graph Pathfinding Visualizer</h1>
          <p class="tool-desc">Click any grid cells to draw/erase walls, then watch Breadth-First Search (shortest path) or Depth-First Search explore the maze.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="pfAlgo" class="select">
            <option value="bfs">BFS (Shortest Path)</option>
            <option value="dfs">DFS (Depth-First)</option>
          </select>
          <button id="pfRun" class="btn btn-primary" type="button">▶ Visualize</button>
          <button id="pfClearPath" class="btn" type="button">Clear Path</button>
          <button id="pfClearWalls" class="btn" type="button">Clear Walls</button>
        </div>
      </div>

      <div id="pfGrid" style="display:grid;grid-template-columns:repeat(${COLS}, minmax(0, 1fr));gap:3px;padding:0.85rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px;user-select:none"></div>
      <div id="pfStats" class="status-bar">
        <span>🟢 Start &nbsp;·&nbsp; 🏁 Target &nbsp;·&nbsp; Click cells to toggle dark walls</span>
        <span id="pfCount">Visited: 0 · Path: 0</span>
      </div>`;

    const gridEl = container.querySelector("#pfGrid");
    const algoEl = container.querySelector("#pfAlgo");
    const countEl = container.querySelector("#pfCount");
    const runBtn = container.querySelector("#pfRun");

    const key = (r, c) => `${r},${c}`;
    const cells = new Map();

    function buildGrid() {
      gridEl.innerHTML = "";
      cells.clear();
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const k = key(r, c);
          const cell = document.createElement("button");
          cell.type = "button";
          cell.style.cssText = "aspect-ratio:1/1;border:1px solid var(--border);border-radius:5px;padding:0;cursor:pointer;transition:background 0.14s ease, transform 0.12s ease;background:var(--bg-elevated)";
          cell.addEventListener("click", () => {
            if (running || k === key(...start) || k === key(...goal)) return;
            if (walls.has(k)) walls.delete(k); else walls.add(k);
            paintCell(k, "idle");
          });
          cells.set(k, cell);
          gridEl.appendChild(cell);
          paintCell(k, "idle");
        }
      }
    }

    function paintCell(k, state) {
      const el = cells.get(k);
      if (!el) return;
      if (k === key(...start)) { el.style.background = "#10b981"; el.title = "Start"; return; }
      if (k === key(...goal)) { el.style.background = "#f43f5e"; el.title = "Target"; return; }
      if (walls.has(k)) { el.style.background = "#1e293b"; return; }
      if (state === "visited") { el.style.background = "#38bdf8"; return; }
      if (state === "path") { el.style.background = "#f59e0b"; return; }
      el.style.background = "var(--bg-elevated)";
    }

    function clearPath() {
      if (running) return;
      cells.forEach((_, k) => paintCell(k, "idle"));
      countEl.textContent = "Visited: 0 · Path: 0";
    }

    async function visualize() {
      if (running) return;
      clearPath();
      running = true;
      runBtn.disabled = true;

      const algo = algoEl.value;
      const startK = key(...start), goalK = key(...goal);
      const frontier = [start];
      const visited = new Set([startK]);
      const parent = new Map();
      const order = [];
      let found = false;

      const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];
      while (frontier.length) {
        const [r, c] = algo === "bfs" ? frontier.shift() : frontier.pop();
        const ck = key(r, c);
        if (ck !== startK && ck !== goalK) order.push(ck);
        if (ck === goalK) { found = true; break; }
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc, nk = key(nr, nc);
          if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS && !walls.has(nk) && !visited.has(nk)) {
            visited.add(nk);
            parent.set(nk, ck);
            frontier.push([nr, nc]);
          }
        }
      }

      for (let i = 0; i < order.length; i++) {
        if (!document.body.contains(gridEl)) { running = false; return; }
        paintCell(order[i], "visited");
        countEl.textContent = `Visited: ${i + 1} · Path: 0`;
        await new Promise((r) => setTimeout(r, 14));
      }

      if (found) {
        const path = [];
        let cur = parent.get(goalK);
        while (cur && cur !== startK) { path.push(cur); cur = parent.get(cur); }
        path.reverse();
        for (let i = 0; i < path.length; i++) {
          if (!document.body.contains(gridEl)) { running = false; return; }
          paintCell(path[i], "path");
          countEl.textContent = `Visited: ${order.length} · Path: ${i + 1} steps`;
          await new Promise((r) => setTimeout(r, 24));
        }
      } else {
        countEl.textContent = `Visited: ${order.length} · No path found`;
      }

      running = false;
      runBtn.disabled = false;
    }

    runBtn.addEventListener("click", visualize);
    container.querySelector("#pfClearPath").addEventListener("click", clearPath);
    container.querySelector("#pfClearWalls").addEventListener("click", () => {
      if (running) return;
      walls.clear();
      clearPath();
    });

    buildGrid();
  }

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat([
    {
      id: "api-tester",
      icon: "API",
      name: "Mini API Tester",
      category: "Web & Code",
      desc: "Send live GET, POST, PUT, and DELETE HTTP requests and inspect status codes, latency, and JSON responses.",
      keywords: "api tester postman rest http fetch get post put delete json latency",
      render: renderApiTester,
      guide: `<h2>Testing REST APIs from Your Browser</h2><p>Send standard HTTP requests directly using the browser Fetch API. Note that target servers must return appropriate <code>Access-Control-Allow-Origin</code> (CORS) headers to allow browser-origin requests.</p>`
    },
    {
      id: "flexbox-studio",
      icon: "GRID",
      name: "Flexbox & Grid",
      category: "Creative & Visual",
      desc: "Visually configure CSS Flexbox and Grid layouts with live sliders and one-click production CSS export.",
      keywords: "css flexbox grid layout builder visual justify align gap",
      render: renderFlexboxStudio,
      guide: `<h2>CSS Flexbox vs. CSS Grid</h2><p>Use <strong>Flexbox</strong> for one-dimensional layouts (navbars, toolbars, button rows) and <strong>CSS Grid</strong> for two-dimensional page structures and responsive card galleries.</p>`
    },
    {
      id: "pathfinder",
      icon: "BFS",
      name: "BFS / DFS Pathfinder",
      category: "Creative & Visual",
      desc: "Draw maze walls on an interactive grid and animate Breadth-First Search (shortest path) vs. Depth-First Search.",
      keywords: "bfs dfs pathfinding graph algorithm visualizer maze shortest path cs",
      render: renderPathfinder,
      guide: `<h2>Breadth-First Search (BFS) vs. Depth-First Search (DFS)</h2><p><strong>BFS</strong> explores neighbors layer-by-layer using a queue, guaranteeing the shortest path on unweighted grids. <strong>DFS</strong> dives deep along a single branch using a stack, which is memory-light but does not guarantee the shortest route.</p>`
    }
  ]);
})();
