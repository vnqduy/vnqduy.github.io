/* Shared Site Controls: Theme, Density, Reveal, Clocks, Cmd+K Palette */
(() => {
  "use strict";
  const html = document.documentElement;

  const setTheme = (t) => {
    html.setAttribute("data-theme", t);
    localStorage.setItem("site_theme", t);
    document.querySelectorAll("[data-theme-btn]").forEach((b) => {
      b.classList.toggle("active", b.dataset.themeBtn === t);
    });
  };

  const setDensity = (d) => {
    html.setAttribute("data-density", d);
    localStorage.setItem("site_density", d);
    document.querySelectorAll("[data-density-btn]").forEach((b) => {
      b.classList.toggle("active", b.dataset.densityBtn === d);
    });
  };

  document.querySelectorAll("[data-theme-btn]").forEach((b) => {
    b.addEventListener("click", () => setTheme(b.dataset.themeBtn));
  });
  document.querySelectorAll("[data-density-btn]").forEach((b) => {
    b.addEventListener("click", () => setDensity(b.dataset.densityBtn));
  });

  const savedTheme = localStorage.getItem("site_theme");
  if (savedTheme) setTheme(savedTheme);
  const savedDensity = localStorage.getItem("site_density");
  if (savedDensity) setDensity(savedDensity);

  // Toast helper
  let toastEl = null;
  let toastTimer = null;
  const toast = (msg) => {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "site-toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1600);
  };
  window.__siteToast = toast;

  // Cmd+K / Ctrl+K / '/' Command Palette
  const COMMANDS = [
    { grp: "PAGES", label: "00/ Home — ASCII Futures Cone", hint: "PAGE", act: () => location.href = "./index.html" },
    { grp: "PAGES", label: "01/ Research — Program & Dossiers", hint: "PAGE", act: () => location.href = "./research.html" },
    { grp: "PAGES", label: "02/ Publications — Search & Copy APA", hint: "PAGE", act: () => location.href = "./publications.html" },
    { grp: "PAGES", label: "03/ Writing — Conferences & ADuBiz", hint: "PAGE", act: () => location.href = "./writing.html" },
    { grp: "PAGES", label: "04/ CV — Printable A4 Dossier", hint: "PAGE", act: () => location.href = "./cv.html" },
    { grp: "PAGES", label: "05/ Lab — Futures Deck, Repos & Colophon", hint: "PAGE", act: () => location.href = "./lab.html" },
    { grp: "PROJECTS", label: "MA Thesis: AI in Education in Vietnam", hint: "JUMP", act: () => location.href = "./research.html#ma-thesis" },
    { grp: "PROJECTS", label: "WPR Policy: AI in General Education (2017-2026)", hint: "JUMP", act: () => location.href = "./research.html#wpr" },
    { grp: "PROJECTS", label: "AI News Imaginaries (2,181 / 3.07M records)", hint: "JUMP", act: () => location.href = "./research.html#news-ai" },
    { grp: "PROJECTS", label: "Future Leaders, Citizens, or Consumers? (HE)", hint: "JUMP", act: () => location.href = "./research.html#promised" },
    { grp: "PROJECTS", label: "Vietnamese Gaze on Foreign Education (15y)", hint: "JUMP", act: () => location.href = "./research.html#gaze" },
    { grp: "PROJECTS", label: "Knowledge Diplomacy (NAFOSTED / VJU)", hint: "JUMP", act: () => location.href = "./research.html#knowledge-diplomacy" },
    { grp: "ACTIONS", label: "Copy Email (m265684@hiroshima-u.ac.jp)", hint: "COPY", act: async () => { try { await navigator.clipboard.writeText("m265684@hiroshima-u.ac.jp"); toast("COPIED EMAIL"); } catch (_) { toast("EMAIL: m265684@hiroshima-u.ac.jp"); } } },
    { grp: "ACTIONS", label: "Copy ORCID (0009-0005-9264-3218)", hint: "COPY", act: async () => { try { await navigator.clipboard.writeText("0009-0005-9264-3218"); toast("COPIED ORCID"); } catch (_) {} } },
    { grp: "ACTIONS", label: "Theme: PAPER (White)", hint: "KEY 1", act: () => setTheme("paper") },
    { grp: "ACTIONS", label: "Theme: E-INK (TRMNL Matte)", hint: "KEY 2", act: () => setTheme("eink") },
    { grp: "ACTIONS", label: "Theme: INK (Dark Terminal)", hint: "KEY 3", act: () => setTheme("ink") },
    { grp: "ACTIONS", label: "Print / Save Current Page as A4 PDF", hint: "PRINT", act: () => window.print() },
    { grp: "LINKS", label: "Google Scholar Profile", hint: "EXT ↗", act: () => window.open("https://scholar.google.com/citations?user=KNM71awAAAAJ&hl=en", "_blank", "noopener") },
    { grp: "LINKS", label: "ORCID Record", hint: "EXT ↗", act: () => window.open("https://orcid.org/0009-0005-9264-3218", "_blank", "noopener") },
    { grp: "LINKS", label: "ADuBiz Column (31 unique essays)", hint: "EXT ↗", act: () => window.open("https://adubiz.edu.vn/author/duyvu/", "_blank", "noopener") },
    { grp: "LINKS", label: "GitHub Repositories", hint: "EXT ↗", act: () => window.open("https://github.com/vnqduy", "_blank", "noopener") }
  ];

  let palWrap = null;
  let palInput = null;
  let palList = null;
  let palIdx = 0;
  let filteredCmds = COMMANDS;

  const ensurePalette = () => {
    if (palWrap) return;
    palWrap = document.createElement("div");
    palWrap.className = "cmdk-backdrop";
    palWrap.setAttribute("role", "dialog");
    palWrap.setAttribute("aria-modal", "true");
    palWrap.innerHTML = `
      <div class="cmdk-box">
        <div class="cmdk-top">
          <span class="accent" style="font-weight:700;">&gt;_</span>
          <input type="text" class="cmdk-input" placeholder="Jump to page, project, citation, theme..." aria-label="Command palette" />
          <span class="muted" style="font-size:9px;">ESC</span>
        </div>
        <div class="cmdk-list"></div>
        <div class="cmdk-foot">
          <span>↑↓ NAVIGATE · ENTER SELECT</span>
          <span>MONOSPACE × TRMNL v3.0</span>
        </div>
      </div>
    `;
    document.body.appendChild(palWrap);
    palInput = palWrap.querySelector(".cmdk-input");
    palList = palWrap.querySelector(".cmdk-list");

    palWrap.addEventListener("click", (e) => { if (e.target === palWrap) closePalette(); });
    palInput.addEventListener("input", () => { palIdx = 0; renderPalette(); });
    palInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); palIdx = (palIdx + 1) % Math.max(1, filteredCmds.length); renderPalette(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); palIdx = (palIdx - 1 + Math.max(1, filteredCmds.length)) % Math.max(1, filteredCmds.length); renderPalette(); }
      else if (e.key === "Enter" && filteredCmds[palIdx]) { e.preventDefault(); const fn = filteredCmds[palIdx].act; closePalette(); fn(); }
      else if (e.key === "Escape") { closePalette(); }
    });
  };

  const renderPalette = () => {
    const q = palInput.value.trim().toLowerCase();
    filteredCmds = COMMANDS.filter((c) => !q || (c.label + " " + c.grp).toLowerCase().includes(q));
    if (!filteredCmds.length) {
      palList.innerHTML = `<div class="cmdk-empty">No matching command.</div>`;
      return;
    }
    palList.innerHTML = filteredCmds.map((c, i) => `
      <div class="cmdk-item ${i === palIdx ? "active" : ""}" data-ci="${i}">
        <span class="cmdk-grp">${c.grp}</span>
        <span class="cmdk-lbl">${c.label}</span>
        <span class="cmdk-hint">${c.hint}</span>
      </div>
    `).join("");
    palList.querySelectorAll(".cmdk-item").forEach((el) => {
      el.addEventListener("mouseenter", () => { palIdx = Number(el.dataset.ci); renderPalette(); });
      el.addEventListener("click", () => { const fn = filteredCmds[Number(el.dataset.ci)].act; closePalette(); fn(); });
    });
  };

  const openPalette = () => {
    ensurePalette();
    palInput.value = "";
    palIdx = 0;
    renderPalette();
    palWrap.classList.add("open");
    setTimeout(() => palInput.focus(), 10);
  };
  const closePalette = () => { if (palWrap) palWrap.classList.remove("open"); };

  document.querySelectorAll("[data-cmdk-btn]").forEach((b) => b.addEventListener("click", openPalette));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (palWrap && palWrap.classList.contains("open")) closePalette();
      else openPalette();
      return;
    }
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    const k = e.key.toLowerCase();
    if (k === "/") { e.preventDefault(); openPalette(); }
    else if (k === "1") setTheme("paper");
    else if (k === "2") setTheme("eink");
    else if (k === "3") setTheme("ink");
    else if (k === "d" && document.querySelector("[data-density-btn]")) {
      setDensity(html.getAttribute("data-density") === "compact" ? "read" : "compact");
    }
  });

  // Stepped e-paper reveal on subpages
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("in"));
  }

  // Highlight anchored dossier when navigating via hash (#ma-thesis, etc.)
  const flashHash = () => {
    if (!location.hash) return;
    const target = document.querySelector(location.hash);
    if (target && target.classList.contains("dossier")) {
      target.classList.remove("flash-target");
      void target.offsetWidth;
      target.classList.add("flash-target");
    }
  };
  window.addEventListener("hashchange", flashHash);
  setTimeout(flashHash, 120);

  // Dual footer clocks (Hiroshima JST+09 / Hanoi ICT+07)
  const tick = () => {
    const elJst = document.getElementById("ft-jst");
    const elIct = document.getElementById("ft-ict");
    if (!elJst && !elIct) return;
    const fmt = (tz) => new Intl.DateTimeFormat("en-GB", {
      timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).format(new Date());
    if (elJst) elJst.textContent = fmt("Asia/Tokyo");
    if (elIct) elIct.textContent = fmt("Asia/Ho_Chi_Minh");
  };
  tick();
  setInterval(tick, 1000);

  // DevTools colophon
  if (window.console && console.log) {
    console.log(
      "%c◈ VNQD // FUTURES%c\nEducational futures, AI governance & comparative HE.\nPress Cmd+K (or /) for the command palette.",
      "font-family:monospace;font-weight:700;color:#005E3C;font-size:13px;",
      "font-family:monospace;color:#5F5D55;font-size:11px;"
    );
  }
})();
