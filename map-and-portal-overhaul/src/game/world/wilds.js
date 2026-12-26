// The forests between the kingdom and each gate. All sprites are painted once,
// the layout is deterministic, and every layer only draws what is on screen.
// Decoration is non-blocking: navigation stays the original 1-D lane.
import { Grid, makeCanvas } from "./pixel.js";
import { CASTLE_X, MAX_X, MIN_X, PORTAL_EAST_X, PORTAL_WEST_X, clamp01, corruptAt, forestAt, hash, vnoise } from "./zones.js";

// ------------------------------------------------------------------ sprites
const BARK = ["#1c1420", "#35262e", "#5c4240"];
const LEAF = ["#0e2220", "#183a2e", "#35603c"];
const LEAF_B = ["#101d28", "#1b3240", "#356068"];
const DEAD = ["#140c1a", "#2b1c32", "#59405e"];
const SICK = ["#1d0c26", "#361444", "#672668"];
const ROCK = ["#2c2a38", "#4b4858", "#807a86"];

function canopy(g, cx, cy, rx, ry, seed, m = "l") {
  for (let i = 0; i < 16; i++) {
    const a = hash(seed, i) * Math.PI * 2,
      r = Math.sqrt(hash(seed, i + 40));
    g.disc(cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r, 4 + hash(seed, i + 80) * 6, m);
  }
}
function speckle(g, m, seed, colour, chance) {
  for (let y = 0; y < g.h; y++)
    for (let x = 0; x < g.w; x++) if (g.get(x, y) === m && g.get(x, y - 2) === m && hash(x + seed, y) < chance) g.set(x, y, colour);
}

function broadTree(seed, H) {
  const W = Math.round(H * 0.72),
    g = new Grid(W, H),
    cx = W / 2,
    lean = (hash(seed, 1) - 0.5) * 12;
  g.limb(cx, H - 2, cx - lean, H * 0.6, cx + lean, H * 0.28, 6.5, 2.5, "t");
  for (const s of [-1, 1]) {
    g.limb(cx, H * 0.56, cx + s * W * 0.14, H * 0.48, cx + s * W * 0.3, H * (0.34 + hash(seed, s + 3) * 0.1), 3, 1, "t");
    g.limb(cx, H - 10, cx + s * 8, H - 5, cx + s * (12 + hash(seed, s + 7) * 8), H - 1, 3.5, 0, "t");
  }
  canopy(g, cx + lean, H * 0.2, W * 0.3, H * 0.11, seed);
  canopy(g, cx - W * 0.2, H * 0.34, W * 0.17, H * 0.08, seed + 1);
  canopy(g, cx + W * 0.2, H * 0.3, W * 0.17, H * 0.08, seed + 2);
  speckle(g, "l", seed, "#4c7a42", 0.05);
  return g.canvas({ t: BARK, l: LEAF }, seed, "#0a0b12");
}

function pineTree(seed, H) {
  const W = Math.round(H * 0.46),
    g = new Grid(W, H),
    cx = Math.floor(W / 2);
  g.limb(cx, H - 2, cx, H * 0.5, cx, H * 0.1, 4, 1, "t");
  const tiers = 7;
  for (let k = 0; k < tiers; k++) {
    const top = 2 + k * H * 0.105,
      th = H * 0.19,
      half = W * 0.16 + (k / tiers) * W * 0.34;
    for (let y = 0; y < th; y++) {
      const w = (y / th) * half + 1;
      for (let x = -w; x <= w; x++) if (y < th - 3 - hash(seed + k, Math.floor((x + 99) / 3)) * 4 || Math.abs(x) < w * 0.3) g.set(cx + x, top + y, "p");
    }
  }
  return g.canvas({ t: BARK, p: LEAF_B }, seed, "#080d14");
}

