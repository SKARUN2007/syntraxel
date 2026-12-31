/**
 * Syntraxel — Multi-Language Online Compiler (JavaScript, Python 3 WebAssembly, C, C++, Java, Go)
 */
(function () {
  const esc = (s) =>
    String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const LANGS = {
    javascript: {
      label: "JavaScript (Browser)",
      ext: "js",
      badge: "Instant · Local Sandbox",
      code: `// JavaScript (ES2024) — runs locally in your browser\nfunction fibonacci(n) {\n  const seq = [0, 1];\n  for (let i = 2; i < n; i++) seq.push(seq[i - 1] + seq[i - 2]);\n  return seq;\n}\n\nconsole.log("Syntraxel JS Runner Ready!");\nconsole.log("Fibonacci(10):", fibonacci(10).join(", "));`
    },
    python: {
      label: "Python 3 (WebAssembly)",
      ext: "py",
      badge: "Pyodide · Local WebAssembly",
      code: `# Python 3 — runs locally via WebAssembly (Pyodide)\ndef is_prime(n):\n    return n > 1 and all(n % i != 0 for i in range(2, int(n**0.5) + 1))\n\nprimes = [x for x in range(2, 50) if is_prime(x)]\nprint("Syntraxel Python 3 Ready!")\nprint("Primes < 50:", primes)`
    },
    c: {
      label: "C (GCC)",
      ext: "c",
      compiler: "gcc-head-c",
      badge: "GCC · Wandbox API",
      code: `#include <stdio.h>\n\nint main(void) {\n    printf("Hello from Syntraxel C Compiler!\\n");\n    for (int i = 1; i <= 5; i++) {\n        printf("%d squared = %d\\n", i, i * i);\n    }\n    return 0;\n}`
    },
    cpp: {
      label: "C++ (G++ 20)",
      ext: "cpp",
      compiler: "gcc-head",
      badge: "G++ · Wandbox API",
      code: `#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n    std::vector<int> nums = {42, 7, 19, 3, 25};\n    std::sort(nums.begin(), nums.end());\n    std::cout << "Sorted C++ vector: ";\n    for (int x : nums) std::cout << x << " ";\n    std::cout << "\\n";\n    return 0;\n}`
    },
    java: {
      label: "Java (OpenJDK)",
      ext: "java",
      compiler: "openjdk-head",
      badge: "OpenJDK · Wandbox API",
      code: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello from Syntraxel Java Compiler!");\n        int sum = 0;\n        for (int i = 1; i <= 10; i++) sum += i;\n        System.out.println("Sum 1..10 = " + sum);\n    }\n}`
    },
    go: {
      label: "Go (Golang)",
      ext: "go",
      compiler: "go-head",
      badge: "Go · Wandbox API",
      code: `package main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello from Syntraxel Go Compiler!")\n    for i := 1; i <= 5; i++ {\n        fmt.Printf("%d! = %d\\n", i, fact(i))\n    }\n}\n\nfunc fact(n int) int {\n    if n <= 1 { return 1 }\n    return n * fact(n-1)\n}`
    }
  };

  let pyodidePromise = null;
  function loadPyodideRuntime(onStatus) {
    if (pyodidePromise) return pyodidePromise;
    pyodidePromise = new Promise((resolve, reject) => {
      onStatus("Loading Python 3 WebAssembly runtime (first run only, ~5s)...");
      const script = document.createElement("script");
      script.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
      script.onload = async () => {
        try {
          const py = await window.loadPyodide({ indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/" });
          resolve(py);
        } catch (e) {
          pyodidePromise = null;
          reject(e);
        }
      };
      script.onerror = () => {
        pyodidePromise = null;
        reject(new Error("Could not load Pyodide CDN (check internet connection)."));
      };
      document.head.appendChild(script);
    });
    return pyodidePromise;
  }

  function runJsSandboxed(code, stdinText = "") {
    return new Promise((resolve) => {
      const iframe = document.createElement("iframe");
      iframe.setAttribute("sandbox", "allow-scripts");
      iframe.style.display = "none";
      const runId = "run_" + Math.random().toString(36).slice(2);
      const logs = [];
      let done = false;

      const finish = (err = null) => {
        if (done) return;
        done = true;
        window.removeEventListener("message", onMsg);
        clearTimeout(timer);
        iframe.remove();
        resolve({ stdout: logs.join("\n"), stderr: err ? String(err) : "" });
      };

      const onMsg = (ev) => {
        if (!ev.data || ev.data.runId !== runId) return;
        if (ev.data.type === "log") logs.push(ev.data.text);
        else if (ev.data.type === "error") finish(ev.data.text);
        else if (ev.data.type === "done") finish(null);
      };

      window.addEventListener("message", onMsg);
      const timer = setTimeout(() => finish("Execution timed out (3s limit)."), 3000);

      const safeCode = JSON.stringify(code);
      const safeStdin = JSON.stringify(stdinText || "");
      iframe.srcdoc = `<script>
        const id = ${JSON.stringify(runId)};
        const stdin = ${safeStdin};
        const __lines = stdin.split(/\\r?\\n/);
        let __li = 0;
        const readline = () => (__li < __lines.length ? __lines[__li++] : "");
        const fmt = (a) => a.map(x => typeof x === 'object' ? JSON.stringify(x, null, 2) : String(x)).join(' ');
        console.log = (...a) => parent.postMessage({ runId: id, type: 'log', text: fmt(a) }, '*');
        console.warn = (...a) => parent.postMessage({ runId: id, type: 'log', text: '[warn] ' + fmt(a) }, '*');
        console.error = (...a) => parent.postMessage({ runId: id, type: 'log', text: '[err] ' + fmt(a) }, '*');
        (async () => {
          try {
            const fn = new Function('stdin', 'readline', ${safeCode});
            const res = await fn(stdin, readline);
            if (res !== undefined) console.log(res);
            parent.postMessage({ runId: id, type: 'done' }, '*');
          } catch (e) {
            parent.postMessage({ runId: id, type: 'error', text: e.stack || e.message || String(e) }, '*');
          }
        })();
      <\/script>`;
      document.body.appendChild(iframe);
    });
  }

  const DSA_TEMPLATES = {
    bsearch: {
      javascript: `// Binary Search — O(log n)\nfunction binarySearch(arr, target) {\n  let lo = 0, hi = arr.length - 1;\n  while (lo <= hi) {\n    const mid = (lo + hi) >> 1;\n    if (arr[mid] === target) return mid;\n    arr[mid] < target ? (lo = mid + 1) : (hi = mid - 1);\n  }\n  return -1;\n}\nconsole.log("Index of 19:", binarySearch([2, 5, 8, 12, 19, 24, 31], 19));`,
      python: `# Binary Search — O(log n)\ndef binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target: return mid\n        if arr[mid] < target: lo = mid + 1\n        else: hi = mid - 1\n    return -1\nprint("Index of 19:", binary_search([2, 5, 8, 12, 19, 24, 31], 19))`
    },
    twosum: {
      javascript: `// Two Sum (HashMap) — O(n)\nfunction twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    if (map.has(target - nums[i])) return [map.get(target - nums[i]), i];\n    map.set(nums[i], i);\n  }\n}\nconsole.log("Indices:", twoSum([2, 7, 11, 15], 9));`,
      python: `# Two Sum (HashMap) — O(n)\ndef two_sum(nums, target):\n    seen = {}\n    for i, x in enumerate(nums):\n        if target - x in seen: return [seen[target - x], i]\n        seen[x] = i\nprint("Indices:", two_sum([2, 7, 11, 15], 9))`
    },
    bfs: {
      javascript: `// Graph BFS Shortest Path — O(V + E)\nconst g = { A: ["B", "C"], B: ["D"], C: ["E"], D: ["F"], E: ["F"], F: [] };\nconst q = [["A", 0]], seen = new Set(["A"]);\nwhile (q.length) {\n  const [u, d] = q.shift();\n  if (u === "F") { console.log("Shortest distance A -> F:", d); break; }\n  for (const v of g[u]) if (!seen.has(v)) { seen.add(v); q.push([v, d + 1]); }\n}`,
      python: `# Graph BFS Shortest Path — O(V + E)\nfrom collections import deque\ng = {"A": ["B", "C"], "B": ["D"], "C": ["E"], "D": ["F"], "E": ["F"], "F": []}\nq, seen = deque([("A", 0)]), {"A"}\nwhile q:\n    u, d = q.popleft()\n    if u == "F":\n        print("Shortest distance A -> F:", d); break\n    for v in g[u]:\n        if v not in seen: seen.add(v); q.append((v, d + 1))`
    },
    dp: {
      javascript: `// 0/1 Knapsack DP — O(n * W)\nconst wt = [1, 3, 4, 5], val = [1, 4, 5, 7], W = 7;\nconst dp = Array(W + 1).fill(0);\nfor (let i = 0; i < wt.length; i++)\n  for (let w = W; w >= wt[i]; w--) dp[w] = Math.max(dp[w], dp[w - wt[i]] + val[i]);\nconsole.log("Max Knapsack Value:", dp[W]);`,
      python: `# 0/1 Knapsack DP — O(n * W)\nwt, val, W = [1, 3, 4, 5], [1, 4, 5, 7], 7\ndp = [0] * (W + 1)\nfor i in range(len(wt)):\n    for w in range(W, wt[i] - 1, -1):\n        dp[w] = max(dp[w], dp[w - wt[i]] + val[i])\nprint("Max Knapsack Value:", dp[W])`
    }
  };

  function renderCompilerTool(container) {
    let lang = "javascript";
    const savedCode = Object.fromEntries(Object.entries(LANGS).map(([k, v]) => [k, v.code]));

    container.innerHTML = `
      <div class="tool-header">
        <div>
          <h1 class="tool-title">Online Code Compiler &amp; Runner</h1>
          <p class="tool-desc">Write and run JavaScript &amp; Python 3 locally in your browser, or compile C, C++, Java &amp; Go online.</p>
        </div>
        <div class="toolbar" style="margin:0">
          <select id="cmpLang" class="select" aria-label="Programming language">
            ${Object.entries(LANGS).map(([k, v]) => `<option value="${k}">${v.label}</option>`).join("")}
          </select>
          <select id="cmpDsa" class="select" aria-label="DSA Starter Template">
            <option value="">DSA Templates...</option>
            <option value="bsearch">Binary Search</option>
            <option value="twosum">Two Sum (HashMap)</option>
            <option value="bfs">Graph BFS Shortest Path</option>
            <option value="dp">0/1 Knapsack DP</option>
          </select>
          <button id="cmpRun" class="btn btn-primary" type="button">▶ Run (⌘↵)</button>
          <button id="cmpDownload" class="btn" type="button">Download</button>
          <button id="cmpReset" class="btn" type="button">Reset</button>
        </div>
      </div>

      <div class="split-grid" style="align-items:stretch">
        <div style="display:flex;flex-direction:column;gap:0.65rem">
          <div class="field-label" style="margin:0">
            <span>Source Code</span>
            <span id="cmpBadge" class="pill pill-info">${LANGS.javascript.badge}</span>
          </div>
          <textarea id="cmpCode" class="textarea" style="min-height:310px;flex:1;font-size:0.88rem" spellcheck="false"></textarea>
          <div id="cmpStdinWrap">
            <div class="field-label"><span>Standard Input (stdin — works in Python input(), JS readline(), C/C++/Java/Go)</span></div>
            <textarea id="cmpStdin" class="textarea" style="min-height:64px" spellcheck="false" placeholder="Optional input lines for your program..."></textarea>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:0.65rem">
          <div class="field-label" style="margin:0">
            <span>Terminal Output</span>
            <div style="display:flex;gap:0.4rem">
              <button id="cmpCopyOut" class="btn btn-sm" type="button">Copy</button>
              <button id="cmpClearOut" class="btn btn-sm" type="button">Clear</button>
            </div>
          </div>
          <pre id="cmpOut" style="margin:0;flex:1;min-height:310px;background:#0f172a;color:#e2e8f0;border:1px solid var(--border);border-radius:14px;padding:1rem 1.15rem;font-family:var(--font-mono);font-size:0.85rem;line-height:1.65;overflow:auto;white-space:pre-wrap;word-break:break-word">Click ▶ Run (or press ⌘+Enter / Ctrl+Enter) to execute code.</pre>
        </div>
      </div>
      <div id="cmpStatus" class="status-bar">Ready.</div>`;

    const langEl = container.querySelector("#cmpLang");
    const codeEl = container.querySelector("#cmpCode");
    const stdinWrap = container.querySelector("#cmpStdinWrap");
    const stdinEl = container.querySelector("#cmpStdin");
    const badgeEl = container.querySelector("#cmpBadge");
    const outEl = container.querySelector("#cmpOut");
    const statusEl = container.querySelector("#cmpStatus");
    const runBtn = container.querySelector("#cmpRun");

    function setLanguage(next) {
      savedCode[lang] = codeEl.value;
      lang = next;
      codeEl.value = savedCode[lang];
      badgeEl.textContent = LANGS[lang].badge;
      statusEl.className = "status-bar";
      statusEl.textContent = `Switched to ${LANGS[lang].label}.`;
    }

    const dsaEl = container.querySelector("#cmpDsa");
    dsaEl.addEventListener("change", () => {
      const key = dsaEl.value;
      if (!key || !DSA_TEMPLATES[key]) return;
      const targetLang = lang === "python" ? "python" : "javascript";
      if (lang !== targetLang) { langEl.value = targetLang; setLanguage(targetLang); }
      codeEl.value = DSA_TEMPLATES[key][targetLang];
      savedCode[lang] = codeEl.value;
      dsaEl.value = "";
      window.showToast(`Loaded ${key.toUpperCase()} starter template!`);
    });

    async function execute() {
      const code = codeEl.value;
      savedCode[lang] = code;
      runBtn.disabled = true;
      runBtn.textContent = "Running...";
      outEl.innerHTML = `<span style="color:#94a3b8">Running ${esc(LANGS[lang].label)}...</span>`;
      const t0 = performance.now();

      try {
        if (lang === "javascript") {
          const { stdout, stderr } = await runJsSandboxed(code, stdinEl.value || "");
          const ms = Math.round(performance.now() - t0);
          let html = "";
          if (stdout) html += `<span style="color:#86efac">${esc(stdout)}</span>`;
          if (stderr) html += `${stdout ? "\n" : ""}<span style="color:#fda4af">${esc(stderr)}</span>`;
          outEl.innerHTML = html || `<span style="color:#94a3b8">(Program finished with no output)</span>`;
          statusEl.className = stderr ? "status-bar status-err" : "status-bar status-ok";
          statusEl.textContent = stderr ? `✕ JavaScript error (${ms} ms)` : `✓ Executed in ${ms} ms`;
        } else if (lang === "python") {
          const py = await loadPyodideRuntime((msg) => {
            outEl.innerHTML = `<span style="color:#38bdf8">${esc(msg)}</span>`;
          });
          let stdout = "", stderr = "";
          py.setStdout({ batched: (s) => { stdout += s + "\n"; } });
          py.setStderr({ batched: (s) => { stderr += s + "\n"; } });
          const t1 = performance.now();
          try {
            py.globals.set("__syntraxel_stdin", stdinEl.value || "");
            await py.runPythonAsync(`import sys, io\nsys.stdin = io.StringIO(__syntraxel_stdin)\n` + code);
          } catch (e) {
            stderr += (e.message || String(e)) + "\n";
          }
          const ms = Math.round(performance.now() - t1);
          let html = "";
          if (stdout.trimEnd()) html += `<span style="color:#86efac">${esc(stdout.trimEnd())}</span>`;
          if (stderr.trimEnd()) html += `${stdout ? "\n" : ""}<span style="color:#fda4af">${esc(stderr.trimEnd())}</span>`;
          outEl.innerHTML = html || `<span style="color:#94a3b8">(Program finished with no output)</span>`;
          statusEl.className = stderr ? "status-bar status-err" : "status-bar status-ok";
          statusEl.textContent = stderr ? `✕ Python error (${ms} ms)` : `✓ Python 3 executed in ${ms} ms`;
        } else {
          // C, C++, Java, Go via Wandbox public compiler API
          const res = await fetch("https://wandbox.org/api/compile.json", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              compiler: LANGS[lang].compiler,
              code,
              stdin: stdinEl.value || ""
            })
          });
          if (!res.ok) throw new Error(`Compiler API HTTP ${res.status}`);
          const data = await res.json();
          const ms = Math.round(performance.now() - t0);
          const out = data.program_output || "";
          const err = [data.compiler_error, data.program_error].filter(Boolean).join("\n");
          let html = "";
          if (out) html += `<span style="color:#86efac">${esc(out)}</span>`;
          if (err) html += `${out ? "\n" : ""}<span style="color:#fda4af">${esc(err)}</span>`;
          outEl.innerHTML = html || `<span style="color:#94a3b8">(Compiled & finished with no output)</span>`;
          const exitOk = String(data.status) === "0";
          statusEl.className = exitOk ? "status-bar status-ok" : "status-bar status-err";
          statusEl.textContent = exitOk ? `✓ Exit code 0 · Compiled & ran in ${ms} ms` : `✕ Exit code ${data.status || "error"} (${ms} ms)`;
        }
      } catch (err) {
        outEl.innerHTML = `<span style="color:#fda4af">${esc(err.message)}</span>`;
        statusEl.className = "status-bar status-err";
        statusEl.textContent = `✕ ${err.message}`;
      } finally {
        runBtn.disabled = false;
        runBtn.textContent = "▶ Run (⌘↵)";
      }
    }

    codeEl.value = savedCode.javascript;
    langEl.addEventListener("change", () => setLanguage(langEl.value));
    runBtn.addEventListener("click", execute);

    // Tab indentation + Cmd/Ctrl+Enter to run
    codeEl.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        execute();
      } else if (e.key === "Tab") {
        e.preventDefault();
        const s = codeEl.selectionStart, end = codeEl.selectionEnd;
        codeEl.value = codeEl.value.slice(0, s) + "  " + codeEl.value.slice(end);
        codeEl.selectionStart = codeEl.selectionEnd = s + 2;
      }
    });

    container.querySelector("#cmpReset").addEventListener("click", () => {
      savedCode[lang] = LANGS[lang].code;
      codeEl.value = LANGS[lang].code;
      window.showToast("Reset starter code");
    });

    container.querySelector("#cmpDownload").addEventListener("click", () => {
      const blob = new Blob([codeEl.value], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `main.${LANGS[lang].ext}`;
      a.click();
      URL.revokeObjectURL(a.href);
      window.showToast(`Downloaded main.${LANGS[lang].ext}`);
    });

    container.querySelector("#cmpCopyOut").addEventListener("click", () => window.copyText(outEl.textContent, "Output copied!"));
    container.querySelector("#cmpClearOut").addEventListener("click", () => { outEl.textContent = ""; });
  }

  window.EXTRA_TOOLS = (window.EXTRA_TOOLS || []).concat([
    {
      id: "compiler",
      icon: "RUN",
      name: "Code Compiler",
      category: "Web & Code",
      desc: "Run JavaScript & Python 3 locally in your browser (WebAssembly) or compile C, C++, Java & Go online.",
      keywords: "compiler runner ide execute javascript python c cpp java go code online",
      render: renderCompilerTool,
      guide: `
        <h2>How the Syntraxel Online Compiler Works</h2>
        <ul>
          <li><strong>JavaScript:</strong> Runs instantaneously inside an isolated browser sandbox iframe with captured <code>console.log</code> output.</li>
          <li><strong>Python 3:</strong> Powered by <strong>Pyodide (CPython compiled to WebAssembly)</strong> — runs 100% locally in your browser with zero server limits.</li>
          <li><strong>C, C++, Java &amp; Go:</strong> Compiled and executed on demand using Wandbox's free public GCC, OpenJDK, and Go toolchains with standard input (<code>stdin</code>) support.</li>
        </ul>`
    }
  ]);
})();
