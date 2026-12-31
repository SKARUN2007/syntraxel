/**
 * Syntraxel — Tool Pack 3 (17 High-Utility Tools -> 150 Total Tools Milestone!)
 */
(function () {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function kvRender(el, rows) {
    el.innerHTML = rows
      .map(([k, v]) => `<div class="kv-row"><span class="kv-key">${esc(k)}</span><span class="kv-val">${esc(v)}</span><button class="btn btn-sm" data-copy="${esc(v)}" type="button">Copy</button></div>`)
      .join("");
    el.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Copied!")));
  }

  // ==================== 134. WORLD CLOCK & TIMEZONE CONVERTER ====================
  function renderWorldClock(c) {
    const ZONES = [
      ["UTC", "UTC"],
      ["India (IST)", "Asia/Kolkata"],
      ["New York (EST/EDT)", "America/New_York"],
      ["San Francisco (PST/PDT)", "America/Los_Angeles"],
      ["London (GMT/BST)", "Europe/London"],
      ["Dubai (GST)", "Asia/Dubai"],
      ["Singapore (SGT)", "Asia/Singapore"],
      ["Tokyo (JST)", "Asia/Tokyo"],
      ["Sydney (AEST)", "Australia/Sydney"]
    ];
    c.innerHTML = `
      <div class="tool-header">
        <div><h1 class="tool-title">World Clock &amp; Timezone Converter</h1><p class="tool-desc">View live local times across major global tech hubs or convert any custom date &amp; time.</p></div>
        <button id="wcNow" class="btn btn-primary" type="button">Live Now</button>
      </div>
      <div class="toolbar"><label style="font-size:0.85rem;font-weight:600">Custom Local Time: <input id="wcInput" class="input" type="datetime-local" style="margin-left:0.45rem" /></label></div>
      <div id="wcList" class="kv-list"></div>`;

    const inp = c.querySelector("#wcInput"), list = c.querySelector("#wcList");
    let customDate = null, timer = null;

    function draw() {
      const d = customDate || new Date();
      const rows = ZONES.map(([label, tz]) => [
        label,
        new Intl.DateTimeFormat("en-US", { timeZone: tz, dateStyle: "medium", timeStyle: "medium" }).format(d)
      ]);
      kvRender(list, rows);
    }

    inp.addEventListener("input", () => { customDate = inp.value ? new Date(inp.value) : null; draw(); });
    c.querySelector("#wcNow").addEventListener("click", () => { customDate = null; inp.value = ""; draw(); });
    draw();
    timer = setInterval(() => { if (!document.body.contains(list)) { clearInterval(timer); return; } if (!customDate) draw(); }, 1000);
  }

  // ==================== 135. SPLIT BILL & TIP CALCULATOR ====================
  function renderSplitBill(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Split Bill &amp; Tip Calculator</h1><p class="tool-desc">Split restaurant or group bills evenly with custom tip percentages and currency.</p></div>
      <select id="sbCur" class="select"><option value="₹">₹ INR</option><option value="$">$ USD</option><option value="€">€ EUR</option><option value="£">£ GBP</option></select></div>
      <div class="split-grid" style="margin-bottom:1rem">
        <input id="sbBill" class="input" type="number" value="2400" placeholder="Total Bill" />
        <input id="sbTip" class="input" type="number" value="10" placeholder="Tip %" />
        <input id="sbPeople" class="input" type="number" min="1" value="4" placeholder="Number of People" />
      </div>
      <div id="sbOut" class="kv-list"></div>`;
    const b = c.querySelector("#sbBill"), t = c.querySelector("#sbTip"), p = c.querySelector("#sbPeople"), cur = c.querySelector("#sbCur"), out = c.querySelector("#sbOut");
    const run = () => {
      const bill = Math.max(0, Number(b.value) || 0), tip = (bill * (Number(t.value) || 0)) / 100, n = Math.max(1, Number(p.value) || 1), sym = cur.value;
      const tot = bill + tip;
      const fmt = (x) => `${sym}${x.toFixed(2)}`;
      kvRender(out, [["Per Person Total", fmt(tot / n)], ["Tip Per Person", fmt(tip / n)], ["Total Tip", fmt(tip)], ["Grand Total", fmt(tot)]]);
    };
    [b, t, p, cur].forEach((e) => { e.addEventListener("input", run); e.addEventListener("change", run); });
    run();
  }

  // ==================== 136. COUNTDOWN & EVENT TIMER ====================
  function renderCountdown(c) {
    const nextYear = new Date().getFullYear() + 1;
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Live Countdown &amp; Event Timer</h1><p class="tool-desc">Track days, hours, minutes, and seconds until your next launch, exam, or holiday.</p></div></div>
      <div class="toolbar">
        <input id="cdName" class="input" style="flex:1" value="New Year ${nextYear}" placeholder="Event name" />
        <input id="cdTarget" class="input" type="datetime-local" value="${nextYear}-01-01T00:00" />
      </div>
      <div style="text-align:center;padding:2rem 1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:16px">
        <div id="cdTitle" style="font-weight:700;color:var(--text-muted);margin-bottom:0.5rem"></div>
        <div id="cdClock" style="font-family:var(--font-mono);font-size:clamp(1.8rem,4vw,3rem);font-weight:800;color:var(--accent)"></div>
      </div>`;
    const nameEl = c.querySelector("#cdName"), tgtEl = c.querySelector("#cdTarget"), titleEl = c.querySelector("#cdTitle"), clockEl = c.querySelector("#cdClock");
    function tick() {
      titleEl.textContent = nameEl.value || "Countdown";
      const diff = new Date(tgtEl.value).getTime() - Date.now();
      if (Number.isNaN(diff)) { clockEl.textContent = "Pick a valid date"; return; }
      if (diff <= 0) { clockEl.textContent = "Event Reached! 🎉"; return; }
      const d = Math.floor(diff / 86400000), h = Math.floor((diff % 86400000) / 3600000), m = Math.floor((diff % 3600000) / 60000), s = Math.floor((diff % 60000) / 1000);
      clockEl.textContent = `${d}d : ${String(h).padStart(2, "0")}h : ${String(m).padStart(2, "0")}m : ${String(s).padStart(2, "0")}s`;
    }
    [nameEl, tgtEl].forEach((e) => e.addEventListener("input", tick));
    tick();
    const tid = setInterval(() => { if (!document.body.contains(clockEl)) { clearInterval(tid); return; } tick(); }, 1000);
  }

  // ==================== 137. DAILY TO-DO & HABIT CHECKLIST ====================
  function renderTodoList(c) {
    const KEY = "syntraxel_todos_v1";
    let items = [];
    try { items = JSON.parse(localStorage.getItem(KEY) || "null") || [{ id: 1, text: "Deploy Syntraxel to production", done: true }, { id: 2, text: "Submit sitemap to Google Search Console", done: false }]; } catch (_) {}
    const save = () => localStorage.setItem(KEY, JSON.stringify(items));

    function draw() {
      const doneCnt = items.filter((x) => x.done).length;
      const pct = items.length ? Math.round((doneCnt / items.length) * 100) : 0;
      c.innerHTML = `
        <div class="tool-header">
          <div><h1 class="tool-title">Daily To-Do &amp; Habit Checklist</h1><p class="tool-desc">Fast, private task checklist saved automatically in your browser.</p></div>
          <span class="pill pill-success">${doneCnt}/${items.length} Done (${pct}%)</span>
        </div>
        <div class="toolbar">
          <input id="tdIn" class="input" style="flex:1" placeholder="Add a new task and press Enter..." />
          <button id="tdAdd" class="btn btn-primary" type="button">+ Add</button>
          <button id="tdClear" class="btn" type="button">Clear Done</button>
        </div>
        <div style="display:grid;gap:0.55rem">${items.map((it) => `
          <div class="kv-row" style="grid-template-columns:auto 1fr auto">
            <input type="checkbox" data-tog="${it.id}" ${it.done ? "checked" : ""} style="width:18px;height:18px;cursor:pointer" />
            <span style="${it.done ? "text-decoration:line-through;opacity:0.55" : "font-weight:500"}">${esc(it.text)}</span>
            <button class="btn btn-sm" data-del="${it.id}" type="button">✕</button>
          </div>`).join("") || `<div class="status-bar">All clear! Add your first task above.</div>`}</div>`;

      const inp = c.querySelector("#tdIn");
      const add = () => { const t = inp.value.trim(); if (!t) return; items.unshift({ id: Date.now(), text: t, done: false }); save(); draw(); };
      c.querySelector("#tdAdd").addEventListener("click", add);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter") add(); });
      c.querySelector("#tdClear").addEventListener("click", () => { items = items.filter((x) => !x.done); save(); draw(); });
      c.querySelectorAll("[data-tog]").forEach((cb) => cb.addEventListener("change", () => { const it = items.find((x) => x.id === Number(cb.dataset.tog)); if (it) it.done = cb.checked; save(); draw(); }));
      c.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => { items = items.filter((x) => x.id !== Number(b.dataset.del)); save(); draw(); }));
    }
    draw();
  }

  // ==================== 138. CS FLASHCARDS STUDY STUDIO ====================
  function renderFlashcards(c) {
    const CARDS = [
      ["TCP vs UDP", "TCP is connection-oriented, reliable, and ordered (HTTP, SSH). UDP is connectionless, faster, with no delivery guarantee (DNS, video streaming, gaming)."],
      ["ACID Properties", "Atomicity, Consistency, Isolation, Durability — guarantees reliable database transactions even during crashes."],
      ["CAP Theorem", "A distributed data store can provide at most 2 of 3 guarantees simultaneously: Consistency, Availability, and Partition Tolerance."],
      ["REST vs GraphQL", "REST uses multiple resource URLs (GET /users/1). GraphQL uses a single endpoint where clients specify exact fields to avoid over-fetching."],
      ["O(1) vs O(log n)", "O(1) runs in constant time (hash table lookup). O(log n) halves the search space each step (binary search on sorted data)."],
      ["JWT Structure", "Header.Payload.Signature — Base64URL encoded. Payload is readable by anyone; signature verifies integrity."],
      ["CORS", "Cross-Origin Resource Sharing — browser security mechanism controlled by server Access-Control-Allow-Origin headers."]
    ];
    let idx = 0, flipped = false;
    function draw() {
      const [front, back] = CARDS[idx];
      c.innerHTML = `
        <div class="tool-header">
          <div><h1 class="tool-title">CS &amp; Engineering Flashcards</h1><p class="tool-desc">Click the card to flip and review core computer science and system design concepts.</p></div>
          <span class="pill pill-info">Card ${idx + 1} / ${CARDS.length}</span>
        </div>
        <div id="fcCard" role="button" tabindex="0" style="cursor:pointer;min-height:210px;padding:2rem;border-radius:18px;background:${flipped ? "linear-gradient(135deg,#eef2ff,#e0f2fe)" : "var(--bg-input)"};border:2px solid ${flipped ? "var(--accent)" : "var(--border)"};display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;margin-bottom:1rem;transition:all 0.2s ease">
          <div style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--accent);margin-bottom:0.6rem">${flipped ? "Answer" : "Concept — Click to Flip"}</div>
          <div style="font-family:${flipped ? "var(--font-sans)" : "var(--font-display)"};font-size:${flipped ? "1.02rem" : "1.65rem"};font-weight:${flipped ? "500" : "800"};max-width:600px">${esc(flipped ? back : front)}</div>
        </div>
        <div class="toolbar" style="justify-content:center">
          <button id="fcPrev" class="btn" type="button">← Previous</button>
          <button id="fcFlip" class="btn btn-primary" type="button">Flip Card</button>
          <button id="fcNext" class="btn" type="button">Next →</button>
        </div>`;
      const flip = () => { flipped = !flipped; draw(); };
      c.querySelector("#fcCard").addEventListener("click", flip);
      c.querySelector("#fcFlip").addEventListener("click", flip);
      c.querySelector("#fcPrev").addEventListener("click", () => { idx = (idx - 1 + CARDS.length) % CARDS.length; flipped = false; draw(); });
      c.querySelector("#fcNext").addEventListener("click", () => { idx = (idx + 1) % CARDS.length; flipped = false; draw(); });
    }
    draw();
  }

  // ==================== 139. SPEECH & READING TIME CALCULATOR ====================
  function renderSpeechTimer(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Speech &amp; Presentation Timer</h1><p class="tool-desc">Paste your speech, pitch, or YouTube script to calculate exact speaking and reading durations.</p></div></div>
      <textarea id="spIn" class="textarea" style="min-height:140px;margin-bottom:1rem">Welcome everyone! Today I am excited to demonstrate how fast, privacy-first browser utilities can replace bloated cloud tools and save hours every single week.</textarea>
      <div id="spOut" class="kv-list"></div>`;
    const inp = c.querySelector("#spIn"), out = c.querySelector("#spOut");
    const fmt = (mins) => { const s = Math.round(mins * 60); return `${Math.floor(s / 60)}m ${s % 60}s`; };
    const run = () => {
      const words = inp.value.trim() ? inp.value.trim().split(/\s+/).length : 0;
      kvRender(out, [["Word Count", String(words)], ["Slow Speech (110 WPM)", fmt(words / 110)], ["Normal Speech (140 WPM)", fmt(words / 140)], ["Fast Speech (170 WPM)", fmt(words / 170)], ["Silent Reading (230 WPM)", fmt(words / 230)]]);
    };
    inp.addEventListener("input", run); run();
  }

  // ==================== 140. IMAGE ASPECT RATIO CROPPER ====================
  function renderImageCropper(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Image Aspect Ratio Cropper</h1><p class="tool-desc">Auto center-crop any photo for Instagram (1:1), YouTube (16:9), Portrait (4:5), or Banners (3:1).</p></div>
      <button id="crDl" class="btn btn-primary" type="button" disabled>Download Cropped PNG</button></div>
      <div class="toolbar">
        <input id="crFile" type="file" accept="image/*" />
        <select id="crRatio" class="select"><option value="1:1">1:1 Square (Instagram)</option><option value="16:9">16:9 Widescreen (YouTube)</option><option value="4:5">4:5 Portrait</option><option value="3:1">3:1 Cover Banner</option></select>
      </div>
      <div style="display:flex;justify-content:center;padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px"><canvas id="crCan" width="600" height="600" style="max-width:100%;max-height:320px;border-radius:10px;display:none"></canvas><span id="crHint" style="color:var(--text-dim)">Choose an image above to preview crop</span></div>`;
    const fileEl = c.querySelector("#crFile"), ratEl = c.querySelector("#crRatio"), can = c.querySelector("#crCan"), hint = c.querySelector("#crHint"), dl = c.querySelector("#crDl");
    let img = null;
    function draw() {
      if (!img) return;
      const [rw, rh] = ratEl.value.split(":").map(Number);
      const targetR = rw / rh, srcR = img.width / img.height;
      let sx = 0, sy = 0, sw = img.width, sh = img.height;
      if (srcR > targetR) { sw = img.height * targetR; sx = (img.width - sw) / 2; }
      else { sh = img.width / targetR; sy = (img.height - sh) / 2; }
      const outW = Math.min(1200, Math.round(sw)), outH = Math.round(outW / targetR);
      can.width = outW; can.height = outH;
      can.getContext("2d").drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);
      can.style.display = "block"; hint.style.display = "none"; dl.disabled = false;
    }
    fileEl.addEventListener("change", () => { const f = fileEl.files[0]; if (!f) return; const i = new Image(); i.onload = () => { img = i; draw(); }; i.src = URL.createObjectURL(f); });
    ratEl.addEventListener("change", draw);
    dl.addEventListener("click", () => { const a = document.createElement("a"); a.download = `cropped-${ratEl.value.replace(":", "x")}.png`; a.href = can.toDataURL("image/png"); a.click(); window.showToast("Downloaded cropped PNG!"); });
  }

  // ==================== 141. IMAGE COLOR EYEDROPPER ====================
  function renderImageEyedropper(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Image Color Picker / Eyedropper</h1><p class="tool-desc">Upload any image and click anywhere on it to extract exact HEX and RGB colors.</p></div></div>
      <div class="toolbar"><input id="eyFile" type="file" accept="image/*" /><span id="eyPicked" class="pill pill-info">Click image to pick color</span></div>
      <div style="display:flex;justify-content:center;padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px;margin-bottom:1rem"><canvas id="eyCan" width="600" height="320" style="max-width:100%;max-height:320px;cursor:crosshair;border-radius:10px"></canvas></div>
      <div id="eyOut" class="kv-list"></div>`;
    const fileEl = c.querySelector("#eyFile"), can = c.querySelector("#eyCan"), ctx = can.getContext("2d"), picked = c.querySelector("#eyPicked"), out = c.querySelector("#eyOut");
    const grad = ctx.createLinearGradient(0, 0, can.width, can.height);
    grad.addColorStop(0, "#4f46e5"); grad.addColorStop(0.5, "#0ea5e9"); grad.addColorStop(1, "#ec4899");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, can.width, can.height);

    fileEl.addEventListener("change", () => {
      const f = fileEl.files[0]; if (!f) return;
      const img = new Image();
      img.onload = () => { const sc = Math.min(1, 800 / img.width); can.width = img.width * sc; can.height = img.height * sc; ctx.drawImage(img, 0, 0, can.width, can.height); };
      img.src = URL.createObjectURL(f);
    });
    can.addEventListener("click", (e) => {
      const r = can.getBoundingClientRect();
      const x = Math.floor((e.clientX - r.left) * (can.width / r.width)), y = Math.floor((e.clientY - r.top) * (can.height / r.height));
      const [R, G, B] = ctx.getImageData(x, y, 1, 1).data;
      const hex = "#" + [R, G, B].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
      picked.textContent = hex; picked.style.background = hex; picked.style.color = "#fff";
      kvRender(out, [["HEX", hex], ["RGB", `rgb(${R}, ${G}, ${B})`]]);
    });
  }

  // ==================== 142. FAVICON & APP ICON GENERATOR ====================
  function renderFaviconGen(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Favicon &amp; App Icon Generator</h1><p class="tool-desc">Create crisp gradient SVG &amp; 512px PNG favicons from initials or symbols in seconds.</p></div>
      <div class="toolbar" style="margin:0"><button id="fvSvg" class="btn btn-primary" type="button">Download SVG</button><button id="fvPng" class="btn" type="button">Download PNG</button></div></div>
      <div class="toolbar">
        <input id="fvTxt" class="input" style="width:100px" value="S" maxlength="3" />
        <input id="fvC1" type="color" value="#4f46e5" />
        <input id="fvC2" type="color" value="#0ea5e9" />
        <select id="fvRad" class="select"><option value="24">Squircle</option><option value="48">Circle</option><option value="6">Square</option></select>
      </div>
      <div id="fvPrev" style="display:flex;align-items:center;justify-content:center;gap:1.5rem;padding:2rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px"></div>`;
    const txt = c.querySelector("#fvTxt"), c1 = c.querySelector("#fvC1"), c2 = c.querySelector("#fvC2"), rad = c.querySelector("#fvRad"), prev = c.querySelector("#fvPrev");
    let svg = "";
    function draw() {
      svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96"><defs><linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="${c1.value}"/><stop offset="100%" stop-color="${c2.value}"/></linearGradient></defs><rect width="96" height="96" rx="${rad.value}" fill="url(#g)"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="'Plus Jakarta Sans',system-ui,sans-serif" font-weight="800" font-size="${txt.value.length > 2 ? 32 : 48}">${esc(txt.value || "A")}</text></svg>`;
      prev.innerHTML = `<div style="text-align:center">${svg}<div style="font-size:0.75rem;color:var(--text-dim);margin-top:0.4rem">96px Preview</div></div>`;
    }
    [txt, c1, c2, rad].forEach((e) => { e.addEventListener("input", draw); e.addEventListener("change", draw); });
    c.querySelector("#fvSvg").addEventListener("click", () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" })); a.download = "favicon.svg"; a.click(); window.showToast("Downloaded favicon.svg!"); });
    c.querySelector("#fvPng").addEventListener("click", () => {
      const i = new Image(); i.onload = () => { const can = document.createElement("canvas"); can.width = 512; can.height = 512; can.getContext("2d").drawImage(i, 0, 0, 512, 512); const a = document.createElement("a"); a.download = "favicon-512.png"; a.href = can.toDataURL("image/png"); a.click(); window.showToast("Downloaded 512×512 PNG!"); };
      i.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
    draw();
  }

  // ==================== 143. MULTI-CURRENCY CONVERTER ====================
  function renderCurrencyCalc(c) {
    const RATES = { USD: 1, INR: 84.5, EUR: 0.92, GBP: 0.79, JPY: 154, AED: 3.67, CAD: 1.39, AUD: 1.53 };
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Quick Multi-Currency Converter</h1><p class="tool-desc">Convert between USD, INR, EUR, GBP, JPY, AED, CAD, and AUD with live rate refresh.</p></div>
      <button id="ccLive" class="btn btn-primary" type="button">↻ Refresh Live Rates</button></div>
      <div class="toolbar">
        <input id="ccAmt" class="input" type="number" value="100" />
        <select id="ccBase" class="select">${Object.keys(RATES).map((k) => `<option value="${k}">${k}</option>`).join("")}</select>
      </div>
      <div id="ccOut" class="kv-list"></div>`;
    const amt = c.querySelector("#ccAmt"), base = c.querySelector("#ccBase"), out = c.querySelector("#ccOut");
    function draw() {
      const usd = (Number(amt.value) || 0) / RATES[base.value];
      kvRender(out, Object.entries(RATES).map(([k, r]) => [k, (usd * r).toLocaleString(undefined, { maximumFractionDigits: 2 })]));
    }
    [amt, base].forEach((e) => { e.addEventListener("input", draw); e.addEventListener("change", draw); });
    c.querySelector("#ccLive").addEventListener("click", async () => {
      try {
        const res = await fetch("https://open.er-api.com/v6/latest/USD");
        const data = await res.json();
        if (data && data.rates) { Object.keys(RATES).forEach((k) => { if (data.rates[k]) RATES[k] = data.rates[k]; }); draw(); window.showToast("Updated live exchange rates!"); }
      } catch (_) { window.showToast("Using offline reference rates"); }
    });
    draw();
  }

  // ==================== 144. SAVINGS GOAL PLANNER ====================
  function renderSavingsGoal(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Savings Goal Planner</h1><p class="tool-desc">Calculate the exact monthly savings needed to reach your financial target on time.</p></div></div>
      <div class="split-grid" style="margin-bottom:1rem">
        <input id="sgTgt" class="input" type="number" value="500000" placeholder="Target Goal" />
        <input id="sgCur" class="input" type="number" value="50000" placeholder="Current Savings" />
        <input id="sgRate" class="input" type="number" step="0.5" value="8" placeholder="Annual Return %" />
        <input id="sgYrs" class="input" type="number" min="1" value="5" placeholder="Years" />
      </div>
      <div id="sgOut" class="kv-list"></div>`;
    const [tgt, cur, rate, yrs] = ["sgTgt","sgCur","sgRate","sgYrs"].map((i) => c.querySelector(`#${i}`)), out = c.querySelector("#sgOut");
    function run() {
      const G = Number(tgt.value) || 0, P = Number(cur.value) || 0, r = (Number(rate.value) || 0) / 1200, n = Math.max(1, (Number(yrs.value) || 1) * 12);
      const fvCur = P * Math.pow(1 + r, n);
      const rem = Math.max(0, G - fvCur);
      const monthly = r === 0 ? rem / n : rem / (((Math.pow(1 + r, n) - 1) / r));
      kvRender(out, [["Required Monthly Savings", Math.ceil(monthly).toLocaleString()], ["Future Value of Current", Math.round(fvCur).toLocaleString()], ["Remaining to Build", Math.round(rem).toLocaleString()]]);
    }
    [tgt, cur, rate, yrs].forEach((e) => e.addEventListener("input", run)); run();
  }

  // ==================== 145. QUADRATIC EQUATION SOLVER ====================
  function renderQuadraticSolver(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Quadratic Equation Solver (ax² + bx + c = 0)</h1><p class="tool-desc">Compute the discriminant, exact real or complex roots, and parabola vertex.</p></div></div>
      <div class="toolbar">
        <input id="qa" class="input" type="number" value="1" style="width:90px" /> <span>x² +</span>
        <input id="qb" class="input" type="number" value="-5" style="width:90px" /> <span>x +</span>
        <input id="qc" class="input" type="number" value="6" style="width:90px" /> <span>= 0</span>
      </div>
      <div id="qOut" class="kv-list"></div>`;
    const [aE, bE, cE] = ["qa","qb","qc"].map((i) => c.querySelector(`#${i}`)), out = c.querySelector("#qOut");
    function run() {
      const a = Number(aE.value), b = Number(bE.value) || 0, cc = Number(cE.value) || 0;
      if (!a) { out.innerHTML = `<div class="status-bar status-err">Coefficient 'a' must be non-zero.</div>`; return; }
      const D = b * b - 4 * a * cc;
      const vx = -b / (2 * a), vy = a * vx * vx + b * vx + cc;
      let r1, r2;
      if (D >= 0) { r1 = ((-b + Math.sqrt(D)) / (2 * a)).toFixed(4); r2 = ((-b - Math.sqrt(D)) / (2 * a)).toFixed(4); }
      else { const re = (-b / (2 * a)).toFixed(4), im = (Math.sqrt(-D) / (2 * a)).toFixed(4); r1 = `${re} + ${im}i`; r2 = `${re} - ${im}i`; }
      kvRender(out, [["Discriminant (Δ)", String(D)], ["Root x₁", r1], ["Root x₂", r2], ["Vertex (h, k)", `(${vx.toFixed(3)}, ${vy.toFixed(3)})`]]);
    }
    [aE, bE, cE].forEach((e) => e.addEventListener("input", run)); run();
  }

  // ==================== 146. BASE64 IMAGE DECODER ====================
  function renderBase64Image(c) {
    const sample = "data:image/svg+xml;base64," + btoa('<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><rect width="120" height="120" rx="24" fill="#4f46e5"/><text x="50%" y="55%" text-anchor="middle" fill="#fff" font-size="46" font-family="sans-serif" font-weight="bold">S</text></svg>');
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Base64 to Image Viewer &amp; Downloader</h1><p class="tool-desc">Paste any Base64 image Data URI to preview and download it as an image file.</p></div>
      <a id="b64Dl" class="btn btn-primary" download="decoded-image.png">Download Image</a></div>
      <textarea id="b64In" class="textarea" style="min-height:95px;margin-bottom:1rem" spellcheck="false"></textarea>
      <div id="b64Prev" style="display:flex;justify-content:center;padding:1.2rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px"></div>`;
    const inp = c.querySelector("#b64In"), prev = c.querySelector("#b64Prev"), dl = c.querySelector("#b64Dl");
    inp.value = sample;
    const run = () => {
      const v = inp.value.trim();
      const src = v.startsWith("data:") ? v : `data:image/png;base64,${v}`;
      prev.innerHTML = `<img src="${src}" alt="Decoded preview" style="max-width:100%;max-height:240px;border-radius:10px" />`;
      dl.href = src;
    };
    inp.addEventListener("input", run); run();
  }

  // ==================== 147. JSON QUERY / FILTER TESTER ====================
  function renderJsonFilter(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">JSON Query &amp; Filter Playground</h1><p class="tool-desc">Query and transform JSON arrays using clean JavaScript filter/map expressions.</p></div><button id="jfCopy" class="btn btn-primary" type="button">Copy Result</button></div>
      <div class="toolbar"><input id="jfExpr" class="input" style="flex:1" value="data.filter(u => u.score >= 85).map(u => u.name)" /></div>
      <div class="split-grid">
        <textarea id="jfIn" class="textarea" spellcheck="false">[\n  {"name":"Alice","score":94},\n  {"name":"Bob","score":72},\n  {"name":"Cara","score":88}\n]</textarea>
        <textarea id="jfOut" class="textarea" readonly></textarea>
      </div>`;
    const expr = c.querySelector("#jfExpr"), inp = c.querySelector("#jfIn"), out = c.querySelector("#jfOut");
    const run = () => {
      try { const data = JSON.parse(inp.value); const res = new Function("data", `return (${expr.value});`)(data); out.value = JSON.stringify(res, null, 2); }
      catch (e) { out.value = `Error: ${e.message}`; }
    };
    [expr, inp].forEach((e) => e.addEventListener("input", run));
    c.querySelector("#jfCopy").addEventListener("click", () => window.copyText(out.value, "Result copied!"));
    run();
  }

  // ==================== 148. LINUX SIGNALS & EXIT CODES REFERENCE ====================
  function renderLinuxSignals(c) {
    const ROWS = [
      ["Exit 0", "Success — command completed without errors"],
      ["Exit 1", "General catchall error"],
      ["Exit 2", "Misuse of shell builtins / invalid arguments"],
      ["Exit 126", "Command found but not executable (chmod +x needed)"],
      ["Exit 127", "Command not found in $PATH"],
      ["Exit 130", "Terminated by Ctrl+C (128 + SIGINT 2)"],
      ["Exit 137", "Killed forcefully / OOM Killer (128 + SIGKILL 9)"],
      ["Exit 143", "Graceful termination (128 + SIGTERM 15)"],
      ["SIGHUP (1)", "Hangup — often triggers config reload (nginx -s reload)"],
      ["SIGINT (2)", "Interrupt from keyboard (Ctrl+C)"],
      ["SIGKILL (9)", "Immediate kill — cannot be caught or ignored"],
      ["SIGSEGV (11)", "Segmentation fault — invalid memory access"],
      ["SIGTERM (15)", "Graceful termination request (default kill signal)"]
    ];
    c.innerHTML = `<div class="tool-header"><div><h1 class="tool-title">Linux Signals &amp; Exit Codes Reference</h1><p class="tool-desc">Instant lookup for POSIX process signals and Docker/Kubernetes container exit codes.</p></div><input id="lsF" class="input" placeholder="Search 137, SIGTERM, OOM..." /></div><div id="lsOut" class="kv-list"></div>`;
    const f = c.querySelector("#lsF"), out = c.querySelector("#lsOut");
    const run = () => { const q = f.value.toLowerCase(); kvRender(out, ROWS.filter(([k, v]) => k.toLowerCase().includes(q) || v.toLowerCase().includes(q))); };
    f.addEventListener("input", run); run();
  }

  // ==================== 149. SEMVER COMPARATOR & BUMPER ====================
  function renderSemverCalc(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">SemVer Version Comparator &amp; Bumper</h1><p class="tool-desc">Compare two Semantic Versions and preview next Patch, Minor, and Major releases.</p></div></div>
      <div class="split-grid" style="margin-bottom:1rem"><input id="svA" class="input" value="1.4.2" placeholder="Version A" /><input id="svB" class="input" value="1.10.0" placeholder="Version B" /></div>
      <div id="svOut" class="kv-list"></div>`;
    const aE = c.querySelector("#svA"), bE = c.querySelector("#svB"), out = c.querySelector("#svOut");
    const parse = (s) => { const m = s.trim().replace(/^v/i, "").match(/^(\d+)\.(\d+)\.(\d+)/); return m ? m.slice(1, 4).map(Number) : null; };
    function run() {
      const a = parse(aE.value), b = parse(bE.value);
      if (!a || !b) { out.innerHTML = `<div class="status-bar status-err">Enter valid SemVer strings (e.g. 1.4.2).</div>`; return; }
      const cmp = a[0] !== b[0] ? a[0] - b[0] : a[1] !== b[1] ? a[1] - b[1] : a[2] - b[2];
      const rel = cmp === 0 ? "A == B (Equal)" : cmp > 0 ? "A > B (A is newer)" : "A < B (B is newer)";
      kvRender(out, [["Comparison", rel], ["Next Patch (A)", `${a[0]}.${a[1]}.${a[2] + 1}`], ["Next Minor (A)", `${a[0]}.${a[1] + 1}.0`], ["Next Major (A)", `${a[0] + 1}.0.0`]]);
    }
    [aE, bE].forEach((e) => e.addEventListener("input", run)); run();
  }

  // ==================== 150. WORD-LEVEL TEXT DIFF ====================
  function renderWordDiff(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Word-Level Text Diff Checker</h1><p class="tool-desc">Highlight exact added and removed words between two paragraphs or resume drafts.</p></div></div>
      <div class="split-grid" style="margin-bottom:1rem">
        <textarea id="wdA" class="textarea" style="min-height:110px">Syntraxel is a fast developer toolkit with 100 tools.</textarea>
        <textarea id="wdB" class="textarea" style="min-height:110px">Syntraxel is a super fast browser toolkit with 150 free tools.</textarea>
      </div>
      <div id="wdOut" class="code-output" style="font-family:var(--font-sans);line-height:1.8"></div>`;
    const aE = c.querySelector("#wdA"), bE = c.querySelector("#wdB"), out = c.querySelector("#wdOut");
    function run() {
      const a = aE.value.trim().split(/\s+/).filter(Boolean), b = bE.value.trim().split(/\s+/).filter(Boolean);
      const setA = new Set(a), setB = new Set(b);
      const removed = a.filter((w) => !setB.has(w)).map((w) => `<del style="background:var(--danger-soft);color:var(--danger);padding:2px 5px;border-radius:5px;margin-right:4px">${esc(w)}</del>`);
      const merged = b.map((w) => setA.has(w) ? `${esc(w)} ` : `<ins style="background:var(--success-soft);color:var(--success);text-decoration:none;font-weight:600;padding:2px 5px;border-radius:5px;margin-right:4px">${esc(w)}</ins>`);
      out.innerHTML = `${merged.join("")}${removed.length ? `<div style="margin-top:0.75rem;font-size:0.84rem"><strong>Removed words:</strong> ${removed.join("")}</div>` : ""}`;
    }
    [aE, bE].forEach((e) => e.addEventListener("input", run)); run();
  }

  const PACK3 = [
    { id: "world-clock", name: "World Clock", category: "Daily & Student", desc: "Live global timezone clock (IST, EST, PST, GMT, JST, UTC) and custom time converter.", keywords: "world clock timezone ist est pst utc time converter", render: renderWorldClock },
    { id: "split-bill", name: "Split Bill & Tip", category: "Finance & Money", desc: "Split restaurant or group bills evenly with tip percentage and per-person breakdown.", keywords: "split bill tip restaurant group calculator", render: renderSplitBill },
    { id: "countdown", name: "Event Countdown", category: "Daily & Student", desc: "Live Days : Hours : Minutes : Seconds countdown timer to any target date.", keywords: "countdown timer event launch exam date", render: renderCountdown },
    { id: "todo-list", name: "Daily Checklist", category: "Daily & Student", desc: "Private local to-do and habit checklist saved automatically in your browser.", keywords: "todo checklist tasks habits productivity localstorage", render: renderTodoList },
    { id: "flashcards", name: "CS Flashcards", category: "Daily & Student", desc: "Interactive flip-cards for reviewing TCP/UDP, ACID, CAP Theorem, Big-O, and CORS.", keywords: "flashcards study cs interview prep system design", render: renderFlashcards },
    { id: "speech-timer", name: "Speech Timer", category: "Text & Strings", desc: "Calculate exact presentation speaking time (110/140/170 WPM) and reading time.", keywords: "speech presentation script reading time wpm", render: renderSpeechTimer },
    { id: "image-cropper", name: "Image Cropper", category: "Career & PDF", desc: "Auto center-crop images to 1:1 Instagram, 16:9 YouTube, 4:5 Portrait, or 3:1 Banner.", keywords: "image crop aspect ratio instagram youtube resize png", render: renderImageCropper },
    { id: "image-eyedropper", name: "Image Color Picker", category: "Creative & Visual", desc: "Click anywhere on an uploaded photo to extract exact HEX and RGB colors.", keywords: "image color picker eyedropper hex rgb photo", render: renderImageEyedropper },
    { id: "favicon-gen", name: "Favicon Generator", category: "Creative & Visual", desc: "Generate crisp gradient SVG & 512px PNG favicons from initials in seconds.", keywords: "favicon app icon svg png generator website", render: renderFaviconGen },
    { id: "currency-calc", name: "Currency Converter", category: "Finance & Money", desc: "Convert USD, INR, EUR, GBP, JPY, AED, CAD, and AUD with 1-click live rate refresh.", keywords: "currency money exchange rate usd inr eur gbp converter", render: renderCurrencyCalc },
    { id: "savings-goal", name: "Savings Goal Calc", category: "Finance & Money", desc: "Find the exact monthly savings required to hit any financial target with compounding.", keywords: "savings goal planner compound finance monthly target", render: renderSavingsGoal },
    { id: "quadratic-solver", name: "Quadratic Solver", category: "Math & Units", desc: "Solve ax² + bx + c = 0 with discriminant, real/complex roots, and parabola vertex.", keywords: "quadratic equation roots discriminant algebra math solver", render: renderQuadraticSolver },
    { id: "base64-image", name: "Base64 → Image", category: "Web & Code", desc: "Decode any Base64 image Data URI to preview and download it as an image file.", keywords: "base64 image decode viewer png svg data uri", render: renderBase64Image },
    { id: "json-filter", name: "JSON Query Filter", category: "Data & JSON", desc: "Filter and map JSON arrays interactively using clean JavaScript expressions.", keywords: "json query filter jq map transform array", render: renderJsonFilter },
    { id: "linux-signals", name: "Linux Exit Codes", category: "Networking & Linux", desc: "Lookup POSIX signals (SIGINT, SIGKILL, SIGTERM) and Docker exit codes (137, 143).", keywords: "linux signals exit codes 137 143 oom sigkill docker", render: renderLinuxSignals },
    { id: "semver-calc", name: "SemVer Calculator", category: "Web & Code", desc: "Compare two Semantic Versions and preview next Patch, Minor, and Major bumps.", keywords: "semver version compare bump release npm package", render: renderSemverCalc },
    { id: "word-diff", name: "Word-Level Diff", category: "Text & Strings", desc: "Compare two paragraphs word-by-word to highlight exact wording edits.", keywords: "word diff text compare essay resume edits", render: renderWordDiff }
  ];

  PACK3.forEach((t) => {
    t.guide = `<h2>About ${t.name}</h2><p>${t.desc} Runs locally in your browser with instant results.</p>`;
  });

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat(PACK3);
})();