function deadTree(seed, H) {
  const W = Math.round(H * 0.7),
    g = new Grid(W, H),
    cx = W / 2,
    bend = (hash(seed, 2) - 0.5) * 26;
  g.limb(cx, H - 2, cx - bend, H * 0.62, cx + bend * 0.6, H * 0.14, 7, 1, "d");
  for (let i = 0; i < 6; i++) {
    const s = i % 2 ? 1 : -1,
      y = H * (0.2 + i * 0.09),
      ex = cx + s * (W * 0.2 + hash(seed, i + 5) * W * 0.24),
      ey = y - 8 - hash(seed, i + 9) * H * 0.16;
    g.limb(cx + bend * 0.1, y + 6, cx + s * W * 0.18, y + 4, ex, ey, 3.2, 0, "d");
    g.limb((cx + ex) / 2, (y + ey) / 2 + 3, ex, (y + ey) / 2, ex + s * 7, ey - 10, 1, 0, "d");
  }
  for (const s of [-1, 1]) g.limb(cx, H - 12, cx + s * 9, H - 8, cx + s * (15 + hash(seed, s) * 10), H - 1, 4, 0, "d");
  // glowing sap veins and a hollow with eyes
  let x = cx;
  for (let y = H - 6; y > H * 0.3; y--) {
    x += Math.round((hash(seed, y) - 0.5) * 2);
    const u = 1 - (H - y) / H;
    const tx = cx + (bend * 0.6 - 0) * (1 - u) * (1 - u) - bend * 2 * u * (1 - u);
    x = x * 0.6 + tx * 0.4;
    if (g.get(Math.round(x), y) === "d" && hash(seed + 3, y >> 2) > 0.35) g.set(x, y, y % 4 ? "#a42a9c" : "#ee5ab0");
  }
  // tatters of rotten moss hanging from whatever is left of the branches
  for (let x = 4; x < W - 4; x += 3) {
    if (hash(seed, x + 60) > 0.55) continue;
    let y = 0;
    while (y < H * 0.6 && !g.get(x, y)) y++;
    if (y >= H * 0.6) continue;
    const len = 4 + hash(seed, x + 90) * 20;
    for (let k = 1; k < len; k++) {
      g.set(x, y + k, "k");
      if (k < len * 0.45) g.set(x + 1, y + k, "k");
    }
    if (hash(seed, x + 91) > 0.7) g.set(x, y + len, "#e0508a");
  }
  return g.canvas({ d: DEAD, k: SICK }, seed, "#07040b");
}

function bush(seed, sick) {
  const W = 34,
    H = 20,
    g = new Grid(W, H);
  for (let i = 0; i < 12; i++) g.disc(6 + hash(seed, i) * 22, 11 + hash(seed, i + 20) * 7, 3 + hash(seed, i + 30) * 3, "l");
  if (sick) {
    for (let i = 0; i < 7; i++) {
      const x = 4 + i * 4;
      g.limb(x, 16, x + 1, 9, x + (hash(seed, i + 3) - 0.5) * 12, 1 + hash(seed, i) * 6, 1, 0, "d");
    }
    speckle(g, "l", seed, "#e0407a", 0.07);
  } else speckle(g, "l", seed, "#54803e", 0.08);
  return g.canvas({ l: sick ? SICK : LEAF, d: DEAD }, seed, "#090a10");
}

function fern(seed, sick) {
  const g = new Grid(26, 16);
  for (let i = 0; i < 9; i++) {
    const s = (i - 4) / 4;
    g.limb(13, 15, 13 + s * 7, 2 + Math.abs(s) * 4, 13 + s * 12, 6 + Math.abs(s) * 7 + hash(seed, i) * 3, 0.8, 0, "l");
  }
  return g.canvas({ l: sick ? SICK : LEAF }, seed);
}

function rocks(seed) {
  const g = new Grid(42, 26);
  const blob = (cx, cy, rx, ry) => {
    for (let y = -ry; y <= 0; y++) {
      const w = rx * Math.sqrt(1 - (y * y) / (ry * ry)) + (hash(seed, y + cx) - 0.5) * 3;
      for (let x = -w; x <= w; x++) g.set(cx + x, cy + y, "k");
    }
  };
  blob(15, 24, 12, 18);
  blob(29, 24, 10, 11);
  blob(7, 24, 6, 7);
  speckle(g, "k", seed, "#3d5a3a", 0.05);
  return g.canvas({ k: ROCK }, seed, "#100e18");
}

