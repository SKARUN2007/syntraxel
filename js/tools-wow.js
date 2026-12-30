/**
 * Syntraxel — Viral Interactive Studios: Code Typing Test, Chart Maker, Git Branch Visualizer, Voice Recorder
 */
(function () {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // ==================== 1. CODE TYPING SPEED TEST (MONKEYTYPE FOR DEVS) ====================
  const TYPING_SNIPPETS = {
    JavaScript: [
      "const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };",
      "const unique = arr => [...new Set(arr)].sort((a, b) => a - b);",
      "async function fetchJson(url) { const res = await fetch(url); if (!res.ok) throw new Error(res.status); return res.json(); }"
    ],
    Python: [
      "def quicksort(arr): return arr if len(arr) <= 1 else quicksort([x for x in arr[1:] if x < arr[0]]) + [arr[0]] + quicksort([x for x in arr[1:] if x >= arr[0]])",
      "squares = {x: x * x for x in range(1, 11) if x % 2 == 0}",
      "with open('data.json', 'r', encoding='utf-8') as f: payload = json.load(f)"
    ],
    SQL: [
      "SELECT u.name, COUNT(o.id) AS total FROM users u LEFT JOIN orders o ON u.id = o.user_id GROUP BY u.id ORDER BY total DESC LIMIT 10;",
      "CREATE INDEX idx_orders_user_created ON orders (user_id, created_at DESC);"
    ],
    English: [
      "Simplicity is prerequisite for reliability. Clean interfaces and fast feedback loops turn everyday utilities into tools developers genuinely love using."
    ]
  };

  function renderTypingTest(c) {
    let mode = "JavaScript", target = TYPING_SNIPPETS.JavaScript[0], startedAt = null, finished = false;
    const bestKey = "syntraxel_typing_best";

    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Code Typing Speed Test</h1>
          <p class="tool-desc">Measure your coding WPM and accuracy on real JavaScript, Python, SQL, and English snippets.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="tyMode" class="select">${Object.keys(TYPING_SNIPPETS).map((k) => `<option>${k}</option>`).join("")}</select>
          <button id="tyNext" class="btn btn-primary" type="button">New Snippet</button>
        </div>
      </div>
      <div class="toolbar" style="margin-bottom:0.85rem">
        <span class="pill pill-info" id="tyWpm">0 WPM</span>
        <span class="pill pill-success" id="tyAcc">100% Accuracy</span>
        <span class="pill pill-warning" id="tyBest">Best: ${localStorage.getItem(bestKey) || 0} WPM</span>
      </div>
      <div id="tyDisplay" style="padding:1.25rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px;font-family:var(--font-mono);font-size:1.02rem;line-height:1.8;margin-bottom:0.9rem;user-select:none;word-break:break-word"></div>
      <textarea id="tyInput" class="textarea" style="min-height:95px;font-size:1rem" spellcheck="false" autocomplete="off" placeholder="Start typing the snippet above..."></textarea>
      <div id="tyStatus" class="status-bar">Start typing to begin the timer.</div>`;

    const modeEl = c.querySelector("#tyMode"), dispEl = c.querySelector("#tyDisplay"), inEl = c.querySelector("#tyInput");
    const wpmEl = c.querySelector("#tyWpm"), accEl = c.querySelector("#tyAcc"), bestEl = c.querySelector("#tyBest"), statusEl = c.querySelector("#tyStatus");

    function renderText(typed) {
      let html = "";
      for (let i = 0; i < target.length; i++) {
        const ch = esc(target[i]);
        if (i < typed.length) {
          const ok = typed[i] === target[i];
          html += `<span style="color:${ok ? "var(--success)" : "#fff"};background:${ok ? "transparent" : "var(--danger)"};border-radius:3px">${ch}</span>`;
        } else if (i === typed.length) {
          html += `<span style="border-bottom:2.5px solid var(--accent);color:var(--text);font-weight:700">${ch}</span>`;
        } else {
          html += `<span style="color:var(--text-dim)">${ch}</span>`;
        }
      }
      dispEl.innerHTML = html;
    }

    function pickNew() {
      const list = TYPING_SNIPPETS[mode];
      target = list[Math.floor(Math.random() * list.length)];
      startedAt = null; finished = false; inEl.value = "";
      wpmEl.textContent = "0 WPM"; accEl.textContent = "100% Accuracy";
      statusEl.className = "status-bar"; statusEl.textContent = "Start typing to begin the timer.";
      renderText("");
      inEl.focus();
    }

    inEl.addEventListener("input", () => {
      if (finished) return;
      const val = inEl.value;
      if (!startedAt && val.length > 0) startedAt = performance.now();
      let correct = 0;
      for (let i = 0; i < val.length && i < target.length; i++) if (val[i] === target[i]) correct++;
      const acc = val.length ? Math.round((correct / val.length) * 100) : 100;
      const mins = startedAt ? Math.max((performance.now() - startedAt) / 60000, 0.01) : 1;
      const wpm = Math.round((correct / 5) / mins);
      wpmEl.textContent = `${wpm} WPM`;
      accEl.textContent = `${acc}% Accuracy`;
      renderText(val);

      if (val.length >= target.length) {
        finished = true;
        const prevBest = Number(localStorage.getItem(bestKey) || 0);
        if (wpm > prevBest) { localStorage.setItem(bestKey, String(wpm)); bestEl.textContent = `Best: ${wpm} WPM`; }
        statusEl.className = "status-bar status-ok";
        statusEl.textContent = `✓ Completed! ${wpm} WPM with ${acc}% accuracy.`;
      }
    });

    modeEl.addEventListener("change", () => { mode = modeEl.value; pickNew(); });
    c.querySelector("#tyNext").addEventListener("click", pickNew);
    renderText("");
  }

  // ==================== 2. INTERACTIVE DATA CHART MAKER (2x PNG) ====================
  function renderChartMaker(c) {
    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Interactive Chart Maker (Bar / Line / Pie / Donut)</h1>
          <p class="tool-desc">Paste Label, Value rows and export crisp 2× Retina PNG charts for reports, decks, and blogs.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="chType" class="select"><option value="bar">Bar Chart</option><option value="line">Line Chart</option><option value="pie">Pie Chart</option><option value="donut">Donut Chart</option></select>
          <button id="chExport" class="btn btn-primary" type="button">Export PNG (2×)</button>
        </div>
      </div>
      <div class="split-grid" style="align-items:start">
        <div style="display:grid;gap:0.7rem">
          <input id="chTitle" class="input" value="Monthly Active Users (K)" placeholder="Chart Title" />
          <textarea id="chData" class="textarea" style="min-height:220px" spellcheck="false">Jan, 18\nFeb, 26\nMar, 34\nApr, 42\nMay, 58\nJun, 74</textarea>
        </div>
        <div style="background:#ffffff;border:1px solid var(--border);border-radius:16px;padding:0.75rem;box-shadow:var(--shadow-sm)">
          <canvas id="chCanvas" width="960" height="580" style="width:100%;height:auto;display:block"></canvas>
        </div>
      </div>`;

    const typeEl = c.querySelector("#chType"), titleEl = c.querySelector("#chTitle"), dataEl = c.querySelector("#chData"), canvas = c.querySelector("#chCanvas");
    const ctx = canvas.getContext("2d");
    const COLORS = ["#4f46e5", "#0ea5e9", "#10b981", "#f59e0b", "#ec4899", "#8b5cf6", "#06b6d4", "#f43f5e"];

    function draw() {
      const rows = dataEl.value.split(/\r?\n/).map((l) => l.split(/,|\t/)).filter((p) => p.length >= 2 && !Number.isNaN(Number(p[1]))).map((p) => ({ label: p[0].trim(), val: Number(p[1]) }));
      const W = canvas.width, H = canvas.height;
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#0f172a"; ctx.font = "800 30px 'Plus Jakarta Sans', system-ui, sans-serif"; ctx.textAlign = "center";
      ctx.fillText(titleEl.value || "Chart", W / 2, 54);
      if (!rows.length) return;

      const type = typeEl.value;
      if (type === "bar" || type === "line") {
        const padL = 85, padR = 45, padT = 95, padB = 75, cw = W - padL - padR, ch = H - padT - padB;
        const maxV = Math.max(1, ...rows.map((r) => r.val)) * 1.15;
        ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2;
        for (let i = 0; i <= 4; i++) {
          const y = padT + (ch * i) / 4;
          ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(W - padR, y); ctx.stroke();
          ctx.fillStyle = "#64748b"; ctx.font = "600 18px Inter, sans-serif"; ctx.textAlign = "right";
          ctx.fillText(Math.round(maxV * (1 - i / 4)), padL - 14, y + 6);
        }
        const step = cw / rows.length;
        if (type === "bar") {
          rows.forEach((r, i) => {
            const bw = Math.min(76, step * 0.62), bh = (r.val / maxV) * ch;
            const x = padL + i * step + (step - bw) / 2, y = padT + ch - bh;
            ctx.fillStyle = COLORS[i % COLORS.length];
            ctx.beginPath(); ctx.roundRect(x, y, bw, bh, [10, 10, 0, 0]); ctx.fill();
            ctx.fillStyle = "#0f172a"; ctx.font = "700 18px Inter, sans-serif"; ctx.textAlign = "center";
            ctx.fillText(r.val, x + bw / 2, y - 10);
            ctx.fillStyle = "#475569"; ctx.fillText(r.label, x + bw / 2, H - 30);
          });
        } else {
          ctx.strokeStyle = "#4f46e5"; ctx.lineWidth = 5; ctx.beginPath();
          rows.forEach((r, i) => {
            const x = padL + i * step + step / 2, y = padT + ch - (r.val / maxV) * ch;
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
          });
          ctx.stroke();
          rows.forEach((r, i) => {
            const x = padL + i * step + step / 2, y = padT + ch - (r.val / maxV) * ch;
            ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#4f46e5"; ctx.lineWidth = 4; ctx.stroke();
            ctx.fillStyle = "#0f172a"; ctx.font = "700 18px Inter, sans-serif"; ctx.textAlign = "center";
            ctx.fillText(r.val, x, y - 16);
            ctx.fillStyle = "#475569"; ctx.fillText(r.label, x, H - 30);
          });
        }
      } else {
        const total = rows.reduce((s, r) => s + Math.max(0, r.val), 0) || 1;
        const cx = W * 0.38, cy = H * 0.54, radius = 185;
        let ang = -Math.PI / 2;
        rows.forEach((r, i) => {
          const slice = (Math.max(0, r.val) / total) * Math.PI * 2;
          ctx.fillStyle = COLORS[i % COLORS.length];
          ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, radius, ang, ang + slice); ctx.closePath(); ctx.fill();
          ang += slice;
        });
        if (type === "donut") {
          ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(cx, cy, radius * 0.52, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#0f172a"; ctx.font = "800 32px Inter, sans-serif"; ctx.textAlign = "center";
          ctx.fillText(total.toLocaleString(), cx, cy + 10);
        }
        rows.forEach((r, i) => {
          const lx = W * 0.68, ly = 145 + i * 44;
          ctx.fillStyle = COLORS[i % COLORS.length]; ctx.beginPath(); ctx.roundRect(lx, ly - 16, 22, 22, 6); ctx.fill();
          ctx.fillStyle = "#0f172a"; ctx.font = "600 20px Inter, sans-serif"; ctx.textAlign = "left";
          ctx.fillText(`${r.label}: ${r.val} (${Math.round((r.val / total) * 100)}%)`, lx + 34, ly + 2);
        });
      }
    }

    [typeEl, titleEl, dataEl].forEach((e) => { e.addEventListener("input", draw); e.addEventListener("change", draw); });
    c.querySelector("#chExport").addEventListener("click", () => {
      const a = document.createElement("a"); a.download = "syntraxel-chart.png"; a.href = canvas.toDataURL("image/png"); a.click();
      window.showToast("Exported 2× PNG chart!");
    });
    draw();
  }

  // ==================== 3. INTERACTIVE GIT BRANCH VISUALIZER ====================
  function renderGitVisualizer(c) {
    let commits = [{ id: "c1", msg: "Initial commit", branch: "main", parents: [], lane: 0 }];
    let branches = { main: "c1" };
    let head = "main", seq = 1;
    const LANE_COLORS = ["#4f46e5", "#0ea5e9", "#10b981", "#ec4899", "#f59e0b"];

    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Interactive Git Branch Visualizer</h1>
          <p class="tool-desc">Run Commit, Branch, Switch, and Merge actions and watch the live Git commit DAG grow in real time.</p>
        </div>
        <button id="gvReset" class="btn btn-sm" type="button">Reset Repo</button>
      </div>
      <div class="toolbar">
        <button id="gvCommit" class="btn btn-primary" type="button">+ git commit</button>
        <input id="gvNewName" class="input" style="width:140px" value="feat/ui" placeholder="branch name" />
        <button id="gvBranch" class="btn" type="button">git checkout -b</button>
        <select id="gvSwitch" class="select" aria-label="Switch branch"></select>
        <button id="gvMerge" class="btn" type="button">git merge → main</button>
      </div>
      <div id="gvCanvas" style="overflow-x:auto;padding:1.25rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px;min-height:220px"></div>
      <div id="gvLog" class="status-bar">HEAD → <strong>main</strong> (c1)</div>`;

    const swEl = c.querySelector("#gvSwitch"), canvasEl = c.querySelector("#gvCanvas"), logEl = c.querySelector("#gvLog");
    const branchLane = { main: 0 };

    function render() {
      swEl.innerHTML = Object.keys(branches).map((b) => `<option value="${b}" ${b === head ? "selected" : ""}>HEAD: ${b}</option>`).join("");
      const pos = {};
      const w = Math.max(640, commits.length * 95 + 100);
      const lanesUsed = Math.max(1, ...commits.map((cm) => cm.lane + 1));
      const h = lanesUsed * 72 + 56;

      commits.forEach((cm, i) => { pos[cm.id] = { x: 65 + i * 92, y: 52 + cm.lane * 70 }; });

      let edges = "", nodes = "";
      commits.forEach((cm) => {
        const p2 = pos[cm.id];
        cm.parents.forEach((pid) => {
          const p1 = pos[pid];
          if (!p1) return;
          const col = LANE_COLORS[cm.lane % LANE_COLORS.length];
          edges += `<path d="M ${p1.x} ${p1.y} C ${(p1.x + p2.x) / 2} ${p1.y}, ${(p1.x + p2.x) / 2} ${p2.y}, ${p2.x} ${p2.y}" fill="none" stroke="${col}" stroke-width="3.5" opacity="0.85"/>`;
        });
      });

      commits.forEach((cm) => {
        const { x, y } = pos[cm.id];
        const col = LANE_COLORS[cm.lane % LANE_COLORS.length];
        const tags = Object.entries(branches).filter(([, cid]) => cid === cm.id).map(([b]) => b);
        nodes += `<circle cx="${x}" cy="${y}" r="18" fill="${col}" stroke="#ffffff" stroke-width="3"/>`;
        nodes += `<text x="${x}" y="${y + 5}" text-anchor="middle" fill="#ffffff" font-family="monospace" font-weight="700" font-size="12">${cm.id}</text>`;
        tags.forEach((t, ti) => {
          const isH = t === head;
          nodes += `<rect x="${x - 36}" y="${y - 44 - ti * 22}" width="72" height="20" rx="10" fill="${isH ? "#0f172a" : col}"/>`;
          nodes += `<text x="${x}" y="${y - 30 - ti * 22}" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="700" font-size="11">${esc(t)}</text>`;
        });
      });

      canvasEl.innerHTML = `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${edges}${nodes}</svg>`;
      logEl.innerHTML = `HEAD → <strong>${esc(head)}</strong> (${branches[head]}) · Total commits: ${commits.length}`;
    }

    c.querySelector("#gvCommit").addEventListener("click", () => {
      const id = `c${++seq}`;
      commits.push({ id, msg: `Commit ${seq}`, branch: head, parents: [branches[head]], lane: branchLane[head] || 0 });
      branches[head] = id;
      render();
    });

    c.querySelector("#gvBranch").addEventListener("click", () => {
      const name = c.querySelector("#gvNewName").value.trim().replace(/\s+/g, "-") || `feat-${seq}`;
      if (branches[name]) { window.showToast("Branch already exists"); return; }
      branchLane[name] = Object.keys(branchLane).length;
      branches[name] = branches[head];
      head = name;
      render();
    });

    swEl.addEventListener("change", () => { head = swEl.value; render(); });

    c.querySelector("#gvMerge").addEventListener("click", () => {
      if (head === "main") { window.showToast("Switch to a feature branch first to merge into main"); return; }
      const id = `c${++seq}`;
      commits.push({ id, msg: `Merge ${head}`, branch: "main", parents: [branches.main, branches[head]], lane: 0 });
      branches.main = id;
      head = "main";
      render();
    });

    c.querySelector("#gvReset").addEventListener("click", () => {
      commits = [{ id: "c1", msg: "Initial commit", branch: "main", parents: [], lane: 0 }];
      branches = { main: "c1" };
      Object.keys(branchLane).forEach((k) => { if (k !== "main") delete branchLane[k]; });
      head = "main"; seq = 1;
      render();
    });

    render();
  }

  // ==================== 4. VOICE RECORDER + LIVE WAVEFORM ====================
  function renderVoiceRecorder(c) {
    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Voice Recorder &amp; Live Waveform</h1>
          <p class="tool-desc">Record voice memos locally in your browser with a live audio visualizer and 1-click download (zero uploads).</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="vrStart" class="btn btn-primary" type="button">● Record</button>
          <button id="vrStop" class="btn" type="button" disabled>■ Stop</button>
          <a id="vrDl" class="btn" style="display:none" download="syntraxel-recording.webm">Download Audio</a>
        </div>
      </div>
      <div style="background:#0f172a;border-radius:16px;padding:1rem;margin-bottom:1rem">
        <canvas id="vrWave" width="880" height="160" style="width:100%;height:140px;display:block"></canvas>
      </div>
      <div id="vrAudioWrap" style="margin-bottom:0.85rem"></div>
      <div id="vrStatus" class="status-bar">Click <strong>● Record</strong> and allow microphone access to start recording locally.</div>`;

    const startBtn = c.querySelector("#vrStart"), stopBtn = c.querySelector("#vrStop"), dlBtn = c.querySelector("#vrDl");
    const canvas = c.querySelector("#vrWave"), ctx = canvas.getContext("2d"), audioWrap = c.querySelector("#vrAudioWrap"), statusEl = c.querySelector("#vrStatus");
    let recorder = null, stream = null, audioCtx = null, raf = null, chunks = [];

    function drawIdle() {
      ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#334155"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, canvas.height / 2); ctx.lineTo(canvas.width, canvas.height / 2); ctx.stroke();
    }
    drawIdle();

    startBtn.addEventListener("click", async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
        recorder.onstop = () => {
          const blob = new Blob(chunks, { type: "audio/webm" });
          const url = URL.createObjectURL(blob);
          audioWrap.innerHTML = `<audio controls src="${url}" style="width:100%"></audio>`;
          dlBtn.href = url; dlBtn.style.display = "inline-flex";
          statusEl.className = "status-bar status-ok";
          statusEl.textContent = `✓ Recording ready (${(blob.size / 1024).toFixed(1)} KB) — stored 100% locally.`;
        };
        recorder.start();

        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const src = audioCtx.createMediaStreamSource(stream);
        const analyser = audioCtx.createAnalyser();
        analyser.fftSize = 128;
        src.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);

        function loop() {
          if (!recorder || recorder.state !== "recording") return;
          raf = requestAnimationFrame(loop);
          analyser.getByteFrequencyData(data);
          ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, canvas.width, canvas.height);
          const bw = canvas.width / data.length;
          data.forEach((v, i) => {
            const h = (v / 255) * (canvas.height - 20);
            ctx.fillStyle = i % 2 ? "#38bdf8" : "#818cf8";
            ctx.fillRect(i * bw + 2, (canvas.height - h) / 2, Math.max(3, bw - 4), Math.max(4, h));
          });
        }
        loop();

        startBtn.disabled = true; stopBtn.disabled = false; dlBtn.style.display = "none";
        statusEl.className = "status-bar"; statusEl.textContent = "● Recording live...";
      } catch (err) {
        statusEl.className = "status-bar status-err";
        statusEl.textContent = `✕ Microphone access denied or unavailable: ${err.message}`;
      }
    });

    stopBtn.addEventListener("click", () => {
      if (recorder && recorder.state === "recording") recorder.stop();
      if (stream) stream.getTracks().forEach((t) => t.stop());
      if (audioCtx) audioCtx.close();
      cancelAnimationFrame(raf);
      drawIdle();
      startBtn.disabled = false; stopBtn.disabled = true;
    });
  }

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat([
    {
      id: "typing-test", name: "Code Typing Test", category: "Daily & Student",
      desc: "Test your coding WPM and accuracy on real JavaScript, Python, SQL, and English snippets.",
      keywords: "typing speed test wpm monkeytype code practice keyboard accuracy",
      render: renderTypingTest,
      guide: `<h2>Improve Your Coding Typing Speed</h2><p>Practicing syntax characters like brackets, arrows, and quotes boosts real-world programming speed far more than prose typing tests.</p>`
    },
    {
      id: "chart-maker", name: "Chart Maker", category: "Creative & Visual",
      desc: "Create Bar, Line, Pie, and Donut charts from CSV data and export crisp 2× Retina PNGs.",
      keywords: "chart graph bar line pie donut maker generator png data viz",
      render: renderChartMaker,
      guide: `<h2>Instant Presentation-Ready Charts</h2><p>Enter simple <code>Label, Value</code> pairs on the left to render clean vector-sharp charts on an HTML5 Canvas and export at 2× resolution.</p>`
    },
    {
      id: "git-visualizer", name: "Git Branch Graph", category: "Networking & Linux",
      desc: "Practice Git Commit, Branch, Checkout, and Merge interactively on a live visual commit graph.",
      keywords: "git branch merge commit graph visualizer dag learn version control",
      render: renderGitVisualizer,
      guide: `<h2>Visualizing Git Branches &amp; Merges</h2><p>In Git, branches are simply lightweight movable pointers to commits. Watch how creating a branch forks a new lane and merging joins two parent commits.</p>`
    },
    {
      id: "voice-recorder", name: "Voice Recorder", category: "Daily & Student",
      desc: "Record audio memos locally in your browser with a live animated frequency waveform and .webm download.",
      keywords: "voice audio recorder mic waveform memo browser local",
      render: renderVoiceRecorder,
      guide: `<h2>Private Browser Voice Recording</h2><p>Uses the native Web MediaRecorder and Web Audio APIs—your audio never leaves your device.</p>`
    }
  ]);
})();
