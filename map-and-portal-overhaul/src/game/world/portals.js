// The two demon gates. Rendering only — lifecycle, particles and spawning stay in
// the original rift system (class Xp in emberwatch.js).
import { Grid, glowSprite, makeCanvas } from "./pixel.js";
import { clamp01, hash, vnoise } from "./zones.js";

export const GROWTH_STEPS = 7;
const FRAMES = 12;

/** size in world pixels for a growth value 0..1 */
export const portalSize = (growth) => ({ w: Math.round(68 + 58 * growth), h: Math.round(96 + 80 * growth) });

const cache = new Map();
let glows = null;
const getGlows = () =>
  (glows ??= { violet: glowSprite(64, "150,50,220"), red: glowSprite(64, "230,30,70"), hot: glowSprite(24, "255,120,180") });

function buildStone(step) {
  const g = step / (GROWTH_STEPS - 1),
    { w, h } = portalSize(g),
    W = w + 56,
    H = h + 22,
    cx = W / 2,
    base = h + 14,
    stone = new Grid(W, H),
    veins = new Grid(W, H);
  for (const s of [-1, 1]) {
    const foot = cx + s * w * 0.46,
      tipX = cx + s * (4 + 3 * g),
      tipY = base - h + (s > 0 ? 5 : 0);
    // main claw-shaped pillar plus a second splinter behind it
    stone.limb(foot, base, cx + s * w * 0.66, base - h * 0.74, tipX, tipY, 8 + 4 * g, 1, "s");
    stone.limb(foot + s * 6, base, cx + s * w * 0.72, base - h * 0.3, cx + s * w * 0.6, base - h * (0.55 + 0.12 * g), 4 + 3 * g, 0.5, "s");
    // thorns: more of them as darkness grows
    const thorns = 3 + Math.round(g * 6);
    for (let i = 0; i < thorns; i++) {
      const t = 0.12 + (i / thorns) * 0.74,
        u = 1 - t,
        x = u * u * foot + 2 * u * t * (cx + s * w * 0.66) + t * t * tipX,
        y = u * u * base + 2 * u * t * (base - h * 0.74) + t * t * tipY,
        len = 6 + hash(i, s + 3) * (6 + 12 * g);
      stone.limb(x, y, x + s * len * 0.8, y - len * 0.1, x + s * len, y - len * 0.8, 2.5, 0, "s");
    }
    // roots crawling out over the ground
    for (let i = 0; i < 2 + Math.round(g * 3); i++) {
      const reach = 10 + hash(i, s + 9) * (14 + 18 * g);
      stone.limb(foot, base - 3 - i * 3, foot + s * reach * 0.5, base - 6 + i, foot + s * reach, base + 5 + hash(i, 4) * 4, 3, 0, "r");
    }
    // cracks glowing inside the pillar
    let px = foot,
      py = base - 4;
    for (let i = 0; i < h * (0.45 + 0.4 * g); i++) {
      const t = i / h,
        u = 1 - t,
        tx = u * u * foot + 2 * u * t * (cx + s * w * 0.66) + t * t * tipX;
      px = tx + Math.round((vnoise(i / 4, s + 20) - 0.5) * 8);
      py -= 1;
      if (stone.get(Math.round(px), Math.round(py))) {
        veins.set(px, py, i % 5 ? "#e0306e" : "#ff9ad0");
        if (hash(i, s + 31) < 0.08 + g * 0.08) veins.set(px - s, py - 1, "#b040e0");
      }
    }
  }
  // skulls piled at the feet once the corruption deepens
  for (let i = 0; i < Math.round(g * 5); i++) {
    const s = i % 2 ? 1 : -1,
      x = Math.round(cx + s * (w * 0.3 + hash(i, 40) * w * 0.22)),
      y = base - 1 + Math.round(hash(i, 41) * 4);
    stone.disc(x, y, 2.5, "b");
    stone.set(x - 1, y, "#1a0c18");
    stone.set(x + 1, y, "#1a0c18");
  }
  return {
    stone: stone.canvas(
      { s: ["#150d1f", "#2c1d3c", "#6a4a78"], r: ["#170c18", "#32182c", "#6c3350"], b: ["#6a5a62", "#a8969a", "#d8cabc"] },
      step + 3,
      "#08040c",
    ),
    veins: veins.canvas(),
    ax: Math.round(cx),
    base,
  };
}

