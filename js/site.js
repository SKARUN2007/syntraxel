/**
 * Shared site initialization: Theme toggle, Config binding, Buy Me a Coffee, AdSense loader, Toast helper.
 */
(function () {
  const cfg = window.SITE_CONFIG || {};

  // 1. Apply saved theme (defaults to crisp Light Theme)
  const savedTheme = localStorage.getItem("devkit_theme_v2") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  function updateThemeIcon() {
    const btn = document.getElementById("themeToggleBtn");
    if (!btn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.textContent = isDark ? "☀️" : "🌙";
    btn.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  }

  // 2. Bind brand & support links from config.js
  function bindConfig() {
    if (cfg.siteName) {
      document.querySelectorAll("[data-site-name]").forEach((el) => {
        el.textContent = cfg.siteName;
      });
    }

    const supportUrl =
      cfg.supportPlatform === "kofi"
        ? `https://ko-fi.com/${encodeURIComponent(cfg.kofiUsername || "syntraxel")}`
        : `https://buymeacoffee.com/${encodeURIComponent(cfg.buyMeACoffeeUsername || "syntraxel")}`;

    const coffeeSvg = `<span class="coffee-icon-wrap" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1.5a3.5 3.5 0 0 1 0 7H17"/><path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8z" fill="rgba(28,25,23,0.14)"/><path class="coffee-steam" d="M8 3.5v2M12 2.5v3M15 3.5v2"/></svg></span>`;

    document.querySelectorAll("[data-support-link]").forEach((el) => {
      el.setAttribute("href", supportUrl);
      if (el.classList.contains("coffee-btn")) {
        const label = cfg.supportLabel || "Buy me a coffee";
        el.innerHTML = `${coffeeSvg}<span data-support-label>${label}</span>`;
      }
    });

    if (cfg.supportLabel) {
      document.querySelectorAll("[data-support-label]").forEach((el) => {
        el.textContent = cfg.supportLabel;
      });
    }

    if (cfg.contactEmail) {
      document.querySelectorAll("[data-contact-email]").forEach((el) => {
        el.textContent = cfg.contactEmail;
        if (el.tagName === "A") {
          el.setAttribute("href", `mailto:${cfg.contactEmail}`);
        }
      });
    }
  }

  // 3. Google AdSense initialization (only loads script if publisher ID is configured)
  function initAdSense() {
    const pubId = (cfg.adsensePublisherId || "").trim();
    const slots = document.querySelectorAll("[data-ad-slot]");

    if (!pubId) {
      if (cfg.showAdPlaceholders) {
        slots.forEach((wrapper) => {
          const slotName = wrapper.getAttribute("data-ad-slot");
          wrapper.classList.add("visible");
          wrapper.textContent = `AdSense Slot (${slotName}) — Add your Publisher ID in config.js to activate`;
        });
      }
      return;
    }

    // Inject AdSense script once
    if (!document.querySelector('script[src*="pagead2.googlesyndication.com"]')) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(pubId)}`;
      script.crossOrigin = "anonymous";
      document.head.appendChild(script);
    }

    // Populate configured ad slots
    slots.forEach((wrapper) => {
      const slotKey = wrapper.getAttribute("data-ad-slot");
      const slotId = cfg.adSlots && cfg.adSlots[slotKey];
      if (!slotId) return;

      wrapper.classList.add("visible");
      wrapper.style.border = "none";
      wrapper.style.background = "transparent";
      wrapper.innerHTML = `<ins class="adsbygoogle" style="display:block;width:100%" data-ad-client="${pubId}" data-ad-slot="${slotId}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (_) {
        // AdSense script will process once loaded
      }
    });
  }

  // 4. Global Toast + Clipboard helpers
  let toastTimer = null;
  window.showToast = function (message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  };

  window.copyText = async function (text, label = "Copied to clipboard") {
    if (!text) {
      window.showToast("Nothing to copy");
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      window.showToast(label);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      window.showToast(label);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    bindConfig();
    updateThemeIcon();
    initAdSense();

    const toggleBtn = document.getElementById("themeToggleBtn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("devkit_theme_v2", next);
        updateThemeIcon();
      });
    }

    const isSubdir = /\/(tools|blog|templates|interview|shortcuts|glossary|daily|resources|simulators|compare|projects)\//.test(location.pathname);

    // Cookie consent banner (AdSense / GDPR friendly)
    if (!localStorage.getItem("syntraxel_cookie_ok")) {
      const bar = document.createElement("div");
      bar.className = "cookie-banner";
      const privHref = isSubdir ? "../privacy.html" : "privacy.html";
      bar.innerHTML = `<span>We use local storage for your preferences and may use cookies for Google AdSense. <a href="${privHref}">Privacy Policy</a></span><button id="cookieAcceptBtn" class="btn btn-primary btn-sm" type="button">Got it</button>`;
      document.body.appendChild(bar);
      bar.querySelector("#cookieAcceptBtn").addEventListener("click", () => {
        localStorage.setItem("syntraxel_cookie_ok", "1");
        bar.remove();
      });
    }

    // Register Offline PWA Service Worker
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      const swPath = isSubdir ? "../sw.js" : "sw.js";
      navigator.serviceWorker.register(swPath).catch(() => {});
    }
  });
})();
