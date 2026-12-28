/* =====================================================================
   ASCII FUTURES ENGINE — TRMNL × MONOSPACE
   Modes: [BEAM] Narrow→Wide Kamehameha Cone · [WAVE] Competing Imaginaries
          [LATTICE] Tilted Horizon Grid 2026→2050
   Interactive: scroll-driven + pointer steering + Cmd+K accessible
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
  let mode = "beam"; // beam | wave | lattice
  let aimY = 0;      // -1..1 subtle pointer aim
  let aimTargetY = 0;

  document.querySelectorAll("[data-amode]").forEach((b) => {
    b.addEventListener("click", () => {
      mode = b.dataset.amode;
      document.querySelectorAll("[data-amode]").forEach((x) => x.classList.toggle("active", x === b));
      if (sticky && !reduced) {
        sticky.classList.add("epaper-flash");
        setTimeout(() => sticky.classList.remove("epaper-flash"), 75);
      }
    });
  });

  if (sticky) {
    sticky.addEventListener("pointermove", (e) => {
      const r = sticky.getBoundingClientRect();
      aimTargetY = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 0.45;
    });
    sticky.addEventListener("pointerleave", () => { aimTargetY = 0; });
  }

  const hash = (x, y, s) => {
    const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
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

  const RAMP = " .:-=+*#%@▓█";
  let lastFlashBucket = -1;
  let autoRaf = null;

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

  function renderBeam(p, tSec, cols, rows) {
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
        const beamCenterY = cy + aimY * u * rows * 0.34;
        const dy = r - beamCenterY;
        const dist = Math.sqrt((dx * 0.55) * (dx * 0.55) + (r - cy) * (r - cy));
        const n = hash(c, r, Math.floor(tSec * 4) % 97);

        if (c % 14 === 0 && r % 6 === 0) row[c] = "·";
        if (r === cy && c < ox) row[c] = (c % 3 === 0) ? "-" : "─";

        const chargeR = 1.6 + charge * 3.8 + Math.sin(tSec * 8) * 0.25;
        if (dx <= 2 && dist < chargeR + 2.2) {
          if (dist < chargeR * 0.38) row[c] = "█";
          else if (dist < chargeR * 0.68) row[c] = charge > 0.4 ? "@" : "#";
          else if (dist < chargeR) row[c] = dx < 0 ? "(" : "*";
          else if (n > 0.45 && charge > 0.25) row[c] = dx < 0 ? "·" : "+";
        }

        if (dx < -1 && dx > -ox && Math.abs(r - cy) <= Math.ceil(charge * 6)) {
          const streak = (Math.abs(dx) + Math.floor(tSec * 12) + Math.abs(r - cy) * 2) % 5 === 0;
          if (streak && Math.abs(r - cy) <= Math.abs(dx) * 0.8 + 1) row[c] = r === cy ? "»" : (r < cy ? "\\" : "/");
        }

        if (dx >= 0 && c <= maxX) {
          const coreHalf = 0.85 + Math.pow(u, 1.15) * (rows * 0.08 * (1 + spread * 0.9));
          const coneHalf = (1.1 + spread * 1.4) + Math.pow(u, 1.25) * (rows * (0.10 + spread * 0.44));
          const absY = Math.abs(dy);

          if (Math.abs(absY - coneHalf) < 0.75) {
            row[c] = dy < 0 ? "/" : "\\";
            if (u < 0.18 || spread < 0.2) row[c] = dy < 0 ? "‾" : "_";
          } else if (absY < coneHalf) {
            const wavePhase = ((u * 9.0) - tSec * 1.1 - p * 4.5);
            const ring = Math.abs(Math.sin(wavePhase * Math.PI)) > 0.90;
            if (absY <= coreHalf * 0.52) {
              const idx = fadeOut > 0.5 ? 5 : 11;
              row[c] = ring ? "█" : (n > 0.2 ? RAMP[idx] : "▓");
              if (u > 0.82 && beamLen > 0.95 && fadeOut < 0.4) row[c] = n > 0.4 ? ">" : "▓";
            } else if (absY <= coreHalf) {
              row[c] = ring ? "▓" : (fadeOut > 0.4 ? "=" : (n > 0.35 ? "#" : "%"));
            } else {
              const radial = (absY - coreHalf) / Math.max(0.5, coneHalf - coreHalf);
              const density = (1 - radial) * (1 - u * 0.42) * (1 - fadeOut * 0.55);
              if (ring && radial < 0.85 && beamLen > 0.35) row[c] = radial < 0.4 ? ")" : (dx % 2 === 0 ? "|" : ":");
              else if (density > 0.58) row[c] = n > 0.3 ? "*" : "+";
              else if (density > 0.36) row[c] = n > 0.35 ? "+" : "=";
              else if (density > 0.18) row[c] = n > 0.3 ? ":" : "-";
              else if (n > 0.42) row[c] = ".";
            }
          }
        }
        if (beamLen > 0.05 && dx >= 1 && dx <= 4 && Math.abs(r - cy) < 5 + charge * 4) {
          if (Math.abs(r - cy) > 2 && (r + c) % 2 === 0 && row[c] === " ") row[c] = r < cy ? "^" : "v";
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
        const y = Math.round(cy + aimY * lb.u * rows * 0.34 + lb.v * coneSpanAtU);
        const sx = Math.max(1, Math.min(cols - lb.text.length - 1, x - Math.floor(lb.text.length / 2)));
        if (sx + lb.text.length < maxX + 6) writeText(grid, cols, rows, y, sx, lb.text);
      });
    }
    return { grid, spread };
  }

  function renderWave(p, tSec, cols, rows) {
    // Three competing research sources interfering across the field: POLICY · MEDIA · TEACHERS
    const s1 = { x: cols * 0.16, y: rows * (0.28 + aimY * 0.18) };
    const s2 = { x: cols * 0.16, y: rows * (0.72 + aimY * 0.18) };
    const s3 = { x: cols * 0.52, y: rows * (0.50 - aimY * 0.22) };
    const fadeOut = p > 0.80 ? Math.min(1, (p - 0.80) / 0.18) : 0;
    const grid = [];
    for (let r = 0; r < rows; r++) {
      const row = new Array(cols).fill(" ");
      for (let c = 0; c < cols; c++) {
        const d1 = Math.hypot((c - s1.x) * 0.5, r - s1.y);
        const d2 = Math.hypot((c - s2.x) * 0.5, r - s2.y);
        const d3 = Math.hypot((c - s3.x) * 0.5, r - s3.y);
        const freq = 0.72 + p * 0.48;
        const v = (Math.sin(d1 * freq - tSec * 3.0) + Math.sin(d2 * freq - tSec * 2.5) + Math.sin(d3 * freq - tSec * 3.4)) / 3;
        const val = (v + 1) * 0.5 * (1 - fadeOut * 0.45);
        const idx = Math.max(0, Math.min(RAMP.length - 1, Math.floor(val * RAMP.length)));
        row[c] = RAMP[idx];
      }
      grid.push(row);
    }
    writeText(grid, cols, rows, Math.round(s1.y), Math.round(s1.x) - 5, " [POLICY] ");
    writeText(grid, cols, rows, Math.round(s2.y), Math.round(s2.x) - 5, " [MEDIA] ");
    writeText(grid, cols, rows, Math.round(s3.y), Math.round(s3.x) - 6, " [TEACHERS] ");
    return { grid, spread: Math.min(1, p + 0.35) };
  }

  function renderLattice(p, tSec, cols, rows) {
    // Tilted 3D perspective horizon matrix racing toward 2050
    const horizon = Math.floor(rows * (0.34 + aimY * 0.14));
    const vx = cols * 0.5;
    const grid = [];
    for (let r = 0; r < rows; r++) {
      const row = new Array(cols).fill(" ");
      for (let c = 0; c < cols; c++) {
        if (r === horizon) {
          row[c] = (c % 10 === 0) ? "◈" : "═";
        } else if (r < horizon) {
          // Sparse sky coordinates & projected spires
          if (hash(c, r, 11) > 0.985) row[c] = "+";
          else if (hash(c, r, 7) > 0.97) row[c] = "·";
        } else {
          const z = (rows - horizon) / Math.max(0.6, r - horizon);
          const xProj = (c - vx) * z * 0.35;
          const zMove = z + tSec * 1.4 + p * 8.0;
          const isH = (zMove % 1.0) < 0.14;
          const isV = Math.abs(xProj % 4.0) < 0.28 + z * 0.04;
          if (isH && isV) row[c] = "┼";
          else if (isH) row[c] = "─";
          else if (isV) row[c] = c < vx ? "/" : (c > vx ? "\\" : "|");
          else if (hash(c, r, Math.floor(tSec * 2)) > 0.988) row[c] = ":";
        }
      }
      grid.push(row);
    }
    writeText(grid, cols, rows, Math.max(1, horizon - 2), Math.floor(cols * 0.5) - 14, " [ HORIZON: 2026 → 2050 ] ");
    writeText(grid, cols, rows, Math.max(1, horizon - 5), Math.floor(cols * 0.18), " EDUCATION ");
    writeText(grid, cols, rows, Math.max(1, horizon - 5), Math.floor(cols * 0.72), " TECHNOLOGY ");
    return { grid, spread: Math.min(1, p + 0.25) };
  }

  function renderFrame(p, tSec) {
    aimY += (aimTargetY - aimY) * 0.08;
    const { cols, rows } = gridSize();
    const out = mode === "wave"
      ? renderWave(p, tSec, cols, rows)
      : mode === "lattice"
        ? renderLattice(p, tSec, cols, rows)
        : renderBeam(p, tSec, cols, rows);

    for (let c = 0; c < cols; c++) {
      if (out.grid[0][c] === " ") out.grid[0][c] = c % 8 === 0 ? "+" : "─";
    }
    pre.textContent = out.grid.map((r) => r.join("")).join("\n");

    const frame = Math.round(p * 120);
    const angle = Math.round(4 + out.spread * 84);
    const phase = mode === "wave"
      ? "INTERFERENCE · POLICY × MEDIA × TEACHERS"
      : mode === "lattice"
        ? "HORIZON LATTICE · 2026 → 2050"
        : p < 0.18
          ? "01 / CHARGE · ORIGIN"
          : p < 0.42
            ? "02 / IGNITION · PROJECTED BEAM"
            : p < 0.80
              ? "03 / DIVERGENCE · FUTURES CONE"
              : "04 / HORIZON · ENTER SITE";
    const year = 2026 + Math.round(p * 24);

    if (hudPhase) hudPhase.textContent = phase;
    if (hudFrame) hudFrame.textContent = `FRM ${String(frame).padStart(3, "0")}/120`;
    if (hudCone) hudCone.textContent = mode === "beam" ? `CONE ${angle}°` : mode.toUpperCase();
    if (hudFill) hudFill.style.width = `${Math.round(p * 100)}%`;
    if (hudHorizon) hudHorizon.textContent = `2026 → ${year}`;

    const bucket = p > 0.21 && p < 0.23 ? 1 : (p > 0.74 && p < 0.76 ? 2 : 0);
    if (bucket !== 0 && bucket !== lastFlashBucket && sticky && !reduced && mode === "beam") {
      sticky.classList.add("epaper-flash");
      setTimeout(() => sticky.classList.remove("epaper-flash"), 95);
    }
    lastFlashBucket = bucket;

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
      const dur = 4600;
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