function buildVortex(step) {
  const g = step / (GROWTH_STEPS - 1),
    { w, h } = portalSize(g),
    rx = Math.round(w * 0.36),
    ry = Math.round(h * 0.43),
    palette = ["#0b0313", "#220836", "#41105e", "#6a1680", "#9c1e78", "#d02a5c", "#ff5a70", "#ffc0e0"],
    frames = [];
  for (let f = 0; f < FRAMES; f++) {
    const cv = makeCanvas(rx * 2 + 4, ry * 2 + 4),
      ctx = cv.getContext("2d"),
      phase = (f / FRAMES) * Math.PI * 2;
    for (let y = -ry; y <= ry; y++)
      for (let x = -rx; x <= rx; x++) {
        const nx = x / rx,
          ny = y / ry,
          r = Math.hypot(nx, ny),
          a = Math.atan2(ny, nx),
          edge = 1 + Math.sin(a * 7 + phase) * 0.05 + Math.sin(a * 13 - phase * 2) * 0.035;
        if (r > edge) continue;
        const arms = Math.sin(a * 3 + r * 10 - phase),
          fine = Math.sin(a * 5 - r * 17 + phase * 2),
          v = arms * 0.62 + fine * 0.28 + (hash(x, y) - 0.5) * 0.3;
        let k = Math.floor((v + 1) * 2.6 * (0.35 + r * 0.75));
        if (r > edge - 0.09) k = 5 + (hash(x + f, y) > 0.6 ? 1 : 0);
        if (r < 0.2) k = 0;
        else if (v > 0.72 && r > 0.35) k = 6 + (hash(x, y + f) > 0.8 ? 1 : 0);
        ctx.fillStyle = palette[Math.max(0, Math.min(7, k))];
        ctx.fillRect(x + rx + 2, y + ry + 2, 1, 1);
      }
    frames.push(cv);
  }
  return { frames, rx, ry };
}

function art(step) {
  let a = cache.get(step);
  if (!a) cache.set(step, (a = { stone: buildStone(step), vortex: buildVortex(step) }));
  return a;
}
const stepOf = (p) => Math.round(clamp01(p.growth ?? 0) * (GROWTH_STEPS - 1));
const visible = (x, w) => x > -260 && x < w + 260;

function light(c, sprite, x, y, rx, ry, a) {
  if (a <= 0.01) return;
  c.globalAlpha = Math.min(1, a);
  c.drawImage(sprite, x - rx, y - ry, rx * 2, ry * 2);
}

/** jagged fissures running out across the ground from the gate */
function groundCracks(c, x, y, reach, pulse, growth) {
  for (const s of [-1, 1])
    for (let b = 0; b < 3; b++) {
      let cy = y + 1 + b * 3;
      const len = Math.round(reach * (1 - b * 0.22));
      for (let i = 6; i < len; i += 2) {
        cy += hash(Math.floor(i / 6), s * 5 + b) > 0.5 ? 1 : -1;
        cy = Math.max(y, Math.min(y + 9, cy));
        c.globalAlpha = 0.95;
        c.fillStyle = "#12060f";
        c.fillRect(x + s * i, cy - 1, 2, 3);
        c.globalAlpha = (1 - i / len) * (0.35 + 0.65 * pulse) * (0.6 + growth * 0.4);
        c.fillStyle = i % 8 < 4 ? "#ff3a62" : "#b23ae8";
        c.fillRect(x + s * i, cy, 2, 1);
      }
    }
}

