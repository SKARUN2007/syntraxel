/**
 * Syntraxel — Vibrant macOS-Style Gradient App Icons with Crisp Duotone White SVGs
 */
(function () {
  const S = 'viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  const ICONS = {
    home: {
      grad: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)",
      glow: "rgba(99, 102, 241, 0.38)",
      svg: `<svg ${S}><rect x="3" y="3" width="7.5" height="7.5" rx="2" fill="rgba(255,255,255,0.22)"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2" fill="rgba(255,255,255,0.22)"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2" fill="rgba(255,255,255,0.22)"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" fill="rgba(255,255,255,0.22)"/></svg>`
    },
    json: {
      grad: "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)",
      glow: "rgba(2, 132, 199, 0.38)",
      svg: `<svg ${S}><path d="M8 3.5H7a2 2 0 0 0-2 2v4.3a2 2 0 0 1-1.6 2 2 2 0 0 1 1.6 2v4.7a2 2 0 0 0 2 2h1"/><path d="M16 20.5h1a2 2 0 0 0 2-2v-4.7a2 2 0 0 1 1.6-2 2 2 0 0 1-1.6-2V5.5a2 2 0 0 0-2-2h-1"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg>`
    },
    jwt: {
      grad: "linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)",
      glow: "rgba(124, 58, 237, 0.38)",
      svg: `<svg ${S}><path d="M12 2.5 4.5 5.8v5.7c0 5 3.2 8.7 7.5 10 4.3-1.3 7.5-5 7.5-10V5.8L12 2.5z" fill="rgba(255,255,255,0.2)"/><path d="m9 12.2 2 2 4.2-4.2"/></svg>`
    },
    regex: {
      grad: "linear-gradient(135deg, #f472b6 0%, #db2777 100%)",
      glow: "rgba(219, 39, 119, 0.38)",
      svg: `<svg ${S}><circle cx="10.5" cy="10.5" r="6.5" fill="rgba(255,255,255,0.2)"/><path d="m20.5 20.5-4.8-4.8"/><path d="M10.5 7.5v6"/><path d="M7.5 10.5h6"/></svg>`
    },
    base64: {
      grad: "linear-gradient(135deg, #22d3ee 0%, #0891b2 100%)",
      glow: "rgba(8, 145, 178, 0.38)",
      svg: `<svg ${S}><path d="M10 13a5 5 0 0 0 7.2.4l2.3-2.3a4.8 4.8 0 0 0-6.8-6.8l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.2-.4L4.5 12.9a4.8 4.8 0 0 0 6.8 6.8l1.5-1.5"/></svg>`
    },
    diff: {
      grad: "linear-gradient(135deg, #34d399 0%, #059669 100%)",
      glow: "rgba(5, 150, 105, 0.38)",
      svg: `<svg ${S}><circle cx="6.5" cy="6.5" r="2.8" fill="rgba(255,255,255,0.25)"/><circle cx="17.5" cy="17.5" r="2.8" fill="rgba(255,255,255,0.25)"/><path d="M13 6.5h2.5a2 2 0 0 1 2 2v6.2"/><path d="M11 17.5H8.5a2 2 0 0 1-2-2V9.3"/></svg>`
    },
    hash: {
      grad: "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)",
      glow: "rgba(217, 119, 6, 0.38)",
      svg: `<svg ${S}><line x1="4.5" y1="9" x2="19.5" y2="9"/><line x1="4.5" y1="15" x2="19.5" y2="15"/><line x1="10" y1="3.5" x2="8" y2="20.5"/><line x1="16" y1="3.5" x2="14" y2="20.5"/></svg>`
    },
    cron: {
      grad: "linear-gradient(135deg, #fb923c 0%, #ea580c 100%)",
      glow: "rgba(234, 88, 12, 0.38)",
      svg: `<svg ${S}><circle cx="12" cy="12" r="8.5" fill="rgba(255,255,255,0.2)"/><polyline points="12 7.5 12 12 15.5 14"/></svg>`
    },
    timestamp: {
      grad: "linear-gradient(135deg, #2dd4bf 0%, #0d9488 100%)",
      glow: "rgba(13, 148, 136, 0.38)",
      svg: `<svg ${S}><rect x="3.5" y="4.5" width="17" height="16" rx="2.5" fill="rgba(255,255,255,0.2)"/><line x1="16" y1="2.5" x2="16" y2="6.5"/><line x1="8" y1="2.5" x2="8" y2="6.5"/><line x1="3.5" y1="10" x2="20.5" y2="10"/><circle cx="12" cy="15" r="1.4" fill="currentColor" stroke="none"/></svg>`
    },
    subnet: {
      grad: "linear-gradient(135deg, #60a5fa 0%, #2563eb 100%)",
      glow: "rgba(37, 99, 235, 0.38)",
      svg: `<svg ${S}><circle cx="12" cy="12" r="8.5" fill="rgba(255,255,255,0.18)"/><line x1="4" y1="9.2" x2="20" y2="9.2"/><line x1="4" y1="14.8" x2="20" y2="14.8"/><path d="M12 3.5a13 13 0 0 0 0 17"/><path d="M12 3.5a13 13 0 0 1 0 17"/></svg>`
    },
    chmod: {
      grad: "linear-gradient(135deg, #fb7185 0%, #e11d48 100%)",
      glow: "rgba(225, 29, 72, 0.38)",
      svg: `<svg ${S}><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" fill="rgba(255,255,255,0.22)"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.3" fill="currentColor" stroke="none"/></svg>`
    },
    markdown: {
      grad: "linear-gradient(135deg, #818cf8 0%, #4f46e5 100%)",
      glow: "rgba(79, 70, 229, 0.38)",
      svg: `<svg ${S}><path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8L14 2.5z" fill="rgba(255,255,255,0.2)"/><polyline points="14 2.5 14 8 19.5 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>`
    },
    color: {
      grad: "linear-gradient(135deg, #f43f5e 0%, #ec4899 55%, #a855f7 100%)",
      glow: "rgba(236, 72, 153, 0.38)",
      svg: `<svg ${S}><path d="M12 2.5C6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.2-.3-.4-.6-.4-1 0-.9.7-1.6 1.6-1.6h1.6c3 0 5.5-2.5 5.5-5.5 0-4.6-4.2-8.2-9.5-8.2z" fill="rgba(255,255,255,0.2)"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="13" cy="6.8" r="1.1" fill="currentColor" stroke="none"/><circle cx="16.8" cy="10.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="7" cy="13" r="1.1" fill="currentColor" stroke="none"/></svg>`
    },
    sql: {
      grad: "linear-gradient(135deg, #14b8a6 0%, #0f766e 100%)",
      glow: "rgba(15, 118, 110, 0.38)",
      svg: `<svg ${S}><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" fill="rgba(255,255,255,0.28)"/><path d="M4.5 5.5v13c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13" fill="rgba(255,255,255,0.14)"/><path d="M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8"/></svg>`
    },
    csv: {
      grad: "linear-gradient(135deg, #4ade80 0%, #16a34a 100%)",
      glow: "rgba(22, 163, 74, 0.38)",
      svg: `<svg ${S}><rect x="3.5" y="3.5" width="17" height="17" rx="2.5" fill="rgba(255,255,255,0.2)"/><line x1="3.5" y1="9.2" x2="20.5" y2="9.2"/><line x1="3.5" y1="14.8" x2="20.5" y2="14.8"/><line x1="9.2" y1="3.5" x2="9.2" y2="20.5"/><line x1="14.8" y1="3.5" x2="14.8" y2="20.5"/></svg>`
    },
    "json-types": {
      grad: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
      glow: "rgba(29, 78, 216, 0.38)",
      svg: `<svg ${S}><polyline points="16.5 17.5 21.5 12 16.5 6.5"/><polyline points="7.5 6.5 2.5 12 7.5 17.5"/><line x1="14" y1="4.5" x2="10" y2="19.5"/></svg>`
    },
    curl: {
      grad: "linear-gradient(135deg, #f97316 0%, #c2410c 100%)",
      glow: "rgba(194, 65, 12, 0.38)",
      svg: `<svg ${S}><rect x="2.5" y="4" width="19" height="16" rx="3" fill="rgba(255,255,255,0.18)"/><polyline points="7 9.5 10.5 12.5 7 15.5"/><line x1="12.5" y1="15.5" x2="17" y2="15.5"/></svg>`
    },
    password: {
      grad: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
      glow: "rgba(4, 120, 87, 0.38)",
      svg: `<svg ${S}><circle cx="8" cy="15.5" r="4.2" fill="rgba(255,255,255,0.24)"/><path d="m20.5 3.5-9.2 9.2"/><path d="m15.5 8.5 2.8 2.8 2.7-2.7-2.8-2.8"/></svg>`
    },
    cheatsheets: {
      grad: "linear-gradient(135deg, #c084fc 0%, #9333ea 100%)",
      glow: "rgba(147, 51, 234, 0.38)",
      svg: `<svg ${S}><path d="M2.5 4h6a3.5 3.5 0 0 1 3.5 3.5V20a2.5 2.5 0 0 0-2.5-2.5h-7V4z" fill="rgba(255,255,255,0.22)"/><path d="M21.5 4h-6A3.5 3.5 0 0 0 12 7.5V20a2.5 2.5 0 0 1 2.5-2.5h7V4z" fill="rgba(255,255,255,0.14)"/></svg>`
    },
    "code-shot": {
      grad: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
      glow: "rgba(139, 92, 246, 0.42)",
      svg: `<svg ${S}><rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="rgba(255,255,255,0.2)"/><circle cx="12" cy="12" r="3.2" fill="rgba(255,255,255,0.25)"/><path d="M8.5 4.5 10 2.8h4l1.5 1.7"/></svg>`
    },
    qrcode: {
      grad: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
      glow: "rgba(15, 23, 42, 0.35)",
      svg: `<svg ${S}><rect x="3" y="3" width="7" height="7" rx="1.2" fill="rgba(255,255,255,0.24)"/><rect x="14" y="3" width="7" height="7" rx="1.2" fill="rgba(255,255,255,0.24)"/><rect x="3" y="14" width="7" height="7" rx="1.2" fill="rgba(255,255,255,0.24)"/><path d="M14 14h3v3h-3z" fill="currentColor" stroke="none"/><path d="M18 18h3v3h-3z" fill="currentColor" stroke="none"/><path d="M18 14h3v2h-3z" fill="currentColor" stroke="none"/></svg>`
    },
    "css-studio": {
      grad: "linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)",
      glow: "rgba(244, 63, 94, 0.4)",
      svg: `<svg ${S}><path d="M12 2.5 3.5 7.5 12 12.5l8.5-5L12 2.5z" fill="rgba(255,255,255,0.28)"/><path d="M3.5 12.5 12 17.5l8.5-5"/><path d="M3.5 17 12 22l8.5-5"/></svg>`
    },
    sorting: {
      grad: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
      glow: "rgba(6, 182, 212, 0.4)",
      svg: `<svg ${S}><rect x="3.5" y="13" width="3.5" height="7.5" rx="1" fill="rgba(255,255,255,0.25)"/><rect x="10.2" y="8" width="3.5" height="12.5" rx="1" fill="rgba(255,255,255,0.25)"/><rect x="17" y="4" width="3.5" height="16.5" rx="1" fill="rgba(255,255,255,0.25)"/></svg>`
    },
    playground: {
      grad: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
      glow: "rgba(236, 72, 153, 0.4)",
      svg: `<svg ${S}><polygon points="6 4 20 12 6 20 6 4" fill="rgba(255,255,255,0.28)"/></svg>`
    },
    quiz: {
      grad: "linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)",
      glow: "rgba(245, 158, 11, 0.4)",
      svg: `<svg ${S}><circle cx="12" cy="12" r="9" fill="rgba(255,255,255,0.2)"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 1.8-2.5 2-2.5 3.5"/><circle cx="12" cy="16.5" r=".8" fill="currentColor" stroke="none"/></svg>`
    },
    snippets: {
      grad: "linear-gradient(135deg, #10b981 0%, #0ea5e9 100%)",
      glow: "rgba(16, 185, 129, 0.4)",
      svg: `<svg ${S}><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" fill="rgba(255,255,255,0.24)"/></svg>`
    },
    "api-tester": {
      grad: "linear-gradient(135deg, #f97316 0%, #ef4444 100%)",
      glow: "rgba(249, 115, 22, 0.42)",
      svg: `<svg ${S}><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2" fill="rgba(255,255,255,0.24)"/></svg>`
    },
    "flexbox-studio": {
      grad: "linear-gradient(135deg, #ec4899 0%, #6366f1 100%)",
      glow: "rgba(99, 102, 241, 0.42)",
      svg: `<svg ${S}><rect x="3" y="3" width="18" height="7" rx="2" fill="rgba(255,255,255,0.24)"/><rect x="3" y="13" width="8" height="8" rx="2" fill="rgba(255,255,255,0.24)"/><rect x="14" y="13" width="7" height="8" rx="2" fill="rgba(255,255,255,0.24)"/></svg>`
    },
    pathfinder: {
      grad: "linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)",
      glow: "rgba(14, 165, 233, 0.42)",
      svg: `<svg ${S}><circle cx="5" cy="19" r="2.5" fill="rgba(255,255,255,0.3)"/><circle cx="19" cy="5" r="2.5" fill="rgba(255,255,255,0.3)"/><path d="M7.5 19H12a2 2 0 0 0 2-2V7a2 2 0 0 1 2-2h.5"/></svg>`
    },
    "resume-builder": {
      grad: "linear-gradient(135deg, #f43f5e 0%, #f97316 100%)",
      glow: "rgba(244, 63, 94, 0.4)",
      svg: `<svg ${S}><path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8L14 2.5z" fill="rgba(255,255,255,0.22)"/><circle cx="10" cy="10" r="2"/><path d="M8 16h8"/></svg>`
    },
    "invoice-gen": {
      grad: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
      glow: "rgba(16, 185, 129, 0.4)",
      svg: `<svg ${S}><path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21V3z" fill="rgba(255,255,255,0.22)"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/></svg>`
    },
    "image-compressor": {
      grad: "linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)",
      glow: "rgba(236, 72, 153, 0.4)",
      svg: `<svg ${S}><rect x="3" y="4" width="18" height="16" rx="3" fill="rgba(255,255,255,0.2)"/><circle cx="8.5" cy="9.5" r="1.5" fill="currentColor" stroke="none"/><path d="m21 16-5-5-6 6-2-2-5 5"/></svg>`
    },
    "emi-calc": {
      grad: "linear-gradient(135deg, #059669 0%, #0d9488 100%)",
      glow: "rgba(5, 150, 105, 0.4)",
      svg: `<svg ${S}><circle cx="12" cy="12" r="9" fill="rgba(255,255,255,0.2)"/><path d="M15 9.5a3 3 0 0 0-3-2.5c-1.7 0-3 1-3 2.5s1.3 2 3 2.5 3 1 3 2.5-1.3 2.5-3 2.5a3 3 0 0 1-3-2.5"/><line x1="12" y1="5.5" x2="12" y2="18.5"/></svg>`
    },
    pomodoro: {
      grad: "linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)",
      glow: "rgba(239, 68, 68, 0.4)",
      svg: `<svg ${S}><circle cx="12" cy="13" r="8" fill="rgba(255,255,255,0.2)"/><polyline points="12 9 12 13 15 15"/><line x1="9" y1="2.5" x2="15" y2="2.5"/></svg>`
    },
    compiler: {
      grad: "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)",
      glow: "rgba(79, 70, 229, 0.45)",
      svg: `<svg ${S}><rect x="2.5" y="4" width="19" height="16" rx="3" fill="rgba(255,255,255,0.18)"/><polyline points="7 9.5 10.5 12 7 14.5"/><line x1="12.5" y1="14.5" x2="17" y2="14.5"/></svg>`
    },
    diagrams: {
      grad: "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
      glow: "rgba(139, 92, 246, 0.42)",
      svg: `<svg ${S}><rect x="3" y="3" width="7" height="6" rx="1.5" fill="rgba(255,255,255,0.24)"/><rect x="14" y="15" width="7" height="6" rx="1.5" fill="rgba(255,255,255,0.24)"/><path d="M10 6h4a2 2 0 0 1 2 2v7"/></svg>`
    },
    "sql-sandbox": {
      grad: "linear-gradient(135deg, #0d9488 0%, #0284c7 100%)",
      glow: "rgba(13, 148, 136, 0.42)",
      svg: `<svg ${S}><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" fill="rgba(255,255,255,0.28)"/><path d="M4.5 5.5v13c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13" fill="rgba(255,255,255,0.14)"/><polygon points="10.5 10.5 15.5 13.5 10.5 16.5 10.5 10.5" fill="currentColor" stroke="none"/></svg>`
    },
    whiteboard: {
      grad: "linear-gradient(135deg, #f59e0b 0%, #ec4899 100%)",
      glow: "rgba(245, 158, 11, 0.42)",
      svg: `<svg ${S}><path d="M12 19l7-7 3 3-7 7-3-3z" fill="rgba(255,255,255,0.22)"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" fill="rgba(255,255,255,0.18)"/><circle cx="11" cy="11" r="1.5" fill="currentColor" stroke="none"/></svg>`
    },
    "typing-test": {
      grad: "linear-gradient(135deg, #6366f1 0%, #ec4899 100%)",
      glow: "rgba(99, 102, 241, 0.42)",
      svg: `<svg ${S}><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="rgba(255,255,255,0.2)"/><line x1="6" y1="9.5" x2="8" y2="9.5"/><line x1="11" y1="9.5" x2="13" y2="9.5"/><line x1="16" y1="9.5" x2="18" y2="9.5"/><line x1="7" y1="14.5" x2="17" y2="14.5"/></svg>`
    },
    "chart-maker": {
      grad: "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
      glow: "rgba(14, 165, 233, 0.42)",
      svg: `<svg ${S}><line x1="4" y1="20" x2="20" y2="20"/><rect x="5.5" y="11" width="3.5" height="9" rx="1" fill="rgba(255,255,255,0.28)"/><rect x="10.5" y="6" width="3.5" height="14" rx="1" fill="rgba(255,255,255,0.28)"/><rect x="15.5" y="9" width="3.5" height="11" rx="1" fill="rgba(255,255,255,0.28)"/></svg>`
    },
    "git-visualizer": {
      grad: "linear-gradient(135deg, #f97316 0%, #e11d48 100%)",
      glow: "rgba(249, 115, 22, 0.42)",
      svg: `<svg ${S}><circle cx="6" cy="6" r="2.5" fill="rgba(255,255,255,0.28)"/><circle cx="18" cy="6" r="2.5" fill="rgba(255,255,255,0.28)"/><circle cx="6" cy="18" r="2.5" fill="rgba(255,255,255,0.28)"/><path d="M6 8.5v7M18 8.5c0 4-4 5.5-9.5 6.5"/></svg>`
    },
    "voice-recorder": {
      grad: "linear-gradient(135deg, #e11d48 0%, #9333ea 100%)",
      glow: "rgba(225, 29, 72, 0.42)",
      svg: `<svg ${S}><rect x="9" y="2.5" width="6" height="11" rx="3" fill="rgba(255,255,255,0.24)"/><path d="M5 10.5a7 7 0 0 0 14 0"/><line x1="12" y1="17.5" x2="12" y2="21.5"/></svg>`
    }
  };

  const FALLBACK_STYLES = [
    { grad: "linear-gradient(135deg, #38bdf8 0%, #0284c7 100%)", glow: "rgba(2, 132, 199, 0.36)", svg: `<svg ${S}><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>` },
    { grad: "linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)", glow: "rgba(124, 58, 237, 0.36)", svg: `<svg ${S}><path d="M12 2.5 4.5 6v5.5c0 4.8 3.2 8.5 7.5 10 4.3-1.5 7.5-5.2 7.5-10V6L12 2.5z" fill="rgba(255,255,255,0.2)"/></svg>` },
    { grad: "linear-gradient(135deg, #34d399 0%, #059669 100%)", glow: "rgba(5, 150, 105, 0.36)", svg: `<svg ${S}><path d="M4 7h16M4 12h12M4 17h8"/></svg>` },
    { grad: "linear-gradient(135deg, #fb923c 0%, #ea580c 100%)", glow: "rgba(234, 88, 12, 0.36)", svg: `<svg ${S}><rect x="3" y="4" width="18" height="16" rx="2.5" fill="rgba(255,255,255,0.18)"/><polyline points="7 9.5 10.5 12.5 7 15.5"/><line x1="12.5" y1="15.5" x2="17" y2="15.5"/></svg>` },
    { grad: "linear-gradient(135deg, #f472b6 0%, #db2777 100%)", glow: "rgba(219, 39, 119, 0.36)", svg: `<svg ${S}><circle cx="12" cy="12" r="8" fill="rgba(255,255,255,0.2)"/><path d="M12 8v8M8 12h8"/></svg>` },
    { grad: "linear-gradient(135deg, #2dd4bf 0%, #0d9488 100%)", glow: "rgba(13, 148, 136, 0.36)", svg: `<svg ${S}><circle cx="12" cy="12" r="8.5" fill="rgba(255,255,255,0.18)"/><path d="M8 12h8M12 8l4 4-4 4"/></svg>` },
    { grad: "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)", glow: "rgba(217, 119, 6, 0.36)", svg: `<svg ${S}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="rgba(255,255,255,0.24)"/></svg>` },
    { grad: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)", glow: "rgba(79, 70, 229, 0.36)", svg: `<svg ${S}><rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="rgba(255,255,255,0.2)"/><path d="M8 12h8M12 8v8"/></svg>` }
  ];

  function hashId(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return h;
  }

  window.getToolIconHtml = function (id, className = "tool-nav-icon") {
    const item = ICONS[id] || FALLBACK_STYLES[hashId(String(id)) % FALLBACK_STYLES.length];
    return `<span class="${className}" style="--icon-grad:${item.grad};--icon-glow:${item.glow}">${item.svg}</span>`;
  };
})();
