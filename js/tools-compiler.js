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

  function runJsSandboxed(code) {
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
      iframe.srcdoc = `<script>
        const id = ${JSON.stringify(runId)};
        const fmt = (a) => a.map(x => typeof x === 'object' ? JSON.stringify(x, null, 2) : String(x)).join(' ');
        console.log = (...a) => parent.postMessage({ runId: id, type: 'log', text: fmt(a) }, '*');
        console.warn = (...a) => parent.postMessage({ runId: id, type: 'log', text: '[warn] ' + fmt(a) }, '*');
        console.error = (...a) => parent.postMessage({ runId: id, type: 'log', text: '[err] ' + fmt(a) }, '*');
        (async () => {
          try {
            const fn = new Function(${safeCode});
            const res = await fn();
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
          <div id="cmpStdinWrap" style="display:none">
            <div class="field-label"><span>Standard Input (stdin — optional)</span></div>
            <textarea id="cmpStdin" class="textarea" style="min-height:68px" spellcheck="false" placeholder="Input passed to scanf / cin / Scanner..."></textarea>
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
      stdinWrap.style.display = ["c", "cpp", "java", "go"].includes(lang) ? "block" : "none";
      statusEl.className = "status-bar";
      statusEl.textContent = `Switched to ${LANGS[lang].label}.`;
    }

    async function execute() {
      const code = codeEl.value;
      savedCode[lang] = code;
      runBtn.disabled = true;
      runBtn.textContent = "Running...";
      outEl.innerHTML = `<span style="color:#94a3b8">Running ${esc(LANGS[lang].label)}...</span>`;
      const t0 = performance.now();

      try {
        if (lang === "javascript") {
          const { stdout, stderr } = await runJsSandboxed(code);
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
            await py.runPythonAsync(code);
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