function smoke(c, x, y, size, t, seed, count, alpha, colour) {
  c.fillStyle = colour;
  for (let i = 0; i < count; i++) {
    const p = (t * (0.07 + hash(i, seed) * 0.08) + hash(i, seed + 1)) % 1,
      sx = x + (hash(i, seed + 2) - 0.5) * size.w * 1.1 + Math.sin(p * 5 + i) * 9,
      sy = y - p * size.h * 1.25,
      r = Math.round(3 + p * 9);
    // round, ragged puff that thins out as it rises
    c.globalAlpha = alpha * Math.sin(p * Math.PI) * (1 - p * 0.6);
    for (let row = -r; row < r; row += 2) {
      const half = Math.round(Math.sqrt(r * r - (row + 1) * (row + 1)) + (hash(i, row + 40) - 0.5) * 4);
      if (half > 0) c.fillRect(Math.round(sx - half), Math.round(sy + row), half * 2, 2);
    }
  }
}

/** Everything behind the characters: light, cracks, vortex, stone, smoke. */
export function drawPortals(c, lighting, rifts, ox, ground, t) {
  const G = getGlows();
  for (const p of rifts.view()) {
    const x = Math.round(ox + p.x);
    if (!visible(x, c.canvas.width)) continue;
    const step = stepOf(p),
      growth = step / (GROWTH_STEPS - 1),
      size = portalSize(growth),
      { stone, vortex } = art(step),
      pulse = 0.5 + 0.5 * Math.sin(t * 2.3 + p.variant * 2),
      power = 0.4 + p.intensity * 0.6,
      midY = ground - Math.round(size.h * 0.46),
      shake = p.tremor > 0.3 && Math.floor(t * 24) % 2 ? 1 : 0;
    c.save();
    // scorched earth
    c.globalAlpha = 0.85;
    for (let i = 0; i < 9; i++) {
      const half = Math.round(size.w * (1.15 - i * 0.06));
      c.fillStyle = i < 3 ? "#1d0b18" : "#140812";
      c.fillRect(x - half + Math.round(hash(i, 3) * 10), ground - 1 + i, half * 2 - Math.round(hash(i, 4) * 16), 1);
    }
    // halo and sky beam
    c.globalCompositeOperation = "lighter";
    light(c, G.violet, x, midY, size.w * 1.7, size.h * 1.15, 0.34 * power);
    light(c, G.red, x, ground, size.w * 1.9, size.h * 0.4, (0.26 + 0.12 * pulse) * power);
    for (let i = 0; i < 3; i++) {
      c.globalAlpha = (0.025 + 0.045 * growth) * power;
      c.fillStyle = i === 2 ? "#e04a90" : "#7a2ab0";
      const half = Math.round(size.w * (0.3 - i * 0.09));
      c.fillRect(x - half, 0, half * 2, midY);
    }
    c.globalCompositeOperation = "source-over";
    smoke(c, x, ground - 12, size, t, p.variant * 11 + 2, 10 + step * 2, 0.34, "#190b22");
    groundCracks(c, x, ground, Math.round(size.w * (1.2 + growth * 0.5)), pulse * power, growth);
    // swirling gate
    const speed = 5 + p.intensity * 9,
      frame = vortex.frames[Math.floor(t * speed + p.variant * 5) % FRAMES];
    c.globalAlpha = 0.55 + clamp01(p.open) * 0.45;
    c.drawImage(frame, x - vortex.rx - 2 + shake, midY - vortex.ry - 2);
    c.globalCompositeOperation = "lighter";
    light(c, G.hot, x, midY, vortex.rx * 1.2, vortex.ry * 1.1, (0.12 + 0.16 * pulse) * power);
    c.globalCompositeOperation = "source-over";
    // obsidian frame with pulsing veins
    c.globalAlpha = 1;
    const sx = x - stone.ax + shake,
      sy = ground + 3 - stone.base;
    c.drawImage(lighting.lit(stone.stone, "terrain"), sx, sy);
    c.globalAlpha = 0.55 + 0.45 * pulse * power;
    c.drawImage(stone.veins, sx, sy);
    c.globalCompositeOperation = "lighter";
    c.globalAlpha = 0.45 * pulse * power;
    c.drawImage(stone.veins, sx, sy);
    // arcs of energy between the claws
    const beat = Math.floor(t * 9);
    for (let k = 0; k < 1 + Math.floor(step / 2); k++) {
      if (hash(beat, k + p.variant * 7) > 0.2 + p.intensity * 0.45) continue;
      const a = hash(beat, k + 50) * Math.PI * 2;
      let lx = x + Math.cos(a) * vortex.rx * 1.2,
        ly = midY + Math.sin(a) * vortex.ry * 1.1;
      c.fillStyle = k % 2 ? "#ff6a9a" : "#d88aff";
      c.globalAlpha = 0.9;
      for (let i = 0; i < 14; i++) {
        lx += (x - lx) * 0.1 + (hash(beat + i, k + 60) - 0.5) * 7;
        ly += (midY - ly) * 0.1 + (hash(beat + i, k + 61) - 0.5) * 7;
        c.fillRect(Math.round(lx), Math.round(ly), 2, 1);
      }
    }
    // orbiting shards once strongly corrupted
    c.globalCompositeOperation = "source-over";
    for (let i = 0; i < Math.max(0, step - 1); i++) {
      const a = t * 0.35 + (i / (step - 1)) * Math.PI * 2,
        ssx = Math.round(x + Math.cos(a) * size.w * 0.78),
        ssy = Math.round(midY - size.h * 0.12 + Math.sin(a * 2 + i) * size.h * 0.3);
      c.globalAlpha = 1;
      c.fillStyle = "#1d1028";
      c.fillRect(ssx, ssy - 3, 3, 8);
      c.fillStyle = "#c040d8";
      c.fillRect(ssx + 1, ssy - 1, 1, 3);
    }
    particles(c, rifts, p, ox, ground);
    c.restore();
  }
}

