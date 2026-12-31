(function () {
  const data = window.DESIGN_LANGUAGES_DATA;
  if (!data) {
    console.error("DESIGN_LANGUAGES_DATA missing — run scripts/build-web-data.py");
    return;
  }

  const INSTALL_MAP = {
    npx: {
      raw: "npx skills add Jai0401/design-languages",
      html: 'npx skills add <span class="tok-muted">Jai0401</span>/design-languages',
      note: "Universal CLI · Claude, Cursor, Codex, Antigravity & Gemini",
    },
    claude: {
      raw: "mkdir -p ~/.claude/skills && cp -r skills/design-languages ~/.claude/skills/",
      html: 'mkdir -p <span class="tok-muted">~/.claude/skills</span> &amp;&amp; cp -r skills/design-languages <span class="tok-muted">~/.claude/skills/</span>',
      note: "Global install for Claude Code",
    },
    cursor: {
      raw: "mkdir -p ~/.cursor/skills && cp -r skills/design-languages ~/.cursor/skills/",
      html: 'mkdir -p <span class="tok-muted">~/.cursor/skills</span> &amp;&amp; cp -r skills/design-languages <span class="tok-muted">~/.cursor/skills/</span>',
      note: "Global install for Cursor Agent skills",
    },
    antigravity: {
      raw: "mkdir -p ~/.gemini/config/skills && cp -r skills/design-languages ~/.gemini/config/skills/",
      html: 'mkdir -p <span class="tok-muted">~/.gemini/config/skills</span> &amp;&amp; cp -r skills/design-languages <span class="tok-muted">~/.gemini/config/skills/</span>',
      note: "Global install for Antigravity (or .agents/skills/ per workspace)",
    },
    codex: {
      raw: "mkdir -p ~/.agents/skills && cp -r skills/design-languages ~/.agents/skills/",
      html: 'mkdir -p <span class="tok-muted">~/.agents/skills</span> &amp;&amp; cp -r skills/design-languages <span class="tok-muted">~/.agents/skills/</span>',
      note: "Universal .agents/skills/ path for Codex & agentskills.io",
    },
  };

  // Lookup map: archetype name -> archetype object
  const archByName = {};
  data.archetypes.forEach((a) => {
    archByName[a.name] = a;
  });

  // Pre-assign stable 1-based corpus index
  data.systems.forEach((s, i) => {
    s._index = i + 1;
  });

  const state = {
    agent: "npx",
    activeArchetypeSlug: null,
    sandboxMode: "default",
    filterArchetypeName: null,
    category: "All",
    search: "",
    density: "comfortable",
    sortKey: "index",
    sortDir: "asc",
    page: 1,
    pageSize: 25,
    showAll: false,
    flags: { tokens: false, repo: false, motion: false, voice: false, figma: false },
    filteredList: data.systems.slice(),
    drawerId: null,
  };

  // DOM refs
  const themeToggle = document.getElementById("theme-toggle");
  const themeLabel = document.getElementById("theme-label");
  const quickSearchBtn = document.getElementById("quick-search-btn");
  const installCmd = document.getElementById("install-cmd");
  const installNote = document.getElementById("install-note");
  const copyInstallBtn = document.getElementById("copy-install");
  const archGrid = document.getElementById("archetype-grid");
  const specimenPanel = document.getElementById("archetype-specimen");
  const catPills = document.getElementById("category-pills");
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  const searchKbd = document.getElementById("search-kbd");
  const clearBtn = document.getElementById("clear-filters");
  const emptyReset = document.getElementById("empty-reset");
  const tableWrap = document.getElementById("table-wrap");
  const resultsCount = document.getElementById("results-count");
  const activeArchChip = document.getElementById("active-archetype-chip");
  const tbody = document.getElementById("catalog-tbody");
  const emptyState = document.getElementById("empty-state");
  const tableFooter = document.getElementById("table-footer");
  const pageSummary = document.getElementById("page-summary");
  const pageControls = document.getElementById("page-controls");
  const pagePrev = document.getElementById("page-prev");
  const pageNext = document.getElementById("page-next");
  const pageIndicator = document.getElementById("page-indicator");
  const pageShowAll = document.getElementById("page-show-all");
  const drawer = document.getElementById("detail-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const drawerCategory = document.getElementById("drawer-category");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerSwatchBar = document.getElementById("drawer-swatch-bar");
  const drawerBody = document.getElementById("drawer-body");
  const drawerPrev = document.getElementById("drawer-prev");
  const drawerNext = document.getElementById("drawer-next");
  const drawerPos = document.getElementById("drawer-pos");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;
  let copyTimer = null;
  let lastTrigger = null;

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 1800);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(label || "Copied to clipboard");
  }

  function highlightCssTokens(css) {
    return css
      .split("\n")
      .map((rawLine) => {
        const line = esc(rawLine);
        if (/^\s*\/\*/.test(rawLine)) {
          return `<span class="css-comment">${line}</span>`;
        }
        const propMatch = rawLine.match(/^(\s*)(--[a-z0-9-]+)(\s*:\s*)([^;]+)(;.*)$/);
        if (propMatch) {
          const [, indent, prop, colon, val, rest] = propMatch;
          const trimmed = val.trim();
          const isColor = /^(#[0-9a-fA-F]{3,8}|rgba?\([^)]+\)|oklch\([^)]+\))$/.test(trimmed);
          const dot = isColor
            ? `<span class="color-dot" style="background:${esc(trimmed)}"></span>`
            : "";
          return `${indent}<span class="css-prop">${esc(prop)}</span>${esc(colon)}${dot}<span class="css-val">${esc(val)}</span>${esc(rest)}`;
        }
        if (/^(:root|\[data-theme|})/.test(rawLine.trim())) {
          return `<span class="css-sel">${line}</span>`;
        }
        return line;
      })
      .join("\n");
  }

  // Theme
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeLabel.textContent = theme === "dark" ? "Light" : "Dark";
    try {
      localStorage.setItem("dl-theme", theme);
    } catch {}
  }

  const savedTheme = (() => {
    try {
      return localStorage.getItem("dl-theme");
    } catch {
      return null;
    }
  })();
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

  themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  quickSearchBtn.addEventListener("click", () => {
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => searchInput.focus(), 220);
  });

  // KPI Ribbon
  const total = data.meta.total_systems;
  const repoPct = Math.round((data.meta.with_repo / total) * 100);
  const tokPct = Math.round((data.meta.with_tokens / total) * 100);
  document.getElementById("stat-systems").textContent = total;
  document.getElementById("stat-archetypes").textContent = data.meta.total_archetypes;
  document.getElementById("stat-repos").textContent = data.meta.with_repo;
  document.getElementById("stat-tokens").textContent = data.meta.with_tokens;
  document.getElementById("bar-repos").style.width = `${repoPct}%`;
  document.getElementById("bar-tokens").style.width = `${tokPct}%`;
  document.getElementById("cap-repos").textContent = `${repoPct}% open source`;
  document.getElementById("cap-tokens").textContent = `${tokPct}% explicit tokens`;
  document.getElementById("catalog-total").textContent = total;

  // Terminal Install Console
  function renderInstall() {
    const entry = INSTALL_MAP[state.agent];
    installCmd.innerHTML = entry.html;
    installNote.textContent = entry.note;
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      state.agent = btn.dataset.agent;
      renderInstall();
    });
  });

  copyInstallBtn.addEventListener("click", () => {
    copyText(INSTALL_MAP[state.agent].raw, "Install command copied");
    copyInstallBtn.classList.add("copied");
    copyInstallBtn.setAttribute("aria-label", "Copied");
    copyInstallBtn.setAttribute("title", "Copied");
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => {
      copyInstallBtn.classList.remove("copied");
      copyInstallBtn.setAttribute("aria-label", "Copy install command");
      copyInstallBtn.setAttribute("title", "Copy");
    }, 1600);
  });

  // 10 Bespoke Archetype Specimen Thumbnails
  function renderArchetypeThumbnail(a) {
    switch (a.slug) {
      case "swiss-monochrome":
        return `
          <div class="thumb-frame thumb-swiss" aria-hidden="true">
            <div class="ts-top"><span>01 / SWISS</span><i class="ts-dot"></i></div>
            <div class="ts-mid">
              <div class="ts-cell"><span class="ts-word">Geist.</span><span class="ts-meta">1px grid</span></div>
              <div class="ts-cell"><span class="ts-meta">LATENCY</span><strong style="font-family:var(--font-mono);font-size:12px">12ms</strong></div>
            </div>
            <div class="ts-foot"><span class="ts-meta">prod · iad1</span><span class="ts-cta">Deploy</span></div>
          </div>`;
      case "developer-dark":
        return `
          <div class="thumb-frame thumb-dev" aria-hidden="true">
            <div class="td-rail"><i class="on"></i><i></i><i></i><i></i></div>
            <div class="td-main">
              <div class="td-bar"><span>Search logs…</span><span class="td-kbd">⌘K</span></div>
              <div class="td-log"><span class="td-ok">200</span><span class="td-path">/v2/tokens</span><span class="td-ms">14ms</span></div>
              <div class="td-log"><span class="td-ok">200</span><span class="td-path">/v2/themes</span><span class="td-ms">21ms</span></div>
              <div class="td-log"><span class="td-warn">304</span><span class="td-path">/v2/icons</span><span class="td-ms">4ms</span></div>
            </div>
          </div>`;
      case "enterprise-dense":
        return `
          <div class="thumb-frame thumb-ent" aria-hidden="true">
            <div class="te-top"><span>Console / Orders</span><span>UTC</span></div>
            <div class="te-body">
              <div class="te-nav"><i class="on"></i><i></i><i></i><i></i><i></i></div>
              <div class="te-table">
                <div class="te-row hd"><span>Acct</span><span>St</span><span class="te-num">Amt</span></div>
                <div class="te-row"><span>AC-410</span><span><i class="te-dot" style="background:#0C7A4B"></i>OK</span><span class="te-num">$4.2k</span></div>
                <div class="te-row"><span>AC-411</span><span><i class="te-dot" style="background:#0B5FFF"></i>Run</span><span class="te-num">$1.8k</span></div>
                <div class="te-row"><span>AC-412</span><span><i class="te-dot" style="background:#C52828"></i>Err</span><span class="te-num">$920</span></div>
              </div>
            </div>
          </div>`;
      case "platform-native":
        return `
          <div class="thumb-frame thumb-os" aria-hidden="true">
            <div class="to-sheet">
              <div class="to-row"><span>Dark Mode</span><i class="to-switch"></i></div>
              <div class="to-row"><span>Haptics</span><i class="to-switch off"></i></div>
              <div class="to-row"><span>Display</span><span class="to-chev">›</span></div>
            </div>
          </div>`;
      case "humanist-consumer":
        return `
          <div class="thumb-frame thumb-warm" aria-hidden="true">
            <div class="tw-hero">
              <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                <circle cx="152" cy="18" r="10" fill="#FFF7E6" opacity="0.9"></circle>
                <path d="M0 44 Q45 20 96 38 T200 32 V60 H0 Z" fill="#0F766E" opacity="0.65"></path>
                <path d="M0 50 Q65 30 130 46 T200 42 V60 H0 Z" fill="#0B534D"></path>
              </svg>
              <span class="tw-rate">★ 4.9</span>
            </div>
            <div class="tw-body">
              <div><div class="tw-title">Cedar Cabin</div><div class="tw-sub">2 guests · $140/nt</div></div>
              <span class="tw-pill">Book</span>
            </div>
          </div>`;
      case "playful-expressive":
        return `
          <div class="thumb-frame thumb-play" aria-hidden="true">
            <div class="tp-top"><span class="tp-badge">LVL 4</span><span class="tp-streak">🔥 12 days</span></div>
            <div class="tp-bar"><span></span></div>
            <span class="tp-btn">Keep going!</span>
          </div>`;
      case "editorial-publishing":
        return `
          <div class="thumb-frame thumb-ed" aria-hidden="true">
            <div class="ted-rule"></div>
            <span class="ted-kicker">Essay · Issue 09</span>
            <div class="ted-title">The Swiss Grid</div>
            <div class="ted-cols">
              <div><i></i><i class="s"></i><i></i></div>
              <div><i></i><i></i><i class="s"></i></div>
            </div>
          </div>`;
      case "civic-accessible":
        return `
          <div class="thumb-frame thumb-civic" aria-hidden="true">
            <div class="tc-banner"><span>GOV.UK</span><span style="font-weight:400;font-size:7px">Service</span></div>
            <div class="tc-body">
              <span class="tc-lbl">Post code</span>
              <div class="tc-input">SW1A 2AA</div>
              <span class="tc-btn">Continue</span>
            </div>
          </div>`;
      case "automotive-industrial":
        return `
          <div class="thumb-frame thumb-auto" aria-hidden="true">
            <i class="ta-stripe"></i>
            <div class="ta-top"><span>RANGE · EV</span><span class="ta-mode">SPORT</span></div>
            <div class="ta-readout"><span class="ta-num">482</span><span class="ta-unit">km</span></div>
            <div class="ta-gauge">
              <i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i>
              <i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i>
              <i class="red"></i><i class="red"></i><i></i><i></i>
            </div>
          </div>`;
      case "headless-composable":
      default:
        return `
          <div class="thumb-frame thumb-headless" aria-hidden="true">
            <div class="th-slot">
              <span class="th-tag">&lt;Dialog.Root&gt;</span>
              <div class="th-inner"><span>Slot: Content</span><span class="th-state">open</span></div>
            </div>
            <div class="th-tokens">
              <span class="th-tok" style="background:oklch(0.54 0.18 262)"></span>
              <span class="th-tok" style="background:oklch(0.7 0.16 262)"></span>
              <span class="th-tok" style="background:oklch(0.52 0.15 152)"></span>
              <span class="th-tok" style="background:oklch(0.2 0.01 260)"></span>
            </div>
          </div>`;
    }
  }

  // 10 Bespoke Interactive Live Sandboxes
  function renderArchetypeSandbox(a, sw) {
    switch (a.slug) {
      case "swiss-monochrome":
        return `
          <div style="background:${esc(sw.surface)};border:1px solid ${esc(sw.border)};border-radius:2px;overflow:hidden">
            <div style="display:flex;justify-content:space-between;padding:10px 14px;border-bottom:1px solid ${esc(sw.border)};font-family:var(--font-mono);font-size:11px;color:${esc(sw.ink_muted)}">
              <span>deployment / prod</span><span style="color:${esc(sw.accent)}">● Ready</span>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid ${esc(sw.border)}">
              <div style="padding:14px"><div style="font-size:10px;font-family:var(--font-mono);color:${esc(sw.ink_muted)}">REGION</div><div style="font-size:18px;font-weight:700;letter-spacing:-0.03em">iad1</div></div>
              <div style="padding:14px;border-left:1px solid ${esc(sw.border)}"><div style="font-size:10px;font-family:var(--font-mono);color:${esc(sw.ink_muted)}">BUILD</div><div style="font-size:18px;font-weight:700;font-variant-numeric:tabular-nums">12.4s</div></div>
            </div>
            <div style="padding:12px 14px;display:flex;gap:8px">
              <span class="sb-btn" style="background:${esc(sw.ink)};color:${esc(sw.bg)};border-radius:2px">Promote</span>
              <span class="sb-btn" style="color:${esc(sw.ink)};border-color:${esc(sw.border)};border-radius:2px">Inspect</span>
            </div>
          </div>`;
      case "developer-dark":
        return `
          <div style="background:${esc(sw.surface)};border:1px solid ${esc(sw.border)};border-radius:${esc(sw.radius_md)};overflow:hidden;font-family:var(--font-mono);font-size:11.5px">
            <div style="display:flex;justify-content:space-between;padding:8px 12px;border-bottom:1px solid ${esc(sw.border)};background:${esc(sw.surface_subtle)};color:${esc(sw.ink_muted)}">
              <span>GET /api/v2/telemetry</span><span style="color:${esc(sw.accent)}">● live</span>
            </div>
            <div style="padding:10px 12px;display:flex;flex-direction:column;gap:7px">
              <div style="display:flex;justify-content:space-between"><span><span style="color:${esc(sw.success)}">200</span> /v2/tokens</span><span style="color:${esc(sw.ink_muted)}">14ms</span></div>
              <div style="display:flex;justify-content:space-between"><span><span style="color:${esc(sw.success)}">200</span> /v2/themes/dark</span><span style="color:${esc(sw.ink_muted)}">22ms</span></div>
              <div style="display:flex;justify-content:space-between"><span><span style="color:${esc(sw.accent)}">304</span> /v2/icons.svg</span><span style="color:${esc(sw.ink_muted)}">4ms</span></div>
            </div>
          </div>`;
      case "enterprise-dense":
        return `
          <div style="background:${esc(sw.surface)};border:1px solid ${esc(sw.border)};border-radius:${esc(sw.radius_sm)};overflow:hidden">
            <table class="sb-table" style="color:${esc(sw.ink)}">
              <thead style="background:${esc(sw.surface_subtle)};color:${esc(sw.ink_muted)}">
                <tr><th style="border-color:${esc(sw.border)}">Account</th><th style="border-color:${esc(sw.border)}">Status</th><th class="num" style="border-color:${esc(sw.border)}">Amount</th></tr>
              </thead>
              <tbody>
                <tr><td style="border-color:${esc(sw.border)}">ENT-4109</td><td style="border-color:${esc(sw.border)};color:${esc(sw.success)}">● Settled</td><td class="num" style="border-color:${esc(sw.border)}">$48,290.40</td></tr>
                <tr><td style="border-color:${esc(sw.border)}">ENT-4110</td><td style="border-color:${esc(sw.border)};color:${esc(sw.accent)}">● Pending</td><td class="num" style="border-color:${esc(sw.border)}">$12,840.00</td></tr>
                <tr><td style="border-color:${esc(sw.border)}">ENT-4111</td><td style="border-color:${esc(sw.border)};color:${esc(sw.ink_muted)}">● Queued</td><td class="num" style="border-color:${esc(sw.border)}">$6,120.75</td></tr>
              </tbody>
            </table>
          </div>`;
      case "platform-native":
        return `
          <div style="background:${esc(sw.surface)};border:1px solid ${esc(sw.border)};border-radius:${esc(sw.radius_md)};overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.08)">
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-bottom:1px solid ${esc(sw.border)}">
              <div><div style="font-size:13px;font-weight:600">Automatic Appearance</div><div style="font-size:11px;color:${esc(sw.ink_muted)}">Match system light/dark mode</div></div>
              <button type="button" class="sb-switch-btn" role="switch" aria-checked="true" aria-label="Toggle automatic appearance" style="background:${esc(sw.accent)}"></button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 14px">
              <div><div style="font-size:13px;font-weight:600">Reduce Transparency</div><div style="font-size:11px;color:${esc(sw.ink_muted)}">Use opaque sheet backgrounds</div></div>
              <button type="button" class="sb-switch-btn" role="switch" aria-checked="false" aria-label="Toggle reduce transparency" style="background:rgba(128,128,128,0.38)"></button>
            </div>
          </div>`;
      case "humanist-consumer":
        return `
          <div style="background:${esc(sw.surface)};border:1px solid ${esc(sw.border)};border-radius:16px;padding:10px;display:flex;flex-direction:column;gap:12px">
            <div style="height:68px;border-radius:11px;overflow:hidden;background:linear-gradient(160deg,#F6D8B8 0%,#E7A97C 52%,#0F766E 100%)">
              <svg viewBox="0 0 320 72" preserveAspectRatio="none" style="width:100%;height:100%;display:block">
                <circle cx="250" cy="24" r="14" fill="#FFF7E6" opacity="0.9"></circle>
                <path d="M0 54 Q70 26 150 48 T320 38 V72 H0 Z" fill="#0F766E" opacity="0.68"></path>
                <path d="M0 60 Q110 38 220 56 T320 50 V72 H0 Z" fill="#0B534D"></path>
              </svg>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:0 4px 4px">
              <div><div style="font-size:15px;font-weight:700">Cascade Cedar Cabin</div><div style="font-size:12px;color:${esc(sw.ink_muted)}">★ 4.9 · Free cancellation · $140 / night</div></div>
              <span class="sb-btn" style="background:${esc(sw.accent)};color:${esc(sw.accent_ink)};border-radius:9999px">Reserve</span>
            </div>
          </div>`;
      case "playful-expressive":
        return `
          <div style="background:${esc(sw.surface)};border:2px solid ${esc(sw.border_strong)};border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="background:${esc(sw.accent_soft)};color:${esc(sw.accent)};font-size:11px;font-weight:800;padding:3px 10px;border-radius:9999px">LEVEL 4</span>
              <span style="font-size:12px;font-weight:700">12-day streak</span>
            </div>
            <div style="height:14px;border-radius:9999px;background:${esc(sw.accent_soft)};border:2px solid ${esc(sw.border_strong)};overflow:hidden">
              <span style="display:block;width:78%;height:100%;background:${esc(sw.accent)}"></span>
            </div>
            <button type="button" class="sb-btn sb-btn-3d" style="background:${esc(sw.accent)};color:${esc(sw.accent_ink)};border-color:${esc(sw.border_strong)};border-radius:12px;text-align:center">Complete daily lesson</button>
          </div>`;
      case "editorial-publishing":
        return `
          <div style="background:${esc(sw.surface)};border:1px solid ${esc(sw.border)};padding:16px;border-radius:0px">
            <div style="border-top:2px solid ${esc(sw.ink)};border-bottom:1px solid ${esc(sw.ink)};height:5px;margin-bottom:10px"></div>
            <div style="font-family:var(--font-mono);font-size:10px;letter-spacing:0.12em;text-transform:uppercase;color:${esc(sw.accent)};margin-bottom:6px">Architecture · Essay</div>
            <div style="font-family:Georgia,'Times New Roman',serif;font-size:26px;line-height:1.05;margin-bottom:10px">Why calm grids outlast visual trends</div>
            <p style="margin:0;padding-top:10px;border-top:1px solid ${esc(sw.border)};font-size:12.5px;color:${esc(sw.ink_muted)};line-height:1.55">Typography, measure, and decisive hairline rules carry authority long after decorative gradients fade.</p>
          </div>`;
      case "civic-accessible":
        return `
          <div style="background:${esc(sw.surface)};border:2px solid ${esc(sw.border_strong)};padding:16px;border-radius:0px">
            <label for="sb-civic-field" style="display:block;font-weight:700;font-size:14px;margin-bottom:4px">Enter your postcode</label>
            <span style="display:block;font-size:12px;color:${esc(sw.ink_muted)};margin-bottom:8px">For example, SW1A 2AA</span>
            <input id="sb-civic-field" class="sb-civic-input" type="text" value="SW1A 2AA" style="background:${esc(sw.bg)};color:${esc(sw.ink)};border-color:${esc(sw.border_strong)}" />
            <span class="sb-btn" style="background:${esc(sw.success)};color:#FFFFFF;border-radius:0px;box-shadow:0 2px 0 #002D18">Continue</span>
          </div>`;
      case "automotive-industrial":
        return `
          <div style="background:${esc(sw.surface)};border:1px solid ${esc(sw.border)};border-left:3px solid ${esc(sw.accent)};padding:14px 16px;border-radius:2px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <span style="font-family:var(--font-mono);font-size:10px;letter-spacing:0.1em;color:${esc(sw.ink_muted)}">RANGE · TELEMETRY</span>
              <div class="sb-mode-tabs" style="border-color:${esc(sw.border)}">
                <button type="button" class="sb-mode-tab" data-drive="Eco">Eco</button>
                <button type="button" class="sb-mode-tab" data-drive="Sport" style="background:${esc(sw.accent)};color:${esc(sw.accent_ink)}">Sport</button>
                <button type="button" class="sb-mode-tab" data-drive="Track">Track</button>
              </div>
            </div>
            <div style="display:flex;align-items:baseline;gap:6px"><span id="sb-auto-val" style="font-family:var(--font-mono);font-size:36px;font-weight:600;line-height:1;font-variant-numeric:tabular-nums">482</span><span style="font-family:var(--font-mono);font-size:12px;color:${esc(sw.ink_muted)}">km</span></div>
            <div class="sb-gauge-bar">${Array.from({ length: 16 }, (_, i) => `<i style="background:${i < 10 ? sw.ink : i < 13 ? sw.accent : ""}"></i>`).join("")}</div>
          </div>`;
      case "headless-composable":
      default:
        return `
          <div style="background:${esc(sw.surface)};border:1.5px dashed ${esc(sw.accent)};padding:14px;border-radius:6px">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-family:var(--font-mono);font-size:10.5px">
              <span style="color:${esc(sw.accent)};font-weight:600">&lt;Popover.Root&gt;</span>
              <span id="sb-hl-state" style="background:${esc(sw.accent_soft)};color:${esc(sw.accent)};padding:2px 6px;border-radius:3px">data-state="open"</span>
            </div>
            <button type="button" id="sb-hl-trigger" class="sb-headless-trigger" aria-expanded="true" style="background:${esc(sw.surface_subtle)};color:${esc(sw.ink)};border-color:${esc(sw.border_strong)};border-radius:${esc(sw.radius_sm)}">Toggle Popover Trigger</button>
            <div id="sb-hl-pop" class="sb-headless-popover" style="border-color:${esc(sw.border_strong)};background:${esc(sw.bg)};border-radius:${esc(sw.radius_sm)}">
              Unstyled WAI-ARIA slot — swap one <code>:root</code> token block to wear any brand theme.
            </div>
          </div>`;
    }
  }

  // 10 Archetype Specimen Cards
  function renderArchetypes() {
    archGrid.innerHTML = data.archetypes
      .map((a) => {
        const activeCls = state.activeArchetypeSlug === a.slug ? " active" : "";
        return `
          <button type="button" role="listitem" class="arch-card${activeCls}" data-slug="${esc(a.slug)}">
            ${renderArchetypeThumbnail(a)}
            <div class="arch-card-top">
              <span class="arch-name">${esc(a.name)}</span>
              <span class="arch-count">${a.count}</span>
            </div>
            <p class="arch-thesis">${esc(a.thesis)}</p>
          </button>
        `;
      })
      .join("");

    archGrid.querySelectorAll(".arch-card").forEach((card) => {
      card.addEventListener("click", () => {
        const slug = card.dataset.slug;
        if (state.activeArchetypeSlug === slug) {
          state.activeArchetypeSlug = null;
        } else {
          state.activeArchetypeSlug = slug;
          state.sandboxMode = "default";
        }
        renderArchetypes();
        renderSpecimen();
      });
    });
  }

  function renderSpecimen() {
    if (!state.activeArchetypeSlug) {
      specimenPanel.hidden = true;
      return;
    }
    const a = data.archetypes.find((x) => x.slug === state.activeArchetypeSlug);
    if (!a) return;

    const sw = state.sandboxMode === "default" ? a.swatches : a.alt_swatches;
    const isDefaultDark = a.default_mode === "dark";
    const defaultLabel = isDefaultDark ? "Dark (default)" : "Light (default)";
    const altLabel = isDefaultDark ? "Light" : "Dark";
    const prompt = `Use the design-languages skill. Adopt the "${a.name}" archetype (${a.playbook_path}), define its CSS custom properties, and follow its layout and WCAG AA guardrails.`;

    specimenPanel.innerHTML = `
      <div class="specimen-header">
        <div>
          <p class="eyebrow">${esc(a.count)} verified systems · ${esc(a.slug)}.md</p>
          <h3 class="specimen-title">${esc(a.title)}</h3>
          <p class="section-sub" style="max-width:600px">${esc(a.best_fit)}</p>
        </div>
        <div class="specimen-actions">
          <button type="button" class="copy-btn" id="spec-copy-prompt">Copy Agent Prompt</button>
          <button type="button" class="copy-btn secondary" id="spec-copy-css">Copy CSS Tokens</button>
          <button type="button" class="copy-btn secondary" id="spec-filter">Filter ${a.count} Systems</button>
        </div>
      </div>
      <div class="specimen-grid">
        <div>
          <div class="sandbox-bar">
            <span class="eyebrow" style="margin:0">Interactive Token Sandbox</span>
            <div class="sandbox-toggle" role="group" aria-label="Specimen theme mode">
              <button type="button" class="sandbox-mode-btn${state.sandboxMode === "default" ? " active" : ""}" data-mode="default">${defaultLabel}</button>
              <button type="button" class="sandbox-mode-btn${state.sandboxMode === "alt" ? " active" : ""}" data-mode="alt">${altLabel}</button>
            </div>
          </div>
          <div class="specimen-sandbox" style="background:${esc(sw.bg)};color:${esc(sw.ink)};border-color:${esc(sw.border)};border-radius:${esc(sw.radius_md)}">
            ${renderArchetypeSandbox(a, sw)}
          </div>
          <p class="eyebrow" style="margin-bottom:6px">Flagship References</p>
          <ul class="flagship-list">
            ${a.flagships
              .map(
                (f) => `<li><a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.label)}</a> — ${esc(f.lesson)}</li>`
              )
              .join("")}
          </ul>
        </div>
        <div>
          <p class="eyebrow" style="margin-bottom:8px">Starter CSS Custom Properties</p>
          <pre class="token-pre"><code>${highlightCssTokens(a.tokens_css)}</code></pre>
        </div>
      </div>
    `;
    specimenPanel.hidden = false;

    specimenPanel.querySelectorAll(".sandbox-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.sandboxMode = btn.dataset.mode;
        renderSpecimen();
      });
    });

    // Live interactive micro-controls inside bespoke sandboxes
    specimenPanel.querySelectorAll(".sb-switch-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("aria-checked") !== "true";
        btn.setAttribute("aria-checked", String(next));
        btn.style.background = next ? sw.accent : "rgba(128,128,128,0.38)";
      });
    });

    specimenPanel.querySelectorAll(".sb-mode-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ranges = { Eco: "524", Sport: "482", Track: "361" };
        specimenPanel.querySelectorAll(".sb-mode-tab").forEach((b) => {
          b.style.background = "transparent";
          b.style.color = "inherit";
        });
        btn.style.background = sw.accent;
        btn.style.color = sw.accent_ink;
        const val = document.getElementById("sb-auto-val");
        if (val) val.textContent = ranges[btn.dataset.drive] || "482";
      });
    });

    const hlTrigger = document.getElementById("sb-hl-trigger");
    if (hlTrigger) {
      hlTrigger.addEventListener("click", () => {
        const pop = document.getElementById("sb-hl-pop");
        const st = document.getElementById("sb-hl-state");
        const isOpen = hlTrigger.getAttribute("aria-expanded") === "true";
        hlTrigger.setAttribute("aria-expanded", String(!isOpen));
        pop.hidden = isOpen;
        st.textContent = `data-state="${!isOpen ? "open" : "closed"}"`;
      });
    }

    document.getElementById("spec-copy-prompt").addEventListener("click", () => {
      copyText(prompt, "Agent prompt copied");
    });
    document.getElementById("spec-copy-css").addEventListener("click", () => {
      copyText(a.tokens_css, "CSS tokens copied");
    });
    document.getElementById("spec-filter").addEventListener("click", () => {
      state.filterArchetypeName = a.name;
      state.category = "All";
      state.page = 1;
      renderCategoryPills();
      renderCatalog();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    });
  }

  // Category pills
  function renderCategoryPills() {
    const pills = [{ name: "All", count: total }, ...data.meta.categories];
    catPills.innerHTML = pills
      .map((c) => {
        const active = state.category === c.name ? " active" : "";
        return `<button type="button" class="cat-pill${active}" data-cat="${esc(c.name)}">${esc(c.name)} (${c.count})</button>`;
      })
      .join("");

    catPills.querySelectorAll(".cat-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        state.page = 1;
        renderCategoryPills();
        renderCatalog();
      });
    });
  }

  // Density toggle
  document.querySelectorAll(".density-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.density = btn.dataset.density;
      tableWrap.setAttribute("data-density", state.density);
      document.querySelectorAll(".density-btn").forEach((b) => {
        const active = b.dataset.density === state.density;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
    });
  });

  // Sort headers
  function updateSortUI() {
    document.querySelectorAll(".sort-btn").forEach((btn) => {
      const th = btn.closest("th");
      const ind = btn.querySelector(".sort-ind");
      if (btn.dataset.sort === state.sortKey) {
        th.setAttribute("aria-sort", state.sortDir === "asc" ? "ascending" : "descending");
        ind.textContent = state.sortDir === "asc" ? "↑" : "↓";
      } else {
        th.setAttribute("aria-sort", "none");
        ind.textContent = "";
      }
    });
  }

  document.querySelectorAll(".sort-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort;
      if (state.sortKey === key) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDir = "asc";
      }
      state.page = 1;
      renderCatalog();
    });
  });

  // Capability chips
  document.querySelectorAll(".chip-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const flag = btn.dataset.flag;
      state.flags[flag] = !state.flags[flag];
      state.page = 1;
      btn.setAttribute("aria-pressed", String(state.flags[flag]));
      renderCatalog();
    });
  });

  // Search
  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value.trim().toLowerCase();
    state.page = 1;
    searchClear.hidden = !e.target.value;
    searchKbd.hidden = Boolean(e.target.value);
    renderCatalog();
  });

  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    state.search = "";
    state.page = 1;
    searchClear.hidden = true;
    searchKbd.hidden = false;
    renderCatalog();
    searchInput.focus();
  });

  function resetAllFilters() {
    state.search = "";
    state.category = "All";
    state.filterArchetypeName = null;
    state.flags = { tokens: false, repo: false, motion: false, voice: false, figma: false };
    state.sortKey = "index";
    state.sortDir = "asc";
    state.page = 1;
    state.showAll = false;
    searchInput.value = "";
    searchClear.hidden = true;
    searchKbd.hidden = false;
    document.querySelectorAll(".chip-toggle").forEach((b) => b.setAttribute("aria-pressed", "false"));
    renderCategoryPills();
    renderCatalog();
  }

  pagePrev.addEventListener("click", () => {
    if (state.page > 1) {
      state.page -= 1;
      renderCatalog();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    }
  });

  pageNext.addEventListener("click", () => {
    const totalPages = Math.max(1, Math.ceil(state.filteredList.length / state.pageSize));
    if (state.page < totalPages) {
      state.page += 1;
      renderCatalog();
      document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
    }
  });

  pageShowAll.addEventListener("click", () => {
    state.showAll = !state.showAll;
    state.page = 1;
    renderCatalog();
  });

  clearBtn.addEventListener("click", resetAllFilters);
  emptyReset.addEventListener("click", resetAllFilters);

  function renderCatalog() {
    const tokens = state.search ? state.search.split(/\s+/) : [];
    const filtered = data.systems.filter((s) => {
      if (state.category !== "All" && s.category !== state.category) return false;
      if (state.filterArchetypeName && s.aesthetic_archetype !== state.filterArchetypeName) return false;
      if (state.flags.tokens && !s.whats_inside.includes("Tokens")) return false;
      if (state.flags.repo && !s.repo_or_tokens_url) return false;
      if (state.flags.motion && !s.whats_inside.includes("Motion")) return false;
      if (state.flags.voice && !s.whats_inside.includes("Voice/Content")) return false;
      if (state.flags.figma && !s.whats_inside.includes("Figma/Assets")) return false;
      if (tokens.length) {
        const hay = `${s.id} ${s.company} ${s.name} ${s.category} ${s.aesthetic_archetype} ${s.aesthetic_summary} ${s.stack} ${s.whats_inside.join(" ")}`.toLowerCase();
        if (!tokens.every((t) => hay.includes(t))) return false;
      }
      return true;
    });

    const dir = state.sortDir === "asc" ? 1 : -1;
    filtered.sort((a, b) => {
      if (state.sortKey === "index") return (a._index - b._index) * dir;
      if (state.sortKey === "company") {
        return `${a.company} ${a.name}`.localeCompare(`${b.company} ${b.name}`) * dir;
      }
      if (state.sortKey === "archetype") return a.aesthetic_archetype.localeCompare(b.aesthetic_archetype) * dir;
      if (state.sortKey === "category") return a.category.localeCompare(b.category) * dir;
      if (state.sortKey === "stack") return a.stack.localeCompare(b.stack) * dir;
      return 0;
    });

    state.filteredList = filtered;
    updateSortUI();

    const hasFilters =
      state.search ||
      state.category !== "All" ||
      state.filterArchetypeName ||
      Object.values(state.flags).some(Boolean);

    clearBtn.hidden = !hasFilters;
    resultsCount.textContent = `Showing ${filtered.length} of ${total} systems`;

    if (state.filterArchetypeName) {
      activeArchChip.innerHTML = `Archetype: ${esc(state.filterArchetypeName)} <button type="button" aria-label="Clear archetype filter">×</button>`;
      activeArchChip.hidden = false;
      activeArchChip.querySelector("button").addEventListener("click", () => {
        state.filterArchetypeName = null;
        state.page = 1;
        renderCatalog();
      });
    } else {
      activeArchChip.hidden = true;
    }

    if (!filtered.length) {
      tbody.innerHTML = "";
      emptyState.hidden = false;
      tableFooter.hidden = true;
      return;
    }

    emptyState.hidden = true;
    tableFooter.hidden = false;

    const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;
    const startIdx = state.showAll ? 0 : (state.page - 1) * state.pageSize;
    const endIdx = state.showAll ? filtered.length : Math.min(filtered.length, startIdx + state.pageSize);
    const pageRows = filtered.slice(startIdx, endIdx);

    pageSummary.textContent = `Showing ${startIdx + 1}–${endIdx} of ${filtered.length}`;
    pageIndicator.textContent = `Page ${state.page} / ${totalPages}`;
    pagePrev.disabled = state.page <= 1;
    pageNext.disabled = state.page >= totalPages;
    pageControls.hidden = state.showAll || totalPages <= 1;
    pageShowAll.hidden = filtered.length <= state.pageSize;
    pageShowAll.textContent = state.showAll ? `Paginate (${state.pageSize})` : `Show all ${filtered.length}`;

    tbody.innerHTML = pageRows
      .map((s) => {
        const arch = archByName[s.aesthetic_archetype];
        const dotColor = arch ? arch.swatches.accent : "#888888";
        const idxStr = String(s._index).padStart(3, "0");
        return `
          <tr class="catalog-row" data-id="${esc(s.id)}" tabindex="0">
            <td class="idx-num">${idxStr}</td>
            <td class="col-sys">
              <span class="sys-company">${esc(s.company)}</span>
              <span class="sys-name"> — ${esc(s.name)}</span>
              <span class="sys-summary-inline">${esc(s.aesthetic_summary)}</span>
            </td>
            <td class="col-arch">
              <span class="arch-pill-inline">
                <span class="arch-dot" style="background:${esc(dotColor)}" aria-hidden="true"></span>
                <span>${esc(s.aesthetic_archetype)}</span>
              </span>
            </td>
            <td class="cat-cell">${esc(s.category)}</td>
            <td class="stack-cell" title="${esc(s.stack)}">${esc(s.stack)}</td>
            <td class="col-links">
              <a class="row-link" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">Docs ↗</a>
              ${
                s.repo_or_tokens_url
                  ? `<a class="row-link" href="${esc(s.repo_or_tokens_url)}" target="_blank" rel="noopener noreferrer">Repo ↗</a>`
                  : ""
              }
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll(".catalog-row").forEach((row) => {
      row.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const sys = data.systems.find((x) => x.id === row.dataset.id);
        if (sys) openDrawer(sys, row);
      });
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const sys = data.systems.find((x) => x.id === row.dataset.id);
          if (sys) openDrawer(sys, row);
        }
      });
    });
  }

  // Slide-over Detail Drawer with Prev/Next stepping
  function openDrawer(sys, triggerEl) {
    if (triggerEl) lastTrigger = triggerEl;
    state.drawerId = sys.id;
    const arch = archByName[sys.aesthetic_archetype];
    const sw = arch ? arch.swatches : { bg: "#FAFAFA", surface: "#FFF", border: "#DDD", ink: "#111", accent: "#C93224" };

    const posIdx = state.filteredList.findIndex((x) => x.id === sys.id);
    const listLen = state.filteredList.length;

    drawerCategory.textContent = `${sys.category} · #${String(sys._index).padStart(3, "0")}`;
    drawerTitle.textContent = `${sys.company} — ${sys.name}`;
    drawerSwatchBar.innerHTML = [sw.bg, sw.surface, sw.border, sw.ink, sw.accent]
      .map((c) => `<span style="background:${esc(c)}"></span>`)
      .join("");

    const cliCmd = `python3 scripts/query.py --id ${sys.id}`;
    const prompt = `Use the design-languages skill to inspect "${sys.id}" (${sys.company} ${sys.name}, ${sys.url}) and apply its "${sys.aesthetic_archetype}" archetype tokens and patterns.`;

    drawerBody.innerHTML = `
      <p class="drawer-summary">${esc(sys.aesthetic_summary)}</p>
      <dl class="drawer-meta">
        <dt>Archetype</dt>
        <dd>${esc(sys.aesthetic_archetype)}</dd>
        <dt>Stack</dt>
        <dd>${esc(sys.stack)}</dd>
        <dt>Slug ID</dt>
        <dd><code>${esc(sys.id)}</code></dd>
      </dl>
      <div>
        <p class="eyebrow" style="margin-bottom:8px">CLI Lookup</p>
        <div class="cli-box">
          <code>${esc(cliCmd)}</code>
          <button type="button" class="snippet-copy-btn" id="drawer-copy-cli" aria-label="Copy CLI command" title="Copy">
            <svg class="icon-copy" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <svg class="icon-check" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </button>
        </div>
      </div>
      <div>
        <p class="eyebrow" style="margin-bottom:8px">What's Inside</p>
        <div class="tag-list">
          ${sys.whats_inside.map((t) => `<span class="tag-pill">${esc(t)}</span>`).join("")}
        </div>
      </div>
      <div class="drawer-actions">
        <a class="copy-btn" href="${esc(sys.url)}" target="_blank" rel="noopener noreferrer">Open Official Docs ↗</a>
        ${
          sys.repo_or_tokens_url
            ? `<a class="copy-btn secondary" href="${esc(sys.repo_or_tokens_url)}" target="_blank" rel="noopener noreferrer">Repo / Assets ↗</a>`
            : ""
        }
        <button type="button" class="copy-btn secondary" id="drawer-copy-prompt">Copy Agent Prompt</button>
      </div>
    `;

    drawerPrev.disabled = posIdx <= 0;
    drawerNext.disabled = posIdx === -1 || posIdx >= listLen - 1;
    drawerPos.textContent = posIdx >= 0 ? `${posIdx + 1} / ${listLen}` : "";

    drawerBackdrop.hidden = false;
    drawer.hidden = false;
    drawerClose.focus();

    document.getElementById("drawer-copy-cli").addEventListener("click", (e) => {
      const btn = e.currentTarget;
      copyText(cliCmd, "CLI command copied");
      btn.classList.add("copied");
      setTimeout(() => btn.classList.remove("copied"), 1600);
    });
    document.getElementById("drawer-copy-prompt").addEventListener("click", () => {
      copyText(prompt, "System prompt copied");
    });
  }

  function stepDrawer(delta) {
    if (!state.drawerId || drawer.hidden) return;
    const posIdx = state.filteredList.findIndex((x) => x.id === state.drawerId);
    const nextIdx = posIdx + delta;
    if (posIdx >= 0 && nextIdx >= 0 && nextIdx < state.filteredList.length) {
      openDrawer(state.filteredList[nextIdx]);
    }
  }

  function closeDrawer() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    drawerBackdrop.hidden = true;
    state.drawerId = null;
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  }

  drawerPrev.addEventListener("click", () => stepDrawer(-1));
  drawerNext.addEventListener("click", () => stepDrawer(1));
  drawerClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
    } else if (!drawer.hidden && e.key === "ArrowLeft") {
      stepDrawer(-1);
    } else if (!drawer.hidden && e.key === "ArrowRight") {
      stepDrawer(1);
    } else if (
      e.key === "/" &&
      document.activeElement.tagName !== "INPUT" &&
      document.activeElement.tagName !== "TEXTAREA"
    ) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Boot
  renderInstall();
  renderArchetypes();
  renderCategoryPills();
  renderCatalog();
})();
