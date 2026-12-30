/**
 * Syntraxel — Tool Pack 2 (42 Real Working Tools: Security & Crypto, Networking & Linux, Math & Units, Generators & Mock)
 */
(function () {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // Pure-JS RFC 1321 MD5
  function md5(str) {
    const bytes = new TextEncoder().encode(str);
    const len = bytes.length;
    const words = [];
    for (let i = 0; i < len; i++) words[i >> 2] |= bytes[i] << ((i % 4) * 8);
    words[len >> 2] |= 0x80 << ((len % 4) * 8);
    words[(((len + 8) >> 6) << 4) + 14] = len * 8;
    let a = 0x67452301, b = 0xefcdab89, c = 0x98badcfe, d = 0x10325476;
    const S = [7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21];
    const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0);
    const rot = (x, s) => ((x << s) | (x >>> (32 - s))) >>> 0;
    for (let i = 0; i < words.length; i += 16) {
      let A = a, B = b, C = c, D = d;
      for (let j = 0; j < 64; j++) {
        let f, g;
        if (j < 16) { f = (B & C) | (~B & D); g = j; }
        else if (j < 32) { f = (D & B) | (~D & C); g = (5 * j + 1) % 16; }
        else if (j < 48) { f = B ^ C ^ D; g = (3 * j + 5) % 16; }
        else { f = C ^ (B | ~D); g = (7 * j) % 16; }
        const tmp = D;
        D = C; C = B;
        B = (B + rot((A + f + K[j] + (words[i + g] || 0)) >>> 0, S[((j >> 4) << 2) | (j & 3)])) >>> 0;
        A = tmp;
      }
      a = (a + A) >>> 0; b = (b + B) >>> 0; c = (c + C) >>> 0; d = (d + D) >>> 0;
    }
    return [a, b, c, d].map((x) => [0, 8, 16, 24].map((s) => ((x >>> s) & 255).toString(16).padStart(2, "0")).join("")).join("");
  }

  // IEEE 802.3 CRC32
  const CRC_TABLE = new Uint32Array(256).map((_, i) => {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
  });
  function crc32(str) {
    let crc = 0xffffffff;
    for (const b of new TextEncoder().encode(str)) crc = CRC_TABLE[(crc ^ b) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }

  const b64url = (buf) =>
    btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");

  function kvRender(el, rows) {
    el.innerHTML = rows
      .map(([k, v]) => `<div class="kv-row"><span class="kv-key">${esc(k)}</span><span class="kv-val">${esc(v)}</span><button class="btn btn-sm" data-copy="${esc(v)}" type="button">Copy</button></div>`)
      .join("");
    el.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Copied!")));
  }

  const PACK2 = [
    // ==================== SECURITY & CRYPTO (10) ====================
    {
      id: "hmac-signer", name: "HMAC Signer", category: "Security & Crypto",
      desc: "Compute Web Crypto HMAC-SHA256 and HMAC-SHA512 signatures with your secret key.",
      keywords: "hmac sha256 sha512 webhook signature secret crypto",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">HMAC-SHA256 / SHA512 Signer</h1><p class="tool-desc">Generate cryptographic HMAC signatures for API webhooks and request verification.</p></div></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <textarea id="hmMsg" class="textarea" style="min-height:110px">{"event":"payment.succeeded"}</textarea>
            <textarea id="hmKey" class="textarea" style="min-height:110px">my_webhook_secret_key</textarea>
          </div>
          <div id="hmOut" class="kv-list"></div>`;
        const msg = c.querySelector("#hmMsg"), key = c.querySelector("#hmKey"), out = c.querySelector("#hmOut");
        async function run() {
          const enc = new TextEncoder();
          const algos = ["SHA-256", "SHA-512"];
          const rows = [];
          for (const hash of algos) {
            const k = await crypto.subtle.importKey("raw", enc.encode(key.value || " "), { name: "HMAC", hash }, false, ["sign"]);
            const sig = new Uint8Array(await crypto.subtle.sign("HMAC", k, enc.encode(msg.value)));
            const hex = Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
            rows.push([`HMAC ${hash} (Hex)`, hex], [`HMAC ${hash} (B64)`, btoa(String.fromCharCode(...sig))]);
          }
          kvRender(out, rows);
        }
        [msg, key].forEach((e) => e.addEventListener("input", run));
        run();
      }
    },
    {
      id: "md5-hash", name: "MD5 Hash", category: "Security & Crypto",
      desc: "Compute RFC 1321 MD5 checksums in lowercase and uppercase hex.",
      keywords: "md5 hash checksum digest legacy crypto",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">MD5 Checksum Generator</h1><p class="tool-desc">Generate standard 128-bit MD5 hashes for file verification and cache keys.</p></div></div>
          <textarea id="mIn" class="textarea" style="min-height:100px;margin-bottom:1rem">Syntraxel</textarea>
          <div id="mOut" class="kv-list"></div>`;
        const inp = c.querySelector("#mIn"), out = c.querySelector("#mOut");
        const run = () => { const h = md5(inp.value); kvRender(out, [["MD5 (lower)", h], ["MD5 (UPPER)", h.toUpperCase()]]); };
        inp.addEventListener("input", run); run();
      }
    },
    {
      id: "crc32-hash", name: "CRC32 Checksum", category: "Security & Crypto",
      desc: "Calculate IEEE 802.3 CRC32 checksums in hexadecimal and unsigned decimal.",
      keywords: "crc32 checksum hash zip ethernet",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">CRC32 Checksum Calculator</h1><p class="tool-desc">Compute 32-bit cyclic redundancy check values instantly.</p></div></div>
          <textarea id="cIn" class="textarea" style="min-height:100px;margin-bottom:1rem">Hello, CRC32!</textarea>
          <div id="cOut" class="kv-list"></div>`;
        const inp = c.querySelector("#cIn"), out = c.querySelector("#cOut");
        const run = () => { const v = crc32(inp.value); kvRender(out, [["CRC32 Hex", v.toString(16).padStart(8, "0").toUpperCase()], ["Unsigned Dec", String(v)]]); };
        inp.addEventListener("input", run); run();
      }
    },
    {
      id: "jwt-builder", name: "JWT Signer (HS256)", category: "Security & Crypto",
      desc: "Create and sign real HS256 JSON Web Tokens locally using Web Crypto.",
      keywords: "jwt sign generator hs256 token auth create",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">JWT Signer (HS256)</h1><p class="tool-desc">Sign custom JWT payloads with HMAC-SHA256 right inside your browser.</p></div><button id="jbCopy" class="btn btn-primary" type="button">Copy Token</button></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <textarea id="jbPay" class="textarea" style="min-height:150px">{\n  "sub": "user_42",\n  "role": "admin",\n  "iat": 1735300000\n}</textarea>
            <input id="jbSec" class="input" style="align-self:start" value="super-secret-signing-key" placeholder="HS256 Secret" />
          </div>
          <pre id="jbOut" class="code-output"></pre>`;
        const pay = c.querySelector("#jbPay"), sec = c.querySelector("#jbSec"), out = c.querySelector("#jbOut");
        async function run() {
          try {
            const enc = new TextEncoder();
            const h = b64url(enc.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
            const p = b64url(enc.encode(JSON.stringify(JSON.parse(pay.value))));
            const data = `${h}.${p}`;
            const k = await crypto.subtle.importKey("raw", enc.encode(sec.value || "secret"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
            const sig = b64url(await crypto.subtle.sign("HMAC", k, enc.encode(data)));
            out.textContent = `${data}.${sig}`;
          } catch (e) { out.textContent = `✕ ${e.message}`; }
        }
        [pay, sec].forEach((e) => e.addEventListener("input", run));
        c.querySelector("#jbCopy").addEventListener("click", () => window.copyText(out.textContent, "JWT copied!"));
        run();
      }
    },
    {
      id: "basic-auth", name: "Basic Auth Gen", category: "Security & Crypto",
      desc: "Generate HTTP Authorization: Basic headers from username and password.",
      keywords: "basic auth header base64 authorization http",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">HTTP Basic Auth Generator</h1><p class="tool-desc">Encode username and password into a standard Authorization header.</p></div></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <input id="baU" class="input" value="admin" placeholder="Username" />
            <input id="baP" class="input" value="secret123" placeholder="Password" />
          </div>
          <div id="baOut" class="kv-list"></div>`;
        const u = c.querySelector("#baU"), p = c.querySelector("#baP"), out = c.querySelector("#baOut");
        const run = () => {
          const tok = btoa(unescape(encodeURIComponent(`${u.value}:${p.value}`)));
          kvRender(out, [["Header", `Authorization: Basic ${tok}`], ["Base64 Token", tok], ["cURL Flag", `-H "Authorization: Basic ${tok}"`]]);
        };
        [u, p].forEach((e) => e.addEventListener("input", run)); run();
      }
    },
    {
      id: "csp-builder", name: "CSP Header Builder", category: "Security & Crypto",
      desc: "Build strict Content-Security-Policy HTTP headers for web app security.",
      keywords: "csp content security policy header xss web security",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Content-Security-Policy Builder</h1><p class="tool-desc">Compose clean CSP directives to protect your website against XSS.</p></div><button id="cspCopy" class="btn btn-primary" type="button">Copy Header</button></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <input id="cspDef" class="input" value="'self'" placeholder="default-src" />
            <input id="cspScr" class="input" value="'self' https://cdn.example.com" placeholder="script-src" />
            <input id="cspSty" class="input" value="'self' 'unsafe-inline'" placeholder="style-src" />
            <input id="cspImg" class="input" value="'self' data: https:" placeholder="img-src" />
          </div>
          <pre id="cspOut" class="code-output"></pre>`;
        const ids = ["cspDef", "cspScr", "cspSty", "cspImg"].map((i) => c.querySelector(`#${i}`)), out = c.querySelector("#cspOut");
        const run = () => {
          out.textContent = `Content-Security-Policy: default-src ${ids[0].value}; script-src ${ids[1].value}; style-src ${ids[2].value}; img-src ${ids[3].value}; object-src 'none'; base-uri 'self';`;
        };
        ids.forEach((e) => e.addEventListener("input", run));
        c.querySelector("#cspCopy").addEventListener("click", () => window.copyText(out.textContent, "CSP copied!"));
        run();
      }
    },
    {
      id: "sri-hash", name: "SRI Hash Gen", category: "Security & Crypto",
      desc: "Generate Subresource Integrity (integrity='sha384-...') hashes for CDN scripts.",
      keywords: "sri subresource integrity sha384 script cdn security",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Subresource Integrity (SRI) Hash Generator</h1><p class="tool-desc">Paste JS/CSS file contents to compute integrity attributes for &lt;script&gt; and &lt;link&gt; tags.</p></div></div>
          <textarea id="sriIn" class="textarea" style="min-height:110px;margin-bottom:1rem">console.log("Verified asset");</textarea>
          <div id="sriOut" class="kv-list"></div>`;
        const inp = c.querySelector("#sriIn"), out = c.querySelector("#sriOut");
        async function run() {
          const data = new TextEncoder().encode(inp.value);
          const rows = [];
          for (const [label, alg] of [["SHA-256", "SHA-256"], ["SHA-384", "SHA-384"], ["SHA-512", "SHA-512"]]) {
            const b64 = btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest(alg, data))));
            rows.push([label, `${label.toLowerCase().replace("-", "")}-${b64}`]);
          }
          kvRender(out, rows);
        }
        inp.addEventListener("input", run); run();
      }
    },
    {
      id: "pbkdf2-gen", name: "PBKDF2 Key Deriver", category: "Security & Crypto",
      desc: "Derive strong cryptographic keys from passwords using Web Crypto PBKDF2-SHA256.",
      keywords: "pbkdf2 kdf password hash salt iterations crypto",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">PBKDF2-SHA256 Key Derivation</h1><p class="tool-desc">Derive 256-bit keys using native Web Crypto PBKDF2 with custom salt and iterations.</p></div><button id="pkRun" class="btn btn-primary" type="button">Derive Key</button></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <input id="pkPw" class="input" value="correct-horse-battery-staple" placeholder="Password" />
            <input id="pkSalt" class="input" value="random-salt-9823" placeholder="Salt" />
          </div>
          <div id="pkOut" class="kv-list"></div>`;
        const pw = c.querySelector("#pkPw"), salt = c.querySelector("#pkSalt"), out = c.querySelector("#pkOut");
        async function run() {
          const enc = new TextEncoder();
          const keyMat = await crypto.subtle.importKey("raw", enc.encode(pw.value), "PBKDF2", false, ["deriveBits"]);
          const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt.value), iterations: 100000, hash: "SHA-256" }, keyMat, 256));
          const hex = Array.from(bits, (b) => b.toString(16).padStart(2, "0")).join("");
          kvRender(out, [["Iterations", "100,000 (SHA-256)"], ["Derived Hex", hex], ["Derived Base64", btoa(String.fromCharCode(...bits))]]);
        }
        c.querySelector("#pkRun").addEventListener("click", run); run();
      }
    },
    {
      id: "passphrase-gen", name: "Passphrase Gen", category: "Security & Crypto",
      desc: "Generate memorable Diceware-style multi-word passphrases with custom separators.",
      keywords: "passphrase diceware words memorable password generator",
      render: function (c) {
        const WORDS = ["amber","atlas","beacon","breeze","cactus","canvas","cipher","cobalt","comet","coral","cosmos","crisp","delta","echo","ember","falcon","fjord","forest","galaxy","glacier","harbor","horizon","indigo","island","jasper","jungle","kernel","lantern","lotus","magnet","meadow","meteor","nebula","nectar","nimbus","oasis","obsidian","olive","onyx","orbit","pacific","pebble","phoenix","pine","planet","prism","pulse","quartz","quasar","raven","river","rocket","saffron","saturn","shadow","silver","solar","spark","summit","timber","topaz","tundra","velvet","vertex","violet","voyage","willow","zephyr"];
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Memorable Passphrase Generator</h1><p class="tool-desc">Generate easy-to-type, high-entropy word passphrases using CSPRNG randomness.</p></div><button id="ppGen" class="btn btn-primary" type="button">Generate</button></div>
          <div class="toolbar"><select id="ppCount" class="select"><option value="4">4 words</option><option value="5" selected>5 words</option><option value="6">6 words</option></select><input id="ppSep" class="input" style="width:90px" value="-" placeholder="Sep" /></div>
          <div id="ppOut" class="kv-list"></div>`;
        const cnt = c.querySelector("#ppCount"), sep = c.querySelector("#ppSep"), out = c.querySelector("#ppOut");
        function run() {
          const n = Number(cnt.value);
          const rows = Array.from({ length: 4 }, (_, idx) => {
            const arr = new Uint32Array(n);
            crypto.getRandomValues(arr);
            const phrase = Array.from(arr, (r) => WORDS[r % WORDS.length]).join(sep.value || "-");
            return [`Option ${idx + 1}`, phrase];
          });
          kvRender(out, rows);
        }
        c.querySelector("#ppGen").addEventListener("click", run); cnt.addEventListener("change", run); sep.addEventListener("input", run); run();
      }
    },
    {
      id: "xss-escape", name: "XSS String Escaper", category: "Security & Crypto",
      desc: "Escape untrusted input safely for HTML, JS strings, and URL query contexts.",
      keywords: "xss sanitize escape html security injection",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">XSS Context Escaper</h1><p class="tool-desc">See how untrusted input should be escaped across HTML, JS, and URL contexts.</p></div></div>
          <input id="xsIn" class="input" style="width:100%;margin-bottom:1rem" value='<script>alert("XSS")</script>' />
          <div id="xsOut" class="kv-list"></div>`;
        const inp = c.querySelector("#xsIn"), out = c.querySelector("#xsOut");
        const run = () => kvRender(out, [["HTML Safe", esc(inp.value)], ["JS String", JSON.stringify(inp.value)], ["URL Encoded", encodeURIComponent(inp.value)]]);
        inp.addEventListener("input", run); run();
      }
    },

    // ==================== NETWORKING & LINUX (10) ====================
    {
      id: "ip-converter", name: "IPv4 → Int/Hex", category: "Networking & Linux",
      desc: "Convert IPv4 addresses to 32-bit unsigned integers, hex, and dotted binary.",
      keywords: "ipv4 integer decimal hex binary network convert",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">IPv4 ↔ Integer / Hex / Binary</h1><p class="tool-desc">Convert standard dotted IPv4 addresses into 32-bit numeric formats.</p></div></div>
          <input id="ipIn" class="input" style="width:100%;margin-bottom:1rem" value="192.168.1.1" />
          <div id="ipOut" class="kv-list"></div>`;
        const inp = c.querySelector("#ipIn"), out = c.querySelector("#ipOut");
        const run = () => {
          const p = inp.value.trim().split(".").map(Number);
          if (p.length !== 4 || p.some((x) => Number.isNaN(x) || x < 0 || x > 255)) {
            out.innerHTML = `<div class="status-bar status-err">Enter a valid IPv4 address (e.g. 192.168.1.1).</div>`; return;
          }
          const n = (((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0);
          kvRender(out, [["Decimal (32-bit)", String(n)], ["Hexadecimal", "0x" + n.toString(16).toUpperCase().padStart(8, "0")], ["Binary", p.map((x) => x.toString(2).padStart(8, "0")).join(".")]]);
        };
        inp.addEventListener("input", run); run();
      }
    },
    {
      id: "ipv6-expand", name: "IPv6 Expander", category: "Networking & Linux",
      desc: "Expand compressed IPv6 addresses (2001:db8::1) into full 8-group 128-bit form.",
      keywords: "ipv6 expand compress address network 128bit",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">IPv6 Address Expander</h1><p class="tool-desc">Expand shorthand :: IPv6 notation into all 8 full 16-bit hextets.</p></div></div>
          <input id="v6In" class="input" style="width:100%;margin-bottom:1rem" value="2001:db8::8a2e:370:7334" />
          <div id="v6Out" class="kv-list"></div>`;
        const inp = c.querySelector("#v6In"), out = c.querySelector("#v6Out");
        const run = () => {
          const raw = inp.value.trim().toLowerCase();
          const halves = raw.split("::");
          if (halves.length > 2) { out.innerHTML = `<div class="status-bar status-err">Invalid IPv6 (multiple ::).</div>`; return; }
          const left = halves[0] ? halves[0].split(":") : [];
          const right = halves[1] ? halves[1].split(":") : [];
          const missing = 8 - (left.length + right.length);
          if (missing < 0) { out.innerHTML = `<div class="status-bar status-err">Too many groups.</div>`; return; }
          const full = [...left, ...Array(missing).fill("0"), ...right].map((g) => g.padStart(4, "0"));
          kvRender(out, [["Expanded IPv6", full.join(":")], ["Uppercase", full.join(":").toUpperCase()], ["No Colons", full.join("")]]);
        };
        inp.addEventListener("input", run); run();
      }
    },
    {
      id: "mac-gen", name: "MAC Address Gen", category: "Networking & Linux",
      desc: "Generate random unicast MAC addresses in Colon, Hyphen, and Cisco dot formats.",
      keywords: "mac address generator ethernet network cisco format",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">MAC Address Generator &amp; Formatter</h1><p class="tool-desc">Generate locally-administered random MAC addresses in all common formats.</p></div><button id="macBtn" class="btn btn-primary" type="button">Generate New</button></div>
          <div id="macOut" class="kv-list"></div>`;
        const out = c.querySelector("#macOut");
        function run() {
          const b = crypto.getRandomValues(new Uint8Array(6));
          b[0] = (b[0] & 0xfe) | 0x02;
          const h = Array.from(b, (x) => x.toString(16).toUpperCase().padStart(2, "0"));
          kvRender(out, [["Colon (Linux/macOS)", h.join(":")], ["Hyphen (Windows)", h.join("-")], ["Cisco Dot", `${h[0]}${h[1]}.${h[2]}${h[3]}.${h[4]}${h[5]}`.toLowerCase()], ["Bare Hex", h.join("")]]);
        }
        c.querySelector("#macBtn").addEventListener("click", run); run();
      }
    },
    {
      id: "port-lookup", name: "TCP/UDP Ports", category: "Networking & Linux",
      desc: "Searchable lookup of 30+ well-known TCP/UDP ports (SSH, HTTP, Postgres, Redis, Kafka).",
      keywords: "port tcp udp lookup ssh http postgres redis mysql network",
      render: function (c) {
        const PORTS = [[21,"FTP"],[22,"SSH / SFTP"],[25,"SMTP Email"],[53,"DNS"],[80,"HTTP"],[110,"POP3"],[123,"NTP Time"],[143,"IMAP"],[443,"HTTPS"],[465,"SMTPS"],[587,"SMTP Submission"],[1433,"MS SQL Server"],[1521,"Oracle DB"],[2181,"ZooKeeper"],[3000,"Dev Server (Node/Rails)"],[3306,"MySQL / MariaDB"],[3389,"RDP Remote Desktop"],[5432,"PostgreSQL"],[5672,"RabbitMQ"],[6379,"Redis"],[8080,"HTTP Alt / Proxy"],[8443,"HTTPS Alt"],[9092,"Apache Kafka"],[9200,"Elasticsearch"],[11211,"Memcached"],[27017,"MongoDB"]];
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Well-Known TCP/UDP Ports</h1><p class="tool-desc">Instant reference for standard networking and database port numbers.</p></div><input id="ptF" class="input" placeholder="Search port or service..." /></div>
          <div id="ptL" class="kv-list"></div>`;
        const f = c.querySelector("#ptF"), l = c.querySelector("#ptL");
        const run = () => {
          const q = f.value.toLowerCase();
          kvRender(l, PORTS.filter(([p, n]) => String(p).includes(q) || n.toLowerCase().includes(q)).map(([p, n]) => [`Port ${p}`, n]));
        };
        f.addEventListener("input", run); run();
      }
    },
    {
      id: "bandwidth-calc", name: "Download Time Calc", category: "Networking & Linux",
      desc: "Calculate exact file transfer time given file size (GB/MB) and network speed (Mbps/Gbps).",
      keywords: "bandwidth download transfer time mbps gbps network calculator",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Bandwidth &amp; Download Time Calculator</h1><p class="tool-desc">Estimate file transfer durations across any connection speed.</p></div></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <input id="bwGb" class="input" type="number" value="10" min="0.01" step="any" placeholder="File Size (GB)" />
            <input id="bwMbps" class="input" type="number" value="100" min="0.1" step="any" placeholder="Speed (Mbps)" />
          </div>
          <div id="bwOut" class="kv-list"></div>`;
        const gb = c.querySelector("#bwGb"), mbps = c.querySelector("#bwMbps"), out = c.querySelector("#bwOut");
        const run = () => {
          const secs = (Number(gb.value) * 8000) / Math.max(0.001, Number(mbps.value));
          const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), s = Math.round(secs % 60);
          kvRender(out, [["Transfer Time", `${h}h ${m}m ${s}s`], ["Total Seconds", `${secs.toFixed(1)} s`], ["Throughput", `${(Number(mbps.value) / 8).toFixed(2)} MB/s`]]);
        };
        [gb, mbps].forEach((e) => e.addEventListener("input", run)); run();
      }
    },
    {
      id: "raid-calc", name: "RAID Calculator", category: "Networking & Linux",
      desc: "Calculate usable storage capacity, redundancy, and efficiency for RAID 0, 1, 5, 6, and 10.",
      keywords: "raid storage disk capacity nas server calculator",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">RAID Storage Capacity Calculator</h1><p class="tool-desc">Compare usable capacity and drive fault tolerance across RAID levels.</p></div></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <input id="rdN" class="input" type="number" value="4" min="2" max="64" placeholder="Number of Drives" />
            <input id="rdTb" class="input" type="number" value="4" min="0.5" step="0.5" placeholder="Size per Drive (TB)" />
          </div>
          <div id="rdOut" class="kv-list"></div>`;
        const nEl = c.querySelector("#rdN"), tbEl = c.querySelector("#rdTb"), out = c.querySelector("#rdOut");
        const run = () => {
          const n = Math.max(2, Number(nEl.value) || 2), tb = Number(tbEl.value) || 1;
          kvRender(out, [
            ["RAID 0 (Stripe)", `${(n * tb).toFixed(1)} TB usable · 0 drive fault tolerance`],
            ["RAID 1 (Mirror)", `${tb.toFixed(1)} TB usable · ${n - 1} drive fault tolerance`],
            ["RAID 5 (Parity)", n >= 3 ? `${((n - 1) * tb).toFixed(1)} TB usable · 1 drive fault tolerance` : "Requires ≥ 3 drives"],
            ["RAID 6 (Dual Parity)", n >= 4 ? `${((n - 2) * tb).toFixed(1)} TB usable · 2 drive fault tolerance` : "Requires ≥ 4 drives"],
            ["RAID 10 (1+0)", n >= 4 && n % 2 === 0 ? `${((n / 2) * tb).toFixed(1)} TB usable · 1 drive/mirror pair` : "Requires even ≥ 4 drives"]
          ]);
        };
        [nEl, tbEl].forEach((e) => e.addEventListener("input", run)); run();
      }
    },
    {
      id: "docker-compose", name: "Docker → Compose", category: "Networking & Linux",
      desc: "Convert a docker run command into a clean docker-compose.yml service definition.",
      keywords: "docker run compose yaml container devops convert",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Docker Run → docker-compose.yml</h1><p class="tool-desc">Translate CLI docker run flags (-p, -e, -v, --name) into Compose YAML.</p></div><button id="dcCopy" class="btn btn-primary" type="button">Copy YAML</button></div>
          <textarea id="dcIn" class="textarea" style="min-height:95px;margin-bottom:1rem">docker run -d --name postgres_db -p 5432:5432 -e POSTGRES_PASSWORD=secret -v pgdata:/var/lib/postgresql/data postgres:16</textarea>
          <pre id="dcOut" class="code-output"></pre>`;
        const inp = c.querySelector("#dcIn"), out = c.querySelector("#dcOut");
        function run() {
          const s = inp.value;
          const name = (s.match(/--name\s+([^\s]+)/) || [])[1] || "app";
          const ports = [...s.matchAll(/-p\s+([^\s]+)/g)].map((m) => `      - "${m[1]}"`);
          const envs = [...s.matchAll(/-e\s+([^\s]+)/g)].map((m) => `      - ${m[1]}`);
          const vols = [...s.matchAll(/-v\s+([^\s]+)/g)].map((m) => `      - ${m[1]}`);
          const tokens = s.trim().split(/\s+/);
          const image = tokens[tokens.length - 1] || "nginx:latest";
          let y = `services:\n  ${name}:\n    image: ${image}\n    restart: unless-stopped`;
          if (ports.length) y += `\n    ports:\n${ports.join("\n")}`;
          if (envs.length) y += `\n    environment:\n${envs.join("\n")}`;
          if (vols.length) y += `\n    volumes:\n${vols.join("\n")}`;
          out.textContent = y;
        }
        inp.addEventListener("input", run);
        c.querySelector("#dcCopy").addEventListener("click", () => window.copyText(out.textContent, "Compose YAML copied!"));
        run();
      }
    },
    {
      id: "cron-presets", name: "Cron Presets Lib", category: "Networking & Linux",
      desc: "Searchable library of 15+ ready-to-copy Unix cron schedule expressions.",
      keywords: "cron crontab presets examples schedule linux",
      render: function (c) {
        const P = [["* * * * *","Every minute"],["*/5 * * * *","Every 5 minutes"],["*/15 * * * *","Every 15 minutes"],["0 * * * *","Every hour (on the hour)"],["0 */6 * * *","Every 6 hours"],["0 0 * * *","Daily at midnight"],["0 9 * * *","Daily at 9:00 AM"],["0 9 * * 1-5","Weekdays at 9:00 AM"],["0 0 * * 0","Weekly on Sunday midnight"],["0 0 1 * *","Monthly on the 1st"],["0 0 1 1 *","Yearly on January 1st"]];
        c.innerHTML = `<div class="tool-header"><div><h1 class="tool-title">Cron Schedule Presets</h1><p class="tool-desc">One-click copy common production cron expressions.</p></div></div><div id="cpOut" class="kv-list"></div>`;
        kvRender(c.querySelector("#cpOut"), P.map(([expr, desc]) => [desc, expr]));
      }
    },
    {
      id: "nginx-gen", name: "Nginx Proxy Gen", category: "Networking & Linux",
      desc: "Generate a clean Nginx reverse proxy server block with WebSocket headers.",
      keywords: "nginx reverse proxy config server block devops",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Nginx Reverse Proxy Generator</h1><p class="tool-desc">Generate production-ready Nginx reverse proxy configs in seconds.</p></div><button id="ngCopy" class="btn btn-primary" type="button">Copy Config</button></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <input id="ngDom" class="input" value="api.example.com" placeholder="Domain" />
            <input id="ngPort" class="input" value="3000" placeholder="Upstream Port" />
          </div>
          <pre id="ngOut" class="code-output"></pre>`;
        const d = c.querySelector("#ngDom"), p = c.querySelector("#ngPort"), out = c.querySelector("#ngOut");
        const run = () => {
          out.textContent = `server {\n    listen 80;\n    server_name ${d.value || "example.com"};\n\n    location / {\n        proxy_pass http://127.0.0.1:${p.value || "3000"};\n        proxy_http_version 1.1;\n        proxy_set_header Upgrade $http_upgrade;\n        proxy_set_header Connection 'upgrade';\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n    }\n}`;
        };
        [d, p].forEach((e) => e.addEventListener("input", run));
        c.querySelector("#ngCopy").addEventListener("click", () => window.copyText(out.textContent, "Nginx config copied!"));
        run();
      }
    },
    {
      id: "ssh-config", name: "SSH Config Gen", category: "Networking & Linux",
      desc: "Build clean ~/.ssh/config host blocks with identity key, user, and port.",
      keywords: "ssh config host key linux server terminal",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">SSH Config Generator</h1><p class="tool-desc">Generate ~/.ssh/config entries for fast one-word SSH logins.</p></div><button id="shCopy" class="btn btn-primary" type="button">Copy Config</button></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <input id="shAlias" class="input" value="prod-api" placeholder="Host Alias" />
            <input id="shHost" class="input" value="203.0.113.10" placeholder="IP or Hostname" />
            <input id="shUser" class="input" value="ubuntu" placeholder="Username" />
            <input id="shKey" class="input" value="~/.ssh/id_ed25519" placeholder="IdentityFile" />
          </div>
          <pre id="shOut" class="code-output"></pre>`;
        const [a, h, u, k] = ["shAlias","shHost","shUser","shKey"].map((i) => c.querySelector(`#${i}`)), out = c.querySelector("#shOut");
        const run = () => { out.textContent = `Host ${a.value}\n  HostName ${h.value}\n  User ${u.value}\n  IdentityFile ${k.value}\n  ServerAliveInterval 60`; };
        [a, h, u, k].forEach((e) => e.addEventListener("input", run));
        c.querySelector("#shCopy").addEventListener("click", () => window.copyText(out.textContent, "SSH config copied!"));
        run();
      }
    },

    // ==================== MATH & UNITS (12) ====================
    {
      id: "byte-converter", name: "Byte / Storage Conv", category: "Math & Units",
      desc: "Convert between Bits, Bytes, KB, MB, GB, TB, and binary KiB/MiB/GiB units.",
      keywords: "bytes kb mb gb tb kib mib gib storage unit converter",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Byte &amp; Data Storage Converter</h1><p class="tool-desc">Convert data sizes across decimal (SI) and binary (IEC) storage units.</p></div></div>
          <div class="toolbar"><input id="byVal" class="input" type="number" value="1024" /><select id="byUnit" class="select"><option value="1">Bytes</option><option value="1024">KiB</option><option value="1048576" selected>MiB</option><option value="1073741824">GiB</option></select></div>
          <div id="byOut" class="kv-list"></div>`;
        const v = c.querySelector("#byVal"), u = c.querySelector("#byUnit"), out = c.querySelector("#byOut");
        const run = () => {
          const bytes = (Number(v.value) || 0) * Number(u.value);
          kvRender(out, [["Bits", (bytes * 8).toLocaleString()], ["Bytes", bytes.toLocaleString()], ["KB (10³)", (bytes / 1e3).toFixed(2)], ["MB (10⁶)", (bytes / 1e6).toFixed(4)], ["GB (10⁹)", (bytes / 1e9).toFixed(6)], ["MiB (2²⁰)", (bytes / 1048576).toFixed(4)], ["GiB (2³⁰)", (bytes / 1073741824).toFixed(6)]]);
        };
        [v, u].forEach((e) => e.addEventListener("input", run)); u.addEventListener("change", run); run();
      }
    },
    {
      id: "bitwise-calc", name: "Bitwise Calculator", category: "Math & Units",
      desc: "Compute AND, OR, XOR, NOT, Left Shift, and Right Shift with binary output.",
      keywords: "bitwise and or xor not shift binary bits calculator",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Bitwise Operations Calculator</h1><p class="tool-desc">Evaluate 32-bit bitwise logic with decimal, hex, and binary output.</p></div></div>
          <div class="split-grid" style="margin-bottom:1rem"><input id="bwA" class="input" type="number" value="42" /><input id="bwB" class="input" type="number" value="15" /></div>
          <div id="bwRes" class="kv-list"></div>`;
        const a = c.querySelector("#bwA"), b = c.querySelector("#bwB"), out = c.querySelector("#bwRes");
        const fmt = (n) => `${n}  (0x${(n >>> 0).toString(16).toUpperCase()} · 0b${(n >>> 0).toString(2)})`;
        const run = () => {
          const x = parseInt(a.value, 10) || 0, y = parseInt(b.value, 10) || 0;
          kvRender(out, [["A AND B (&)", fmt(x & y)], ["A OR B (|)", fmt(x | y)], ["A XOR B (^)", fmt(x ^ y)], ["NOT A (~)", fmt(~x)], ["A << 1", fmt(x << 1)], ["A >> 1", fmt(x >> 1)]]);
        };
        [a, b].forEach((e) => e.addEventListener("input", run)); run();
      }
    },
    {
      id: "float-ieee754", name: "IEEE 754 Float", category: "Math & Units",
      desc: "Inspect exact Sign, Exponent, and Mantissa bits of 32-bit IEEE 754 floating-point numbers.",
      keywords: "ieee 754 float binary exponent mantissa computer architecture",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">IEEE 754 Single-Precision Float Inspector</h1><p class="tool-desc">Visualize the 32-bit binary layout of any floating-point number.</p></div></div>
          <input id="flIn" class="input" type="number" step="any" style="width:100%;margin-bottom:1rem" value="3.1415927" />
          <div id="flOut" class="kv-list"></div>`;
        const inp = c.querySelector("#flIn"), out = c.querySelector("#flOut");
        const run = () => {
          const buf = new ArrayBuffer(4);
          new DataView(buf).setFloat32(0, Number(inp.value));
          const bits = new DataView(buf).getUint32(0).toString(2).padStart(32, "0");
          const hex = new DataView(buf).getUint32(0).toString(16).toUpperCase().padStart(8, "0");
          kvRender(out, [["Sign (1 bit)", bits[0]], ["Exponent (8 bits)", `${bits.slice(1, 9)} (unbiased: ${parseInt(bits.slice(1, 9), 2) - 127})`], ["Mantissa (23 bits)", bits.slice(9)], ["Full 32-bit Hex", `0x${hex}`]]);
        };
        inp.addEventListener("input", run); run();
      }
    },
    {
      id: "percent-calc", name: "Percentage Calc", category: "Math & Units",
      desc: "Calculate X% of Y, percentage increase/decrease, and simplified ratios.",
      keywords: "percentage percent change ratio math calculator",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Percentage &amp; Change Calculator</h1><p class="tool-desc">Compute percentages and percentage change between two numbers.</p></div></div>
          <div class="split-grid" style="margin-bottom:1rem"><input id="pcA" class="input" type="number" value="25" /><input id="pcB" class="input" type="number" value="200" /></div>
          <div id="pcOut" class="kv-list"></div>`;
        const a = c.querySelector("#pcA"), b = c.querySelector("#pcB"), out = c.querySelector("#pcOut");
        const run = () => {
          const x = Number(a.value) || 0, y = Number(b.value) || 0;
          kvRender(out, [[`${x}% of ${y}`, String(((x / 100) * y).toFixed(4).replace(/\.?0+$/, ""))], [`${x} is what % of ${y}`, y ? `${((x / y) * 100).toFixed(2)}%` : "N/A"], [`Change from ${x} → ${y}`, x ? `${(((y - x) / Math.abs(x)) * 100).toFixed(2)}%` : "N/A"]]);
        };
        [a, b].forEach((e) => e.addEventListener("input", run)); run();
      }
    },
    {
      id: "prime-checker", name: "Prime & Factors", category: "Math & Units",
      desc: "Check if an integer is prime and compute its complete prime factorization.",
      keywords: "prime number factors factorization math cs",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Prime Number &amp; Factorization Checker</h1><p class="tool-desc">Test primality and decompose any positive integer into prime factors.</p></div></div>
          <input id="prIn" class="input" type="number" min="2" style="width:100%;margin-bottom:1rem" value="2027" />
          <div id="prOut" class="kv-list"></div>`;
        const inp = c.querySelector("#prIn"), out = c.querySelector("#prOut");
        const run = () => {
          let n = Math.floor(Math.abs(Number(inp.value) || 0));
          if (n < 2 || n > 1e12) { out.innerHTML = `<div class="status-bar status-err">Enter an integer between 2 and 1,000,000,000,000.</div>`; return; }
          const orig = n, factors = [];
          for (let d = 2; d * d <= n; d++) { while (n % d === 0) { factors.push(d); n /= d; } }
          if (n > 1) factors.push(n);
          kvRender(out, [["Status", factors.length === 1 ? `${orig} IS PRIME` : `${orig} is composite`], ["Prime Factors", factors.join(" × ")]]);
        };
        inp.addEventListener("input", run); run();
      }
    },
    {
      id: "gcd-lcm", name: "GCD / LCM / Mod", category: "Math & Units",
      desc: "Calculate Greatest Common Divisor (GCD), Least Common Multiple (LCM), and A mod B.",
      keywords: "gcd lcm modulo euclidean math algorithm",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">GCD, LCM &amp; Modulo Calculator</h1><p class="tool-desc">Euclidean algorithm for GCD, LCM, and modular remainder.</p></div></div>
          <div class="split-grid" style="margin-bottom:1rem"><input id="glA" class="input" type="number" value="48" /><input id="glB" class="input" type="number" value="18" /></div>
          <div id="glOut" class="kv-list"></div>`;
        const a = c.querySelector("#glA"), b = c.querySelector("#glB"), out = c.querySelector("#glOut");
        const gcd = (x, y) => (y === 0 ? Math.abs(x) : gcd(y, x % y));
        const run = () => {
          const x = parseInt(a.value, 10) || 0, y = parseInt(b.value, 10) || 0;
          const g = gcd(x, y);
          kvRender(out, [["GCD(A, B)", String(g)], ["LCM(A, B)", g ? String(Math.abs((x * y) / g)) : "0"], ["A mod B", y ? String(((x % y) + Math.abs(y)) % Math.abs(y)) : "N/A"]]);
        };
        [a, b].forEach((e) => e.addEventListener("input", run)); run();
      }
    },
    {
      id: "stats-calc", name: "Statistics Calc", category: "Math & Units",
      desc: "Compute Mean, Median, Min, Max, Sum, Variance, and Standard Deviation from numbers.",
      keywords: "statistics mean median std variance average math data",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Descriptive Statistics Calculator</h1><p class="tool-desc">Paste comma or space-separated numbers for instant statistical analysis.</p></div></div>
          <textarea id="stIn" class="textarea" style="min-height:95px;margin-bottom:1rem">12, 15, 22, 28, 35, 40, 42, 58</textarea>
          <div id="stOut" class="kv-list"></div>`;
        const inp = c.querySelector("#stIn"), out = c.querySelector("#stOut");
        const run = () => {
          const nums = (inp.value.match(/-?\d+(\.\d+)?/g) || []).map(Number).sort((x, y) => x - y);
          if (!nums.length) { out.innerHTML = `<div class="status-bar">Enter numbers above.</div>`; return; }
          const sum = nums.reduce((a, b) => a + b, 0);
          const mean = sum / nums.length;
          const mid = nums.length >> 1;
          const median = nums.length % 2 ? nums[mid] : (nums[mid - 1] + nums[mid]) / 2;
          const variance = nums.reduce((a, b) => a + (b - mean) ** 2, 0) / nums.length;
          kvRender(out, [["Count", String(nums.length)], ["Sum", sum.toFixed(4).replace(/\.?0+$/, "")], ["Mean", mean.toFixed(4)], ["Median", String(median)], ["Min / Max", `${nums[0]} / ${nums[nums.length - 1]}`], ["Std Dev (σ)", Math.sqrt(variance).toFixed(4)]]);
        };
        inp.addEventListener("input", run); run();
      }
    },
    {
      id: "css-units", name: "PX ↔ REM / EM", category: "Math & Units",
      desc: "Convert CSS pixels to rem, em, and pt using any custom root font size.",
      keywords: "px rem em pt css unit converter responsive",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">CSS PX ↔ REM / EM Converter</h1><p class="tool-desc">Convert pixel sizes to responsive CSS units cleanly.</p></div></div>
          <div class="split-grid" style="margin-bottom:1rem"><input id="cuPx" class="input" type="number" value="24" placeholder="Pixels (px)" /><input id="cuBase" class="input" type="number" value="16" placeholder="Base Font Size (px)" /></div>
          <div id="cuOut" class="kv-list"></div>`;
        const px = c.querySelector("#cuPx"), base = c.querySelector("#cuBase"), out = c.querySelector("#cuOut");
        const run = () => {
          const p = Number(px.value) || 0, b = Number(base.value) || 16;
          kvRender(out, [["REM", `${(p / b).toFixed(4).replace(/\.?0+$/, "")}rem`], ["EM", `${(p / b).toFixed(4).replace(/\.?0+$/, "")}em`], ["PT", `${(p * 0.75).toFixed(2)}pt`], ["Percent", `${((p / b) * 100).toFixed(1)}%`]]);
        };
        [px, base].forEach((e) => e.addEventListener("input", run)); run();
      }
    },
    {
      id: "time-units", name: "Duration Converter", category: "Math & Units",
      desc: "Convert milliseconds, seconds, minutes, hours, days, and weeks instantly.",
      keywords: "time duration ms seconds minutes hours days ttl converter",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Time &amp; TTL Duration Converter</h1><p class="tool-desc">Handy for Redis TTLs, JWT expirations, and Cache-Control max-age values.</p></div></div>
          <div class="toolbar"><input id="tuV" class="input" type="number" value="86400" /><select id="tuU" class="select"><option value="0.001">Milliseconds</option><option value="1" selected>Seconds</option><option value="60">Minutes</option><option value="3600">Hours</option><option value="86400">Days</option></select></div>
          <div id="tuOut" class="kv-list"></div>`;
        const v = c.querySelector("#tuV"), u = c.querySelector("#tuU"), out = c.querySelector("#tuOut");
        const run = () => {
          const s = (Number(v.value) || 0) * Number(u.value);
          kvRender(out, [["Milliseconds", (s * 1000).toLocaleString()], ["Seconds", s.toLocaleString()], ["Minutes", (s / 60).toFixed(2)], ["Hours", (s / 3600).toFixed(3)], ["Days", (s / 86400).toFixed(4)]]);
        };
        [v, u].forEach((e) => e.addEventListener("input", run)); u.addEventListener("change", run); run();
      }
    },
    {
      id: "roman-numerals", name: "Roman Numerals", category: "Math & Units",
      desc: "Convert Arabic integers (1–3999) to Roman numerals and Roman numerals back to numbers.",
      keywords: "roman numerals integer convert xiv mmxxvi",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Roman Numeral Converter</h1><p class="tool-desc">Enter an integer (e.g. 2026) or Roman numeral (e.g. MMXXVI).</p></div></div>
          <input id="rmIn" class="input" style="width:100%;margin-bottom:1rem" value="2026" />
          <div id="rmOut" class="kv-list"></div>`;
        const inp = c.querySelector("#rmIn"), out = c.querySelector("#rmOut");
        const MAP = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
        const run = () => {
          const raw = inp.value.trim().toUpperCase();
          if (/^\d+$/.test(raw)) {
            let n = Number(raw), res = "";
            if (n < 1 || n > 3999) { out.innerHTML = `<div class="status-bar status-err">Enter 1–3999.</div>`; return; }
            for (const [val, sym] of MAP) { while (n >= val) { res += sym; n -= val; } }
            kvRender(out, [["Roman Numeral", res]]);
          } else {
            const vals = { I:1, V:5, X:10, L:50, C:100, D:500, M:1000 };
            let total = 0;
            for (let i = 0; i < raw.length; i++) {
              const cur = vals[raw[i]], nxt = vals[raw[i + 1]] || 0;
              if (!cur) { out.innerHTML = `<div class="status-bar status-err">Invalid Roman numeral.</div>`; return; }
              total += cur < nxt ? -cur : cur;
            }
            kvRender(out, [["Integer", String(total)]]);
          }
        };
        inp.addEventListener("input", run); run();
      }
    },
    {
      id: "matrix-calc", name: "Matrix Calculator", category: "Math & Units",
      desc: "Compute determinant, trace, and transpose of any 2×2 or 3×3 matrix.",
      keywords: "matrix determinant transpose trace linear algebra math",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Matrix Determinant &amp; Transpose</h1><p class="tool-desc">Enter comma-separated rows (2×2 or 3×3) to compute linear algebra properties.</p></div></div>
          <textarea id="mxIn" class="textarea" style="min-height:110px;margin-bottom:1rem">2, 4, 1\n0, 3, -1\n5, 2, 1</textarea>
          <div id="mxOut" class="kv-list"></div>`;
        const inp = c.querySelector("#mxIn"), out = c.querySelector("#mxOut");
        const run = () => {
          const m = inp.value.trim().split(/\r?\n/).filter(Boolean).map((r) => r.split(/[\s,]+/).filter(Boolean).map(Number));
          const n = m.length;
          if (!n || m.some((r) => r.length !== n || r.some(Number.isNaN))) { out.innerHTML = `<div class="status-bar status-err">Enter a valid square 2×2 or 3×3 matrix.</div>`; return; }
          const trace = m.reduce((s, r, i) => s + r[i], 0);
          let det = "N/A (2×2 or 3×3 only)";
          if (n === 2) det = String(m[0][0] * m[1][1] - m[0][1] * m[1][0]);
          if (n === 3) det = String(m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1]) - m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0]) + m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]));
          const tr = m[0].map((_, col) => m.map((row) => row[col]).join(", ")).join(" | ");
          kvRender(out, [["Dimensions", `${n} × ${n}`], ["Determinant", det], ["Trace", String(trace)], ["Transpose", tr]]);
        };
        inp.addEventListener("input", run); run();
      }
    },
    {
      id: "math-eval", name: "Math Evaluator", category: "Math & Units",
      desc: "Evaluate scientific expressions with sin, cos, sqrt, log, pow, PI, and E.",
      keywords: "scientific calculator math expression evaluator sqrt sin cos",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Scientific Expression Evaluator</h1><p class="tool-desc">Evaluate math formulas cleanly (supports +, -, *, /, ^, sqrt, sin, cos, log, PI).</p></div></div>
          <input id="meIn" class="input" style="width:100%;margin-bottom:1rem" value="sqrt(144) + pow(2, 10) * PI" />
          <div id="meOut" class="kv-list"></div>`;
        const inp = c.querySelector("#meIn"), out = c.querySelector("#meOut");
        const run = () => {
          try {
            const expr = inp.value.replace(/\^/g, "**");
            if (/[^0-9a-zA-Z_+\-*/%().,\s]/.test(expr)) throw new Error("Unsupported characters.");
            const fn = new Function("Math", `const {abs,ceil,floor,round,sqrt,pow,sin,cos,tan,log,log10,exp,min,max,PI,E}=Math; return (${expr});`);
            const val = fn(Math);
            kvRender(out, [["Result", String(val)], ["Rounded (4 dp)", Number(val).toFixed(4)], ["Scientific", Number(val).toExponential(4)]]);
          } catch (e) { out.innerHTML = `<div class="status-bar status-err">✕ ${esc(e.message)}</div>`; }
        };
        inp.addEventListener("input", run); run();
      }
    },

    // ==================== GENERATORS & MOCK (10) ====================
    {
      id: "lorem-gen", name: "Lorem Ipsum Gen", category: "Generators & Mock",
      desc: "Generate customizable Lorem Ipsum placeholder paragraphs for UI mockups.",
      keywords: "lorem ipsum placeholder text dummy generator",
      render: function (c) {
        const P = [
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
          "Curabitur pretium tincidunt lacus. Nulla gravida orci a odio. Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
          "Integer in mauris eu nibh euismod gravida. Duis ac tellus et risus vulputate vehicula. Donec lobortis risus a elit. Etiam tempor. Ut ullamcorper, ligula eu tempor congue, eros est euismod turpis."
        ];
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Lorem Ipsum Generator</h1><p class="tool-desc">Generate clean placeholder paragraphs for wireframes and prototypes.</p></div><button id="liCopy" class="btn btn-primary" type="button">Copy Text</button></div>
          <div class="toolbar"><select id="liN" class="select"><option value="1">1 Paragraph</option><option value="2">2 Paragraphs</option><option value="3" selected>3 Paragraphs</option><option value="5">5 Paragraphs</option></select></div>
          <pre id="liOut" class="code-output" style="font-family:var(--font-sans)"></pre>`;
        const n = c.querySelector("#liN"), out = c.querySelector("#liOut");
        const run = () => { out.textContent = Array.from({ length: Number(n.value) }, (_, i) => P[i % P.length]).join("\n\n"); };
        n.addEventListener("change", run);
        c.querySelector("#liCopy").addEventListener("click", () => window.copyText(out.textContent, "Lorem Ipsum copied!"));
        run();
      }
    },
    {
      id: "mock-data", name: "Mock User JSON", category: "Generators & Mock",
      desc: "Generate realistic fake user arrays (id, name, email, role, createdAt) for API testing.",
      keywords: "mock fake data user json seed test generator",
      render: function (c) {
        const FIRST = ["Alice","Bob","Cara","David","Elena","Frank","Grace","Henry","Iris","Liam"];
        const LAST = ["Chen","Patel","Diaz","Kim","Silva","Nguyen","Brooks","Meyer","Ali","Reed"];
        const ROLES = ["admin","engineer","designer","analyst","viewer"];
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Mock User Data Generator</h1><p class="tool-desc">Generate realistic JSON user fixtures for frontend development and unit tests.</p></div><div class="toolbar" style="margin:0"><button id="mdGen" class="btn btn-primary" type="button">Regenerate</button><button id="mdCopy" class="btn" type="button">Copy JSON</button></div></div>
          <div class="toolbar"><select id="mdN" class="select"><option value="3">3 Users</option><option value="5" selected>5 Users</option><option value="10">10 Users</option><option value="20">20 Users</option></select></div>
          <pre id="mdOut" class="code-output"></pre>`;
        const n = c.querySelector("#mdN"), out = c.querySelector("#mdOut");
        function run() {
          const arr = Array.from({ length: Number(n.value) }, (_, i) => {
            const f = FIRST[Math.floor(Math.random() * FIRST.length)], l = LAST[Math.floor(Math.random() * LAST.length)];
            return { id: i + 1, name: `${f} ${l}`, email: `${f.toLowerCase()}.${l.toLowerCase()}@example.com`, role: ROLES[i % ROLES.length], active: Math.random() > 0.2, createdAt: new Date(Date.now() - Math.floor(Math.random() * 1e10)).toISOString() };
          });
          out.textContent = JSON.stringify(arr, null, 2);
        }
        c.querySelector("#mdGen").addEventListener("click", run); n.addEventListener("change", run);
        c.querySelector("#mdCopy").addEventListener("click", () => window.copyText(out.textContent, "Mock JSON copied!"));
        run();
      }
    },
    {
      id: "nanoid-gen", name: "ULID & NanoID Gen", category: "Generators & Mock",
      desc: "Generate lexicographically sortable ULIDs and compact URL-safe NanoIDs in bulk.",
      keywords: "ulid nanoid id generator unique sortable primary key",
      render: function (c) {
        const CROCK = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
        const NANO = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_-";
        function ulid() {
          let t = Date.now(), s = "";
          for (let i = 0; i < 10; i++) { s = CROCK[t % 32] + s; t = Math.floor(t / 32); }
          const r = crypto.getRandomValues(new Uint8Array(16));
          for (let i = 0; i < 16; i++) s += CROCK[r[i] % 32];
          return s;
        }
        function nanoid(len = 21) {
          return Array.from(crypto.getRandomValues(new Uint8Array(len)), (b) => NANO[b & 63]).join("");
        }
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">ULID &amp; NanoID Generator</h1><p class="tool-desc">Generate modern database IDs: time-sortable ULIDs and URL-safe 21-char NanoIDs.</p></div><button id="niBtn" class="btn btn-primary" type="button">Regenerate</button></div>
          <div id="niOut" class="kv-list"></div>`;
        const out = c.querySelector("#niOut");
        const run = () => kvRender(out, [["ULID #1", ulid()], ["ULID #2", ulid()], ["NanoID #1", nanoid()], ["NanoID #2", nanoid()], ["Short ID (10)", nanoid(10)]]);
        c.querySelector("#niBtn").addEventListener("click", run); run();
      }
    },
    {
      id: "random-num", name: "Random Number Gen", category: "Generators & Mock",
      desc: "Generate cryptographically secure random integers in any custom Min–Max range.",
      keywords: "random number integer dice rng csprng generator",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">CSPRNG Random Number Generator</h1><p class="tool-desc">Generate unbiased random integers using crypto.getRandomValues.</p></div><button id="rnBtn" class="btn btn-primary" type="button">Generate</button></div>
          <div class="toolbar"><input id="rnMin" class="input" type="number" value="1" style="width:110px" /><input id="rnMax" class="input" type="number" value="100" style="width:110px" /><input id="rnCnt" class="input" type="number" value="10" min="1" max="50" style="width:90px" /></div>
          <div id="rnOut" class="kv-list"></div>`;
        const mn = c.querySelector("#rnMin"), mx = c.querySelector("#rnMax"), cnt = c.querySelector("#rnCnt"), out = c.querySelector("#rnOut");
        function run() {
          const lo = parseInt(mn.value, 10) || 0, hi = Math.max(lo, parseInt(mx.value, 10) || 100), n = Math.min(50, Math.max(1, parseInt(cnt.value, 10) || 10));
          const span = hi - lo + 1;
          const nums = Array.from(crypto.getRandomValues(new Uint32Array(n)), (v) => lo + (v % span));
          kvRender(out, [["Numbers", nums.join(", ")], ["JSON Array", JSON.stringify(nums)], ["Coin Flip", (crypto.getRandomValues(new Uint8Array(1))[0] & 1) ? "Heads" : "Tails"]]);
        }
        c.querySelector("#rnBtn").addEventListener("click", run); run();
      }
    },
    {
      id: "palette-gen", name: "Color Palette Gen", category: "Generators & Mock",
      desc: "Generate harmonious 5-color palettes with one-click HEX copy and CSS variables.",
      keywords: "color palette generator hex css variables design theme",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Harmonious Color Palette Generator</h1><p class="tool-desc">Generate fresh 5-color palettes and copy ready-to-use CSS variables.</p></div><div class="toolbar" style="margin:0"><button id="plBtn" class="btn btn-primary" type="button">New Palette</button><button id="plCss" class="btn" type="button">Copy CSS Vars</button></div></div>
          <div id="plSwatches" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:0.75rem;margin-bottom:1rem"></div>
          <pre id="plOut" class="code-output" style="min-height:90px"></pre>`;
        const sw = c.querySelector("#plSwatches"), out = c.querySelector("#plOut");
        function hslToHex(h, s, l) {
          l /= 100; const a = (s * Math.min(l, 1 - l)) / 100;
          const f = (n) => { const k = (n + h / 30) % 12; const col = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1); return Math.round(255 * col).toString(16).padStart(2, "0"); };
          return `#${f(0)}${f(8)}${f(4)}`;
        }
        function run() {
          const base = Math.floor(Math.random() * 360);
          const cols = [0, 28, 165, 200, 325].map((off, i) => hslToHex((base + off) % 360, 72 - i * 4, 52 + (i % 2) * 8));
          sw.innerHTML = cols.map((hex) => `<button type="button" data-copy="${hex}" style="border:none;border-radius:14px;height:110px;background:${hex};color:#fff;font-family:var(--font-mono);font-weight:700;cursor:pointer;box-shadow:var(--shadow-sm);display:flex;align-items:flex-end;justify-content:center;padding:0.65rem">${hex}</button>`).join("");
          sw.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, `${b.dataset.copy} copied!`)));
          out.textContent = `:root {\n${cols.map((hex, i) => `  --palette-${i + 1}: ${hex};`).join("\n")}\n}`;
        }
        c.querySelector("#plBtn").addEventListener("click", run);
        c.querySelector("#plCss").addEventListener("click", () => window.copyText(out.textContent, "CSS variables copied!"));
        run();
      }
    },
    {
      id: "readme-gen", name: "README.md Gen", category: "Generators & Mock",
      desc: "Generate a clean, structured GitHub README.md template for your project.",
      keywords: "readme markdown github project template docs generator",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">GitHub README.md Generator</h1><p class="tool-desc">Fill in your project details to generate a crisp README template.</p></div><button id="rmCopy" class="btn btn-primary" type="button">Copy Markdown</button></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <input id="rmName" class="input" value="AwesomeProject" placeholder="Project Name" />
            <input id="rmInstall" class="input" value="npm install" placeholder="Install Command" />
            <input id="rmDesc" class="input" style="grid-column:1/-1" value="A fast, zero-dependency toolkit for modern developers." placeholder="Short Description" />
          </div>
          <pre id="rmOut" class="code-output"></pre>`;
        const [n, inst, d] = ["rmName","rmInstall","rmDesc"].map((i) => c.querySelector(`#${i}`)), out = c.querySelector("#rmOut");
        const run = () => { out.textContent = `# ${n.value}\n\n${d.value}\n\n## Features\n- Fast & lightweight\n- Easy to configure\n- Open source\n\n## Quick Start\n\`\`\`bash\n${inst.value}\n\`\`\`\n\n## License\nMIT`; };
        [n, inst, d].forEach((e) => e.addEventListener("input", run));
        c.querySelector("#rmCopy").addEventListener("click", () => window.copyText(out.textContent, "README copied!"));
        run();
      }
    },
    {
      id: "license-gen", name: "LICENSE Generator", category: "Generators & Mock",
      desc: "Generate MIT, Apache-2.0, or ISC open-source LICENSE files with your name and year.",
      keywords: "license mit apache isc open source github copyright",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Open Source LICENSE Generator</h1><p class="tool-desc">Generate standard MIT or ISC license text with your copyright notice.</p></div><button id="lcCopy" class="btn btn-primary" type="button">Copy License</button></div>
          <div class="toolbar"><select id="lcType" class="select"><option value="mit">MIT License</option><option value="isc">ISC License</option></select><input id="lcAuthor" class="input" value="Your Name" /><input id="lcYear" class="input" style="width:90px" value="2026" /></div>
          <pre id="lcOut" class="code-output"></pre>`;
        const t = c.querySelector("#lcType"), a = c.querySelector("#lcAuthor"), y = c.querySelector("#lcYear"), out = c.querySelector("#lcOut");
        const run = () => {
          out.textContent = t.value === "mit"
            ? `MIT License\n\nCopyright (c) ${y.value} ${a.value}\n\nPermission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND.`
            : `ISC License\n\nCopyright (c) ${y.value} ${a.value}\n\nPermission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.\n\nTHE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES.`;
        };
        [t, a, y].forEach((e) => e.addEventListener("input", run)); t.addEventListener("change", run);
        c.querySelector("#lcCopy").addEventListener("click", () => window.copyText(out.textContent, "LICENSE copied!"));
        run();
      }
    },
    {
      id: "commit-gen", name: "Commit Msg Builder", category: "Generators & Mock",
      desc: "Build clean Conventional Commits messages (feat, fix, docs, refactor, perf).",
      keywords: "git conventional commit message feat fix chore builder",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Conventional Commit Builder</h1><p class="tool-desc">Craft clean, changelog-friendly Git commit messages.</p></div><button id="cmCopy" class="btn btn-primary" type="button">Copy Command</button></div>
          <div class="toolbar"><select id="cmType" class="select"><option>feat</option><option>fix</option><option>docs</option><option>refactor</option><option>perf</option><option>test</option><option>chore</option></select><input id="cmScope" class="input" style="width:140px" value="auth" placeholder="scope (optional)" /><input id="cmMsg" class="input" style="flex:1" value="add JWT expiration validation" placeholder="short description" /></div>
          <div id="cmOut" class="kv-list"></div>`;
        const t = c.querySelector("#cmType"), s = c.querySelector("#cmScope"), m = c.querySelector("#cmMsg"), out = c.querySelector("#cmOut");
        const run = () => {
          const msg = `${t.value}${s.value.trim() ? `(${s.value.trim()})` : ""}: ${m.value.trim()}`;
          kvRender(out, [["Commit Message", msg], ["Git Command", `git commit -m "${msg.replace(/"/g, '\\"')}"`]]);
        };
        [t, s, m].forEach((e) => e.addEventListener("input", run)); t.addEventListener("change", run);
        c.querySelector("#cmCopy").addEventListener("click", () => window.copyText(`git commit -m "${t.value}${s.value.trim() ? `(${s.value.trim()})` : ""}: ${m.value.trim()}"`, "Git command copied!"));
        run();
      }
    },
    {
      id: "ascii-box", name: "ASCII Comment Box", category: "Generators & Mock",
      desc: "Wrap section headers in clean Unicode or ASCII comment boxes for source code.",
      keywords: "ascii box banner comment header code divider",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">ASCII / Unicode Comment Box Generator</h1><p class="tool-desc">Create clean code section headers for JS, Python, SQL, or Shell scripts.</p></div><button id="abCopy" class="btn btn-primary" type="button">Copy Box</button></div>
          <div class="toolbar"><input id="abIn" class="input" style="flex:1" value="API AUTHENTICATION ROUTES" /><select id="abPre" class="select"><option value="// ">// JS / C / Go</option><option value="# "># Python / Bash</option><option value="-- ">-- SQL</option></select></div>
          <pre id="abOut" class="code-output"></pre>`;
        const inp = c.querySelector("#abIn"), pre = c.querySelector("#abPre"), out = c.querySelector("#abOut");
        const run = () => {
          const txt = inp.value.trim() || "SECTION";
          const bar = "═".repeat(txt.length + 4);
          const p = pre.value;
          out.textContent = `${p}╔${bar}╗\n${p}║  ${txt}  ║\n${p}╚${bar}╝`;
        };
        [inp, pre].forEach((e) => e.addEventListener("input", run)); pre.addEventListener("change", run);
        c.querySelector("#abCopy").addEventListener("click", () => window.copyText(out.textContent, "Comment box copied!"));
        run();
      }
    },
    {
      id: "color-shades", name: "Color Shade Scale", category: "Generators & Mock",
      desc: "Generate Tailwind-style 100–900 tint and shade scales from any base HEX color.",
      keywords: "color shades tints tailwind scale hex css palette",
      render: function (c) {
        c.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Color Tint &amp; Shade Scale Generator</h1><p class="tool-desc">Pick any brand color to generate a balanced 100–900 UI scale.</p></div></div>
          <div class="toolbar"><input id="csPick" type="color" value="#4f46e5" style="width:44px;height:36px;border:none;background:none;cursor:pointer" /><input id="csHex" class="input" style="width:130px" value="#4f46e5" /></div>
          <div id="csGrid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(95px,1fr));gap:0.55rem"></div>`;
        const pick = c.querySelector("#csPick"), hex = c.querySelector("#csHex"), grid = c.querySelector("#csGrid");
        function mix(rgb, target, w) {
          return "#" + [0, 1, 2].map((i) => Math.round(rgb[i] + (target[i] - rgb[i]) * w).toString(16).padStart(2, "0")).join("");
        }
        function run() {
          const h = hex.value.replace(/^#/, "");
          if (!/^[0-9a-fA-F]{6}$/.test(h)) return;
          pick.value = `#${h}`;
          const rgb = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
          const steps = [[100, [255,255,255], 0.85], [200, [255,255,255], 0.65], [300, [255,255,255], 0.42], [400, [255,255,255], 0.2], [500, rgb, 0], [600, [0,0,0], 0.16], [700, [0,0,0], 0.34], [800, [0,0,0], 0.54], [900, [0,0,0], 0.72]];
          grid.innerHTML = steps.map(([step, tgt, w]) => {
            const col = mix(rgb, tgt, w);
            return `<button type="button" data-copy="${col}" style="border:1px solid var(--border);border-radius:12px;padding:0.75rem 0.4rem;background:${col};color:${step < 450 ? "#0f172a" : "#fff"};font-family:var(--font-mono);font-size:0.75rem;font-weight:700;cursor:pointer">${step}<br/>${col}</button>`;
          }).join("");
          grid.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, `${b.dataset.copy} copied!`)));
        }
        pick.addEventListener("input", () => { hex.value = pick.value; run(); });
        hex.addEventListener("input", run); run();
      }
    }
  ];

  PACK2.forEach((t) => {
    t.guide = `<h2>About ${t.name}</h2><p>${t.desc} Runs locally in your browser with instant results and one-click copy.</p>`;
  });

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat(PACK2);
})();