function roots(seed) {
  const g = new Grid(68, 16);
  for (let i = 0; i < 5; i++) {
    const s = i % 2 ? 1 : -1;
    const ex = 34 + s * (12 + hash(seed, i) * 20);
    g.limb(34, 3 + i, 34 + s * 10, hash(seed, i + 6) * 8, ex, 12 + hash(seed, i + 9) * 3, 3, 0, "t");
  }
  return g.canvas({ t: BARK }, seed, "#0e0910");
}

function crystals(seed) {
  const g = new Grid(20, 22);
  for (let i = 0; i < 4; i++) {
    const x = 4 + i * 4,
      h = 7 + hash(seed, i) * 12,
      lean = (i - 1.5) * 2;
    g.limb(x, 21, x + lean * 0.4, 21 - h * 0.5, x + lean, 21 - h, 2.4, 0, "c");
  }
  return g.canvas({ c: ["#4a1668", "#8a28a8", "#f08ae0"] }, seed, "#14061c");
}

/** flat silhouette of a sprite, used for the hazy back rows */
function silhouette(src, colour, mix) {
  const c = makeCanvas(src.width, src.height),
    g = c.getContext("2d");
  g.drawImage(src, 0, 0);
  g.globalCompositeOperation = "source-atop";
  g.globalAlpha = mix;
  g.fillStyle = colour;
  g.fillRect(0, 0, c.width, c.height);
  return c;
}

let S = null;
function sprites() {
  if (S) return S;
  const broad = [broadTree(3, 150), broadTree(11, 176), broadTree(23, 128)];
  const pine = [pineTree(5, 168), pineTree(9, 138), pineTree(14, 190)];
  const dead = [deadTree(4, 156), deadTree(17, 126), deadTree(29, 178)];
  const back = (list, col, mix) => list.map((s) => silhouette(s, col, mix));
  S = {
    broad,
    pine,
    dead,
    farLive: back([broad[2], pine[0], pine[1], broad[0]], "#3c5a68", 0.82),
    farDead: back([dead[0], dead[1], pine[1], dead[2]], "#3a2148", 0.86),
    midLive: back([broad[0], broad[1], pine[0], pine[2]], "#1c3240", 0.62),
    midDead: back([dead[0], dead[2], dead[1], pine[2]], "#231030", 0.66),
    bush: [bush(1, false), bush(2, false), bush(6, false)],
    sickBush: [bush(3, true), bush(8, true), bush(13, true)],
    fern: [fern(1, false), fern(2, false)],
    sickFern: [fern(5, true), fern(7, true)],
    rocks: [rocks(2), rocks(12), rocks(31)],
    roots: [roots(1), roots(4), roots(9)],
    crystals: [crystals(3), crystals(7)],
    fgTrunk: [],
    fgDead: [],
  };
  S.fgTrunk = back([broadTree(41, 230), pineTree(43, 244)], "#050d12", 0.74);
  S.fgDead = back([deadTree(47, 224), deadTree(53, 200)], "#0c0412", 0.72);
  S.fgBush = back([bush(51, false), bush(52, true)], "#060a10", 0.7);
  return S;
}

// ------------------------------------------------------------------ layout
/** evenly-spaced, jittered slots across the map — never pure random scatter */
function slots(step, seed, jitter = 0.7, from = MIN_X - 400, to = MAX_X + 400) {
  const out = [];
  for (let i = 0, x = from; x < to; x += step, i++) out.push({ x: x + (hash(i, seed) - 0.5) * step * jitter, i, a: hash(i, seed + 1), b: hash(i, seed + 2), c: hash(i, seed + 3) });
  return out;
}
const nearPortal = (x, r) => Math.abs(x - PORTAL_WEST_X) < r || Math.abs(x - PORTAL_EAST_X) < r;

