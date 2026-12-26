// Tiny pixel-art helpers shared by the portal and forest painters.
import { hash } from "./zones.js";

export function makeCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.ceil(w));
  c.height = Math.max(1, Math.ceil(h));
  return c;
}

/** Indexed pixel grid: paint material ids, then shade and export to a canvas. */
export class Grid {
  constructor(w, h) {
    this.w = Math.ceil(w);
    this.h = Math.ceil(h);
    this.d = new Array(this.w * this.h).fill(null);
  }
  set(x, y, c) {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c;
  }
  get(x, y) {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : null;
  }
  disc(cx, cy, r, c) {
    const R = Math.ceil(r);
    for (let y = -R; y <= R; y++)
      for (let x = -R; x <= R; x++) if (x * x + y * y <= r * r + 0.4) this.set(cx + x, cy + y, c);
  }
  /** tapered quadratic curve (trunks, branches, roots, horns) */
  limb(x0, y0, x1, y1, x2, y2, r0, r1, c) {
    const n = Math.ceil((Math.hypot(x1 - x0, y1 - y0) + Math.hypot(x2 - x1, y2 - y1)) * 1.3) + 1;
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        u = 1 - t,
        x = u * u * x0 + 2 * u * t * x1 + t * t * x2,
        y = u * u * y0 + 2 * u * t * y1 + t * t * y2,
        r = r0 + (r1 - r0) * t;
      if (r < 0.6) this.set(x, y, c);
      else this.disc(x, y, r, c);
    }
  }
  /**
   * Export. `ramp[material] = [dark, mid, light]` gets rim-lit from the top-left
   * with a little grain; plain colour strings are copied as they are.
   */
  canvas(ramp = {}, seed = 1, outline = null) {
    const cv = makeCanvas(this.w, this.h),
      ctx = cv.getContext("2d");
    for (let y = 0; y < this.h; y++)
      for (let x = 0; x < this.w; x++) {
        const m = this.get(x, y);
        let col = null;
        if (m === null) {
          if (outline && (this.get(x - 1, y) || this.get(x + 1, y) || this.get(x, y - 1) || this.get(x, y + 1)))
            col = outline;
        } else {
          const r = ramp[m];
          if (!r) col = m;
          else {
            const lit = !this.get(x - 1, y) || !this.get(x, y - 1) || !this.get(x - 2, y - 1);
            const shade = !this.get(x + 2, y) || !this.get(x, y + 2);
            const g = hash(x + seed * 13, y - seed * 7);
            col = lit ? r[2] : shade ? r[0] : g > 0.86 ? r[2] : g < 0.3 ? r[0] : r[1];
          }
        }
        if (col) {
          ctx.fillStyle = col;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    return cv;
  }
}

export function glowSprite(radius, rgb) {
  const c = makeCanvas(radius * 2, radius * 2),
    g = c.getContext("2d"),
    grad = g.createRadialGradient(radius, radius, 0, radius, radius, radius);
  grad.addColorStop(0, `rgba(${rgb},1)`);
  grad.addColorStop(0.35, `rgba(${rgb},0.45)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, radius * 2, radius * 2);
  return c;
}
