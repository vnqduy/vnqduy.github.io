/* Calm subpage ASCII banners: [WAVE] on Research · [LATTICE] on Writing */
(() => {
  "use strict";
  const el = document.querySelector("[data-ascii-banner]");
  if (!el) return;
  const kind = el.dataset.asciiBanner;
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const RAMP = " .:-=+*#%@";

  const colsFor = () => (window.innerWidth < 560 ? 52 : window.innerWidth < 900 ? 78 : 108);
  const write = (grid, cols, rows, r, c0, txt) => {
    if (r < 0 || r >= rows) return;
    for (let i = 0; i < txt.length; i++) {
      const c = c0 + i;
      if (c >= 1 && c < cols - 1) grid[r][c] = txt[i];
    }
  };

  function drawWave(t) {
    const cols = colsFor(), rows = 13;
    const s1 = { x: cols * 0.16, y: rows * 0.28 };
    const s2 = { x: cols * 0.16, y: rows * 0.74 };
    const s3 = { x: cols * 0.56, y: rows * 0.50 };
    const grid = [];
    for (let r = 0; r < rows; r++) {
      const row = new Array(cols).fill(" ");
      for (let c = 0; c < cols; c++) {
        const d1 = Math.hypot((c - s1.x) * 0.45, r - s1.y);
        const d2 = Math.hypot((c - s2.x) * 0.45, r - s2.y);
        const d3 = Math.hypot((c - s3.x) * 0.45, r - s3.y);
        const v = (Math.sin(d1 * 0.72 - t * 0.9) + Math.sin(d2 * 0.72 - t * 0.75) + Math.sin(d3 * 0.72 - t * 1.05)) / 3;
        const idx = Math.max(0, Math.min(RAMP.length - 1, Math.floor(((v + 1) * 0.5) * RAMP.length)));
        row[c] = RAMP[idx];
      }
      grid.push(row);
    }
    write(grid, cols, rows, Math.round(s1.y), Math.max(1, Math.round(s1.x) - 5), " [POLICY] ");
    write(grid, cols, rows, Math.round(s2.y), Math.max(1, Math.round(s2.x) - 4), " [MEDIA] ");
    write(grid, cols, rows, Math.round(s3.y), Math.max(1, Math.round(s3.x) - 6), " [TEACHERS] ");
    return grid.map((r) => r.join("")).join("\n");
  }

  function drawLattice(t) {
    const cols = colsFor(), rows = 13;
    const horizon = 4;
    const vx = cols * 0.5;
    const grid = [];
    for (let r = 0; r < rows; r++) {
      const row = new Array(cols).fill(" ");
      for (let c = 0; c < cols; c++) {
        if (r === horizon) {
          row[c] = c % 12 === 0 ? "◈" : "═";
        } else if (r < horizon) {
          if ((c * 17 + r * 31) % 53 === 0) row[c] = "+";
          else if ((c * 7 + r * 13) % 29 === 0) row[c] = "·";
        } else {
          const z = (rows - horizon) / Math.max(0.7, r - horizon);
          const xProj = (c - vx) * z * 0.36;
          const zMove = z + t * 0.32;
          const isH = (zMove % 1.0) < 0.16;
          const isV = Math.abs(xProj % 4.0) < 0.30 + z * 0.04;
          if (isH && isV) row[c] = "┼";
          else if (isH) row[c] = "─";
          else if (isV) row[c] = c < vx ? "/" : (c > vx ? "\\" : "|");
        }
      }
      grid.push(row);
    }
    write(grid, cols, rows, 2, Math.max(1, Math.floor(cols * 0.5) - 14), " [ DISCOURSE HORIZON: 2023 → 2050 ] ");
    return grid.map((r) => r.join("")).join("\n");
  }

  const render = (ts) => {
    const t = reduced ? 0 : ts / 1000;
    el.textContent = kind === "wave" ? drawWave(t) : drawLattice(t);
    if (!reduced) requestAnimationFrame(render);
  };
  requestAnimationFrame(render);
})();