const FAR = slots(19, 100).filter((s) => s.a < forestAt(s.x) * 1.1);
const MID = slots(34, 200).filter((s) => s.a < forestAt(s.x) * 1.05 && !nearPortal(s.x, 90));
// a grove = tree + roots + rocks + undergrowth composed together
const GROVES = slots(86, 300, 0.45).filter((s) => s.a < forestAt(s.x) * 1.15 && !nearPortal(s.x, 150));
const UNDER = slots(27, 400).filter((s) => s.a < forestAt(s.x) * 1.05 && !nearPortal(s.x, 100));
const FORE = slots(290, 500, 0.5).filter((s) => forestAt(s.x) > 0.55 && !nearPortal(s.x, 190));
const FOREBUSH = slots(58, 600).filter((s) => s.a < forestAt(s.x) && !nearPortal(s.x, 110));

const pick = (list, v) => list[Math.floor(v * list.length) % list.length];

// Static layers are painted once into fixed-width chunks (in layer space) and
// blitted, instead of re-drawing hundreds of overlapping sprites every frame.
const CHUNK = 512;
const chunks = new Map();
function blitChunks(c, lighting, key, offset, top, height, category, paint) {
  const w = c.canvas.width;
  for (let i = Math.floor(-offset / CHUNK); i * CHUNK + offset < w; i++) {
    const id = key + i;
    let cv = chunks.get(id);
    if (cv === undefined) {
      cv = makeCanvas(CHUNK, height);
      // `paint` reports whether it put anything in this chunk
      chunks.set(id, (cv = paint(cv.getContext("2d"), i * CHUNK) ? cv : null));
    }
    if (cv) c.drawImage(lighting.lit(cv, category), Math.round(i * CHUNK + offset), top);
  }
}

const ROW_H = 220;
function row(c, lighting, key, items, camX, f, baseY, live, deadList, category) {
  blitChunks(c, lighting, key, Math.round(c.canvas.width / 2 - camX * f), Math.round(baseY) + 10 - ROW_H, ROW_H, category, (g, from) => {
    let any = false;
    for (const s of items) {
      const u = Math.round(s.x * f) - from;
      if (u < -90 || u > CHUNK + 90) continue;
      const spr = pick(s.b < corruptAt(s.x) * 1.15 ? deadList : live, s.c);
      g.drawImage(spr, u - (spr.width >> 1), ROW_H - 10 - spr.height + Math.round(s.a * 8));
      any = true;
    }
    return any;
  });
}

// ------------------------------------------------------------------ layers
/** black, jagged mountains that only rise over the corrupted ends of the world */
export function drawRidge(c, camX, ground, t) {
  const w = c.canvas.width,
    layers = [
      { f: 0.2, colour: "#2b1c3e", h: 112, seed: 71, lift: 6 },
      { f: 0.34, colour: "#1f122e", h: 78, seed: 83, lift: 0 },
    ];
  c.save();
  for (const L of layers) {
    for (let sx = 0; sx < w + 3; sx += 3) {
      const wx = camX + (sx - w / 2) / L.f,
        k = corruptAt(wx);
      if (k < 0.03) continue;
      const u = (camX * L.f + sx) / 1,
        peak = 1 - Math.abs(vnoise(u / 56, L.seed) * 2 - 1),
        h = Math.round(k * (L.h * (0.3 + peak * 0.6) + vnoise(u / 11, L.seed + 1) * 14));
      c.globalAlpha = 0.45 + 0.45 * k;
      c.fillStyle = L.colour;
      c.fillRect(sx, ground - L.lift - h, 3, h + L.lift + 4);
      c.globalAlpha = 0.5 * k;
      c.fillStyle = "#8a3a86";
      c.fillRect(sx, ground - L.lift - h, 3, 1);
      if (hash(Math.floor(u / 3), L.seed) < 0.02) {
        c.globalAlpha = k * (0.35 + 0.25 * Math.sin(t * 2 + u));
        c.fillStyle = "#ff3a6a";
        c.fillRect(sx, ground - L.lift - h + 6, 1, Math.round(h * 0.35));
      }
    }
  }
  c.restore();
}

