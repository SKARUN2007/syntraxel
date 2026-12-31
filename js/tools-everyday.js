/**
 * Syntraxel — Everyday, Career, PDF/Image, Finance & Student Suite (13 High-Utility Tools)
 */
(function () {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  function openPrintPdf(title, bodyHtml, extraCss = "") {
    const win = window.open("", "_blank", "width=900,height=720");
    if (!win) {
      window.showToast("Allow pop-ups to export PDF");
      return;
    }
    win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${esc(title)}</title>
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif; color: #0f172a; margin: 0; padding: 32px; line-height: 1.5; }
        @media print { body { padding: 0; } @page { margin: 14mm; } }
        ${extraCss}
      </style></head><body>${bodyHtml}</body></html>`);
    win.document.close();
    setTimeout(() => { win.focus(); win.print(); }, 250);
  }

  // ==================== 1. FREE ATS RESUME BUILDER (PDF + 3 TEMPLATES + JD MATCHER) ====================
  function renderResumeBuilder(c) {
    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Free ATS Resume Builder (PDF)</h1>
          <p class="tool-desc">3 ATS-safe templates, live Job Description keyword matcher, JSON backup, and 1-click watermark-free PDF export.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="rbTpl" class="select" aria-label="Resume template">
            <option value="modern">Modern Tech</option>
            <option value="harvard">Classic Harvard</option>
            <option value="minimal">Minimal Executive</option>
          </select>
          <button id="rbExportJson" class="btn btn-sm" type="button">Backup JSON</button>
          <button id="rbPdf" class="btn btn-primary" type="button">Export / Save PDF</button>
        </div>
      </div>
      <div class="split-grid" style="align-items:start">
        <div style="display:grid;gap:0.65rem">
          <input id="rbName" class="input" value="Alex Sharma" placeholder="Full Name" />
          <input id="rbRole" class="input" value="Software Engineer · Full-Stack Developer" placeholder="Headline / Role" />
          <input id="rbContact" class="input" value="alex@example.com  ·  +91 98765 43210  ·  github.com/alexdev  ·  Bengaluru, IN" placeholder="Email · Phone · Links · Location" />
          <textarea id="rbSummary" class="textarea" style="min-height:70px" placeholder="Professional Summary">Results-driven software engineer with 3+ years building fast web applications, REST APIs, and scalable cloud systems.</textarea>
          <textarea id="rbExp" class="textarea" style="min-height:110px" placeholder="Experience (one bullet per line)">Software Engineer — Acme Tech (2024–Present)
• Built client-side analytics dashboard used by 40,000+ monthly active users
• Reduced API p95 latency by 42% through Redis caching and SQL indexing

Frontend Intern — PixelLabs (2023–2024)
• Shipped accessible React & TypeScript components across 12 product pages</textarea>
          <textarea id="rbEdu" class="textarea" style="min-height:65px" placeholder="Education">B.Tech in Computer Science — National Institute of Technology (2020–2024) · CGPA: 8.9/10</textarea>
          <input id="rbSkills" class="input" value="JavaScript, TypeScript, Python, React, Node.js, PostgreSQL, Docker, Linux, Git" placeholder="Comma-separated Skills" />
          <details style="background:var(--bg-input);border:1px solid var(--border);border-radius:12px;padding:0.75rem 0.9rem">
            <summary style="cursor:pointer;font-weight:700;font-size:0.86rem">🎯 Live ATS Job Description Keyword Matcher</summary>
            <textarea id="rbJd" class="textarea" style="min-height:80px;margin-top:0.6rem" placeholder="Paste a Job Description here to check your ATS keyword match % and missing skills..."></textarea>
            <div id="rbJdOut" style="margin-top:0.55rem;font-size:0.82rem;line-height:1.55"></div>
          </details>
        </div>
        <div style="background:#ffffff;color:#0f172a;border:1px solid var(--border);border-radius:14px;padding:1.5rem;box-shadow:var(--shadow)" id="rbPreview"></div>
      </div>`;

    const ids = ["rbName", "rbRole", "rbContact", "rbSummary", "rbExp", "rbEdu", "rbSkills"].map((i) => c.querySelector(`#${i}`));
    const tplEl = c.querySelector("#rbTpl"), jdEl = c.querySelector("#rbJd"), jdOut = c.querySelector("#rbJdOut");
    const prev = c.querySelector("#rbPreview");

    function buildHtml() {
      const [name, role, contact, sum, exp, edu, skills] = ids.map((e) => e.value);
      const tpl = tplEl.value;
      const accent = tpl === "harvard" ? "#0f172a" : tpl === "minimal" ? "#059669" : "#4f46e5";
      const align = tpl === "harvard" ? "text-align:center;" : "";
      const font = tpl === "harvard" ? "font-family:Georgia,serif;" : "";
      const expHtml = exp.split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) =>
        l.startsWith("•") || l.startsWith("-")
          ? `<div style="margin-left:14px;font-size:13px;color:#334155">• ${esc(l.replace(/^[•\-]\s*/, ""))}</div>`
          : `<div style="font-weight:700;font-size:13.5px;margin-top:8px;color:#0f172a">${esc(l)}</div>`
      ).join("");
      const secHead = (t) => `<div style="font-size:11px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:${accent};border-bottom:1px solid #cbd5e1;padding-bottom:3px;margin-bottom:6px">${t}</div>`;
      return `<div style="${font}">
        <div style="${align}border-bottom:2px solid ${accent};padding-bottom:10px;margin-bottom:12px">
          <div style="font-size:24px;font-weight:800;letter-spacing:-0.02em;color:#0f172a">${esc(name)}</div>
          <div style="font-size:14px;font-weight:600;color:${accent};margin-top:2px">${esc(role)}</div>
          <div style="font-size:12px;color:#475569;margin-top:4px">${esc(contact)}</div>
        </div>
        <div style="margin-bottom:12px">${secHead("Summary")}<div style="font-size:13px;color:#334155">${esc(sum)}</div></div>
        <div style="margin-bottom:12px">${secHead("Experience")}${expHtml}</div>
        <div style="margin-bottom:12px">${secHead("Education")}<div style="font-size:13px;color:#334155;white-space:pre-line">${esc(edu)}</div></div>
        <div>${secHead("Skills")}<div style="font-size:13px;color:#334155">${esc(skills)}</div></div>
      </div>`;
    }

    const STOP = new Set(["and","the","for","with","that","this","from","have","will","your","our","you","are","work","team","using","years","experience","strong","ability","skills","role","building","build","developing","good","knowledge"]);
    function scoreJd() {
      const jd = (jdEl.value || "").trim().toLowerCase();
      if (!jd) { jdOut.innerHTML = ""; return; }
      const resumeText = ids.map((e) => e.value).join(" ").toLowerCase();
      const words = [...new Set((jd.match(/[a-z][a-z0-9+#.-]{2,}/g) || []).filter((w) => !STOP.has(w)))].slice(0, 30);
      if (!words.length) return;
      const matched = words.filter((w) => resumeText.includes(w));
      const missing = words.filter((w) => !resumeText.includes(w));
      const pct = Math.round((matched.length / words.length) * 100);
      jdOut.innerHTML = `
        <div style="font-weight:700;margin-bottom:0.35rem;color:${pct >= 65 ? "var(--success)" : "var(--warning)"}">ATS Keyword Match: ${pct}% (${matched.length}/${words.length} keywords)</div>
        ${matched.length ? `<div style="margin-bottom:0.3rem"><strong>✓ Matched:</strong> ${matched.slice(0, 12).map((w) => `<span class="pill pill-success" style="margin:2px">${esc(w)}</span>`).join("")}</div>` : ""}
        ${missing.length ? `<div><strong>+ Consider Adding:</strong> ${missing.slice(0, 12).map((w) => `<span class="pill pill-warning" style="margin:2px">${esc(w)}</span>`).join("")}</div>` : ""}`;
    }

    const run = () => { prev.innerHTML = buildHtml(); scoreJd(); };
    [...ids, tplEl, jdEl].forEach((e) => { e.addEventListener("input", run); e.addEventListener("change", run); });
    c.querySelector("#rbPdf").addEventListener("click", () => openPrintPdf(`${ids[0].value || "Resume"} - Resume`, buildHtml()));
    c.querySelector("#rbExportJson").addEventListener("click", () => {
      const data = Object.fromEntries(ids.map((e) => [e.id, e.value]));
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "syntraxel-resume-backup.json"; a.click();
      window.showToast("Exported resume JSON backup!");
    });
    run();
  }

  // ==================== 2. FREELANCE INVOICE GENERATOR (PDF) ====================
  function renderInvoiceGen(c) {
    let items = [
      { desc: "Website UI Design & Development", qty: 1, rate: 25000 },
      { desc: "SEO Optimization & Deployment Setup", qty: 1, rate: 5000 }
    ];

    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Freelance Invoice Generator (PDF)</h1>
          <p class="tool-desc">Create clean, watermark-free PDF invoices with custom currency, line items, and GST/Tax calculation.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="invAdd" class="btn" type="button">+ Add Item</button>
          <button id="invPdf" class="btn btn-primary" type="button">Export / Save PDF</button>
        </div>
      </div>
      <div class="split-grid" style="margin-bottom:1rem">
        <input id="invFrom" class="input" value="Syntraxel Studio · arun.amuthan2007@gmail.com" placeholder="From (Your Name / Business)" />
        <input id="invTo" class="input" value="Client Name · client@company.com" placeholder="Bill To (Client)" />
        <div style="display:flex;gap:0.5rem">
          <input id="invNum" class="input" style="flex:1" value="INV-2026-001" placeholder="Invoice #" />
          <select id="invCur" class="select"><option value="₹">₹ INR</option><option value="$">$ USD</option><option value="€">€ EUR</option><option value="£">£ GBP</option></select>
        </div>
        <input id="invTax" class="input" type="number" min="0" max="50" value="18" placeholder="Tax / GST %" />
      </div>
      <div id="invRows" style="display:grid;gap:0.5rem;margin-bottom:1rem"></div>
      <div id="invPreview" style="background:#ffffff;color:#0f172a;border:1px solid var(--border);border-radius:14px;padding:1.5rem;box-shadow:var(--shadow)"></div>`;

    const fromEl = c.querySelector("#invFrom"), toEl = c.querySelector("#invTo"), numEl = c.querySelector("#invNum"), curEl = c.querySelector("#invCur"), taxEl = c.querySelector("#invTax");
    const rowsEl = c.querySelector("#invRows"), prevEl = c.querySelector("#invPreview");

    function renderRows() {
      rowsEl.innerHTML = items.map((it, i) => `
        <div style="display:grid;grid-template-columns:1fr 80px 120px auto;gap:0.5rem">
          <input class="input" data-idx="${i}" data-f="desc" value="${esc(it.desc)}" placeholder="Description" />
          <input class="input" type="number" min="1" data-idx="${i}" data-f="qty" value="${it.qty}" />
          <input class="input" type="number" min="0" step="any" data-idx="${i}" data-f="rate" value="${it.rate}" />
          <button class="btn btn-sm" data-del="${i}" type="button">✕</button>
        </div>`).join("");
      rowsEl.querySelectorAll("input").forEach((inp) => {
        inp.addEventListener("input", () => {
          const i = Number(inp.dataset.idx), f = inp.dataset.f;
          items[i][f] = f === "desc" ? inp.value : Number(inp.value) || 0;
          renderPreview();
        });
      });
      rowsEl.querySelectorAll("[data-del]").forEach((b) => {
        b.addEventListener("click", () => { items.splice(Number(b.dataset.del), 1); renderRows(); renderPreview(); });
      });
    }

    function buildHtml() {
      const cur = curEl.value, taxPct = Number(taxEl.value) || 0;
      const sub = items.reduce((s, it) => s + it.qty * it.rate, 0);
      const tax = (sub * taxPct) / 100;
      const total = sub + tax;
      const today = new Date().toLocaleDateString();
      return `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0f172a;padding-bottom:14px;margin-bottom:16px">
          <div><div style="font-size:24px;font-weight:800;color:#4f46e5">INVOICE</div><div style="font-size:13px;color:#475569;margin-top:4px"><strong>From:</strong> ${esc(fromEl.value)}</div><div style="font-size:13px;color:#475569"><strong>Bill To:</strong> ${esc(toEl.value)}</div></div>
          <div style="text-align:right;font-size:13px;color:#334155"><div><strong>Invoice #:</strong> ${esc(numEl.value)}</div><div><strong>Date:</strong> ${today}</div></div>
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:13.5px;margin-bottom:16px">
          <thead><tr style="background:#f8fafc;text-align:left"><th style="padding:8px;border-bottom:1px solid #cbd5e1">Item</th><th style="padding:8px;border-bottom:1px solid #cbd5e1;text-align:right">Qty</th><th style="padding:8px;border-bottom:1px solid #cbd5e1;text-align:right">Rate</th><th style="padding:8px;border-bottom:1px solid #cbd5e1;text-align:right">Amount</th></tr></thead>
          <tbody>${items.map((it) => `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0">${esc(it.desc)}</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right">${it.qty}</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right">${cur}${it.rate.toLocaleString()}</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;text-align:right">${cur}${(it.qty * it.rate).toLocaleString()}</td></tr>`).join("")}</tbody>
        </table>
        <div style="max-width:260px;margin-left:auto;font-size:14px">
          <div style="display:flex;justify-content:space-between;padding:4px 0"><span>Subtotal</span><span>${cur}${sub.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
          <div style="display:flex;justify-content:space-between;padding:4px 0"><span>Tax / GST (${taxPct}%)</span><span>${cur}${tax.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
          <div style="display:flex;justify-content:space-between;padding:8px 0;margin-top:6px;border-top:2px solid #0f172a;font-weight:800;font-size:16px"><span>Total Due</span><span>${cur}${total.toLocaleString(undefined,{maximumFractionDigits:2})}</span></div>
        </div>`;
    }

    function renderPreview() { prevEl.innerHTML = buildHtml(); }
    [fromEl, toEl, numEl, curEl, taxEl].forEach((e) => { e.addEventListener("input", renderPreview); e.addEventListener("change", renderPreview); });
    c.querySelector("#invAdd").addEventListener("click", () => { items.push({ desc: "Additional Service", qty: 1, rate: 2000 }); renderRows(); renderPreview(); });
    c.querySelector("#invPdf").addEventListener("click", () => openPrintPdf(numEl.value || "Invoice", buildHtml()));
    renderRows(); renderPreview();
  }

  // ==================== 3. PRIVATE BATCH IMAGE COMPRESSOR & BEFORE/AFTER SLIDER ====================
  function renderImageCompressor(c) {
    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Image Compressor, Resizer &amp; Converter</h1>
          <p class="tool-desc">Batch-compress multiple PNG/JPG/WebP images locally with a live Before/After split comparison slider — zero uploads.</p>
        </div>
        <button id="icDl" class="btn btn-primary" type="button" disabled>Download All</button>
      </div>
      <div class="toolbar" style="padding:0.85rem;background:var(--bg-input);border:1px solid var(--border);border-radius:12px">
        <input id="icFile" type="file" accept="image/*" multiple />
        <select id="icFmt" class="select"><option value="image/webp">WebP (.webp)</option><option value="image/jpeg">JPEG (.jpg)</option><option value="image/png">PNG (.png)</option></select>
        <label style="font-size:0.82rem;font-weight:600;display:flex;align-items:center;gap:0.4rem">Quality <span id="icQV">78%</span> <input id="icQ" type="range" min="10" max="100" value="78" style="width:90px" /></label>
        <input id="icMaxW" class="input" type="number" style="width:125px" placeholder="Max Width px" value="1600" />
      </div>
      <div id="icStatus" class="status-bar" style="margin-top:0;margin-bottom:1rem">Select one or multiple image files above to compress or convert locally.</div>
      <div id="icBatchList" style="display:grid;gap:0.55rem;margin-bottom:1rem"></div>
      <div id="icPrev" style="display:flex;flex-direction:column;align-items:center;gap:0.65rem;padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px;min-height:160px;justify-content:center;color:var(--text-dim)">Before / After split preview will appear here</div>`;

    const fileEl = c.querySelector("#icFile"), fmtEl = c.querySelector("#icFmt"), qEl = c.querySelector("#icQ"), maxWEl = c.querySelector("#icMaxW");
    const status = c.querySelector("#icStatus"), prev = c.querySelector("#icPrev"), batchEl = c.querySelector("#icBatchList"), dlBtn = c.querySelector("#icDl");
    let loadedItems = []; // { name, origSize, origUrl, img, outUrl, outSize, w, h }

    function compressOne(item) {
      return new Promise((resolve) => {
        const maxW = Math.max(50, Number(maxWEl.value) || item.img.width);
        const scale = Math.min(1, maxW / item.img.width);
        const w = Math.round(item.img.width * scale), h = Math.round(item.img.height * scale);
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (fmtEl.value === "image/jpeg") { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, w, h); }
        ctx.drawImage(item.img, 0, 0, w, h);
        canvas.toBlob((blob) => {
          if (!blob) { resolve(); return; }
          if (item.outUrl) URL.revokeObjectURL(item.outUrl);
          item.outUrl = URL.createObjectURL(blob);
          item.outSize = blob.size; item.w = w; item.h = h;
          resolve();
        }, fmtEl.value, Number(qEl.value) / 100);
      });
    }

    function renderSplitPreview(item) {
      if (!item || !item.outUrl) return;
      prev.innerHTML = `
        <div style="font-size:0.8rem;font-weight:600;color:var(--text-muted)">Drag slider to compare Original (${(item.origSize/1024).toFixed(1)} KB) vs Compressed (${(item.outSize/1024).toFixed(1)} KB)</div>
        <div style="position:relative;max-width:100%;width:min(520px,100%);overflow:hidden;border-radius:12px;box-shadow:var(--shadow);user-select:none">
          <img src="${item.outUrl}" alt="Compressed" style="display:block;width:100%;height:auto" />
          <div id="icClip" style="position:absolute;inset:0;width:50%;overflow:hidden;border-right:2px solid #4f46e5">
            <img src="${item.origUrl}" alt="Original" style="display:block;width:min(520px,100%);max-width:none;height:100%;object-fit:cover" />
          </div>
        </div>
        <input id="icSplit" type="range" min="0" max="100" value="50" style="width:min(520px,100%);accent-color:var(--accent)" />`;
      const clip = prev.querySelector("#icClip");
      prev.querySelector("#icSplit").addEventListener("input", (e) => { clip.style.width = `${e.target.value}%`; });
    }

    async function processAll() {
      c.querySelector("#icQV").textContent = `${qEl.value}%`;
      if (!loadedItems.length) return;
      await Promise.all(loadedItems.map(compressOne));
      const totOrig = loadedItems.reduce((s, x) => s + x.origSize, 0);
      const totOut = loadedItems.reduce((s, x) => s + x.outSize, 0);
      const saved = totOrig ? Math.round((1 - totOut / totOrig) * 100) : 0;
      status.className = "status-bar status-ok";
      status.textContent = `✓ ${loadedItems.length} image${loadedItems.length > 1 ? "s" : ""}: ${(totOrig/1024).toFixed(1)} KB → ${(totOut/1024).toFixed(1)} KB (${saved >= 0 ? saved + "% smaller" : Math.abs(saved) + "% larger"})`;
      dlBtn.disabled = false;
      dlBtn.textContent = loadedItems.length > 1 ? `Download All (${loadedItems.length})` : "Download Image";

      const ext = fmtEl.value.split("/")[1].replace("jpeg", "jpg");
      batchEl.innerHTML = loadedItems.map((it, i) => {
        const pct = it.origSize ? Math.round((1 - it.outSize / it.origSize) * 100) : 0;
        return `<div class="kv-row" style="grid-template-columns:1fr auto auto">
          <span style="font-size:0.84rem;font-weight:600">${esc(it.name)}.${ext} <span style="color:var(--text-muted);font-weight:400">(${(it.origSize/1024).toFixed(1)} KB → ${(it.outSize/1024).toFixed(1)} KB · ${pct >= 0 ? "-" + pct + "%" : "+" + Math.abs(pct) + "%"})</span></span>
          <button class="btn btn-sm" data-prev="${i}" type="button">Compare</button>
          <a class="btn btn-sm" href="${it.outUrl}" download="${esc(it.name)}-compressed.${ext}">Save</a>
        </div>`;
      }).join("");
      batchEl.querySelectorAll("[data-prev]").forEach((b) => b.addEventListener("click", () => renderSplitPreview(loadedItems[Number(b.dataset.prev)])));
      renderSplitPreview(loadedItems[0]);
    }

    fileEl.addEventListener("change", () => {
      const files = Array.from(fileEl.files || []);
      if (!files.length) return;
      loadedItems = [];
      let loaded = 0;
      files.forEach((f) => {
        const url = URL.createObjectURL(f);
        const img = new Image();
        img.onload = () => {
          loadedItems.push({ name: f.name.replace(/\.[^.]+$/, ""), origSize: f.size, origUrl: url, img, outUrl: "", outSize: 0, w: img.width, h: img.height });
          loaded++;
          if (loaded === files.length) processAll();
        };
        img.src = url;
      });
    });
    [fmtEl, qEl, maxWEl].forEach((e) => { e.addEventListener("input", processAll); e.addEventListener("change", processAll); });
    dlBtn.addEventListener("click", () => {
      const ext = fmtEl.value.split("/")[1].replace("jpeg", "jpg");
      loadedItems.forEach((it, idx) => {
        setTimeout(() => {
          const a = document.createElement("a");
          a.href = it.outUrl; a.download = `${it.name}-compressed.${ext}`; a.click();
        }, idx * 140);
      });
      window.showToast(`Downloaded ${loadedItems.length} compressed image${loadedItems.length > 1 ? "s" : ""}!`);
    });
  }

  // ==================== 4. IMAGES -> PDF COMBINER ====================
  function renderImagesToPdf(c) {
    const imgs = [];
    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Images → PDF Combiner</h1>
          <p class="tool-desc">Select multiple photos, receipts, or scanned notes and combine them into one clean multi-page PDF locally.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="ipClear" class="btn" type="button">Clear</button>
          <button id="ipExport" class="btn btn-primary" type="button" disabled>Export PDF</button>
        </div>
      </div>
      <div class="toolbar" style="padding:0.85rem;background:var(--bg-input);border:1px solid var(--border);border-radius:12px">
        <input id="ipFiles" type="file" accept="image/*" multiple />
        <span id="ipCount" class="pill pill-info">0 images selected</span>
      </div>
      <div id="ipGrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:0.75rem"></div>`;

    const filesEl = c.querySelector("#ipFiles"), grid = c.querySelector("#ipGrid"), countEl = c.querySelector("#ipCount"), expBtn = c.querySelector("#ipExport");

    function draw() {
      countEl.textContent = `${imgs.length} image${imgs.length === 1 ? "" : "s"} selected`;
      expBtn.disabled = !imgs.length;
      grid.innerHTML = imgs.map((src, i) => `
        <div style="background:var(--bg-input);border:1px solid var(--border);border-radius:10px;padding:0.45rem;text-align:center">
          <img src="${src}" style="width:100%;height:110px;object-fit:cover;border-radius:6px" />
          <div style="font-size:0.75rem;color:var(--text-dim);margin-top:0.25rem">Page ${i + 1}</div>
        </div>`).join("");
    }

    filesEl.addEventListener("change", () => {
      Array.from(filesEl.files).forEach((f) => {
        const reader = new FileReader();
        reader.onload = () => { imgs.push(reader.result); draw(); };
        reader.readAsDataURL(f);
      });
    });
    c.querySelector("#ipClear").addEventListener("click", () => { imgs.length = 0; filesEl.value = ""; draw(); });
    expBtn.addEventListener("click", () => {
      const pages = imgs.map((src) => `<div class="pg"><img src="${src}" /></div>`).join("");
      openPrintPdf("Syntraxel-Images", pages, `.pg{page-break-after:always;display:flex;align-items:center;justify-content:center;min-height:95vh}.pg:last-child{page-break-after:auto}img{max-width:100%;max-height:92vh;object-fit:contain}`);
    });
  }

  // ==================== 5. LOAN & EMI CALCULATOR (DONUT + PREPAYMENT + AMORTIZATION CSV) ====================
  function renderEmiCalc(c) {
    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Loan &amp; EMI Calculator</h1>
          <p class="tool-desc">Calculate monthly EMI, Principal vs Interest donut chart, annual prepayment savings, and downloadable year-by-year amortization schedule.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="emCur" class="select"><option value="₹">₹ INR</option><option value="$">$ USD</option><option value="€">€ EUR</option></select>
          <button id="emCsv" class="btn btn-sm" type="button">Export CSV</button>
        </div>
      </div>
      <div class="split-grid" style="align-items:start">
        <div style="display:grid;gap:0.85rem;padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px">
          <label class="field-label" style="margin:0"><span>Loan Amount</span><input id="emP" class="input" type="number" value="1000000" style="width:150px" /></label>
          <label class="field-label" style="margin:0"><span>Interest Rate (% / yr)</span><input id="emR" class="input" type="number" step="0.1" value="8.5" style="width:150px" /></label>
          <label class="field-label" style="margin:0"><span>Tenure (Years)</span><input id="emY" class="input" type="number" min="1" max="40" value="10" style="width:150px" /></label>
          <label class="field-label" style="margin:0"><span>Extra Yearly Prepayment (Optional)</span><input id="emPrep" class="input" type="number" min="0" value="0" style="width:150px" /></label>
          <div id="emDonutWrap" style="display:flex;align-items:center;gap:1.1rem;padding-top:0.4rem"></div>
        </div>
        <div>
          <div id="emOut" class="kv-list"></div>
          <div id="emPrepBox" class="status-bar status-ok" style="display:none;margin-top:0.75rem"></div>
        </div>
      </div>
      <details style="margin-top:1.1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px;padding:0.85rem 1rem" open>
        <summary style="cursor:pointer;font-weight:700;font-size:0.9rem">Year-by-Year Amortization Schedule</summary>
        <div id="emSched" style="overflow-x:auto;margin-top:0.75rem"></div>
      </details>`;

    const pEl = c.querySelector("#emP"), rEl = c.querySelector("#emR"), yEl = c.querySelector("#emY"), prepEl = c.querySelector("#emPrep"), curEl = c.querySelector("#emCur");
    const out = c.querySelector("#emOut"), donutWrap = c.querySelector("#emDonutWrap"), prepBox = c.querySelector("#emPrepBox"), schedEl = c.querySelector("#emSched");
    let latestRows = [];

    function run() {
      const P = Math.max(0, Number(pEl.value) || 0), r = (Number(rEl.value) || 0) / 1200, n = Math.max(1, (Number(yEl.value) || 1) * 12), cur = curEl.value;
      const extraYr = Math.max(0, Number(prepEl.value) || 0);
      const emi = r === 0 ? P / n : (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      const baseTotal = emi * n, baseInt = baseTotal - P;
      const fmt = (x) => `${cur}${Math.round(x).toLocaleString()}`;

      // Build year-by-year schedule (incorporating optional extra annual prepayment)
      let bal = P, actInt = 0, months = 0;
      const yrRows = [];
      let yrP = 0, yrI = 0;
      while (bal > 0.5 && months < n * 2) {
        months++;
        const mInt = bal * r;
        let mPrin = Math.min(bal, emi - mInt);
        if (mPrin < 0) break;
        bal -= mPrin; actInt += mInt; yrP += mPrin; yrI += mInt;
        if (extraYr > 0 && months % 12 === 0 && bal > 0) {
          const pp = Math.min(bal, extraYr);
          bal -= pp; yrP += pp;
        }
        if (months % 12 === 0 || bal <= 0.5) {
          yrRows.push({ year: Math.ceil(months / 12), principal: Math.round(yrP), interest: Math.round(yrI), balance: Math.max(0, Math.round(bal)) });
          yrP = 0; yrI = 0;
        }
      }
      latestRows = yrRows;

      const total = P + actInt;
      const intPct = total ? (actInt / total) * 100 : 0;
      const prinPct = 100 - intPct;
      donutWrap.innerHTML = `
        <div style="width:92px;height:92px;border-radius:50%;background:conic-gradient(#4f46e5 0% ${prinPct.toFixed(1)}%, #f59e0b ${prinPct.toFixed(1)}% 100%);display:flex;align-items:center;justify-content:center;flex-shrink:0">
          <div style="width:60px;height:60px;border-radius:50%;background:var(--bg-input);display:flex;align-items:center;justify-content:center;font-size:0.75rem;font-weight:800">${prinPct.toFixed(0)}%</div>
        </div>
        <div style="font-size:0.82rem;line-height:1.6">
          <div><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#4f46e5;margin-right:6px"></span><strong>Principal:</strong> ${prinPct.toFixed(1)}%</div>
          <div><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#f59e0b;margin-right:6px"></span><strong>Interest:</strong> ${intPct.toFixed(1)}%</div>
        </div>`;

      out.innerHTML = [["Monthly EMI", fmt(emi)], ["Principal", fmt(P)], ["Total Interest", fmt(actInt)], ["Total Payment", fmt(total)], ["Actual Tenure", `${Math.floor(months / 12)}y ${months % 12}m`]]
        .map(([k, v]) => `<div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val" style="font-weight:700">${v}</span><button class="btn btn-sm" data-copy="${v}" type="button">Copy</button></div>`).join("");
      out.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Copied!")));

      if (extraYr > 0 && baseInt > actInt + 10) {
        prepBox.style.display = "flex";
        prepBox.textContent = `🎉 Prepaying ${fmt(extraYr)}/yr saves ${fmt(baseInt - actInt)} in interest and finishes ${Math.max(0, n - months)} months early!`;
      } else {
        prepBox.style.display = "none";
      }

      schedEl.innerHTML = `<table style="width:100%;border-collapse:collapse;font-size:0.83rem">
        <thead><tr style="background:var(--bg-elevated)"><th style="padding:6px 8px;border:1px solid var(--border);text-align:left">Year</th><th style="padding:6px 8px;border:1px solid var(--border);text-align:right">Principal Paid</th><th style="padding:6px 8px;border:1px solid var(--border);text-align:right">Interest Paid</th><th style="padding:6px 8px;border:1px solid var(--border);text-align:right">Remaining Balance</th></tr></thead>
        <tbody>${yrRows.map((row) => `<tr><td style="padding:5px 8px;border:1px solid var(--border)">Year ${row.year}</td><td style="padding:5px 8px;border:1px solid var(--border);text-align:right">${fmt(row.principal)}</td><td style="padding:5px 8px;border:1px solid var(--border);text-align:right">${fmt(row.interest)}</td><td style="padding:5px 8px;border:1px solid var(--border);text-align:right;font-weight:600">${fmt(row.balance)}</td></tr>`).join("")}</tbody>
      </table>`;
    }

    c.querySelector("#emCsv").addEventListener("click", () => {
      const csv = ["Year,PrincipalPaid,InterestPaid,RemainingBalance", ...latestRows.map((r) => `${r.year},${r.principal},${r.interest},${r.balance}`)].join("\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      a.download = "syntraxel-emi-schedule.csv"; a.click();
      window.showToast("Downloaded EMI schedule CSV!");
    });
    [pEl, rEl, yEl, prepEl, curEl].forEach((e) => { e.addEventListener("input", run); e.addEventListener("change", run); });
    run();
  }

  // ==================== 6. SIP & STEP-UP COMPOUNDING CALCULATOR ====================
  function renderSipCalc(c) {
    c.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">SIP &amp; Step-Up Compounding Calculator</h1>
          <p class="tool-desc">Project long-term wealth with optional annual Step-Up %, inflation adjustment, and a visual year-by-year growth chart.</p>
        </div>
        <select id="spCur" class="select"><option value="₹">₹ INR</option><option value="$">$ USD</option><option value="€">€ EUR</option></select>
      </div>
      <div class="split-grid" style="align-items:start">
        <div style="display:grid;gap:0.85rem;padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px">
          <label class="field-label" style="margin:0"><span>Starting Monthly SIP</span><input id="spM" class="input" type="number" value="10000" style="width:140px" /></label>
          <label class="field-label" style="margin:0"><span>Expected Return (% / yr)</span><input id="spR" class="input" type="number" step="0.5" value="12" style="width:140px" /></label>
          <label class="field-label" style="margin:0"><span>Time Period (Years)</span><input id="spY" class="input" type="number" min="1" max="45" value="15" style="width:140px" /></label>
          <label class="field-label" style="margin:0"><span>Annual Step-Up (% / yr)</span><input id="spStep" class="input" type="number" min="0" max="50" value="10" style="width:140px" /></label>
          <label class="field-label" style="margin:0"><span>Inflation Rate (% / yr)</span><input id="spInf" class="input" type="number" min="0" max="15" step="0.5" value="6" style="width:140px" /></label>
        </div>
        <div id="spOut" class="kv-list"></div>
      </div>
      <div style="margin-top:1.1rem;padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.65rem;font-size:0.84rem">
          <strong>Year-by-Year Wealth Growth</strong>
          <span><span style="color:#4f46e5">■</span> Invested &nbsp; <span style="color:#10b981">■</span> Compounding Gains</span>
        </div>
        <div id="spChart" style="display:flex;align-items:flex-end;gap:4px;height:150px;padding-top:10px"></div>
      </div>`;

    const mEl = c.querySelector("#spM"), rEl = c.querySelector("#spR"), yEl = c.querySelector("#spY"), stepEl = c.querySelector("#spStep"), infEl = c.querySelector("#spInf"), curEl = c.querySelector("#spCur");
    const out = c.querySelector("#spOut"), chart = c.querySelector("#spChart");

    function run() {
      const m0 = Math.max(0, Number(mEl.value) || 0), r = (Number(rEl.value) || 0) / 1200;
      const yrs = Math.min(45, Math.max(1, Number(yEl.value) || 1));
      const step = Math.max(0, Number(stepEl.value) || 0) / 100;
      const inf = Math.max(0, Number(infEl.value) || 0) / 100;
      const cur = curEl.value;

      let bal = 0, invested = 0, curM = m0;
      const points = [];
      for (let y = 1; y <= yrs; y++) {
        for (let mo = 0; mo < 12; mo++) {
          bal = (bal + curM) * (1 + r);
          invested += curM;
        }
        points.push({ y, invested, bal });
        curM *= (1 + step);
      }
      const gain = bal - invested;
      const realVal = bal / Math.pow(1 + inf, yrs);
      const fmt = (x) => `${cur}${Math.round(x).toLocaleString()}`;

      out.innerHTML = [
        ["Future Value", fmt(bal)],
        ["Total Invested", fmt(invested)],
        ["Est. Compounding Gains", fmt(gain)],
        ["Inflation-Adjusted Value", fmt(realVal)],
        ["Wealth Multiplier", `${invested ? (bal / invested).toFixed(2) : 0}×`]
      ].map(([k, v]) => `<div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val" style="font-weight:700">${v}</span><button class="btn btn-sm" data-copy="${v}" type="button">Copy</button></div>`).join("");
      out.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Copied!")));

      const maxBal = Math.max(1, bal);
      chart.innerHTML = points.map((pt) => {
        const totH = Math.max(4, Math.round((pt.bal / maxBal) * 135));
        const invH = Math.round((pt.invested / pt.bal) * totH);
        const gainH = Math.max(0, totH - invH);
        return `<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%" title="Year ${pt.y}: Total ${fmt(pt.bal)} (Invested ${fmt(pt.invested)})">
          <div style="width:100%;max-width:26px;border-radius:5px 5px 0 0;overflow:hidden;display:flex;flex-direction:column">
            <div style="height:${gainH}px;background:#10b981"></div>
            <div style="height:${invH}px;background:#4f46e5"></div>
          </div>
          <span style="font-size:0.65rem;color:var(--text-muted);margin-top:3px">${pt.y}y</span>
        </div>`;
      }).join("");
    }
    [mEl, rEl, yEl, stepEl, infEl, curEl].forEach((e) => { e.addEventListener("input", run); e.addEventListener("change", run); });
    run();
  }

  // ==================== 7. GST / TAX & DISCOUNT CALCULATOR ====================
  function renderGstCalc(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">GST / Tax &amp; Discount Calculator</h1><p class="tool-desc">Add or extract GST/VAT with automatic CGST/SGST split and percentage discount savings.</p></div></div>
      <div class="toolbar">
        <input id="gsAmt" class="input" type="number" value="1000" placeholder="Amount" />
        <select id="gsRate" class="select"><option value="5">5% GST</option><option value="12">12% GST</option><option value="18" selected>18% GST</option><option value="28">28% GST</option><option value="10">10% Tax</option></select>
        <select id="gsMode" class="select"><option value="add">Add GST (Exclusive)</option><option value="rem">Remove GST (Inclusive)</option></select>
      </div>
      <div id="gsOut" class="kv-list"></div>`;
    const amt = c.querySelector("#gsAmt"), rate = c.querySelector("#gsRate"), mode = c.querySelector("#gsMode"), out = c.querySelector("#gsOut");
    function run() {
      const a = Number(amt.value) || 0, r = Number(rate.value) || 0;
      const base = mode.value === "add" ? a : a / (1 + r / 100);
      const tax = mode.value === "add" ? (a * r) / 100 : a - base;
      const total = base + tax;
      out.innerHTML = [["Net Base Amount", base.toFixed(2)], [`Total GST (${r}%)`, tax.toFixed(2)], [`CGST (${r / 2}%)`, (tax / 2).toFixed(2)], [`SGST (${r / 2}%)`, (tax / 2).toFixed(2)], ["Final Total", total.toFixed(2)]]
        .map(([k, v]) => `<div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span><button class="btn btn-sm" data-copy="${v}" type="button">Copy</button></div>`).join("");
      out.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Copied!")));
    }
    [amt, rate, mode].forEach((e) => { e.addEventListener("input", run); e.addEventListener("change", run); });
    run();
  }

  // ==================== 8. SALARY & FREELANCE HOURLY CALCULATOR ====================
  function renderSalaryCalc(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Salary &amp; Freelance Rate Calculator</h1><p class="tool-desc">Convert annual salary into monthly, weekly, daily, and hourly compensation instantly.</p></div></div>
      <div class="toolbar">
        <input id="slAnn" class="input" type="number" value="1200000" placeholder="Annual Salary" />
        <input id="slHrs" class="input" type="number" value="40" style="width:120px" placeholder="Hrs / Week" />
        <select id="slCur" class="select"><option value="₹">₹ INR</option><option value="$">$ USD</option><option value="€">€ EUR</option></select>
      </div>
      <div id="slOut" class="kv-list"></div>`;
    const ann = c.querySelector("#slAnn"), hrs = c.querySelector("#slHrs"), cur = c.querySelector("#slCur"), out = c.querySelector("#slOut");
    function run() {
      const a = Number(ann.value) || 0, h = Math.max(1, Number(hrs.value) || 40), sym = cur.value;
      const fmt = (x) => `${sym}${x.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
      out.innerHTML = [["Monthly", fmt(a / 12)], ["Bi-Weekly", fmt(a / 26)], ["Weekly", fmt(a / 52)], ["Daily (5d/wk)", fmt(a / 260)], ["Hourly Rate", fmt(a / (52 * h))]]
        .map(([k, v]) => `<div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span><button class="btn btn-sm" data-copy="${v}" type="button">Copy</button></div>`).join("");
      out.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Copied!")));
    }
    [ann, hrs, cur].forEach((e) => { e.addEventListener("input", run); e.addEventListener("change", run); });
    run();
  }

  // ==================== 9. CGPA / GPA & PERCENTAGE CONVERTER ====================
  function renderCgpaCalc(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">CGPA / GPA &amp; Percentage Converter</h1><p class="tool-desc">Convert 10-point CGPA to Percentage and 4.0 US GPA scale (with CBSE 9.5× or standard 10× multiplier).</p></div></div>
      <div class="toolbar">
        <input id="cgVal" class="input" type="number" step="0.01" min="0" max="10" value="8.6" />
        <select id="cgMult" class="select"><option value="9.5">CBSE / Standard (× 9.5)</option><option value="10">Direct Scale (× 10)</option></select>
      </div>
      <div id="cgOut" class="kv-list"></div>`;
    const val = c.querySelector("#cgVal"), mult = c.querySelector("#cgMult"), out = c.querySelector("#cgOut");
    function run() {
      const g = Math.min(10, Math.max(0, Number(val.value) || 0)), m = Number(mult.value);
      const pct = Math.min(100, g * m), gpa4 = (g / 10) * 4;
      const grade = g >= 9 ? "O / A+ (Outstanding)" : g >= 8 ? "A (Excellent)" : g >= 7 ? "B+ (Very Good)" : g >= 6 ? "B (Good)" : "C (Pass)";
      out.innerHTML = [["Percentage", `${pct.toFixed(2)}%`], ["4.0 GPA Scale", `${gpa4.toFixed(2)} / 4.00`], ["Standing", grade]]
        .map(([k, v]) => `<div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span><button class="btn btn-sm" data-copy="${v}" type="button">Copy</button></div>`).join("");
      out.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Copied!")));
    }
    [val, mult].forEach((e) => { e.addEventListener("input", run); e.addEventListener("change", run); });
    run();
  }

  // ==================== 10. COLLEGE ATTENDANCE CALCULATOR ====================
  function renderAttendanceCalc(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">College Attendance Calculator</h1><p class="tool-desc">Find out how many classes you can safely skip—or must attend—to hit your 75% (or custom) attendance target.</p></div></div>
      <div class="split-grid" style="margin-bottom:1rem">
        <input id="atAtt" class="input" type="number" min="0" value="32" placeholder="Classes Attended" />
        <input id="atTot" class="input" type="number" min="1" value="40" placeholder="Total Classes Held" />
      </div>
      <div class="toolbar"><label style="font-size:0.85rem;font-weight:600">Target %: <input id="atTgt" class="input" type="number" min="1" max="99" value="75" style="width:85px;margin-left:0.4rem" /></label></div>
      <div id="atOut" class="status-bar" style="font-size:0.98rem"></div>`;
    const att = c.querySelector("#atAtt"), tot = c.querySelector("#atTot"), tgt = c.querySelector("#atTgt"), out = c.querySelector("#atOut");
    function run() {
      const a = Math.max(0, Number(att.value) || 0), t = Math.max(1, Number(tot.value) || 1), p = Math.min(99, Math.max(1, Number(tgt.value) || 75)) / 100;
      const cur = (a / t) * 100;
      if (a / t >= p) {
        const canBunk = Math.floor(a / p - t);
        out.className = "status-bar status-ok";
        out.textContent = `✓ Current: ${cur.toFixed(1)}% — You can safely skip up to ${canBunk} more class${canBunk === 1 ? "" : "es"} and stay ≥ ${(p * 100).toFixed(0)}%!`;
      } else {
        const need = Math.ceil((p * t - a) / (1 - p));
        out.className = "status-bar status-err";
        out.textContent = `Current: ${cur.toFixed(1)}% — Attend the next ${need} consecutive class${need === 1 ? "" : "es"} to reach ${(p * 100).toFixed(0)}%.`;
      }
    }
    [att, tot, tgt].forEach((e) => e.addEventListener("input", run)); run();
  }

  // ==================== 11. POMODORO FOCUS TIMER + AMBIENT NOISE ====================
  function renderPomodoro(c) {
    let secs = 25 * 60, timerId = null, audioCtx = null, noiseNode = null;
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Pomodoro Focus Timer &amp; Ambient Noise</h1><p class="tool-desc">Stay in deep flow with a 25/5/15 Pomodoro timer and built-in offline Brown Noise generator.</p></div></div>
      <div style="text-align:center;padding:1.8rem;background:var(--bg-input);border:1px solid var(--border);border-radius:16px">
        <div class="toolbar" style="justify-content:center;margin-bottom:1rem">
          <button class="cat-pill active" data-pm="25" type="button">Focus (25m)</button>
          <button class="cat-pill" data-pm="5" type="button">Short Break (5m)</button>
          <button class="cat-pill" data-pm="15" type="button">Long Break (15m)</button>
        </div>
        <div id="pmClock" style="font-family:var(--font-mono);font-size:3.8rem;font-weight:800;letter-spacing:-0.04em;color:var(--accent);margin:0.4rem 0 1.25rem">25:00</div>
        <div class="toolbar" style="justify-content:center;margin:0">
          <button id="pmToggle" class="btn btn-primary" type="button">▶ Start</button>
          <button id="pmReset" class="btn" type="button">Reset</button>
          <button id="pmNoise" class="btn" type="button">🌧️ Rain / Brown Noise: Off</button>
        </div>
      </div>`;

    const clock = c.querySelector("#pmClock"), toggleBtn = c.querySelector("#pmToggle"), noiseBtn = c.querySelector("#pmNoise");
    const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
    const draw = () => { clock.textContent = fmt(secs); };

    c.querySelectorAll("[data-pm]").forEach((b) => {
      b.addEventListener("click", () => {
        clearInterval(timerId); timerId = null; toggleBtn.textContent = "▶ Start";
        c.querySelectorAll("[data-pm]").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        secs = Number(b.dataset.pm) * 60; draw();
      });
    });

    toggleBtn.addEventListener("click", () => {
      if (timerId) { clearInterval(timerId); timerId = null; toggleBtn.textContent = "▶ Resume"; return; }
      toggleBtn.textContent = "⏸ Pause";
      timerId = setInterval(() => {
        if (!document.body.contains(clock)) { clearInterval(timerId); return; }
        if (secs > 0) { secs--; draw(); } else { clearInterval(timerId); timerId = null; toggleBtn.textContent = "▶ Start"; window.showToast("Session complete! Take a break."); }
      }, 1000);
    });

    c.querySelector("#pmReset").addEventListener("click", () => {
      clearInterval(timerId); timerId = null; toggleBtn.textContent = "▶ Start";
      const active = c.querySelector("[data-pm].active");
      secs = Number(active ? active.dataset.pm : 25) * 60; draw();
    });

    noiseBtn.addEventListener("click", () => {
      if (noiseNode) { noiseNode.stop(); audioCtx.close(); noiseNode = null; audioCtx = null; noiseBtn.textContent = "🌧️ Rain / Brown Noise: Off"; return; }
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const buf = audioCtx.createBuffer(1, audioCtx.sampleRate * 2, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < data.length; i++) { const w = Math.random() * 2 - 1; data[i] = (last + 0.02 * w) / 1.02; last = data[i]; data[i] *= 2.5; }
      noiseNode = audioCtx.createBufferSource(); noiseNode.buffer = buf; noiseNode.loop = true;
      const gain = audioCtx.createGain(); gain.gain.value = 0.14;
      noiseNode.connect(gain).connect(audioCtx.destination); noiseNode.start();
      noiseBtn.textContent = "🔊 Rain / Brown Noise: On";
    });
  }

  // ==================== 12. AGE & DATE DIFFERENCE CALCULATOR ====================
  function renderAgeCalc(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">Age &amp; Date Difference Calculator</h1><p class="tool-desc">Calculate exact age in years, months, and days, total days lived, and next birthday countdown.</p></div></div>
      <div class="toolbar"><label style="font-size:0.86rem;font-weight:600">Date of Birth: <input id="agDob" class="input" type="date" value="2002-05-15" style="margin-left:0.5rem" /></label></div>
      <div id="agOut" class="kv-list"></div>`;
    const dob = c.querySelector("#agDob"), out = c.querySelector("#agOut");
    function run() {
      const b = new Date(dob.value + "T00:00:00"), now = new Date();
      if (Number.isNaN(b.getTime()) || b > now) { out.innerHTML = `<div class="status-bar status-err">Pick a valid past date.</div>`; return; }
      let y = now.getFullYear() - b.getFullYear(), m = now.getMonth() - b.getMonth(), d = now.getDate() - b.getDate();
      if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
      if (m < 0) { y--; m += 12; }
      const totalDays = Math.floor((now - b) / 86400000);
      const nextBday = new Date(now.getFullYear(), b.getMonth(), b.getDate());
      if (nextBday < now) nextBday.setFullYear(now.getFullYear() + 1);
      const daysLeft = Math.ceil((nextBday - now) / 86400000);
      out.innerHTML = [["Exact Age", `${y} years, ${m} months, ${d} days`], ["Total Days Lived", totalDays.toLocaleString()], ["Total Weeks", Math.floor(totalDays / 7).toLocaleString()], ["Next Birthday", `In ${daysLeft} days (${nextBday.toDateString()})`]]
        .map(([k, v]) => `<div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span><button class="btn btn-sm" data-copy="${v}" type="button">Copy</button></div>`).join("");
      out.querySelectorAll("[data-copy]").forEach((btn) => btn.addEventListener("click", () => window.copyText(btn.dataset.copy, "Copied!")));
    }
    dob.addEventListener("input", run); run();
  }

  // ==================== 13. BMI & EVERYDAY UNIT CONVERTER ====================
  function renderDailyUnits(c) {
    c.innerHTML = `
      <div class="tool-header"><div><h1 class="tool-title">BMI &amp; Everyday Unit Converter</h1><p class="tool-desc">Check Body Mass Index (BMI) and convert Length, Weight, and Temperature units instantly.</p></div></div>
      <div class="split-grid" style="align-items:start">
        <div style="padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px">
          <div class="field-label"><strong>BMI Calculator</strong></div>
          <div style="display:grid;gap:0.6rem;margin-bottom:0.8rem">
            <input id="bmW" class="input" type="number" value="68" placeholder="Weight (kg)" />
            <input id="bmH" class="input" type="number" value="173" placeholder="Height (cm)" />
          </div>
          <div id="bmOut" class="status-bar" style="margin:0"></div>
        </div>
        <div style="padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px">
          <div class="field-label"><strong>Quick Temperature &amp; Distance</strong></div>
          <div style="display:grid;gap:0.6rem;margin-bottom:0.8rem">
            <input id="duVal" class="input" type="number" value="100" />
          </div>
          <div id="duOut" class="kv-list"></div>
        </div>
      </div>`;
    const wEl = c.querySelector("#bmW"), hEl = c.querySelector("#bmH"), bmOut = c.querySelector("#bmOut"), vEl = c.querySelector("#duVal"), duOut = c.querySelector("#duOut");
    function run() {
      const w = Number(wEl.value) || 0, h = (Number(hEl.value) || 1) / 100;
      const bmi = w / (h * h);
      const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Healthy Weight" : bmi < 30 ? "Overweight" : "Obese";
      bmOut.innerHTML = `<strong>BMI: ${bmi.toFixed(1)}</strong> <span class="pill ${bmi >= 18.5 && bmi < 25 ? "pill-success" : "pill-warning"}">${cat}</span>`;
      const x = Number(vEl.value) || 0;
      duOut.innerHTML = [[`${x} °C → °F`, `${((x * 9) / 5 + 32).toFixed(1)} °F`], [`${x} km → miles`, `${(x * 0.621371).toFixed(2)} mi`], [`${x} kg → lbs`, `${(x * 2.20462).toFixed(2)} lbs`], [`${x} cm → ft`, `${(x / 30.48).toFixed(2)} ft`]]
        .map(([k, v]) => `<div class="kv-row" style="grid-template-columns:120px 1fr"><span class="kv-key">${k}</span><span class="kv-val">${v}</span></div>`).join("");
    }
    [wEl, hEl, vEl].forEach((e) => e.addEventListener("input", run)); run();
  }

  const EVERYDAY = [
    { id: "resume-builder", name: "ATS Resume Builder", category: "Career & PDF", desc: "Create a clean, recruiter-ready ATS resume with zero watermarks and 1-click PDF export.", keywords: "resume cv builder ats pdf free job career", render: renderResumeBuilder },
    { id: "invoice-gen", name: "Invoice Generator", category: "Career & PDF", desc: "Generate watermark-free freelance PDF invoices with currency, line items, and GST/Tax.", keywords: "invoice bill receipt pdf freelancer gst tax", render: renderInvoiceGen },
    { id: "image-compressor", name: "Image Compressor", category: "Career & PDF", desc: "Compress and resize PNG, JPG, and WebP photos to smaller KB sizes locally in your browser.", keywords: "image compress resize kb jpg png webp photo reducer", render: renderImageCompressor },
    { id: "images-to-pdf", name: "Images → PDF", category: "Career & PDF", desc: "Combine multiple scanned notes, receipts, or photos into one clean multi-page PDF.", keywords: "images to pdf jpg png merge combiner scan", render: renderImagesToPdf },
    { id: "emi-calc", name: "Loan & EMI Calc", category: "Finance & Money", desc: "Calculate monthly EMI, total interest, and payment breakdown for home, car, or personal loans.", keywords: "emi loan mortgage interest bank finance calculator", render: renderEmiCalc },
    { id: "sip-calc", name: "SIP & Compounding", category: "Finance & Money", desc: "Project mutual fund SIP returns and long-term compound interest wealth growth.", keywords: "sip mutual fund compound interest investment wealth finance", render: renderSipCalc },
    { id: "gst-calc", name: "GST / Tax Calc", category: "Finance & Money", desc: "Add or remove GST/VAT (5%, 12%, 18%, 28%) with automatic CGST and SGST breakdown.", keywords: "gst vat tax cgst sgst invoice finance calculator", render: renderGstCalc },
    { id: "salary-calc", name: "Salary / Hourly", category: "Finance & Money", desc: "Convert annual salary into monthly, weekly, daily, and freelance hourly rates.", keywords: "salary hourly freelance wage income calculator", render: renderSalaryCalc },
    { id: "cgpa-calc", name: "CGPA ↔ Percent", category: "Daily & Student", desc: "Convert 10-point CGPA to Percentage (CBSE 9.5× or 10×) and 4.0 US GPA scale.", keywords: "cgpa gpa percentage college grade student converter", render: renderCgpaCalc },
    { id: "attendance-calc", name: "Attendance Calc", category: "Daily & Student", desc: "Check how many classes you can safely skip—or must attend—to maintain 75% attendance.", keywords: "attendance college bunk skip 75 percent student calculator", render: renderAttendanceCalc },
    { id: "pomodoro", name: "Pomodoro + Rain", category: "Daily & Student", desc: "Deep-work 25/5/15 Pomodoro timer with built-in offline ambient Rain / Brown Noise.", keywords: "pomodoro timer focus study brown noise rain productivity", render: renderPomodoro },
    { id: "age-calc", name: "Age Calculator", category: "Daily & Student", desc: "Find your exact age in years, months, and days plus total days lived and birthday countdown.", keywords: "age birthday date difference days lived calculator", render: renderAgeCalc },
    { id: "daily-units", name: "BMI & Daily Units", category: "Daily & Student", desc: "Check BMI healthy range and convert °C/°F, km/miles, kg/lbs, and cm/feet instantly.", keywords: "bmi health weight temperature distance unit converter", render: renderDailyUnits }
  ];

  EVERYDAY.forEach((t) => {
    t.guide = `<h2>About ${t.name}</h2><p>${t.desc} Runs 100% locally in your browser with zero uploads, zero logins, and zero watermarks.</p>`;
  });

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat(EVERYDAY);
})();
