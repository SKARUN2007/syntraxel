/**
 * Syntraxel — Creative & Visual Studio Tools (Code-to-Image, QR Code, CSS Studio, Sorting Visualizer)
 */
(function () {
  const escapeHtml = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // ==================== TOOL 19: CODE-TO-IMAGE STUDIO (RAY.SO / CARBON STYLE) ====================
  const SHOT_THEMES = {
    Aurora: { stops: ["#6366f1", "#0ea5e9", "#ec4899"], css: "linear-gradient(135deg, #6366f1 0%, #0ea5e9 52%, #ec4899 100%)" },
    Sunset: { stops: ["#f97316", "#ec4899", "#8b5cf6"], css: "linear-gradient(135deg, #f97316 0%, #ec4899 55%, #8b5cf6 100%)" },
    Ocean: { stops: ["#06b6d4", "#3b82f6", "#1d4ed8"], css: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 55%, #1d4ed8 100%)" },
    Emerald: { stops: ["#34d399", "#059669", "#0f766e"], css: "linear-gradient(135deg, #34d399 0%, #059669 55%, #0f766e 100%)" },
    Candy: { stops: ["#f472b6", "#c084fc", "#60a5fa"], css: "linear-gradient(135deg, #f472b6 0%, #c084fc 50%, #60a5fa 100%)" },
    Slate: { stops: ["#334155", "#1e293b", "#0f172a"], css: "linear-gradient(135deg, #334155 0%, #1e293b 50%, #0f172a 100%)" }
  };

  function renderCodeShotTool(container) {
    const sampleCode = `async function fetchProfile(userId) {
  const res = await fetch(\`/api/users/\${userId}\`);
  if (!res.ok) throw new Error("User not found");
  return res.json();
}`;

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Code-to-Image Screenshot Studio</h1>
          <p class="tool-desc">Create gorgeous gradient code screenshots for X, LinkedIn, blogs, and slides — exported at 2× Retina PNG.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="shotExportBtn" class="btn btn-primary" type="button">Export PNG (2×)</button>
        </div>
      </div>

      <div class="toolbar" style="padding:0.75rem;background:var(--bg-input);border:1px solid var(--border);border-radius:12px">
        <select id="shotBg" class="select" aria-label="Background gradient">
          ${Object.keys(SHOT_THEMES).map((k) => `<option value="${k}">${k} Gradient</option>`).join("")}
        </select>
        <select id="shotCardTheme" class="select" aria-label="Editor theme">
          <option value="dark">Dark Window</option>
          <option value="light">Light Window</option>
        </select>
        <input id="shotFilename" class="input" style="width:140px" value="fetchProfile.js" placeholder="filename.js" />
        <label style="display:flex;align-items:center;gap:0.4rem;font-size:0.82rem;font-weight:600;color:var(--text-muted)">
          Padding
          <input id="shotPad" type="range" min="24" max="72" value="44" style="width:80px" />
        </label>
      </div>

      <div class="split-grid" style="align-items:start">
        <div>
          <div class="field-label"><span>Code Snippet</span></div>
          <textarea id="shotCode" class="textarea" style="min-height:240px" spellcheck="false"></textarea>
        </div>
        <div>
          <div class="field-label"><span>Live Preview</span></div>
          <div id="shotStage" style="border-radius:16px;padding:44px;background:${SHOT_THEMES.Aurora.css};transition:all 0.2s ease;overflow:auto">
            <div id="shotWindow" style="border-radius:12px;overflow:hidden;box-shadow:0 22px 48px rgba(0,0,0,0.38);background:#0f172a;color:#e2e8f0">
              <div style="display:flex;align-items:center;gap:0.45rem;padding:0.7rem 0.95rem;border-bottom:1px solid rgba(255,255,255,0.08)">
                <span style="width:11px;height:11px;border-radius:50%;background:#ff5f56"></span>
                <span style="width:11px;height:11px;border-radius:50%;background:#ffbd2e"></span>
                <span style="width:11px;height:11px;border-radius:50%;background:#27c93f"></span>
                <span id="shotTitlePreview" style="margin-left:auto;margin-right:auto;font-family:var(--font-mono);font-size:0.75rem;opacity:0.65">fetchProfile.js</span>
              </div>
              <pre id="shotPre" style="margin:0;padding:1.1rem 1.25rem;font-family:var(--font-mono);font-size:0.8rem;line-height:1.65;overflow-x:auto;white-space:pre-wrap;word-break:break-word"></pre>
            </div>
          </div>
        </div>
      </div>`;

    const codeEl = container.querySelector("#shotCode");
    const bgEl = container.querySelector("#shotBg");
    const themeEl = container.querySelector("#shotCardTheme");
    const fileEl = container.querySelector("#shotFilename");
    const padEl = container.querySelector("#shotPad");
    const stage = container.querySelector("#shotStage");
    const win = container.querySelector("#shotWindow");
    const pre = container.querySelector("#shotPre");
    const titlePrev = container.querySelector("#shotTitlePreview");

    function update() {
      const th = SHOT_THEMES[bgEl.value] || SHOT_THEMES.Aurora;
      stage.style.background = th.css;
      stage.style.padding = `${padEl.value}px`;
      const isDark = themeEl.value === "dark";
      win.style.background = isDark ? "#0f172a" : "#ffffff";
      win.style.color = isDark ? "#e2e8f0" : "#0f172a";
      titlePrev.textContent = fileEl.value || "snippet.js";
      pre.textContent = codeEl.value;
    }

    function exportPng() {
      const lines = codeEl.value.split("\n");
      const pad = Number(padEl.value);
      const fontSize = 15;
      const lineHeight = 25;
      const winPadX = 24;
      const winPadY = 20;
      const titleBarH = 38;

      const scale = 2;
      const tmp = document.createElement("canvas").getContext("2d");
      tmp.font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
      const maxLineW = Math.max(300, ...lines.map((l) => tmp.measureText(l).width));
      const winW = Math.ceil(maxLineW + winPadX * 2);
      const winH = Math.ceil(titleBarH + winPadY * 2 + lines.length * lineHeight);
      const totalW = winW + pad * 2;
      const totalH = winH + pad * 2;

      const canvas = document.createElement("canvas");
      canvas.width = totalW * scale;
      canvas.height = totalH * scale;
      const ctx = canvas.getContext("2d");
      ctx.scale(scale, scale);

      // Background gradient
      const th = SHOT_THEMES[bgEl.value] || SHOT_THEMES.Aurora;
      const grad = ctx.createLinearGradient(0, 0, totalW, totalH);
      grad.addColorStop(0, th.stops[0]);
      grad.addColorStop(0.5, th.stops[1]);
      grad.addColorStop(1, th.stops[2]);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, totalW, totalH);

      // Window shadow + rounded card
      const isDark = themeEl.value === "dark";
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
      ctx.shadowBlur = 32;
      ctx.shadowOffsetY = 16;
      ctx.fillStyle = isDark ? "#0f172a" : "#ffffff";
      ctx.beginPath();
      ctx.roundRect(pad, pad, winW, winH, 12);
      ctx.fill();
      ctx.restore();

      // Traffic lights
      const dots = ["#ff5f56", "#ffbd2e", "#27c93f"];
      dots.forEach((c, i) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.arc(pad + 20 + i * 18, pad + 19, 5.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Filename
      ctx.fillStyle = isDark ? "rgba(226, 232, 240, 0.65)" : "rgba(15, 23, 42, 0.55)";
      ctx.font = `500 12px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.fillText(fileEl.value || "snippet.js", pad + winW / 2, pad + 23);

      // Divider
      ctx.strokeStyle = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)";
      ctx.beginPath();
      ctx.moveTo(pad, pad + titleBarH);
      ctx.lineTo(pad + winW, pad + titleBarH);
      ctx.stroke();

      // Code lines
      ctx.textAlign = "left";
      ctx.font = `500 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.fillStyle = isDark ? "#e2e8f0" : "#0f172a";
      lines.forEach((line, idx) => {
        ctx.fillText(line, pad + winPadX, pad + titleBarH + winPadY + (idx + 0.8) * lineHeight);
      });

      const a = document.createElement("a");
      a.download = `${(fileEl.value || "code-shot").replace(/\.[^.]+$/, "")}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
      window.showToast("Exported 2× PNG screenshot!");
    }

    codeEl.value = sampleCode;
    update();
    [codeEl, bgEl, themeEl, fileEl, padEl].forEach((el) => el.addEventListener("input", update));
    bgEl.addEventListener("change", update);
    themeEl.addEventListener("change", update);
    container.querySelector("#shotExportBtn").addEventListener("click", exportPng);
  }

  // ==================== TOOL 20: ZERO-DEPENDENCY QR CODE GENERATOR ====================
  // Minimal ISO/IEC 18004 Byte-Mode QR Encoder (Versions 1–6, ECC Level L, up to 134 bytes)
  const QR = (function () {
    const EXP = new Uint8Array(512), LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    function gfMul(a, b) { return a && b ? EXP[LOG[a] + LOG[b]] : 0; }
    function rsPoly(ecLen) {
      let poly = [1];
      for (let i = 0; i < ecLen; i++) {
        const next = new Array(poly.length + 1).fill(0);
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], EXP[i]);
        }
        poly = next;
      }
      return poly;
    }
    function rsEncode(data, ecLen) {
      const gen = rsPoly(ecLen);
      const res = new Uint8Array(data.length + ecLen);
      res.set(data);
      for (let i = 0; i < data.length; i++) {
        const coef = res[i];
        if (coef) for (let j = 1; j < gen.length; j++) res[i + j] ^= gfMul(gen[j], coef);
      }
      return res.slice(data.length);
    }

    // [version, size, totalDataCW, ecCWPerBlock, numBlocks, alignPos]
    const VERSIONS = [
      [1, 21, 19, 7, 1, []],
      [2, 25, 34, 10, 1, [6, 18]],
      [3, 29, 55, 15, 1, [6, 22]],
      [4, 33, 80, 20, 1, [6, 26]],
      [5, 37, 108, 26, 1, [6, 30]],
      [6, 41, 136, 18, 2, [6, 34]]
    ];

    function encode(text) {
      const bytes = new TextEncoder().encode(text);
      const vSpec = VERSIONS.find((v) => bytes.length <= v[2] - 2);
      if (!vSpec) throw new Error("Text too long (max ~134 bytes for offline QR).");
      const [ver, size, dataCW, ecPerBlk, blocks, align] = vSpec;

      // Build bit stream (Mode 0100 = Byte)
      const bits = [];
      const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
      pushBits(0b0100, 4);
      pushBits(bytes.length, 8);
      bytes.forEach((b) => pushBits(b, 8));
      pushBits(0, Math.min(4, dataCW * 8 - bits.length));
      while (bits.length % 8) bits.push(0);
      const padBytes = [0xec, 0x11];
      let pi = 0;
      while (bits.length < dataCW * 8) pushBits(padBytes[pi++ % 2], 8);

      const cw = new Uint8Array(dataCW);
      for (let i = 0; i < dataCW; i++) {
        let v = 0;
        for (let b = 0; b < 8; b++) v = (v << 1) | bits[i * 8 + b];
        cw[i] = v;
      }

      // Interleave blocks & ECC
      const blkSize = dataCW / blocks;
      const dBlocks = [], eBlocks = [];
      for (let b = 0; b < blocks; b++) {
        const slice = cw.slice(b * blkSize, (b + 1) * blkSize);
        dBlocks.push(slice);
        eBlocks.push(rsEncode(slice, ecPerBlk));
      }
      const stream = [];
      for (let i = 0; i < blkSize; i++) dBlocks.forEach((bl) => stream.push(bl[i]));
      for (let i = 0; i < ecPerBlk; i++) eBlocks.forEach((bl) => stream.push(bl[i]));

      const grid = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
      const func = Array.from({ length: size }, () => new Uint8Array(size));
      const setF = (r, c, v) => { if (r >= 0 && r < size && c >= 0 && c < size) { grid[r][c] = v; func[r][c] = 1; } };

      // Finder patterns + separators
      [[0, 0], [0, size - 7], [size - 7, 0]].forEach(([r0, c0]) => {
        for (let r = -1; r <= 7; r++) {
          for (let c = -1; c <= 7; c++) {
            const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
            const dark = inside && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
            setF(r0 + r, c0 + c, dark ? 1 : 0);
          }
        }
      });

      // Timing patterns
      for (let i = 8; i < size - 8; i++) { setF(6, i, i % 2 === 0 ? 1 : 0); setF(i, 6, i % 2 === 0 ? 1 : 0); }

      // Alignment pattern
      if (align.length === 2) {
        const [a0, a1] = align;
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            const dark = Math.max(Math.abs(r), Math.abs(c)) !== 1;
            setF(a1 + r, a1 + c, dark ? 1 : 0);
          }
        }
      }

      // Reserve format info + dark module
      for (let i = 0; i <= 8; i++) { if (!func[8][i]) setF(8, i, 0); if (!func[i][8]) setF(i, 8, 0); }
      for (let i = size - 8; i < size; i++) { if (!func[8][i]) setF(8, i, 0); if (!func[i][8]) setF(i, 8, 0); }
      setF(size - 8, 8, 1);

      // Place data bits (mask 0: (r + c) % 2 === 0)
      let bitIdx = 0;
      const totalBits = stream.length * 8;
      for (let col = size - 1; col >= 1; col -= 2) {
        if (col === 6) col--;
        const up = ((size - 1 - col) >> 1) % 2 === 0;
        for (let step = 0; step < size; step++) {
          const row = up ? size - 1 - step : step;
          for (let dx = 0; dx < 2; dx++) {
            const c = col - dx;
            if (!func[row][c]) {
              const bit = bitIdx < totalBits ? (stream[bitIdx >> 3] >>> (7 - (bitIdx & 7))) & 1 : 0;
              bitIdx++;
              grid[row][c] = bit ^ ((row + c) % 2 === 0 ? 1 : 0);
            }
          }
        }
      }

      // Format bits for ECC Level L (01) + Mask 0 (000) => precomputed 15-bit format string: 111011111000100
      const fmt = 0b111011111000100;
      for (let i = 0; i <= 5; i++) setF(8, i, (fmt >>> (14 - i)) & 1);
      setF(8, 7, (fmt >>> 8) & 1);
      setF(8, 8, (fmt >>> 7) & 1);
      setF(7, 8, (fmt >>> 6) & 1);
      for (let i = 9; i < 15; i++) setF(14 - i, 8, (fmt >>> (14 - i)) & 1);
      for (let i = 0; i < 8; i++) setF(8, size - 1 - i, (fmt >>> i) & 1);
      for (let i = 8; i < 15; i++) setF(size - 15 + i, 8, (fmt >>> i) & 1);

      return { size, grid, version: ver };
    }

    return { encode };
  })();

  function renderQrTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">QR Code Generator</h1>
          <p class="tool-desc">Generate scannable QR codes for URLs, UPI Payments, Wi-Fi, or vCard contacts with custom colors, frame caption, logo overlay &amp; SVG/PNG export.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <button id="qrSvgBtn" class="btn btn-primary" type="button">Download SVG</button>
          <button id="qrPngBtn" class="btn" type="button">Download PNG</button>
        </div>
      </div>

      <div class="split-grid" style="align-items:start">
        <div style="display:flex;flex-direction:column;gap:0.85rem">
          <div class="toolbar" style="margin:0">
            <select id="qrType" class="select">
              <option value="text">URL / Plain Text</option>
              <option value="upi">UPI Payment QR</option>
              <option value="wifi">Wi-Fi Network</option>
              <option value="vcard">vCard Contact</option>
            </select>
            <label style="display:flex;align-items:center;gap:0.35rem;font-size:0.82rem;font-weight:600">
              Color <input id="qrFg" type="color" value="#0f172a" style="width:32px;height:28px;border:none;background:none;cursor:pointer" />
            </label>
            <label style="display:flex;align-items:center;gap:0.35rem;font-size:0.82rem;font-weight:600">
              BG <input id="qrBg" type="color" value="#ffffff" style="width:32px;height:28px;border:none;background:none;cursor:pointer" />
            </label>
          </div>

          <div id="qrTextBox">
            <div class="field-label"><span>URL or Text (up to 130 chars)</span></div>
            <textarea id="qrText" class="textarea" style="min-height:110px" spellcheck="false">https://syntraxel.vercel.app</textarea>
          </div>

          <div id="qrUpiBox" style="display:none;flex-direction:column;gap:0.6rem">
            <input id="qrUpiId" class="input" placeholder="UPI ID (e.g. name@upi)" value="syntraxel@upi" />
            <input id="qrUpiName" class="input" placeholder="Payee Name" value="Syntraxel" />
            <input id="qrUpiAmt" class="input" type="number" min="0" placeholder="Amount ₹ (optional)" value="" />
          </div>

          <div id="qrWifiBox" style="display:none;flex-direction:column;gap:0.6rem">
            <input id="qrSsid" class="input" placeholder="Wi-Fi Network Name (SSID)" value="MyOfficeWiFi" />
            <input id="qrPass" class="input" placeholder="Wi-Fi Password" value="SuperSecret2026" />
            <select id="qrEnc" class="select">
              <option value="WPA">WPA / WPA2 / WPA3</option>
              <option value="WEP">WEP</option>
              <option value="nopass">Open (No Password)</option>
            </select>
          </div>

          <div id="qrVcardBox" style="display:none;flex-direction:column;gap:0.6rem">
            <input id="qrVcName" class="input" placeholder="Full Name" value="Alex Sharma" />
            <input id="qrVcPhone" class="input" placeholder="Phone Number" value="+919876543210" />
            <input id="qrVcEmail" class="input" placeholder="Email" value="alex@example.com" />
          </div>

          <div style="display:grid;grid-template-columns:1fr auto;gap:0.6rem;align-items:center">
            <input id="qrCaption" class="input" placeholder="Frame caption (e.g. SCAN ME — optional)" value="" />
            <label class="btn btn-sm" style="cursor:pointer">Logo <input id="qrLogo" type="file" accept="image/*" style="display:none" /></label>
          </div>

          <div id="qrStatus" class="status-bar" style="margin-top:0">Ready.</div>
        </div>

        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:1.5rem;background:var(--bg-input);border:1px solid var(--border);border-radius:16px">
          <div id="qrFrame" style="padding:12px;border-radius:16px;background:#ffffff;box-shadow:var(--shadow);text-align:center">
            <div id="qrPreview" style="position:relative;width:240px;height:240px;display:flex;align-items:center;justify-content:center;border-radius:10px;overflow:hidden"></div>
            <div id="qrCapPrev" style="display:none;margin-top:8px;font-weight:800;font-size:0.86rem;letter-spacing:0.08em;color:#0f172a"></div>
          </div>
        </div>
      </div>`;

    const typeEl = container.querySelector("#qrType");
    const textBox = container.querySelector("#qrTextBox"), upiBox = container.querySelector("#qrUpiBox"), wifiBox = container.querySelector("#qrWifiBox"), vcardBox = container.querySelector("#qrVcardBox");
    const textEl = container.querySelector("#qrText"), upiIdEl = container.querySelector("#qrUpiId"), upiNameEl = container.querySelector("#qrUpiName"), upiAmtEl = container.querySelector("#qrUpiAmt");
    const ssidEl = container.querySelector("#qrSsid"), passEl = container.querySelector("#qrPass"), encEl = container.querySelector("#qrEnc");
    const vcNameEl = container.querySelector("#qrVcName"), vcPhoneEl = container.querySelector("#qrVcPhone"), vcEmailEl = container.querySelector("#qrVcEmail");
    const fgEl = container.querySelector("#qrFg"), bgEl = container.querySelector("#qrBg"), capEl = container.querySelector("#qrCaption"), logoEl = container.querySelector("#qrLogo");
    const preview = container.querySelector("#qrPreview"), capPrev = container.querySelector("#qrCapPrev"), frameEl = container.querySelector("#qrFrame"), status = container.querySelector("#qrStatus");

    let latestSvg = "", logoImg = null, logoDataUrl = "";

    function getPayload() {
      if (typeEl.value === "wifi") {
        const ssid = ssidEl.value.replace(/([\\;,:"])/g, "\\$1");
        const pass = passEl.value.replace(/([\\;,:"])/g, "\\$1");
        return `WIFI:T:${encEl.value};S:${ssid};P:${pass};;`;
      }
      if (typeEl.value === "upi") {
        const pa = encodeURIComponent(upiIdEl.value.trim()), pn = encodeURIComponent(upiNameEl.value.trim());
        const am = upiAmtEl.value.trim() ? `&am=${encodeURIComponent(upiAmtEl.value.trim())}` : "";
        return `upi://pay?pa=${pa}&pn=${pn}${am}&cu=INR`;
      }
      if (typeEl.value === "vcard") {
        return `BEGIN:VCARD\nVERSION:3.0\nFN:${vcNameEl.value.trim()}\nTEL:${vcPhoneEl.value.trim()}\nEMAIL:${vcEmailEl.value.trim()}\nEND:VCARD`;
      }
      return textEl.value.trim();
    }

    function update() {
      textBox.style.display = typeEl.value === "text" ? "block" : "none";
      upiBox.style.display = typeEl.value === "upi" ? "flex" : "none";
      wifiBox.style.display = typeEl.value === "wifi" ? "flex" : "none";
      vcardBox.style.display = typeEl.value === "vcard" ? "flex" : "none";
      frameEl.style.background = bgEl.value;
      const cap = capEl.value.trim();
      capPrev.style.display = cap ? "block" : "none";
      capPrev.style.color = fgEl.value;
      capPrev.textContent = cap;

      const payload = getPayload();
      if (!payload) {
        preview.innerHTML = `<span style="color:var(--text-dim);font-size:0.85rem">Enter text to generate QR</span>`;
        latestSvg = "";
        return;
      }

      try {
        const { size, grid, version } = QR.encode(payload);
        const quiet = 3;
        const dim = size + quiet * 2;
        let rects = "";
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (grid[r][c] === 1) rects += `<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1" fill="${fgEl.value}"/>`;
          }
        }
        latestSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${dim} ${dim}" width="240" height="240" shape-rendering="crispEdges"><rect width="${dim}" height="${dim}" fill="${bgEl.value}"/>${rects}</svg>`;
        preview.innerHTML = latestSvg + (logoDataUrl ? `<img src="${logoDataUrl}" alt="Logo" style="position:absolute;width:44px;height:44px;border-radius:10px;background:#fff;padding:3px;box-shadow:0 2px 8px rgba(0,0,0,0.18);object-fit:contain" />` : "");
        status.className = "status-bar status-ok";
        status.textContent = `✓ Scannable QR v${version} (${size}×${size} modules)`;
      } catch (err) {
        latestSvg = "";
        preview.innerHTML = `<span style="color:var(--danger);font-size:0.82rem;padding:1rem;text-align:center">${escapeHtml(err.message)}</span>`;
        status.className = "status-bar status-err";
        status.textContent = `✕ ${err.message}`;
      }
    }

    logoEl.addEventListener("change", () => {
      const f = logoEl.files && logoEl.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => {
        logoDataUrl = String(reader.result || "");
        const img = new Image();
        img.onload = () => { logoImg = img; update(); };
        img.src = logoDataUrl;
      };
      reader.readAsDataURL(f);
    });

    [typeEl, textEl, upiIdEl, upiNameEl, upiAmtEl, ssidEl, passEl, encEl, vcNameEl, vcPhoneEl, vcEmailEl, fgEl, bgEl, capEl].forEach((el) => el.addEventListener("input", update));
    typeEl.addEventListener("change", update);

    container.querySelector("#qrSvgBtn").addEventListener("click", () => {
      if (!latestSvg) return;
      const blob = new Blob([latestSvg], { type: "image/svg+xml;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "syntraxel-qr.svg";
      a.click();
      URL.revokeObjectURL(a.href);
      window.showToast("Downloaded QR SVG!");
    });

    container.querySelector("#qrPngBtn").addEventListener("click", () => {
      if (!latestSvg) return;
      const img = new Image();
      img.onload = () => {
        const cap = capEl.value.trim();
        const c = document.createElement("canvas");
        c.width = 512; c.height = cap ? 576 : 512;
        const ctx = c.getContext("2d");
        ctx.fillStyle = bgEl.value;
        ctx.fillRect(0, 0, c.width, c.height);
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, 512, 512);
        if (logoImg) {
          ctx.imageSmoothingEnabled = true;
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.roundRect(210, 210, 92, 92, 16); ctx.fill();
          ctx.drawImage(logoImg, 218, 218, 76, 76);
        }
        if (cap) {
          ctx.fillStyle = fgEl.value;
          ctx.font = "800 28px Inter, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(cap, 256, 550);
        }
        const a = document.createElement("a");
        a.download = "syntraxel-qr.png";
        a.href = c.toDataURL("image/png");
        a.click();
        window.showToast("Downloaded high-res QR PNG!");
      };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(latestSvg);
    });

    update();
  }

  // ==================== TOOL 21: CSS GRADIENT & BOX-SHADOW STUDIO ====================
  function renderCssStudioTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">CSS Gradient &amp; Box-Shadow Studio</h1>
          <p class="tool-desc">Design smooth CSS gradients and layered drop shadows visually and copy clean production CSS.</p>
        </div>
        <button id="cssCopyBtn" class="btn btn-primary" type="button">Copy CSS</button>
      </div>

      <div class="split-grid" style="align-items:start">
        <div style="display:flex;flex-direction:column;gap:0.85rem;padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px">
          <div style="display:flex;gap:0.75rem;align-items:center;flex-wrap:wrap">
            <label style="font-size:0.82rem;font-weight:600;display:flex;align-items:center;gap:0.4rem">Start <input id="cssC1" type="color" value="#4f46e5" /></label>
            <label style="font-size:0.82rem;font-weight:600;display:flex;align-items:center;gap:0.4rem">End <input id="cssC2" type="color" value="#0ea5e9" /></label>
            <button class="btn btn-sm" data-preset="#ec4899,#8b5cf6,135" type="button">Berry</button>
            <button class="btn btn-sm" data-preset="#f97316,#facc15,120" type="button">Sunset</button>
            <button class="btn btn-sm" data-preset="#10b981,#06b6d4,135" type="button">Mint</button>
          </div>
          <label style="display:grid;grid-template-columns:110px 1fr 44px;align-items:center;gap:0.6rem;font-size:0.82rem;font-weight:600">
            <span>Angle</span><input id="cssAngle" type="range" min="0" max="360" value="135" /><span id="cssAngleV">135°</span>
          </label>
          <label style="display:grid;grid-template-columns:110px 1fr 44px;align-items:center;gap:0.6rem;font-size:0.82rem;font-weight:600">
            <span>Shadow Y</span><input id="cssSy" type="range" min="0" max="48" value="18" /><span id="cssSyV">18px</span>
          </label>
          <label style="display:grid;grid-template-columns:110px 1fr 44px;align-items:center;gap:0.6rem;font-size:0.82rem;font-weight:600">
            <span>Blur</span><input id="cssBlur" type="range" min="0" max="72" value="36" /><span id="cssBlurV">36px</span>
          </label>
          <label style="display:grid;grid-template-columns:110px 1fr 44px;align-items:center;gap:0.6rem;font-size:0.82rem;font-weight:600">
            <span>Opacity</span><input id="cssOp" type="range" min="0" max="60" value="28" /><span id="cssOpV">0.28</span>
          </label>
          <label style="display:grid;grid-template-columns:110px 1fr 44px;align-items:center;gap:0.6rem;font-size:0.82rem;font-weight:600">
            <span>Radius</span><input id="cssRad" type="range" min="0" max="40" value="20" /><span id="cssRadV">20px</span>
          </label>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.9rem">
          <div style="display:flex;align-items:center;justify-content:center;min-height:220px;padding:1.5rem;border-radius:16px;background:var(--bg-input);border:1px solid var(--border)">
            <div id="cssPreviewBox" style="width:210px;height:130px;display:flex;align-items:center;justify-content:center;color:#fff;font-family:var(--font-display);font-weight:800;font-size:1.1rem">Live Preview</div>
          </div>
          <pre id="cssCode" class="code-output" style="min-height:95px"></pre>
        </div>
      </div>`;

    const c1 = container.querySelector("#cssC1");
    const c2 = container.querySelector("#cssC2");
    const angle = container.querySelector("#cssAngle");
    const sy = container.querySelector("#cssSy");
    const blur = container.querySelector("#cssBlur");
    const op = container.querySelector("#cssOp");
    const rad = container.querySelector("#cssRad");
    const box = container.querySelector("#cssPreviewBox");
    const code = container.querySelector("#cssCode");

    function update() {
      container.querySelector("#cssAngleV").textContent = `${angle.value}°`;
      container.querySelector("#cssSyV").textContent = `${sy.value}px`;
      container.querySelector("#cssBlurV").textContent = `${blur.value}px`;
      const alpha = (Number(op.value) / 100).toFixed(2);
      container.querySelector("#cssOpV").textContent = alpha;
      container.querySelector("#cssRadV").textContent = `${rad.value}px`;

      const bg = `linear-gradient(${angle.value}deg, ${c1.value} 0%, ${c2.value} 100%)`;
      const shadow = `0 ${sy.value}px ${blur.value}px -6px rgba(15, 23, 42, ${alpha})`;
      box.style.background = bg;
      box.style.boxShadow = shadow;
      box.style.borderRadius = `${rad.value}px`;

      code.textContent = `background: ${bg};\nbox-shadow: ${shadow};\nborder-radius: ${rad.value}px;`;
    }

    container.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [a, b, deg] = btn.dataset.preset.split(",");
        c1.value = a; c2.value = b; angle.value = deg;
        update();
      });
    });

    [c1, c2, angle, sy, blur, op, rad].forEach((el) => el.addEventListener("input", update));
    container.querySelector("#cssCopyBtn").addEventListener("click", () => window.copyText(code.textContent, "CSS copied!"));
    update();
  }

  // ==================== TOOL 22: SORTING ALGORITHM VISUALIZER ====================
  function renderSortingTool(container) {
    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Sorting Algorithm Visualizer</h1>
          <p class="tool-desc">Watch Bubble, Selection, Insertion, Merge, and Quick Sort animate step-by-step with live metrics.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="sortAlgo" class="select">
            <option value="quick">Quick Sort — O(n log n)</option>
            <option value="merge">Merge Sort — O(n log n)</option>
            <option value="insertion">Insertion Sort — O(n²)</option>
            <option value="selection">Selection Sort — O(n²)</option>
            <option value="bubble">Bubble Sort — O(n²)</option>
          </select>
          <button id="sortStartBtn" class="btn btn-primary" type="button">▶ Sort</button>
          <button id="sortShuffleBtn" class="btn" type="button">Shuffle</button>
        </div>
      </div>

      <div class="toolbar" style="padding:0.7rem 0.9rem;background:var(--bg-input);border:1px solid var(--border);border-radius:12px">
        <label style="display:flex;align-items:center;gap:0.45rem;font-size:0.82rem;font-weight:600">
          Bars: <span id="sortSizeV">28</span>
          <input id="sortSize" type="range" min="12" max="50" value="28" style="width:95px" />
        </label>
        <label style="display:flex;align-items:center;gap:0.45rem;font-size:0.82rem;font-weight:600">
          Speed
          <input id="sortSpeed" type="range" min="1" max="10" value="7" style="width:95px" />
        </label>
        <span id="sortMetrics" style="margin-left:auto;font-family:var(--font-mono);font-size:0.82rem;color:var(--text-muted)">Comparisons: 0 · Swaps: 0</span>
      </div>

      <div id="sortStage" style="height:260px;display:flex;align-items:flex-end;gap:3px;padding:1rem;background:var(--bg-input);border:1px solid var(--border);border-radius:14px"></div>`;

    const algoEl = container.querySelector("#sortAlgo");
    const sizeEl = container.querySelector("#sortSize");
    const sizeV = container.querySelector("#sortSizeV");
    const speedEl = container.querySelector("#sortSpeed");
    const stage = container.querySelector("#sortStage");
    const metrics = container.querySelector("#sortMetrics");
    const startBtn = container.querySelector("#sortStartBtn");
    const shuffleBtn = container.querySelector("#sortShuffleBtn");

    let arr = [];
    let runToken = 0;
    let comps = 0, swaps = 0;

    function delay() {
      const ms = Math.max(8, (11 - Number(speedEl.value)) * 18);
      return new Promise((r) => setTimeout(r, ms));
    }

    function draw(active = [], sorted = new Set()) {
      stage.innerHTML = arr
        .map((v, idx) => {
          const bg = sorted.has(idx)
            ? "linear-gradient(180deg, #34d399, #059669)"
            : active.includes(idx)
            ? "linear-gradient(180deg, #f43f5e, #e11d48)"
            : "linear-gradient(180deg, #6366f1, #0ea5e9)";
          return `<div style="flex:1;height:${v}%;background:${bg};border-radius:5px 5px 2px 2px;transition:height 0.08s ease"></div>`;
        })
        .join("");
      metrics.textContent = `Comparisons: ${comps} · Swaps: ${swaps}`;
    }

    function shuffle() {
      runToken++;
      startBtn.disabled = false;
      comps = 0; swaps = 0;
      const n = Number(sizeEl.value);
      sizeV.textContent = n;
      arr = Array.from({ length: n }, () => Math.floor(Math.random() * 88) + 10);
      draw();
    }

    async function runSort() {
      const token = ++runToken;
      startBtn.disabled = true;
      comps = 0; swaps = 0;
      const algo = algoEl.value;
      const sorted = new Set();

      const check = () => token === runToken && document.body.contains(stage);

      if (algo === "bubble") {
        for (let i = 0; i < arr.length; i++) {
          for (let j = 0; j < arr.length - i - 1; j++) {
            if (!check()) return;
            comps++;
            if (arr[j] > arr[j + 1]) {
              [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
              swaps++;
            }
            draw([j, j + 1], sorted);
            await delay();
          }
          sorted.add(arr.length - 1 - i);
        }
      } else if (algo === "selection") {
        for (let i = 0; i < arr.length; i++) {
          let minIdx = i;
          for (let j = i + 1; j < arr.length; j++) {
            if (!check()) return;
            comps++;
            if (arr[j] < arr[minIdx]) minIdx = j;
            draw([minIdx, j], sorted);
            await delay();
          }
          if (minIdx !== i) { [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]]; swaps++; }
          sorted.add(i);
        }
      } else if (algo === "insertion") {
        for (let i = 1; i < arr.length; i++) {
          let key = arr[i], j = i - 1;
          while (j >= 0 && arr[j] > key) {
            if (!check()) return;
            comps++;
            arr[j + 1] = arr[j];
            swaps++;
            draw([j, j + 1], sorted);
            await delay();
            j--;
          }
          arr[j + 1] = key;
        }
      } else if (algo === "merge") {
        async function mSort(l, r) {
          if (l >= r || !check()) return;
          const mid = (l + r) >> 1;
          await mSort(l, mid);
          await mSort(mid + 1, r);
          const merged = [];
          let i = l, j = mid + 1;
          while (i <= mid && j <= r) {
            comps++;
            if (arr[i] <= arr[j]) merged.push(arr[i++]);
            else merged.push(arr[j++]);
          }
          while (i <= mid) merged.push(arr[i++]);
          while (j <= r) merged.push(arr[j++]);
          for (let k = 0; k < merged.length; k++) {
            if (!check()) return;
            arr[l + k] = merged[k];
            swaps++;
            draw([l + k], sorted);
            await delay();
          }
        }
        await mSort(0, arr.length - 1);
      } else {
        async function qSort(l, r) {
          if (l >= r || !check()) return;
          const pivot = arr[r];
          let i = l;
          for (let j = l; j < r; j++) {
            if (!check()) return;
            comps++;
            if (arr[j] < pivot) {
              [arr[i], arr[j]] = [arr[j], arr[i]];
              swaps++;
              i++;
            }
            draw([i, j, r], sorted);
            await delay();
          }
          [arr[i], arr[r]] = [arr[r], arr[i]];
          swaps++;
          sorted.add(i);
          await qSort(l, i - 1);
          await qSort(i + 1, r);
        }
        await qSort(0, arr.length - 1);
      }

      if (check()) {
        for (let i = 0; i < arr.length; i++) sorted.add(i);
        draw([], sorted);
        startBtn.disabled = false;
      }
    }

    sizeEl.addEventListener("input", shuffle);
    shuffleBtn.addEventListener("click", shuffle);
    startBtn.addEventListener("click", runSort);
    shuffle();
  }

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat([
    {
      id: "code-shot",
      icon: "IMG",
      name: "Code-to-Image",
      category: "Creative & Visual",
      desc: "Turn code snippets into glossy gradient macOS screenshots and export crisp 2× Retina PNGs.",
      keywords: "code screenshot image carbon rayso png gradient snippet share",
      render: renderCodeShotTool,
      guide: `
        <h2>Creating Shareable Code Screenshots</h2>
        <p>Clean, high-contrast code images get dramatically higher engagement on X, LinkedIn, documentation, and technical presentations. Exported images are rendered at 2× Retina resolution directly on an HTML5 Canvas.</p>`
    },
    {
      id: "qrcode",
      icon: "QR",
      name: "QR Code Gen",
      category: "Creative & Visual",
      desc: "Generate scannable QR codes for URLs, text, or Wi-Fi networks with SVG and 512px PNG export.",
      keywords: "qr code generator wifi url scan svg png barcode",
      render: renderQrTool,
      guide: `
        <h2>Offline QR Codes for URLs &amp; Wi-Fi</h2>
        <p>QR codes encode text using Reed-Solomon error correction so smartphones can scan them reliably even on angled screens. Use the Wi-Fi tab to generate instant scan-to-connect codes for guests or conference booths.</p>`
    },
    {
      id: "css-studio",
      icon: "CSS",
      name: "CSS Studio",
      category: "Creative & Visual",
      desc: "Craft modern CSS linear gradients and soft drop shadows interactively with one-click Copy CSS.",
      keywords: "css gradient box shadow generator studio design ui",
      render: renderCssStudioTool,
      guide: `
        <h2>Modern CSS Gradients &amp; Elevation Shadows</h2>
        <p>Subtle negative-spread shadows (<code>box-shadow: 0 18px 36px -6px rgba(...)</code>) create natural, modern depth without muddy borders.</p>`
    },
    {
      id: "sorting",
      icon: "SORT",
      name: "Sorting Visualizer",
      category: "Creative & Visual",
      desc: "Animate Bubble, Selection, Insertion, Merge, and Quick Sort step-by-step with live swap counters.",
      keywords: "sorting algorithm visualizer quicksort mergesort bubblesort dsa cs",
      render: renderSortingTool,
      guide: `
        <h2>Comparing Sorting Algorithm Complexity</h2>
        <ul>
          <li><strong>Quick Sort &amp; Merge Sort:</strong> <code>O(n log n)</code> average time — used in production standard libraries.</li>
          <li><strong>Insertion Sort:</strong> <code>O(n²)</code> worst-case, but very fast on small or nearly-sorted arrays.</li>
          <li><strong>Bubble &amp; Selection Sort:</strong> <code>O(n²)</code> — great for teaching algorithmic fundamentals.</li>
        </ul>`
    }
  ]);
})();
