/* =====================================================================
   HOME ASCII FUTURES BEAM — CALM, ZERO-FLASH, SCROLL-DRIVEN
   Narrow [2026: PRESENT] -> Focused Projection -> Wide Futures Cone
   Zero invert flashes · zero random flicker · smooth architectural motion
   ===================================================================== */
(() => {
  "use strict";
  const track = document.getElementById("beam-track");
  const sticky = document.getElementById("beam-sticky");
  const pre = document.getElementById("ascii-stage");
  const hudPhase = document.getElementById("hud-phase");
  const hudFrame = document.getElementById("hud-frame");
  const hudCone = document.getElementById("hud-cone");
  const hudFill = document.getElementById("hud-fill");
  const hudHorizon = document.getElementById("hud-horizon");
  const manifesto = document.getElementById("hero-manifesto");
  const btnAuto = document.getElementById("btn-autoplay");
  const btnSkip = document.getElementById("btn-skip");

  if (!track || !pre) return;

  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let aimY = 0;
  let aimTargetY = 0;
  let autoRaf = null;

  if (sticky) {
    sticky.addEventListener("pointermove", (e) => {
      const r = sticky.getBoundingClientRect();
      aimTargetY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 0.34;
    });
    sticky.addEventListener("pointerleave", () => { aimTargetY = 0; });
  }

  // Pure spatial hash (ZERO time flicker -> calm, readable, eye-friendly)
  const hash = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };

  const LABELS = [
    { u: 0.14, v: -0.06, pMin: 0.24, text: " [ 2026: PRESENT ] " },
    { u: 0.28, v: -0.34, pMin: 0.34, text: " POLICY / WPR " },
    { u: 0.30, v:  0.34, pMin: 0.36, text: " MEDIA ARCHIVES " },
    { u: 0.44, v: -0.52, pMin: 0.44, text: " AI GOVERNANCE " },
    { u: 0.46, v:  0.00, pMin: 0.42, text: " >>> PROJECTED FUTURE >>> " },
    { u: 0.48, v:  0.52, pMin: 0.46, text: " TEACHER AGENCY " },
    { u: 0.64, v: -0.68, pMin: 0.54, text: " COMPARATIVE HE " },
    { u: 0.65, v: -0.26, pMin: 0.52, text: " INSTITUTIONAL FORM " },
    { u: 0.66, v:  0.26, pMin: 0.56, text: " RESPONSIBILITY " },
    { u: 0.68, v:  0.68, pMin: 0.58, text: " HUMAN CAPABILITIES " },
    { u: 0.84, v: -0.78, pMin: 0.64, text: " SOCIOTECHNICAL IMAGINARIES " },
    { u: 0.84, v: -0.36, pMin: 0.65, text: " EDUCATIONAL PURPOSES " },
    { u: 0.85, v:  0.02, pMin: 0.62, text: " 2035 · 2045 · 2050 " },
    { u: 0.84, v:  0.38, pMin: 0.66, text: " TECHNOLOGY'S ROLE " },
    { u: 0.84, v:  0.76, pMin: 0.68, text: " ALTERNATIVE FUTURES " }
  ];

  function gridSize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (w < 520) return { cols: 54, rows: 28 };
    if (w < 840) return { cols: 82, rows: 30 };
    if (h < 680) return { cols: 112, rows: 26 };
    return { cols: 118, rows: 32 };
  }

  function writeText(grid, cols, rows, r, cStart, txt) {
    if (r < 0 || r >= rows) return;
    for (let i = 0; i < txt.length; i++) {
      const cx = cStart + i;
      if (cx >= 1 && cx < cols - 1) grid[r][cx] = txt[i];
    }
  }

  function renderFrame(p, tSec) {
    aimY += (aimTargetY - aimY) * 0.06;
    const { cols, rows } = gridSize();
    const cy = Math.floor(rows / 2);
    const ox = Math.floor(cols * 0.11);

    const charge = Math.min(1, p / 0.20);
    const beamLen = p < 0.16 ? 0 : Math.min(1, (p - 0.16) / 0.28);
    const spread = p < 0.30 ? 0.06 : Math.min(1, (p - 0.30) / 0.48);
    const fadeOut = p > 0.80 ? Math.min(1, (p - 0.80) / 0.18) : 0;
    const maxX = ox + Math.floor((cols - ox - 2) * beamLen);
    const grid = [];

    for (let r = 0; r < rows; r++) {
      const row = new Array(cols).fill(" ");
      for (let c = 0; c < cols; c++) {
        const dx = c - ox;
        const u = Math.max(0, dx / Math.max(1, cols - ox - 2));
        const beamCenterY = cy + aimY * u * rows * 0.30;
        const dy = r - beamCenterY;
        const dist = Math.sqrt((dx * 0.55) * (dx * 0.55) + (r - cy) * (r - cy));
        const n = hash(c, r); // static per cell -> zero flicker

        // Calm architectural background coordinate dots
        if (c % 14 === 0 && r % 6 === 0) row[c] = "·";
        if (r === cy && c < ox) row[c] = (c % 3 === 0) ? "─" : "-";

        // Steady origin core
        const chargeR = 1.6 + charge * 3.4;
        if (dx <= 2 && dist < chargeR + 1.8) {
          if (dist < chargeR * 0.40) row[c] = "█";
          else if (dist < chargeR * 0.72) row[c] = charge > 0.4 ? "▓" : "#";
          else if (dist < chargeR) row[c] = dx < 0 ? "(" : "+";
          else if (n > 0.55 && charge > 0.25) row[c] = "·";
        }

        // Subtle calm focus ticks flowing toward muzzle
        if (dx < -1 && dx > -ox && Math.abs(r - cy) <= Math.ceil(charge * 4)) {
          const streak = (Math.abs(dx) + Math.floor(tSec * 3) + Math.abs(r - cy)) % 7 === 0;
          if (streak && Math.abs(r - cy) <= Math.abs(dx) * 0.65 + 1) {
            row[c] = r === cy ? "›" : (r < cy ? "\\" : "/");
          }
        }

        // Narrow -> Wide Futures Cone
        if (dx >= 0 && c <= maxX) {
          const coreHalf = 0.8 + Math.pow(u, 1.15) * (rows * 0.075 * (1 + spread * 0.85));
          const coneHalf = (1.1 + spread * 1.4) + Math.pow(u, 1.25) * (rows * (0.10 + spread * 0.44));
          const absY = Math.abs(dy);

          if (Math.abs(absY - coneHalf) < 0.72) {
            row[c] = dy < 0 ? "/" : "\\";
            if (u < 0.16 || spread < 0.2) row[c] = dy < 0 ? "‾" : "_";
          } else if (absY < coneHalf) {
            // Single slow, serene wave crest travelling rightward
            const wavePhase = ((u * 4.5) - tSec * 0.28 - p * 3.0);
            const ring = Math.abs(Math.sin(wavePhase * Math.PI)) > 0.94;

            if (absY <= coreHalf * 0.50) {
              row[c] = fadeOut > 0.45 ? "═" : (ring ? "█" : "▓");
              if (u > 0.85 && beamLen > 0.95 && fadeOut < 0.4) row[c] = ">";
            } else if (absY <= coreHalf) {
              row[c] = fadeOut > 0.4 ? "=" : (ring ? "▓" : "▒");
            } else {
              const radial = (absY - coreHalf) / Math.max(0.5, coneHalf - coreHalf);
              const density = (1 - radial) * (1 - u * 0.40) * (1 - fadeOut * 0.58);
              if (ring && radial < 0.88 && beamLen > 0.35) {
                row[c] = radial < 0.45 ? ")" : "|";
              } else if (density > 0.55) row[c] = "+";
              else if (density > 0.34) row[c] = "=";
              else if (density > 0.18) row[c] = ":";
              else if (n > 0.48) row[c] = ".";
            }
          }
        }
      }
      grid.push(row);
    }

    if (p < 0.25) {
      writeText(grid, cols, rows, cy - 3, Math.max(1, ox - 5), "VU N.Q. DUY");
      writeText(grid, cols, rows, cy + 3, Math.max(1, ox - 5), "SCROLL ↓");
    }
    writeText(grid, cols, rows, cy, Math.max(1, ox - 2), "[◈]");

    if (beamLen > 0.2) {
      ["2026", "2028", "2030", "2035", "2040", "2045", "2050"].forEach((yr, idx, arr) => {
        const tx = ox + Math.floor((cols - ox - 6) * (idx / (arr.length - 1)));
        if (tx <= maxX + 2) writeText(grid, cols, rows, rows - 1, tx, `│${yr}`);
      });
    }
    if (fadeOut < 0.72) {
      LABELS.forEach((lb) => {
        if (p < lb.pMin) return;
        const x = ox + Math.floor((cols - ox - 4) * lb.u);
        const coneSpanAtU = Math.min(rows * 0.44, 2 + Math.pow(lb.u, 1.15) * rows * 0.42 * spread);
        const y = Math.round(cy + aimY * lb.u * rows * 0.30 + lb.v * coneSpanAtU);
        const sx = Math.max(1, Math.min(cols - lb.text.length - 1, x - Math.floor(lb.text.length / 2)));
        if (sx + lb.text.length < maxX + 6) writeText(grid, cols, rows, y, sx, lb.text);
      });
    }

    for (let c = 0; c < cols; c++) {
      if (grid[0][c] === " ") grid[0][c] = c % 8 === 0 ? "+" : "─";
    }
    pre.textContent = grid.map((r) => r.join("")).join("\n");

    const frame = Math.round(p * 120);
    const angle = Math.round(4 + spread * 84);
    const phase = p < 0.18
      ? "01 / CHARGE · ORIGIN"
      : p < 0.42
        ? "02 / IGNITION · PROJECTED BEAM"
        : p < 0.80
          ? "03 / DIVERGENCE · FUTURES CONE"
          : "04 / HORIZON · ENTER SITE";
    const year = 2026 + Math.round(p * 24);

    if (hudPhase) hudPhase.textContent = phase;
    if (hudFrame) hudFrame.textContent = `FRM ${String(frame).padStart(3, "0")}/120`;
    if (hudCone) hudCone.textContent = `CONE ${angle}°`;
    if (hudFill) hudFill.style.width = `${Math.round(p * 100)}%`;
    if (hudHorizon) hudHorizon.textContent = `2026 → ${year}`;
    if (manifesto) manifesto.classList.toggle("visible", p >= 0.78);
  }

  function scrollProgress() {
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - (window.innerHeight - 38));
    return Math.max(0, Math.min(1, -rect.top / scrollable));
  }

  function loop(ts) {
    renderFrame(reduced ? 0.84 : scrollProgress(), ts / 1000);
    requestAnimationFrame(loop);
  }

  if (btnAuto) {
    btnAuto.addEventListener("click", () => {
      if (autoRaf) {
        cancelAnimationFrame(autoRaf);
        autoRaf = null;
        btnAuto.textContent = "FIRE BEAM ▸";
        return;
      }
      const startTop = track.offsetTop;
      const maxScroll = track.offsetHeight - (window.innerHeight - 38);
      window.scrollTo({ top: startTop, behavior: "instant" });
      btnAuto.textContent = "STOP ■";
      const t0 = performance.now();
      const dur = 5000;
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        const eased = k < 0.2 ? k * 0.9 : 0.18 + Math.pow((k - 0.2) / 0.8, 1.15) * 0.82;
        window.scrollTo({ top: startTop + eased * maxScroll, behavior: "instant" });
        if (k < 1) autoRaf = requestAnimationFrame(step);
        else { autoRaf = null; btnAuto.textContent = "REPLAY ↻"; }
      };
      autoRaf = requestAnimationFrame(step);
    });
  }

  if (btnSkip) {
    btnSkip.addEventListener("click", () => {
      if (autoRaf) { cancelAnimationFrame(autoRaf); autoRaf = null; }
      window.scrollTo({ top: track.offsetTop + track.offsetHeight - 40, behavior: "smooth" });
    });
  }

  requestAnimationFrame(loop);
})();