export function drawForestBack(c, lighting, camX, ground) {
  const sp = sprites();
  row(c, lighting, "far", FAR, camX, 0.6, ground - 2, sp.farLive, sp.farDead, "forestMid");
  row(c, lighting, "mid", MID, camX, 0.8, ground + 3, sp.midLive, sp.midDead, "forestNear");
}

const UP = 48; // strip rows above the walk line
const DOWN = 24;

/** earth banks, darkened soil and the winding trail; painted once per chunk */
function paintTerrain(c, from, bank) {
  const ground = UP,
    end = from + CHUNK;
  let any = false;
  const rect = (col, x, y, w, h) => {
    c.fillStyle = col;
    c.fillRect(x - from, y, w, h);
    any = true;
  };
  // 1. banks behind the walk line, so the forest never reads as a flat shelf
  const sets = [
    ["#182a26", "#2f4c36", "#221c22", "#3c3234", "#6a4a36"],
    ["#1b1022", "#3a2044", "#150c1c", "#2c1a34", "#5c3448"],
  ];
  c.globalAlpha = 1;
  for (let wx = from; wx < end; wx += 2) {
    const F = forestAt(wx);
    if (F < 0.02) continue;
    const C = sets[corruptAt(wx) > 0.35 + hash(wx, 12) * 0.3 ? 1 : 0],
      gate = Math.min(Math.abs(wx - PORTAL_WEST_X), Math.abs(wx - PORTAL_EAST_X)),
      flat = clamp01((gate - 70) / 130), // the gates stand in a hollow
      h = Math.round(F * flat * (8 + vnoise(wx / 74, 91) * 30 + vnoise(wx / 19, 92) * 6));
    if (h < 2) continue;
    rect(C[0], wx, ground - h, 2, h + 1);
    rect(C[1], wx, ground - h, 2, 2 + (hash(wx, 13) > 0.7 ? 1 : 0));
    if (hash(wx, 14) < 0.22) rect(C[1], wx, ground - h - 2, 1, 2);
    if (hash(wx, 15) < 0.3) rect(C[3], wx, ground - Math.round(hash(wx, 16) * h * 0.8), 2, 1);
    // switchback climbing over the bank, away from the lane
    const ty = ground - Math.round((0.5 + 0.5 * Math.sin(wx / 47 + Math.sin(wx / 131) * 2)) * h * 0.85);
    rect(C[2], wx, ty - 1, 2, 5);
    rect(C[4], wx, ty, 2, 2 + (hash(wx, 17) > 0.6 ? 1 : 0));
  }
  // 2. earth darkens and turns violet: dithered, so there is no hard seam
  for (let wx = from; wx < end; wx += 4) {
    const F = forestAt(wx),
      K = corruptAt(wx);
    if (F < 0.02) continue;
    for (let y = -2; y < bank - 4; y += 2) {
      const h = hash(wx, y);
      if (h < F * 0.82) {
        c.globalAlpha = 0.5 + F * 0.32;
        rect(h < K * 0.8 ? (h < 0.12 ? "#3a1844" : "#1e0e22") : h < 0.2 ? "#2a4030" : h < 0.5 ? "#24221e" : "#1a1a1c", wx, ground + y, 4, 2);
      }
    }
  }
  // 3. winding dirt trail from the kingdom to each gate
  for (let wx = from; wx < end; wx += 2) {
    const d = Math.abs(wx - CASTLE_X);
    if (d < 1000 || d > 2190) continue;
    const fade = clamp01((d - 1000) / 160),
      K = corruptAt(wx),
      mid = Math.round(ground + 7 + Math.sin(wx / 61) * 4 + Math.sin(wx / 23) * 1.2),
      half = 3 + Math.round(vnoise(wx / 40, 9) * 2);
    c.globalAlpha = 0.95 * fade;
    rect("#171016", wx, mid - half - 1, 2, half * 2 + 2);
    rect(K > 0.6 ? "#4a2c42" : K > 0.25 ? "#59393c" : "#765138", wx, mid - half, 2, half * 2);
    const hi = K > 0.6 ? "#6e3e64" : "#9a7048";
    if (hash(wx, 5) < 0.55) rect(hi, wx, mid - half, 2, 1);
    if (hash(wx, 6) < 0.16) rect(hi, wx, mid + Math.round((hash(wx, 7) - 0.5) * half * 1.4), 2, 1);
  }
  return any;
}