const TINT = { flame: ["#ff3a62", "#c23af0"], ember: ["#ff6a9a", "#d88aff"], ash: ["#7a5a82", "#96708a"], debris: ["#2b1830", "#4a2a4a"], smoke: ["#1c0c24", "#2a1030"] };
function particles(c, rifts, portal, ox, ground) {
  for (const kind of ["smoke", "flame", "ember", "ash", "debris"])
    for (const q of rifts.particles[kind]) {
      if (Math.abs(q.x - portal.x) > 180) continue;
      const life = clamp01(1 - q.age / q.life),
        x = Math.round(ox + q.x),
        y = Math.round(ground + q.y);
      c.fillStyle = TINT[kind][(Math.floor(q.age * 9) + (x & 1)) & 1];
      c.globalAlpha = life * (kind === "smoke" ? 0.45 : 0.9);
      const s = kind === "smoke" ? q.size + Math.round(q.age * 3) : kind === "debris" ? 2 : kind === "flame" ? 2 : 1;
      c.fillRect(x, y, s, kind === "flame" ? 3 : s);
    }
}

/** Thin veil in front of characters so demons visibly step out of the gate. */
export function drawPortalFronts(c, rifts, ox, ground, t) {
  const G = getGlows();
  for (const p of rifts.view()) {
    const x = Math.round(ox + p.x);
    if (!visible(x, c.canvas.width)) continue;
    const size = portalSize(stepOf(p) / (GROWTH_STEPS - 1));
    c.save();
    smoke(c, x, ground + 6, { w: size.w, h: size.h * 0.3 }, t * 1.3, p.variant * 17 + 5, 9, 0.26, "#2a0f36");
    c.globalCompositeOperation = "lighter";
    light(c, G.violet, x, ground - 8, size.w * 0.7, 20, 0.16 + 0.2 * p.intensity);
    c.restore();
  }
}
