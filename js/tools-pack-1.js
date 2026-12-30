/**
 * Syntraxel — Tool Pack 1 (42 Real Working Tools: Text & Strings, Data & JSON, Web & Code)
 */
(function () {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  // Reusable Transform Tool Builder (Input -> Live Output with Modes, Copy, Download, Clear)
  function makeTransformTool(cfg) {
    return function (container) {
      const modesHtml = cfg.modes
        ? `<select id="tMode" class="select">${cfg.modes.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select>`
        : "";
      const extraInputHtml = cfg.extraInput
        ? `<input id="tExtra" class="input" style="width:${cfg.extraInput.width || "170px"}" value="${esc(cfg.extraInput.value || "")}" placeholder="${esc(cfg.extraInput.placeholder || "")}" />`
        : "";
      const extraInput2Html = cfg.extraInput2
        ? `<input id="tExtra2" class="input" style="width:${cfg.extraInput2.width || "170px"}" value="${esc(cfg.extraInput2.value || "")}" placeholder="${esc(cfg.extraInput2.placeholder || "")}" />`
        : "";

      container.innerHTML = `
        <div class="tool-header">
          <div>
            <h1 class="tool-title">${esc(cfg.title)}</h1>
            <p class="tool-desc">${esc(cfg.desc)}</p>
          </div>
          <div class="toolbar" style="margin:0">
            ${modesHtml}${extraInputHtml}${extraInput2Html}
            ${cfg.swap ? `<button id="tSwap" class="btn" type="button">⇄ Swap</button>` : ""}
            <button id="tCopy" class="btn btn-primary" type="button">Copy</button>
            <button id="tClear" class="btn" type="button">Clear</button>
          </div>
        </div>
        <div class="split-grid">
          <div>
            <div class="field-label"><span>${esc(cfg.inLabel || "Input")}</span><span id="tInStat"></span></div>
            <textarea id="tIn" class="textarea" spellcheck="false" placeholder="${esc(cfg.placeholder || "Paste input here...")}"></textarea>
          </div>
          <div>
            <div class="field-label"><span>${esc(cfg.outLabel || "Output")}</span><span id="tOutStat"></span></div>
            <textarea id="tOut" class="textarea" spellcheck="false" readonly></textarea>
          </div>
        </div>
        <div id="tStatus" class="status-bar">Ready.</div>`;

      const inEl = container.querySelector("#tIn");
      const outEl = container.querySelector("#tOut");
      const modeEl = container.querySelector("#tMode");
      const ex1 = container.querySelector("#tExtra");
      const ex2 = container.querySelector("#tExtra2");
      const statusEl = container.querySelector("#tStatus");
      const inStat = container.querySelector("#tInStat");
      const outStat = container.querySelector("#tOutStat");

      function run() {
        const raw = inEl.value;
        inStat.textContent = `${raw.length} chars`;
        try {
          const res = cfg.fn(raw, modeEl ? modeEl.value : null, ex1 ? ex1.value : "", ex2 ? ex2.value : "");
          if (typeof res === "object" && res !== null && "output" in res) {
            outEl.value = res.output;
            statusEl.className = "status-bar status-ok";
            statusEl.textContent = res.status || "✓ Done";
          } else {
            outEl.value = String(res ?? "");
            statusEl.className = "status-bar status-ok";
            statusEl.textContent = "✓ Processed";
          }
          outStat.textContent = `${outEl.value.length} chars`;
        } catch (err) {
          outEl.value = "";
          outStat.textContent = "0 chars";
          statusEl.className = "status-bar status-err";
          statusEl.textContent = `✕ ${err.message}`;
        }
      }

      inEl.value = cfg.sample || "";
      run();
      [inEl, modeEl, ex1, ex2].filter(Boolean).forEach((el) => {
        el.addEventListener("input", run);
        el.addEventListener("change", run);
      });
      container.querySelector("#tCopy").addEventListener("click", () => window.copyText(outEl.value, "Output copied!"));
      container.querySelector("#tClear").addEventListener("click", () => { inEl.value = ""; run(); });
      container.querySelector("#tSwap")?.addEventListener("click", () => {
        const tmp = inEl.value; inEl.value = outEl.value; outEl.value = tmp; run();
      });
    };
  }

  // Reusable Key-Value Inspector Tool Builder
  function makeKvTool(cfg) {
    return function (container) {
      container.innerHTML = `
        <div class="tool-header">
          <div>
            <h1 class="tool-title">${esc(cfg.title)}</h1>
            <p class="tool-desc">${esc(cfg.desc)}</p>
          </div>
          <button id="kvSample" class="btn" type="button">Sample</button>
        </div>
        <div style="margin-bottom:1rem">
          <textarea id="kvIn" class="textarea" style="min-height:110px" spellcheck="false" placeholder="${esc(cfg.placeholder || "Enter text...")}"></textarea>
        </div>
        <div id="kvOut" class="kv-list"></div>`;

      const inEl = container.querySelector("#kvIn");
      const outEl = container.querySelector("#kvOut");

      function run() {
        try {
          const rows = cfg.fn(inEl.value);
          outEl.innerHTML = rows
            .map(
              ([k, v]) => `
            <div class="kv-row">
              <span class="kv-key">${esc(k)}</span>
              <span class="kv-val">${esc(v)}</span>
              <button class="btn btn-sm" data-copy="${esc(v)}" type="button">Copy</button>
            </div>`
            )
            .join("");
          outEl.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Copied!")));
        } catch (err) {
          outEl.innerHTML = `<div class="status-bar status-err">✕ ${esc(err.message)}</div>`;
        }
      }

      inEl.value = cfg.sample || "";
      run();
      inEl.addEventListener("input", run);
      container.querySelector("#kvSample").addEventListener("click", () => { inEl.value = cfg.sample || ""; run(); });
    };
  }

  // Helpers
  const MORSE = { A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."," ":"/" };
  const MORSE_REV = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
  const NATO = { A:"Alpha",B:"Bravo",C:"Charlie",D:"Delta",E:"Echo",F:"Foxtrot",G:"Golf",H:"Hotel",I:"India",J:"Juliett",K:"Kilo",L:"Lima",M:"Mike",N:"November",O:"Oscar",P:"Papa",Q:"Quebec",R:"Romeo",S:"Sierra",T:"Tango",U:"Uniform",V:"Victor",W:"Whiskey",X:"X-ray",Y:"Yankee",Z:"Zulu",0:"Zero",1:"One",2:"Two",3:"Three",4:"Four",5:"Five",6:"Six",7:"Seven",8:"Eight",9:"Nine" };

  function wordsOf(s) {
    return s.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/[_\-]+/g, " ").trim().split(/\s+/).filter(Boolean);
  }

  function sortObjDeep(val) {
    if (Array.isArray(val)) return val.map(sortObjDeep);
    if (val && typeof val === "object") {
      return Object.keys(val).sort().reduce((acc, k) => { acc[k] = sortObjDeep(val[k]); return acc; }, {});
    }
    return val;
  }

  function flattenObj(obj, prefix = "", out = {}) {
    if (obj === null || typeof obj !== "object") { out[prefix || "value"] = obj; return out; }
    if (Array.isArray(obj)) {
      obj.forEach((v, i) => flattenObj(v, prefix ? `${prefix}[${i}]` : `[${i}]`, out));
    } else {
      Object.entries(obj).forEach(([k, v]) => flattenObj(v, prefix ? `${prefix}.${k}` : k, out));
    }
    return out;
  }

  function jsonToYaml(val, indent = 0) {
    const pad = "  ".repeat(indent);
    if (val === null) return "null";
    if (typeof val !== "object") return typeof val === "string" && /[:#\n]/.test(val) ? JSON.stringify(val) : String(val);
    if (Array.isArray(val)) {
      if (!val.length) return "[]";
      return val.map((item) => (typeof item === "object" && item !== null ? `${pad}-\n${jsonToYaml(item, indent + 1)}` : `${pad}- ${jsonToYaml(item, 0)}`)).join("\n");
    }
    const entries = Object.entries(val);
    if (!entries.length) return "{}";
    return entries.map(([k, v]) => (typeof v === "object" && v !== null ? `${pad}${k}:\n${jsonToYaml(v, indent + 1)}` : `${pad}${k}: ${jsonToYaml(v, 0)}`)).join("\n");
  }

  function simpleYamlToJson(yaml) {
    const lines = yaml.split(/\r?\n/).filter((l) => l.trim() && !l.trim().startsWith("#"));
    const root = {};
    const stack = [{ indent: -1, obj: root }];
    for (const raw of lines) {
      const indent = raw.search(/\S/);
      const line = raw.trim();
      while (stack.length > 1 && indent <= stack[stack.length - 1].indent) stack.pop();
      const parent = stack[stack.length - 1].obj;
      if (line.startsWith("- ")) {
        const val = parseScalar(line.slice(2).trim());
        if (Array.isArray(parent)) parent.push(val);
        continue;
      }
      const idx = line.indexOf(":");
      if (idx === -1) continue;
      const key = line.slice(0, idx).trim();
      const rest = line.slice(idx + 1).trim();
      if (rest === "") {
        const nextLine = lines[lines.indexOf(raw) + 1] || "";
        const child = nextLine.trim().startsWith("- ") ? [] : {};
        parent[key] = child;
        stack.push({ indent, obj: child });
      } else {
        parent[key] = parseScalar(rest);
      }
    }
    return root;
  }

  function parseScalar(v) {
    if (v === "true") return true;
    if (v === "false") return false;
    if (v === "null") return null;
    if (/^-?\d+(\.\d+)?$/.test(v)) return Number(v);
    return v.replace(/^["']|["']$/g, "");
  }

  function inferSchema(val) {
    if (val === null) return { type: "null" };
    if (Array.isArray(val)) return { type: "array", items: val.length ? inferSchema(val[0]) : {} };
    if (typeof val === "object") {
      const properties = {};
      Object.entries(val).forEach(([k, v]) => (properties[k] = inferSchema(v)));
      return { type: "object", properties, required: Object.keys(val) };
    }
    return { type: typeof val === "number" && Number.isInteger(val) ? "integer" : typeof val };
  }

  function formatXml(xml, minify = false) {
    const cleaned = xml.replace(/>\s+</g, "><").trim();
    if (minify) return cleaned;
    let pad = 0;
    return cleaned
      .replace(/(>)(<)(\/*)/g, "$1\n$2$3")
      .split("\n")
      .map((line) => {
        if (/^<\/\w/.test(line)) pad = Math.max(0, pad - 1);
        const out = "  ".repeat(pad) + line;
        if (/^<\w[^>]*[^\/]>$/.test(line) && !/<\/\w+>$/.test(line)) pad++;
        return out;
      })
      .join("\n");
  }

  const PACK1 = [
    // ---- TEXT & STRINGS (16) ----
    {
      id: "case-converter", name: "Case Converter", category: "Text & Strings",
      desc: "Convert text between camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, and Title Case.",
      keywords: "case camel pascal snake kebab title uppercase lowercase string",
      render: makeKvTool({
        title: "Text Case Converter", desc: "Instantly convert any identifier or heading into all standard programming cases.",
        sample: "hello world developer toolkit",
        fn: (s) => {
          const w = wordsOf(s);
          const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1).toLowerCase();
          return [
            ["camelCase", w.map((x, i) => (i ? cap(x) : x.toLowerCase())).join("")],
            ["PascalCase", w.map(cap).join("")],
            ["snake_case", w.map((x) => x.toLowerCase()).join("_")],
            ["kebab-case", w.map((x) => x.toLowerCase()).join("-")],
            ["CONSTANT", w.map((x) => x.toUpperCase()).join("_")],
            ["Title Case", w.map(cap).join(" ")],
            ["UPPERCASE", s.toUpperCase()],
            ["lowercase", s.toLowerCase()]
          ];
        }
      })
    },
    {
      id: "word-counter", name: "Word Counter", category: "Text & Strings",
      desc: "Count words, characters, sentences, paragraphs, lines, and estimated reading time.",
      keywords: "word character count reading time length text stats",
      render: makeKvTool({
        title: "Word & Character Counter", desc: "Real-time text statistics for articles, tweets, meta descriptions, and code comments.",
        sample: "Syntraxel provides fast, local browser utilities for developers.\n\nEverything runs instantly with zero sign-up.",
        fn: (s) => {
          const words = s.trim() ? s.trim().split(/\s+/).length : 0;
          const sentences = s.trim() ? s.split(/[.!?]+/).filter((x) => x.trim()).length : 0;
          const paras = s.trim() ? s.split(/\n\s*\n/).filter((x) => x.trim()).length : 0;
          const lines = s ? s.split(/\r?\n/).length : 0;
          return [
            ["Words", String(words)],
            ["Characters", String(s.length)],
            ["No Spaces", String(s.replace(/\s/g, "").length)],
            ["Sentences", String(sentences)],
            ["Paragraphs", String(paras)],
            ["Lines", String(lines)],
            ["Read Time", `~${Math.max(1, Math.ceil(words / 220))} min`]
          ];
        }
      })
    },
    {
      id: "slug-generator", name: "Slug Generator", category: "Text & Strings",
      desc: "Generate clean, SEO-friendly URL slugs from article titles or product names.",
      keywords: "slug url seo permalink string sanitize",
      render: makeTransformTool({
        title: "URL Slug Generator", desc: "Convert headings or titles into lowercase, hyphenated URL slugs.",
        sample: "10 Best JavaScript & TypeScript Tricks in 2026!",
        modes: [["-", "Hyphen (-)"], ["_", "Underscore (_)"]],
        fn: (s, sep) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, sep).replace(new RegExp(`^${sep}+|${sep}+$`, "g"), "")
      })
    },
    {
      id: "dedupe-lines", name: "Remove Duplicates", category: "Text & Strings",
      desc: "Remove duplicate lines from lists, logs, or CSV exports while preserving order.",
      keywords: "dedupe unique duplicate lines filter list",
      render: makeTransformTool({
        title: "Remove Duplicate Lines", desc: "Keep only unique lines from any pasted list or log output.",
        sample: "apple\nbanana\napple\norange\nbanana\ngrape",
        modes: [["exact", "Case-Sensitive"], ["ci", "Case-Insensitive"]],
        fn: (s, mode) => {
          const lines = s.split(/\r?\n/);
          const seen = new Set(), out = [];
          for (const l of lines) {
            const k = mode === "ci" ? l.toLowerCase() : l;
            if (!seen.has(k)) { seen.add(k); out.push(l); }
          }
          return { output: out.join("\n"), status: `✓ Kept ${out.length} unique lines (removed ${lines.length - out.length})` };
        }
      })
    },
    {
      id: "sort-lines", name: "Sort Lines", category: "Text & Strings",
      desc: "Sort lines alphabetically (A→Z, Z→A), by length, reverse order, or random shuffle.",
      keywords: "sort lines alphabetical order reverse shuffle",
      render: makeTransformTool({
        title: "Sort Lines", desc: "Organize any multi-line list alphabetically, by length, or randomly.",
        sample: "Zebra\nApple\nMango\nKiwi\nBanana",
        modes: [["az", "A → Z"], ["za", "Z → A"], ["len", "Shortest → Longest"], ["rev", "Reverse"], ["shuf", "Shuffle"]],
        fn: (s, mode) => {
          const arr = s.split(/\r?\n/);
          if (mode === "az") arr.sort((a, b) => a.localeCompare(b));
          else if (mode === "za") arr.sort((a, b) => b.localeCompare(a));
          else if (mode === "len") arr.sort((a, b) => a.length - b.length);
          else if (mode === "rev") arr.reverse();
          else arr.sort(() => Math.random() - 0.5);
          return arr.join("\n");
        }
      })
    },
    {
      id: "find-replace", name: "Find & Replace", category: "Text & Strings",
      desc: "Search and replace text or regex patterns across multi-line documents.",
      keywords: "find replace substitute regex text",
      render: makeTransformTool({
        title: "Find & Replace", desc: "Replace all occurrences using plain text or regular expressions.",
        sample: "http://old.example.com/a\nhttp://old.example.com/b",
        modes: [["plain", "Plain Text"], ["regex", "Regex (g)"]],
        extraInput: { value: "http://old.example.com", placeholder: "Find..." },
        extraInput2: { value: "https://new.example.com", placeholder: "Replace with..." },
        fn: (s, mode, find, rep) => {
          if (!find) return s;
          if (mode === "regex") return s.replace(new RegExp(find, "g"), rep);
          return s.split(find).join(rep);
        }
      })
    },
    {
      id: "reverse-text", name: "Reverse Text", category: "Text & Strings",
      desc: "Reverse characters, reverse word order, or flip lines upside down.",
      keywords: "reverse flip mirror text string",
      render: makeTransformTool({
        title: "Reverse Text", desc: "Flip characters, words, or lines instantly.",
        sample: "Hello Developer World",
        modes: [["chars", "Reverse Characters"], ["words", "Reverse Words"], ["lines", "Reverse Lines"]],
        fn: (s, m) => m === "chars" ? [...s].reverse().join("") : m === "words" ? s.split(/\s+/).reverse().join(" ") : s.split(/\r?\n/).reverse().join("\n")
      })
    },
    {
      id: "line-affix", name: "Prefix / Suffix", category: "Text & Strings",
      desc: "Add custom prefix and suffix to every line (great for SQL IN lists or quotes).",
      keywords: "prefix suffix wrap quotes lines sql",
      render: makeTransformTool({
        title: "Line Prefix & Suffix Adder", desc: "Wrap every line with quotes, commas, or custom prefixes/suffixes.",
        sample: "user_101\nuser_102\nuser_103",
        extraInput: { value: "'", placeholder: "Prefix", width: "110px" },
        extraInput2: { value: "',", placeholder: "Suffix", width: "110px" },
        fn: (s, _, pre, suf) => s.split(/\r?\n/).map((l) => `${pre}${l}${suf}`).join("\n")
      })
    },
    {
      id: "clean-whitespace", name: "Whitespace Cleaner", category: "Text & Strings",
      desc: "Trim leading/trailing spaces, collapse repeated spaces, and strip blank lines.",
      keywords: "trim whitespace blank lines clean normalize",
      render: makeTransformTool({
        title: "Whitespace & Blank Line Cleaner", desc: "Clean up messy copied text and code snippets.",
        sample: "   Hello     world   \n\n\n   Clean    text   here   ",
        modes: [["all", "Trim + Remove Blank Lines"], ["collapse", "Collapse All Spaces to 1"], ["trim", "Trim Line Ends Only"]],
        fn: (s, m) => {
          if (m === "collapse") return s.replace(/\s+/g, " ").trim();
          if (m === "trim") return s.split(/\r?\n/).map((l) => l.trim()).join("\n");
          return s.split(/\r?\n/).map((l) => l.trim().replace(/[ \t]+/g, " ")).filter(Boolean).join("\n");
        }
      })
    },
    {
      id: "unicode-inspector", name: "Unicode Inspector", category: "Text & Strings",
      desc: "Inspect Unicode code points (U+XXXX), decimal codes, and UTF-8 hex bytes.",
      keywords: "unicode ascii utf8 codepoint char hex",
      render: makeTransformTool({
        title: "Unicode & UTF-8 Inspector", desc: "Reveal exact code points and UTF-8 bytes for every character.",
        sample: "Dev 🚀 €",
        fn: (s) => [...s].map((ch) => {
          const cp = ch.codePointAt(0);
          const utf8 = Array.from(new TextEncoder().encode(ch), (b) => b.toString(16).toUpperCase().padStart(2, "0")).join(" ");
          return `${JSON.stringify(ch).padEnd(6)}  U+${cp.toString(16).toUpperCase().padStart(4, "0")}  (dec ${cp})  UTF-8: [${utf8}]`;
        }).join("\n")
      })
    },
    {
      id: "text-binary", name: "Text ↔ Binary/Hex", category: "Text & Strings",
      desc: "Convert plain text into Binary (01001000) or Hex bytes and decode back.",
      keywords: "binary hex ascii text encode decode bits",
      render: makeTransformTool({
        title: "Text ↔ Binary & Hex Converter", desc: "Encode UTF-8 text into binary or hexadecimal bytes and decode back.",
        sample: "Hello",
        swap: true,
        modes: [["t2b", "Text → Binary"], ["b2t", "Binary → Text"], ["t2h", "Text → Hex"], ["h2t", "Hex → Text"]],
        fn: (s, m) => {
          if (m === "t2b") return Array.from(new TextEncoder().encode(s), (b) => b.toString(2).padStart(8, "0")).join(" ");
          if (m === "b2t") return new TextDecoder().decode(new Uint8Array(s.trim().split(/\s+/).map((b) => parseInt(b, 2))));
          if (m === "t2h") return Array.from(new TextEncoder().encode(s), (b) => b.toString(16).padStart(2, "0")).join(" ");
          return new TextDecoder().decode(new Uint8Array(s.trim().split(/\s+/).map((h) => parseInt(h, 16))));
        }
      })
    },
    {
      id: "morse-code", name: "Morse Translator", category: "Text & Strings",
      desc: "Translate English text into International Morse Code and decode back.",
      keywords: "morse code dots dashes translate sos",
      render: makeTransformTool({
        title: "Morse Code Translator", desc: "Convert between text and International Morse Code.",
        sample: "SOS DEVKIT",
        swap: true,
        modes: [["enc", "Text → Morse"], ["dec", "Morse → Text"]],
        fn: (s, m) => m === "enc"
          ? s.toUpperCase().split("").map((c) => MORSE[c] || "").filter(Boolean).join(" ")
          : s.trim().split(/\s+/).map((c) => MORSE_REV[c] || "").join("")
      })
    },
    {
      id: "nato-phonetic", name: "NATO Phonetic", category: "Text & Strings",
      desc: "Spell out serial numbers, IDs, or passwords using the NATO phonetic alphabet.",
      keywords: "nato phonetic alphabet alpha bravo charlie spell",
      render: makeTransformTool({
        title: "NATO Phonetic Alphabet", desc: "Convert codes, hostnames, or strings into clear spoken words.",
        sample: "DEV-404",
        fn: (s) => s.toUpperCase().split("").map((c) => NATO[c] || c).join(" · ")
      })
    },
    {
      id: "caesar-cipher", name: "ROT13 / Caesar", category: "Text & Strings",
      desc: "Encode or decode text using ROT13 or any custom Caesar cipher shift.",
      keywords: "rot13 caesar cipher shift encode decode",
      render: makeTransformTool({
        title: "ROT13 & Caesar Cipher", desc: "Classic letter substitution cipher with configurable shift.",
        sample: "Hello World!",
        extraInput: { value: "13", placeholder: "Shift (1-25)", width: "110px" },
        fn: (s, _, shiftStr) => {
          const sh = ((parseInt(shiftStr, 10) || 0) % 26 + 26) % 26;
          return s.replace(/[a-zA-Z]/g, (c) => {
            const base = c <= "Z" ? 65 : 97;
            return String.fromCharCode(((c.charCodeAt(0) - base + sh) % 26) + base);
          });
        }
      })
    },
    {
      id: "md-table", name: "Markdown Table", category: "Text & Strings",
      desc: "Convert CSV or tab-separated rows into a clean GitHub-flavored Markdown table.",
      keywords: "markdown table github csv tsv generator",
      render: makeTransformTool({
        title: "Markdown Table Generator", desc: "Paste CSV rows to generate a formatted GitHub Markdown table.",
        sample: "Tool,Category,Speed\nJSON Formatter,Data,Instant\nJWT Decoder,Security,Instant",
        fn: (s) => {
          const rows = s.trim().split(/\r?\n/).filter(Boolean).map((r) => r.split(/,|\t/).map((c) => c.trim()));
          if (!rows.length) return "";
          const cols = Math.max(...rows.map((r) => r.length));
          const fmt = (r) => `| ${Array.from({ length: cols }, (_, i) => r[i] || "").join(" | ")} |`;
          const sep = `| ${Array.from({ length: cols }, () => "---").join(" | ")} |`;
          return [fmt(rows[0]), sep, ...rows.slice(1).map(fmt)].join("\n");
        }
      })
    },
    {
      id: "list-to-array", name: "List → Array/SQL", category: "Text & Strings",
      desc: "Turn a newline list into a JSON array, SQL IN clause, or comma-separated list.",
      keywords: "list array json sql in clause comma",
      render: makeTransformTool({
        title: "List to JSON Array / SQL IN", desc: "Convert newline-separated items into code-ready arrays or SQL clauses.",
        sample: "alpha\nbeta\ngamma",
        modes: [["json", "JSON String Array"], ["sql", "SQL IN (...)"], ["csv", "Comma Separated"]],
        fn: (s, m) => {
          const items = s.split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
          if (m === "json") return JSON.stringify(items, null, 2);
          if (m === "sql") return `(${items.map((x) => `'${x.replace(/'/g, "''")}'`).join(", ")})`;
          return items.join(", ");
        }
      })
    },

    // ---- DATA & JSON (14) ----
    {
      id: "json-keys", name: "JSON Path Finder", category: "Data & JSON",
      desc: "Extract every flattened dot-notation path and value from nested JSON objects.",
      keywords: "json path keys dot notation inspect nested",
      render: makeTransformTool({
        title: "JSON Path & Key Extractor", desc: "List all leaf paths and values in deeply nested JSON.",
        sample: '{"user":{"id":7,"roles":["admin","editor"]}}',
        fn: (s) => Object.entries(flattenObj(JSON.parse(s))).map(([k, v]) => `${k} = ${JSON.stringify(v)}`).join("\n")
      })
    },
    {
      id: "json-flatten", name: "JSON Flatten", category: "Data & JSON",
      desc: "Flatten nested JSON objects into single-level dot-notation key-value pairs.",
      keywords: "json flatten unflatten nested object dot",
      render: makeTransformTool({
        title: "JSON Flattener", desc: "Convert nested JSON structures into flat key-value JSON.",
        sample: '{"app":{"name":"DevKit","db":{"host":"localhost","port":5432}}}',
        fn: (s) => JSON.stringify(flattenObj(JSON.parse(s)), null, 2)
      })
    },
    {
      id: "json-sort", name: "JSON Sort Keys", category: "Data & JSON",
      desc: "Recursively sort all JSON keys alphabetically for deterministic git diffs.",
      keywords: "json sort keys alphabetical canonical diff",
      render: makeTransformTool({
        title: "JSON Key Sorter", desc: "Sort every object's keys alphabetically across nested JSON.",
        sample: '{"z":1,"a":{"d":4,"b":2},"m":3}',
        fn: (s) => JSON.stringify(sortObjDeep(JSON.parse(s)), null, 2)
      })
    },
    {
      id: "json-escape", name: "JSON Escape", category: "Data & JSON",
      desc: "Escape JSON or text into a quoted JSON string literal, or unescape it back.",
      keywords: "json escape unescape string stringify",
      render: makeTransformTool({
        title: "JSON String Escape / Unescape", desc: "Convert between raw text/JSON and escaped JSON string literals.",
        sample: '{"hello": "world\nline 2"}',
        swap: true,
        modes: [["esc", "Escape → String"], ["unesc", "Unescape → Raw"]],
        fn: (s, m) => m === "esc" ? JSON.stringify(s) : JSON.parse(s)
      })
    },
    {
      id: "yaml-json", name: "YAML ↔ JSON", category: "Data & JSON",
      desc: "Convert YAML configuration files to JSON and JSON objects back to clean YAML.",
      keywords: "yaml yml json convert config kubernetes docker",
      render: makeTransformTool({
        title: "YAML ↔ JSON Converter", desc: "Translate between YAML configs and formatted JSON.",
        sample: "service: api\nport: 8080\nfeatures:\n  - auth\n  - cache",
        swap: true,
        modes: [["y2j", "YAML → JSON"], ["j2y", "JSON → YAML"]],
        fn: (s, m) => m === "y2j" ? JSON.stringify(simpleYamlToJson(s), null, 2) : jsonToYaml(JSON.parse(s))
      })
    },
    {
      id: "xml-format", name: "XML Formatter", category: "Data & JSON",
      desc: "Pretty-print indented XML/SVG markup or minify it to a single compact line.",
      keywords: "xml svg format beautify minify indent",
      render: makeTransformTool({
        title: "XML Formatter & Minifier", desc: "Indent or compress XML documents cleanly.",
        sample: "<root><user id='1'><name>Alice</name><role>Admin</role></user></root>",
        modes: [["fmt", "Beautify XML"], ["min", "Minify XML"]],
        fn: (s, m) => formatXml(s, m === "min")
      })
    },
    {
      id: "toml-json", name: "TOML → JSON", category: "Data & JSON",
      desc: "Parse TOML configuration files (Cargo.toml, pyproject.toml) into clean JSON.",
      keywords: "toml json config rust python cargo convert",
      render: makeTransformTool({
        title: "TOML to JSON Converter", desc: "Parse standard TOML sections and key-value pairs into JSON.",
        sample: '[package]\nname = "devkit"\nversion = "1.0.0"\n\n[server]\nport = 8080\ndebug = true',
        fn: (s) => {
          const root = {}; let cur = root;
          for (const raw of s.split(/\r?\n/)) {
            const l = raw.replace(/#.*$/, "").trim();
            if (!l) continue;
            const sec = l.match(/^\[([^\]]+)\]$/);
            if (sec) { cur = root[sec[1].trim()] = {}; continue; }
            const eq = l.indexOf("=");
            if (eq > 0) cur[l.slice(0, eq).trim()] = parseScalar(l.slice(eq + 1).trim());
          }
          return JSON.stringify(root, null, 2);
        }
      })
    },
    {
      id: "env-json", name: ".env ↔ JSON", category: "Data & JSON",
      desc: "Convert .env environment variable files into JSON objects and back.",
      keywords: "env dotenv json environment variables config",
      render: makeTransformTool({
        title: ".env ↔ JSON Converter", desc: "Translate environment files between .env and JSON formats.",
        sample: "PORT=3000\nNODE_ENV=production\nAPI_URL=https://api.example.com",
        swap: true,
        modes: [["e2j", ".env → JSON"], ["j2e", "JSON → .env"]],
        fn: (s, m) => {
          if (m === "e2j") {
            const obj = {};
            s.split(/\r?\n/).forEach((l) => {
              const t = l.trim();
              if (!t || t.startsWith("#")) return;
              const i = t.indexOf("=");
              if (i > 0) obj[t.slice(0, i).trim()] = t.slice(i + 1).trim().replace(/^["']|["']$/g, "");
            });
            return JSON.stringify(obj, null, 2);
          }
          return Object.entries(JSON.parse(s)).map(([k, v]) => `${k}=${String(v).includes(" ") ? JSON.stringify(String(v)) : v}`).join("\n");
        }
      })
    },
    {
      id: "json-schema", name: "JSON Schema Gen", category: "Data & JSON",
      desc: "Infer a Draft-07 JSON Schema from any sample JSON payload automatically.",
      keywords: "json schema generator validate draft07 openapi",
      render: makeTransformTool({
        title: "JSON Schema Generator", desc: "Generate Draft-07 JSON Schema definitions from sample JSON.",
        sample: '{"id": 1, "email": "dev@example.com", "active": true, "tags": ["pro"]}',
        fn: (s) => JSON.stringify({ $schema: "http://json-schema.org/draft-07/schema#", ...inferSchema(JSON.parse(s)) }, null, 2)
      })
    },
    {
      id: "json-diff", name: "JSON Struct Diff", category: "Data & JSON",
      desc: "Compare two JSON objects structurally and list added, removed, and changed keys.",
      keywords: "json diff compare keys structural object",
      render: function (container) {
        container.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">JSON Structural Diff</h1><p class="tool-desc">Spot exact added, removed, and modified keys between two JSON objects.</p></div></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <textarea id="jdA" class="textarea" style="min-height:160px">{"name":"DevKit","v":1,"debug":true}</textarea>
            <textarea id="jdB" class="textarea" style="min-height:160px">{"name":"DevKit","v":2,"pro":true}</textarea>
          </div>
          <pre id="jdOut" class="code-output"></pre>`;
        const aEl = container.querySelector("#jdA"), bEl = container.querySelector("#jdB"), out = container.querySelector("#jdOut");
        function run() {
          try {
            const a = flattenObj(JSON.parse(aEl.value)), b = flattenObj(JSON.parse(bEl.value));
            const keys = Array.from(new Set([...Object.keys(a), ...Object.keys(b)])).sort();
            const lines = [];
            keys.forEach((k) => {
              if (!(k in a)) lines.push(`+ ADDED   ${k}: ${JSON.stringify(b[k])}`);
              else if (!(k in b)) lines.push(`- REMOVED ${k}: ${JSON.stringify(a[k])}`);
              else if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) lines.push(`~ CHANGED ${k}: ${JSON.stringify(a[k])} → ${JSON.stringify(b[k])}`);
            });
            out.textContent = lines.length ? lines.join("\n") : "✓ Both JSON objects are identical.";
          } catch (e) { out.textContent = `✕ ${e.message}`; }
        }
        [aEl, bEl].forEach((e) => e.addEventListener("input", run));
        run();
      }
    },
    {
      id: "tsv-csv", name: "TSV ↔ CSV", category: "Data & JSON",
      desc: "Convert Tab-Separated Values (Excel/Sheets copy-paste) to CSV and back.",
      keywords: "tsv csv tab comma excel spreadsheet convert",
      render: makeTransformTool({
        title: "TSV ↔ CSV Converter", desc: "Convert between tab-separated and comma-separated tables.",
        sample: "Name\tRole\tScore\nAlice\tEngineer\t98\nBob\tDesigner\t95",
        swap: true,
        modes: [["t2c", "TSV → CSV"], ["c2t", "CSV → TSV"]],
        fn: (s, m) => s.split(/\r?\n/).map((r) => m === "t2c" ? r.split("\t").map((c) => c.includes(",") ? `"${c}"` : c).join(",") : r.split(",").join("\t")).join("\n")
      })
    },
    {
      id: "querystring-json", name: "QueryString ↔ JSON", category: "Data & JSON",
      desc: "Parse URL query strings (?a=1&b=2) into JSON objects or serialize JSON to query params.",
      keywords: "querystring url params searchparams json",
      render: makeTransformTool({
        title: "Query String ↔ JSON", desc: "Parse or build URL query parameter strings cleanly.",
        sample: "page=2&sort=desc&tag=javascript&active=true",
        swap: true,
        modes: [["q2j", "Query → JSON"], ["j2q", "JSON → Query"]],
        fn: (s, m) => {
          if (m === "q2j") return JSON.stringify(Object.fromEntries(new URLSearchParams(s.replace(/^\?/, "")).entries()), null, 2);
          return new URLSearchParams(JSON.parse(s)).toString();
        }
      })
    },
    {
      id: "graphql-format", name: "GraphQL Formatter", category: "Data & JSON",
      desc: "Format and indent compact GraphQL queries or minify them to a single line.",
      keywords: "graphql gql query format beautify minify",
      render: makeTransformTool({
        title: "GraphQL Query Formatter", desc: "Beautify or compress GraphQL queries.",
        sample: "query GetUser($id: ID!) { user(id: $id) { id name email posts { title } } }",
        modes: [["fmt", "Beautify"], ["min", "Minify"]],
        fn: (s, m) => {
          if (m === "min") return s.replace(/\s+/g, " ").trim();
          let pad = 0, out = "";
          s.replace(/\s+/g, " ").replace(/\{/g, " {\n").replace(/\}/g, "\n}\n").split("\n").map((l) => l.trim()).filter(Boolean).forEach((l) => {
            if (l.startsWith("}")) pad = Math.max(0, pad - 1);
            out += "  ".repeat(pad) + l + "\n";
            if (l.endsWith("{")) pad++;
          });
          return out.trim();
        }
      })
    },
    {
      id: "json-size", name: "Payload Size Calc", category: "Data & JSON",
      desc: "Measure raw, minified, and Base64 payload sizes plus transfer times on 3G/4G/Fiber.",
      keywords: "payload size bytes json network bandwidth",
      render: makeKvTool({
        title: "Payload Size & Transfer Estimator", desc: "Inspect exact byte weight of any JSON, HTML, or text payload.",
        sample: '{"users":[{"id":1,"name":"Alice"},{"id":2,"name":"Bob"}]}',
        fn: (s) => {
          const raw = new Blob([s]).size;
          let min = raw;
          try { min = new Blob([JSON.stringify(JSON.parse(s))]).size; } catch (_) {}
          const b64 = Math.ceil(raw / 3) * 4;
          return [
            ["Raw Size", `${raw.toLocaleString()} bytes (${(raw / 1024).toFixed(2)} KB)`],
            ["Minified", `${min.toLocaleString()} bytes (${(min / 1024).toFixed(2)} KB)`],
            ["Base64 Size", `${b64.toLocaleString()} bytes`],
            ["4G (20 Mbps)", `${((raw * 8) / 20000).toFixed(2)} ms`],
            ["3G (1.5 Mbps)", `${((raw * 8) / 1500).toFixed(2)} ms`]
          ];
        }
      })
    },

    // ---- WEB & CODE (12) ----
    {
      id: "html-format", name: "HTML Formatter", category: "Web & Code",
      desc: "Beautify indented HTML markup or minify it by stripping extra whitespace.",
      keywords: "html format beautify minify markup",
      render: makeTransformTool({
        title: "HTML Formatter & Minifier", desc: "Cleanly indent or compress HTML snippets.",
        sample: "<div class='card'><h2>Hello</h2><p>Fast HTML formatter.</p></div>",
        modes: [["fmt", "Beautify HTML"], ["min", "Minify HTML"]],
        fn: (s, m) => formatXml(s, m === "min")
      })
    },
    {
      id: "css-minify", name: "CSS Minifier", category: "Web & Code",
      desc: "Minify CSS stylesheets to reduce bundle size or beautify compressed CSS.",
      keywords: "css minify compress beautify stylesheet",
      render: makeTransformTool({
        title: "CSS Minifier & Beautifier", desc: "Strip comments and whitespace from CSS or expand minified rules.",
        sample: ".card {\n  background: #fff;\n  padding: 16px;\n  border-radius: 12px;\n}",
        modes: [["min", "Minify CSS"], ["fmt", "Beautify CSS"]],
        fn: (s, m) => {
          if (m === "min") {
            const out = s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{}:;,])\s*/g, "$1").replace(/;}/g, "}").trim();
            const saved = s.length ? Math.round((1 - out.length / s.length) * 100) : 0;
            return { output: out, status: `✓ Minified (${saved}% smaller)` };
          }
          return s.replace(/\{/g, " {\n  ").replace(/;/g, ";\n  ").replace(/\}/g, "\n}\n").replace(/\n  \n\}/g, "\n}").trim();
        }
      })
    },
    {
      id: "js-minify", name: "JS Minifier", category: "Web & Code",
      desc: "Strip comments and collapse redundant whitespace from JavaScript snippets.",
      keywords: "javascript js minify compress code",
      render: makeTransformTool({
        title: "JavaScript Quick Minifier", desc: "Remove comments and excess whitespace from JS code.",
        sample: "// Compute sum\nfunction add(a, b) {\n  return a + b;\n}",
        fn: (s) => {
          const out = s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/.*$/gm, "").replace(/\s+/g, " ").replace(/\s*([{}();,=+\-*/])\s*/g, "$1").trim();
          const saved = s.length ? Math.round((1 - out.length / s.length) * 100) : 0;
          return { output: out, status: `✓ Compacted (${saved}% smaller)` };
        }
      })
    },
    {
      id: "url-parser", name: "URL Parser", category: "Web & Code",
      desc: "Break any URL into protocol, host, port, pathname, hash, and query parameters.",
      keywords: "url parser href origin host pathname query",
      render: makeKvTool({
        title: "URL Inspector & Parser", desc: "Dissect every component of a URL using the standard WHATWG URL parser.",
        sample: "https://api.syntraxel.dev:8443/v1/tools?cat=web&limit=20#top",
        fn: (s) => {
          const u = new URL(s.trim());
          const rows = [
            ["Origin", u.origin], ["Protocol", u.protocol], ["Hostname", u.hostname],
            ["Port", u.port || "(default)"], ["Pathname", u.pathname], ["Hash", u.hash || "(none)"]
          ];
          u.searchParams.forEach((v, k) => rows.push([`Param: ${k}`, v]));
          return rows;
        }
      })
    },
    {
      id: "meta-tags", name: "Meta Tag Gen", category: "Web & Code",
      desc: "Generate SEO meta tags, OpenGraph tags, and Twitter Card markup for any webpage.",
      keywords: "seo meta tags opengraph og twitter card html",
      render: function (container) {
        container.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">SEO &amp; OpenGraph Meta Tag Generator</h1><p class="tool-desc">Build ready-to-paste HTML &lt;head&gt; tags for Google, X, and LinkedIn previews.</p></div><button id="mtCopy" class="btn btn-primary" type="button">Copy HTML</button></div>
          <div class="split-grid" style="margin-bottom:1rem">
            <input id="mtTitle" class="input" value="Syntraxel — Free Developer Toolkit" placeholder="Page Title" />
            <input id="mtUrl" class="input" value="https://syntraxel.dev" placeholder="Canonical URL" />
            <input id="mtDesc" class="input" style="grid-column:1/-1" value="100+ free developer utilities running locally in your browser." placeholder="Meta Description" />
          </div>
          <pre id="mtOut" class="code-output"></pre>`;
        const t = container.querySelector("#mtTitle"), u = container.querySelector("#mtUrl"), d = container.querySelector("#mtDesc"), out = container.querySelector("#mtOut");
        function run() {
          out.textContent = `<title>${t.value}</title>\n<meta name="description" content="${d.value}" />\n<link rel="canonical" href="${u.value}" />\n<meta property="og:type" content="website" />\n<meta property="og:title" content="${t.value}" />\n<meta property="og:description" content="${d.value}" />\n<meta property="og:url" content="${u.value}" />\n<meta name="twitter:card" content="summary_large_image" />\n<meta name="twitter:title" content="${t.value}" />\n<meta name="twitter:description" content="${d.value}" />`;
        }
        [t, u, d].forEach((e) => e.addEventListener("input", run));
        container.querySelector("#mtCopy").addEventListener("click", () => window.copyText(out.textContent, "Meta tags copied!"));
        run();
      }
    },
    {
      id: "robots-gen", name: "Robots.txt Gen", category: "Web & Code",
      desc: "Generate valid robots.txt crawler rules and sitemap directives.",
      keywords: "robots txt seo crawler googlebot sitemap",
      render: makeTransformTool({
        title: "robots.txt Generator", desc: "Enter your domain to generate a clean robots.txt file.",
        sample: "https://example.com",
        modes: [["allow", "Allow All Crawlers"], ["block-admin", "Block /admin & /api"], ["disallow", "Disallow All (Staging)"]],
        fn: (s, m) => {
          const base = s.trim().replace(/\/+$/, "") || "https://example.com";
          if (m === "disallow") return `User-agent: *\nDisallow: /`;
          if (m === "block-admin") return `User-agent: *\nDisallow: /admin/\nDisallow: /api/\nAllow: /\n\nSitemap: ${base}/sitemap.xml`;
          return `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml`;
        }
      })
    },
    {
      id: "gitignore-gen", name: ".gitignore Gen", category: "Web & Code",
      desc: "Generate clean .gitignore templates for Node, Python, Java, Go, Rust, and macOS.",
      keywords: "gitignore git template node python rust go java",
      render: function (container) {
        const T = {
          Node: "node_modules/\ndist/\n.env\n.env.local\nnpm-debug.log*",
          Python: "__pycache__/\n*.py[cod]\n.venv/\nvenv/\n.pytest_cache/",
          Go: "bin/\n*.exe\n*.test\n*.out",
          Rust: "/target\nCargo.lock",
          Java: "target/\n*.class\n*.jar\n.gradle/",
          macOS: ".DS_Store\n.AppleDouble\n._*",
          VSCode: ".vscode/*\n!.vscode/extensions.json"
        };
        container.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">.gitignore Generator</h1><p class="tool-desc">Select your tech stack to generate a clean .gitignore file.</p></div><button id="giCopy" class="btn btn-primary" type="button">Copy .gitignore</button></div>
          <div class="toolbar">${Object.keys(T).map((k, i) => `<label class="btn btn-sm"><input type="checkbox" value="${k}" ${i < 2 || k === "macOS" ? "checked" : ""}/> ${k}</label>`).join("")}</div>
          <pre id="giOut" class="code-output"></pre>`;
        const boxes = Array.from(container.querySelectorAll("input[type='checkbox']")), out = container.querySelector("#giOut");
        function run() {
          out.textContent = boxes.filter((b) => b.checked).map((b) => `# ${b.value}\n${T[b.value]}`).join("\n\n");
        }
        boxes.forEach((b) => b.addEventListener("change", run));
        container.querySelector("#giCopy").addEventListener("click", () => window.copyText(out.textContent, ".gitignore copied!"));
        run();
      }
    },
    {
      id: "svg-viewer", name: "SVG Preview & URI", category: "Web & Code",
      desc: "Preview raw SVG code live and convert it to a CSS/HTML Data URI.",
      keywords: "svg viewer preview optimize data uri vector",
      render: function (container) {
        const sample = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64"><rect width="64" height="64" rx="16" fill="#4f46e5"/><circle cx="32" cy="32" r="16" fill="#38bdf8"/></svg>`;
        container.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">SVG Preview &amp; Data URI</h1><p class="tool-desc">Inspect SVG markup visually and copy an encoded CSS Data URI.</p></div><button id="svgCopyUri" class="btn btn-primary" type="button">Copy Data URI</button></div>
          <div class="split-grid">
            <textarea id="svgIn" class="textarea" style="min-height:180px"></textarea>
            <div id="svgPrev" style="display:flex;align-items:center;justify-content:center;background:var(--bg-input);border:1px solid var(--border);border-radius:12px;min-height:180px"></div>
          </div>`;
        const inEl = container.querySelector("#svgIn"), prev = container.querySelector("#svgPrev");
        inEl.value = sample;
        const run = () => { prev.innerHTML = inEl.value; };
        inEl.addEventListener("input", run);
        container.querySelector("#svgCopyUri").addEventListener("click", () => window.copyText(`data:image/svg+xml;utf8,${encodeURIComponent(inEl.value.trim())}`, "SVG Data URI copied!"));
        run();
      }
    },
    {
      id: "data-uri", name: "Data URI Encoder", category: "Web & Code",
      desc: "Encode text, HTML, CSS, or SVG into a ready-to-use Base64 Data URI.",
      keywords: "data uri base64 inline html css mime",
      render: makeTransformTool({
        title: "Data URI Generator", desc: "Convert any text or markup into a Base64 Data URI.",
        sample: "<h1>Hello Data URI</h1>",
        modes: [["text/html", "text/html"], ["text/plain", "text/plain"], ["text/css", "text/css"], ["application/json", "application/json"], ["image/svg+xml", "image/svg+xml"]],
        fn: (s, mime) => `data:${mime};base64,${btoa(unescape(encodeURIComponent(s)))}`
      })
    },
    {
      id: "user-agent", name: "Browser Inspector", category: "Web & Code",
      desc: "Inspect your browser User-Agent, screen resolution, DPR, timezone, and CPU cores.",
      keywords: "user agent browser viewport screen device info",
      render: function (container) {
        const rows = [
          ["User-Agent", navigator.userAgent],
          ["Platform", navigator.platform || "Unknown"],
          ["Language", navigator.language],
          ["Viewport", `${window.innerWidth} × ${window.innerHeight} px`],
          ["Screen", `${screen.width} × ${screen.height} px (DPR ${window.devicePixelRatio})`],
          ["Timezone", Intl.DateTimeFormat().resolvedOptions().timeZone],
          ["CPU Cores", String(navigator.hardwareConcurrency || "N/A")],
          ["Online", navigator.onLine ? "Yes" : "Offline"]
        ];
        container.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Browser &amp; Environment Inspector</h1><p class="tool-desc">Live diagnostics of your current browser, viewport, and hardware capabilities.</p></div></div>
          <div class="kv-list">${rows.map(([k, v]) => `<div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${esc(v)}</span><button class="btn btn-sm" data-copy="${esc(v)}" type="button">Copy</button></div>`).join("")}</div>`;
        container.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Copied!")));
      }
    },
    {
      id: "keycode-inspector", name: "Keycode Inspector", category: "Web & Code",
      desc: "Press any keyboard key to inspect event.key, event.code, and modifier flags.",
      keywords: "keycode keyboard event key code javascript",
      render: function (container) {
        container.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">Keyboard Event &amp; Keycode Inspector</h1><p class="tool-desc">Focus the box below and press any key to see exact JavaScript KeyboardEvent values.</p></div></div>
          <input id="kcInput" class="input" style="width:100%;font-size:1.05rem;margin-bottom:1rem" placeholder="Click here and press any key..." readonly />
          <div id="kcOut" class="kv-list"><div class="status-bar">Press any key to inspect...</div></div>`;
        const inp = container.querySelector("#kcInput"), out = container.querySelector("#kcOut");
        inp.addEventListener("keydown", (e) => {
          e.preventDefault();
          const rows = [
            ["event.key", e.key], ["event.code", e.code], ["event.keyCode", String(e.keyCode)],
            ["Modifiers", [e.ctrlKey && "Ctrl", e.metaKey && "Meta", e.altKey && "Alt", e.shiftKey && "Shift"].filter(Boolean).join(" + ") || "None"]
          ];
          out.innerHTML = rows.map(([k, v]) => `<div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${esc(v)}</span><button class="btn btn-sm" data-copy="${esc(v)}" type="button">Copy</button></div>`).join("");
          out.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Copied!")));
        });
      }
    },
    {
      id: "http-headers", name: "HTTP Headers Ref", category: "Web & Code",
      desc: "Searchable reference of essential HTTP request, response, caching, CORS, and security headers.",
      keywords: "http headers cors cache control security csp hsts",
      render: function (container) {
        const HEADERS = [
          ["Authorization", "Bearer <token> or Basic <base64> credentials"],
          ["Content-Type", "Media type of body (e.g. application/json; charset=utf-8)"],
          ["Cache-Control", "Directives like public, max-age=3600, no-store"],
          ["Access-Control-Allow-Origin", "CORS allowed origin (* or https://example.com)"],
          ["Strict-Transport-Security", "Enforces HTTPS connections (HSTS)"],
          ["Content-Security-Policy", "Restricts allowed script, style, and image sources"],
          ["X-Content-Type-Options", "nosniff — prevents MIME type sniffing"],
          ["X-Frame-Options", "DENY or SAMEORIGIN — prevents clickjacking"],
          ["ETag", "Resource version identifier for conditional caching"],
          ["Set-Cookie", "Sends cookie with HttpOnly, Secure, SameSite attributes"],
          ["Retry-After", "Seconds or date to wait after 429 / 503 responses"],
          ["Accept-Encoding", "Supported compression (gzip, br, zstd)"]
        ];
        container.innerHTML = `
          <div class="tool-header"><div><h1 class="tool-title">HTTP Headers Reference</h1><p class="tool-desc">Quick lookup for common API, caching, CORS, and security HTTP headers.</p></div><input id="hhFilter" class="input" placeholder="Filter headers..." /></div>
          <div id="hhList" class="kv-list"></div>`;
        const f = container.querySelector("#hhFilter"), list = container.querySelector("#hhList");
        const run = () => {
          const q = f.value.toLowerCase();
          list.innerHTML = HEADERS.filter(([k, v]) => k.toLowerCase().includes(q) || v.toLowerCase().includes(q))
            .map(([k, v]) => `<div class="kv-row" style="grid-template-columns:220px 1fr auto"><span class="kv-val" style="color:var(--accent);font-weight:600">${k}</span><span style="font-size:0.86rem;color:var(--text-muted)">${v}</span><button class="btn btn-sm" data-copy="${k}" type="button">Copy</button></div>`).join("");
          list.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", () => window.copyText(b.dataset.copy, "Header copied!")));
        };
        f.addEventListener("input", run);
        run();
      }
    }
  ];

  PACK1.forEach((t) => {
    t.guide = `<h2>About ${t.name}</h2><p>${t.desc} Runs locally in your browser with instant updates and one-click copy.</p>`;
  });

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat(PACK1);
})();