/** the playing-depth forest: drawn after the ground, before any character */
export function drawForestFloor(c, lighting, ox, ground, t, bank) {
  const sp = sprites(),
    w = c.canvas.width;
  c.save();
  blitChunks(c, lighting, "terrain", Math.round(ox), ground - UP, UP + DOWN, "terrain", (g, from) => paintTerrain(g, from, bank));
  const put = (spr, x, yb, cat = "trees", dx = 0) => c.drawImage(lighting.lit(spr, cat), x - (spr.width >> 1) + dx, yb - spr.height);
  // 3. groves, each with a ground shadow
  for (const g of GROVES) {
    const x = Math.round(g.x + ox);
    if (x < -120 || x > w + 120) continue;
    const K = corruptAt(g.x),
      sick = g.b < K * 1.1,
      tree = pick(sick ? sp.dead : g.i % 3 ? sp.pine : sp.broad, g.c);
    c.globalAlpha = 0.42;
    c.fillStyle = "#07040c";
    for (let i = 0; i < 4; i++) c.fillRect(x - 34 + i * 6, ground - 1 + i, 68 - i * 12, 1);
    c.globalAlpha = 1;
    put(tree, x, ground + 2, "trees", Math.round(Math.sin(t * 0.9 + g.i) * 0.8));
    put(pick(sp.roots, g.b), x, ground + 7, "terrain");
    put(pick(sp.rocks, g.c * 7), x + (g.b > 0.5 ? 28 : -28), ground + 3, "terrain");
    put(pick(sick ? sp.sickBush : sp.bush, g.a * 5), x + (g.b > 0.5 ? -22 : 24), ground + 4, "trees");
    if (sick && g.c > 0.45) {
      const cr = pick(sp.crystals, g.c * 3),
        cx = x + (g.b > 0.5 ? 14 : -16);
      put(cr, cx, ground + 4, "terrain");
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 0.14 + 0.1 * Math.sin(t * 2.4 + g.i);
      c.fillStyle = "#d040e0";
      c.fillRect(cx - 9, ground, 18, 3);
      c.fillRect(cx - 5, ground - 12, 10, 12);
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = 1;
    }
  }
  // 4. continuous undergrowth fills the gaps between groves
  for (const u of UNDER) {
    const x = Math.round(u.x + ox);
    if (x < -40 || x > w + 40) continue;
    const sick = u.b < corruptAt(u.x);
    const spr = u.c < 0.45 ? pick(sick ? sp.sickFern : sp.fern, u.c * 9) : u.c < 0.85 ? pick(sick ? sp.sickBush : sp.bush, u.c * 11) : pick(sp.rocks, u.a * 9);
    put(spr, x, ground + 2 + Math.round(u.a * 3), u.c < 0.85 ? "trees" : "terrain", Math.round(Math.sin(t * 1.6 + u.i) * 0.6));
  }
  c.restore();
}

/** near-camera trunks and brush; they turn see-through around the knight */
export function drawForestFront(c, lighting, camX, ground, knightSx, t) {
  const sp = sprites(),
    w = c.canvas.width,
    h = c.canvas.height;
  c.save();
  for (const s of FORE) {
    const x = Math.round((s.x - camX) * 1.28 + w / 2);
    if (x < -130 || x > w + 130) continue;
    const spr = pick(s.b < corruptAt(s.x) ? sp.fgDead : sp.fgTrunk, s.c);
    c.globalAlpha = Math.max(0.22, Math.min(0.88, (Math.abs(x - knightSx) - 40) / 110));
    c.drawImage(lighting.lit(spr, "foreground"), x - (spr.width >> 1), h - spr.height + 128 + Math.round(s.a * 30));
  }
  c.globalAlpha = 0.95;
  for (const s of FOREBUSH) {
    const x = Math.round((s.x - camX) * 1.28 + w / 2);
    if (x < -60 || x > w + 60) continue;
    const spr = sp.fgBush[s.b < corruptAt(s.x) ? 1 : 0],
      k = 1.4 + s.c * 0.8;
    c.drawImage(spr, x - (spr.width * k) / 2 + Math.round(Math.sin(t + s.i)), h - spr.height * k + 6, spr.width * k, spr.height * k);
  }
  c.restore();
}

let canopyCache = null;
function canopyTile(colour, seed) {
  const W = 320,
    g = new Grid(W, 64);
  for (let i = 0; i < 150; i++) {
    const x = hash(seed, i) * W,
      y = hash(seed, i + 300) * 22 * (0.4 + vnoise(x / 40, seed)),
      r = 5 + hash(seed, i + 600) * 9;
    g.disc(x, y, r, colour);
    g.disc(x - W, y, r, colour);
    g.disc(x + W, y, r, colour);
  }
  for (let i = 0; i < 7; i++) {
    const x = 10 + hash(seed, i + 900) * (W - 20);
    g.limb(x, 8, x + 5, 30, x + (hash(seed, i) - 0.5) * 12, 30 + hash(seed, i + 40) * 16, 0.8, 0, colour);
  }
  return g.canvas({}, seed);
}

/** overhead branches, violet gloom and drifting spores as the camera goes deep */
export function drawWildsAtmosphere(c, camX, ground, t) {
  const F = forestAt(camX),
    K = corruptAt(camX),
    w = c.canvas.width,
    h = c.canvas.height;
  if (F < 0.02) return;
  canopyCache ??= [canopyTile("#06141a", 5), canopyTile("#13081c", 9)];
  c.save();
  const off = -((((camX * 1.15) % 320) + 320) % 320);
  for (let k = 0; k < 2; k++) {
    const a = F * (k ? K : 1 - K);
    if (a < 0.02) continue;
    c.globalAlpha = a * 0.92;
    for (let x = off; x < w; x += 320) c.drawImage(canopyCache[k], Math.round(x), 0);
  }
  // edge darkening + colour grade (drawn as gradients, not per-pixel)
  const top = c.createLinearGradient(0, 0, 0, h);
  top.addColorStop(0, `rgba(14,6,28,${0.5 * F})`);
  top.addColorStop(0.55, `rgba(38,12,54,${0.08 * F + 0.14 * K})`);
  top.addColorStop(1, `rgba(8,3,16,${0.32 * F})`);
  c.globalAlpha = 1;
  c.fillStyle = top;
  c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = "lighter";
  for (let i = 0; i < 46; i++) {
    const p = (t * (0.02 + hash(i, 61) * 0.04) + hash(i, 62)) % 1,
      x = (((hash(i, 63) * (w + 60) - camX * (0.7 + hash(i, 64) * 0.5) + Math.sin(t + i) * 12) % (w + 60)) + w + 60) % (w + 60) - 30,
      y = ground + 6 - p * 170;
    c.globalAlpha = F * Math.sin(p * Math.PI) * 0.75;
    c.fillStyle = hash(i, 65) < K ? (i % 2 ? "#e04a90" : "#a45ae8") : "#7ac8a0";
    c.fillRect(Math.round(x), Math.round(y), 1, i % 5 ? 1 : 2);
  }
  c.restore();
}
