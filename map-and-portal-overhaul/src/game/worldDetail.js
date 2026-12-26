// Emberwatch — living terrain layer.
// Stateless / deterministic (everything derives from world-x + time), so it
// costs no memory, never desyncs from the camera, and works with save/load.
//
// Layers (all drawn BEHIND characters, after the terrain strip):
//   1. terrain zones: dirt path, mud, gravel/rock, forest floor, battlefield
//      churn, burned earth and rift-corrupted ground — blended with dithered
//      transitions instead of hard texture edges
//   2. knight footprints (ring buffer) that fade away
//   3. designed decor per zone: roots, mushrooms, branches, flowers, tufts,
//      stones, bushes, dead brush, cracks, debris, puddles
//   4. small creatures: butterflies, rabbits that bolt away from the knight
// plus a weather pass (rain, splashes, cool tint) drawn over the scene.

import { forestAt } from "./world/zones.js";

const hex = (c) => {
  const i = parseInt(c.slice(1), 16);
  return (255 << 24) | ((i & 255) << 16) | (i & 65280) | (i >> 16);
};
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const fract = (x) => x - Math.floor(x);
const hash = (a, b = 0) => fract(Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453);
const smooth = (t) => t * t * (3 - 2 * t);
function vnoise(x, seed) {
  const i = Math.floor(x),
    f = smooth(x - i);
  return hash(i, seed) * (1 - f) + hash(i + 1, seed) * f;
}

const P = {
  dirtL: hex("#9c7348"), dirt: hex("#7a5539"), dirtD: hex("#573a2e"), rut: hex("#3f2a24"),
  mud: hex("#4a3328"), mudW: hex("#3a2a2a"), puddle: hex("#5b7c96"), puddleL: hex("#9cc8e3"),
  gravL: hex("#a89a8b"), grav: hex("#837778"), gravD: hex("#5d5561"),
  burn: hex("#2a1c20"), burnD: hex("#1a1216"), ash: hex("#5a4a52"), ember: hex("#ff6c1c"), glow: hex("#ffa32a"), hot: hex("#fff1a6"),
  leaf: hex("#8a5a2a"), leafD: hex("#5a3a22"), leafR: hex("#a8482a"), moss: hex("#3f6a34"), mossL: hex("#628e37"),
  dry: hex("#a1a23f"), dryD: hex("#7a8434"), grass: hex("#447033"), grassL: hex("#88aa3f"), grassD: hex("#2d5130"),
  root: hex("#4b3125"), rootL: hex("#6a4632"), wood: hex("#6a4a34"), woodL: hex("#9a7048"), twig: hex("#3b2a24"),
  capR: hex("#c9402f"), capW: hex("#f3e8c8"), capB: hex("#b07a45"), stem: hex("#e2d3b0"),
  stone: hex("#918885"), stoneL: hex("#bbb1a1"), stoneD: hex("#47444f"),
  bone: hex("#e2d3b0"), steel: hex("#a9b3c2"), steelD: hex("#5d6678"), flag: hex("#8a1f2d"),
  fl: [hex("#f3e8c8"), hex("#f2c84b"), hex("#c084fc"), hex("#e25c45"), hex("#7cc4f0")],
  bf: [hex("#f2c84b"), hex("#7cc4f0"), hex("#f08cc8"), hex("#ffffff")],
};

// ------------------------------------------------------------ zone model
function zoneAt(wx, g) {
  const dc = Math.abs(wx - g.castleX);
  let burn = 0;
  for (const rx of g.rifts) burn = Math.max(burn, clamp(1 - Math.abs(wx - rx) / 420, 0, 1));
  // wide, noisy falloff: corruption creeps out of the gates in patches
  burn = clamp(burn + (vnoise(wx / 46, 53) - 0.5) * 0.3 * Math.min(1, burn * 3), 0, 1);
  const core = burn > 0.55 ? 1 : 0;
  const path = clamp(1 - dc / 640, 0, 1) * (0.5 + 0.5 * vnoise(wx / 70, 3)) + (dc < 150 ? 0.35 : 0);
  const battle = smooth(clamp((dc - 380) / 160, 0, 1)) * smooth(clamp((1000 - dc) / 200, 0, 1));
  const forest = Math.max(forestAt(wx), clamp((vnoise(wx / 170, 7) - 0.5) * 4, 0, 1) * (1 - path)) * (1 - burn);
  const rock = clamp((vnoise(wx / 120, 19) - 0.62) * 5, 0, 1) * (1 - path * 0.6) * (1 - burn);
  const mud = clamp((vnoise(wx / 85, 31) - 0.66) * 6, 0, 1) * (1 - burn) * (1 - path * 0.5);
  const dry = vnoise(wx / 260, 41);
  return { burn: clamp(burn, 0, 1), core, path: clamp(path, 0, 1), battle, forest, rock, mud, dry };
}

// ------------------------------------------------------------ footprints
const prints = [];
let stepSide = 0;
let lastKx = null;
export function trackKnight(kx, face, running, t) {
  if (lastKx === null || Math.abs(kx - lastKx) > 300) lastKx = kx;
  if (Math.abs(kx - lastKx) >= (running ? 9 : 6)) {
    prints.push({ x: kx - face * 2, t0: t, face, left: (stepSide ^= 1), run: running });
    if (prints.length > 48) prints.shift();
    lastKx = kx;
  }
}

// ------------------------------------------------------------ painters
function makeLit(L) {
  const cache = new Map();
  return (col) => {
    let s = cache.get(col);
    if (s === undefined) cache.set(col, (s = L.litColour(col >>> 0, "terrain")));
    return s;
  };
}

export function drawSurface(c, L, g) {
  const lit = makeLit(L);
  const { ut, y, t, w, bank } = g;
  const px = (col, x, yy, ww = 1, hh = 1, a = 1) => {
    c.globalAlpha = a;
    c.fillStyle = lit(col);
    c.fillRect(x, yy, ww, hh);
  };
  const w0 = Math.floor(-ut / 4) * 4 - 8,
    w1 = -ut + w + 8;
  const wet = g.rain;
  // ---------- 1. terrain zones (stippled, dithered edges)
  for (let wx = w0; wx < w1; wx += 4) {
    const Z = zoneAt(wx + 2, g);
    const sx = wx + ut;
    for (let r = Z.burn > 0.3 ? -5 : -1; r < 4; r++) {
      for (let s = 0; s < 4; s += 2) {
        const hh = hash(wx + s, r * 9 + 2),
          x = sx + s,
          yy = y + r;
        if (Z.path > 0.12 && hh < Z.path * 0.95 && r >= -1 && r > -2) px(hash(wx, r) > 0.8 ? P.dirtL : hash(wx + 1, r) > 0.35 ? P.dirt : P.dirtD, x, yy, 2, 1, 0.9);
        else if (Z.mud > 0.1 && hh < Z.mud) px(r === 3 ? P.mudW : P.mud, x, yy, 2, 1, 0.92);
        else if (Z.rock > 0.1 && hh < Z.rock * 0.85) px(hash(wx, r + 5) > 0.7 ? P.gravL : hash(wx, r + 5) > 0.3 ? P.grav : P.gravD, x, yy, 2, 1, 0.9);
        else if (Z.forest > 0.1 && r >= 0 && hh < Z.forest * 0.8) px(hash(wx, r + 1) > 0.75 ? P.leafR : hash(wx + 2, r) > 0.45 ? P.leaf : hash(wx, r) > 0.3 ? P.moss : P.leafD, x, yy, 2, 1, 0.88);
        if (Z.battle > 0.1 && r >= 1 && hash(wx + s, r + 21) < Z.battle * 0.55) px(hash(wx, r) > 0.5 ? P.rut : P.mud, x, yy, 2, 1, 0.8);
        if (Z.burn > 0.08 && hh < Z.burn * (r < -1 ? 0.55 : 1.1)) px(hash(wx, r + 3) > 0.8 ? P.ash : hash(wx, r + 3) > 0.35 ? P.burn : P.burnD, x, yy, 2, 1, 0.95);
        if (Z.dry > 0.62 && Z.burn < 0.1 && Z.path < 0.2 && r <= 0 && hh < (Z.dry - 0.62) * 2.2) px(hash(wx, 4) > 0.5 ? P.dry : P.dryD, x, yy, 2, 1, 0.7);
      }
    }
    // dirt face / cliff soot + gravel veins
    if (Z.burn > 0.2) for (let r = 4; r < bank - 6; r += 2) hash(wx, r) < Z.burn * 0.6 && px(P.burnD, sx + (hash(wx, r + 1) > 0.5 ? 0 : 2), y + r, 2, 2, 0.7);
    if (Z.rock > 0.3) for (let r = 5; r < bank - 7; r += 3) hash(wx, r + 40) < Z.rock * 0.5 && px(P.gravD, sx + 1, y + r, 3, 1, 0.8);
    // glowing rift cracks in the corrupted core
    if (Z.burn > 0.4 && hash(wx, 77) < 0.38) {
      const fl = 0.55 + 0.45 * Math.sin(t * 3.1 + wx * 0.17);
      const cx = sx + 1,
        len = 3 + Math.floor(hash(wx, 78) * 5);
      px(P.burnD, cx - 1, y + 1, 2, 1, 1);
      for (let k = 0; k < len; k++) px(P.burnD, cx + k, y + 1 + (k % 2) + ((k >> 2) & 1), 1, 1, 1);
      c.globalCompositeOperation = "lighter";
      for (let k = 0; k < len; k++) px(k % 3 ? P.ember : P.glow, cx + k, y + (k % 2) + ((k >> 2) & 1) + 1, 1, 1, 0.35 + fl * 0.5 * Z.burn);
      c.globalCompositeOperation = "source-over";
    }
    // wet sheen in puddles/mud during rain
    if (wet > 0.1 && (Z.mud > 0.2 || Z.path > 0.5) && hash(wx, 55) < 0.4) px(P.puddleL, sx + 1, y + 2, 3, 1, 0.3 * wet + 0.1 * Math.sin(t * 4 + wx));
  }
  // ---------- 2. footprints
  for (const f of prints) {
    const age = t - f.t0;
    if (age > 28) continue;
    const sx = Math.round(f.x + ut);
    if (sx < -4 || sx > w + 4) continue;
    const Z = zoneAt(f.x, g);
    const soft = clamp(Z.path + Z.mud + Z.burn * 0.5 + Z.forest * 0.3 + 0.18, 0, 1);
    const a = (1 - age / 28) * 0.55 * soft;
    px(P.rut, sx, y + (f.left ? 1 : 3), 3, 1, a);
    px(P.rut, sx + (f.face > 0 ? 2 : 0), y + (f.left ? 0 : 2), 1, 1, a * 0.7);
  }
  c.globalAlpha = 1;
}

export function drawGround(c, L, g) {
  const lit = makeLit(L);
  const { ut, y, t, w, bank } = g;
  const wind = Math.sin(t * 1.25) * 0.6 + Math.sin(t * 0.37 + 1) * 0.5;
  const px = (col, x, yy, ww = 1, hh = 1, a = 1) => {
    c.globalAlpha = a;
    c.fillStyle = lit(col);
    c.fillRect(x, yy, ww, hh);
  };
  const w0 = Math.floor(-ut / 4) * 4 - 8,
    w1 = -ut + w + 8;
  const wet = g.rain;
  const zcache = [];
  // ---------- 1. soil face strata per zone (soil under the grass line)
  for (let wx = Math.floor(-ut / 4) * 4 - 8; wx < -ut + w + 8; wx += 4) {
    const Z = zoneAt(wx + 2, g),
      sx = wx + ut;
    for (let r = 4; r < bank - 5; r += 2) {
      const hh = hash(wx, r + 13),
        top = r < 10;
      if (Z.burn > 0.1 && hh < Z.burn * 1.2) px(hash(wx, r) > 0.7 ? P.burn : P.burnD, sx, y + r, 4, 2, 0.78);
      else if (Z.path > 0.2 && top && hh < Z.path * 0.9) px(hash(wx, r) > 0.6 ? P.dirtL : P.dirt, sx, y + r, 4, 2, 0.5);
      else if (Z.mud > 0.15 && hh < Z.mud) px(P.mud, sx, y + r, 4, 2, 0.6);
      else if (Z.rock > 0.15 && hh < Z.rock * 0.9) px(hash(wx, r + 3) > 0.5 ? P.grav : P.gravD, sx + (hash(wx, r) > 0.5 ? 0 : 1), y + r, 3, 2, 0.7);
      else if (Z.forest > 0.2 && r < 7 && hh < Z.forest) px(hash(wx, r) > 0.5 ? P.leafD : P.moss, sx, y + r, 4, 2, 0.55);
      else if (Z.battle > 0.2 && hh < Z.battle * 0.5) px(P.rut, sx + 1, y + r, 3, 1, 0.5);
      if (Z.core && r > 6 && hash(wx, r + 90) < 0.12) {
        c.globalCompositeOperation = "lighter";
        px(P.ember, sx + 1, y + r, 2, 1, 0.3 + 0.3 * Math.sin(t * 3 + wx * 0.2 + r));
        c.globalCompositeOperation = "source-over";
      }
    }
  }
  c.globalAlpha = 1;
  // ---------- 3. designed decor (12px grid; density depends on zone)
  for (let wx = Math.floor(w0 / 12) * 12; wx < w1; wx += 12) {
    const cell = wx / 12,
      hv = hash(cell, 5);
    const jx = wx + Math.floor(hash(cell, 6) * 10);
    if (Math.abs(jx - g.castleX) < 54 && hv > 0.12) continue; // keep the keep clear
    const Z = zoneAt(jx, g);
    const sx = jx + ut;
    const sway = Math.round(wind * 0.9 + Math.sin(t * 2.2 + jx * 0.11) * 0.45);
    let kind = "";
    const rv = hash(cell, 8);
    if (Z.burn > 0.35) kind = rv < 0.3 ? "deadbush" : rv < 0.5 ? "char" : rv < 0.65 ? "bones" : rv < 0.75 ? "stones" : "";
    else if (Z.battle > 0.35 && rv < 0.5) kind = rv < 0.1 ? "arrow" : rv < 0.2 ? "shield" : rv < 0.28 ? "spear" : rv < 0.36 ? "helm" : rv < 0.44 ? "bones" : "plank";
    else if (Z.forest > 0.35 && rv < 0.6) kind = rv < 0.15 ? "mush" : rv < 0.3 ? "root" : rv < 0.42 ? "branch" : rv < 0.52 ? "fern" : "bush";
    else if (Z.rock > 0.35 && rv < 0.6) kind = rv < 0.3 ? "stones" : rv < 0.45 ? "pebbles" : "tuft";
    else if (Z.mud > 0.4 && rv < 0.5) kind = "puddle";
    else if (Z.path > 0.45 && rv < 0.3) kind = rv < 0.15 ? "pebbles" : "rutline";
    else if (rv < 0.34) kind = rv < 0.14 ? "tuft" : rv < 0.22 ? "flower" : rv < 0.27 ? "stones" : rv < 0.31 ? "bush" : "mush";
    if (!kind) continue;
    if (sx < -10 || sx > w + 10) continue;
    const v = Math.floor(hash(cell, 9) * 4);
    const by = y + 1;
    switch (kind) {
      case "tuft":
        for (let k = -1; k <= 1; k++) {
          const hgt = 3 + ((k + v) & 1);
          px(Z.dry > 0.6 ? P.dry : P.grassL, sx + k * 2 + (hgt > 3 ? sway : sway >> 1), by - hgt, 1, hgt, 1);
          px(P.grassD, sx + k * 2, by - 1, 1, 1);
        }
        break;
      case "flower":
        for (let k = 0; k < 2; k++) {
          const fx = sx + k * 3,
            fc = P.fl[(v + k) % 5];
          px(P.grass, fx, by - 3, 1, 3);
          px(fc, fx + sway, by - 4, 1, 1);
          px(fc, fx + sway - 1, by - 4, 1, 1, 0.6);
        }
        break;
      case "bush":
        px(P.grassD, sx - 3, by - 3, 7, 3);
        px(P.grass, sx - 2 + (sway >> 1), by - 4, 5, 2);
        px(P.grassL, sx - 1 + sway, by - 5, 2, 1);
        px(P.grassL, sx + 1, by - 3, 1, 1);
        if (v === 0) px(P.fl[3], sx + 2, by - 3, 1, 1);
        break;
      case "mush": {
        const cap = Z.forest > 0.3 ? P.capR : P.capB;
        px(P.stem, sx, by - 2, 1, 2);
        px(cap, sx - 1, by - 3, 3, 1);
        px(P.capW, sx, by - 3, 1, 1);
        if (v > 1) { px(P.stem, sx + 3, by - 1, 1, 1); px(cap, sx + 2, by - 2, 3, 1); }
        break;
      }
      case "root":
        px(P.root, sx - 4, by - 1, 9, 1);
        px(P.rootL, sx - 3, by - 2, 3, 1);
        px(P.root, sx + 2, by - 2, 2, 1);
        px(P.root, sx + 4, by, 2, 1);
        break;
      case "branch":
        for (let k = 0; k < 9; k++) px(k % 4 === 3 ? P.woodL : P.wood, sx - 4 + k, by - 1 - (k >> 2), 1, 1);
        px(P.twig, sx - 2, by - 3, 1, 1);
        px(P.twig, sx + 2, by - 4, 1, 1);
        break;
      case "fern":
        for (let k = -2; k <= 2; k++) px(k % 2 ? P.mossL : P.moss, sx + k + (Math.abs(k) > 1 ? sway : 0), by - 3 + (Math.abs(k) >> 1), 1, 3 - (Math.abs(k) >> 1));
        break;
      case "stones":
        px(P.stoneD, sx - 2, by - 3, 6, 3);
        px(P.stone, sx - 1, by - 3, 4, 2);
        px(P.stoneL, sx, by - 3, 2, 1);
        px(P.stone, sx + 4, by - 2, 3, 2);
        px(P.stoneL, sx + 4, by - 2, 1, 1);
        break;
      case "pebbles":
        px(P.stone, sx, by - 1, 2, 1);
        px(P.stoneD, sx + 3, by - 1, 1, 1);
        px(P.stoneL, sx + 6, by - 1, 1, 1);
        break;
      case "deadbush":
        for (let k = 0; k < 6; k++) px(P.twig, sx - 2 + k, by - 1 - (k % 3 === 1 ? 3 : (k % 2) + 1), 1, 1 + (k % 3 === 1 ? 3 : 0));
        px(P.ash, sx, by - 1, 3, 1, 0.8);
        break;
      case "char":
        px(P.burnD, sx - 1, by - 5, 3, 5);
        px(P.burn, sx, by - 5, 1, 5);
        px(P.twig, sx - 2, by - 4, 1, 1);
        px(P.twig, sx + 2, by - 3, 1, 1);
        if (Z.burn > 0.55) {
          c.globalCompositeOperation = "lighter";
          px(P.ember, sx, by - 5 - ((t * 3 + cell) % 2 | 0), 1, 1, 0.5 + 0.4 * Math.sin(t * 6 + cell));
          c.globalCompositeOperation = "source-over";
        }
        break;
      case "bones":
        px(P.bone, sx - 2, by - 1, 5, 1);
        px(P.bone, sx - 3, by - 2, 1, 1);
        px(P.bone, sx + 3, by - 2, 1, 1);
        px(P.stoneD, sx, by - 1, 1, 1);
        break;
      case "arrow":
        for (let k = 0; k < 7; k++) px(P.woodL, sx - 3 + k, by - 2 - (k >> 2), 1, 1);
        px(P.steel, sx + 4, by - 4, 1, 1);
        px(P.flag, sx - 4, by - 2, 1, 2);
        break;
      case "spear":
        for (let k = 0; k < 8; k++) px(P.wood, sx - 1 + (k >> 1), by - k - 1, 1, 1);
        px(P.steel, sx + 3, by - 9, 1, 2);
        break;
      case "shield":
        px(P.steelD, sx - 3, by - 2, 7, 2);
        px(P.flag, sx - 2, by - 3, 5, 1);
        px(P.steel, sx, by - 2, 1, 1);
        px(P.steelD, sx - 4, by - 1, 2, 1);
        break;
      case "helm":
        px(P.steelD, sx - 2, by - 3, 5, 3);
        px(P.steel, sx - 1, by - 3, 3, 1);
        px(P.burnD, sx + 1, by - 2, 2, 1);
        break;
      case "plank":
        px(P.wood, sx - 4, by - 1, 8, 1);
        px(P.woodL, sx - 3, by - 2, 4, 1);
        px(P.twig, sx + 1, by - 1, 1, 1);
        break;
      case "puddle": {
        const sh = 0.5 + 0.35 * Math.sin(t * 1.6 + cell);
        px(P.mudW, sx - 5, by, 11, 1, 0.9);
        px(P.puddle, sx - 4, by - 1, 9, 1, 0.75);
        px(P.puddleL, sx - 2 + Math.round(sh * 3), by - 1, 2, 1, 0.55);
        break;
      }
      case "rutline":
        px(P.rut, sx - 6, by, 12, 1, 0.7);
        break;
      default:
        break;
    }
  }
  c.globalAlpha = 1;
  // ---------- 4. creatures
  if (g.daylight > 0.45 && !g.enemies) {
    // butterflies drifting over flowers
    for (let cell = Math.floor((-ut - 40) / 220); cell <= Math.floor((-ut + w + 40) / 220); cell++) {
      if (hash(cell, 61) > 0.62) continue;
      const bx = cell * 220 + 110 + Math.sin(t * 0.45 + cell) * 46 + Math.sin(t * 1.3 + cell * 2) * 9;
      if (zoneAt(bx, g).burn > 0.15) continue;
      const by = y - 13 - Math.sin(t * 0.8 + cell * 1.7) * 7 - Math.abs(Math.sin(t * 9 + cell)) * 1.4;
      const sx = Math.round(bx + ut),
        col = P.bf[cell & 3 & 3],
        fl = Math.floor(t * 9 + cell) % 2;
      px(col, sx - 1, Math.round(by) - fl, 1, 2 - fl, 0.95);
      px(col, sx + 1, Math.round(by) - fl, 1, 2 - fl, 0.95);
      px(P.burnD, sx, Math.round(by), 1, 1, 0.9);
    }
    // rabbits: sit still, bolt away when the knight is near (stateless)
    for (let cell = Math.floor((-ut - 60) / 380); cell <= Math.floor((-ut + w + 60) / 380); cell++) {
      if (hash(cell, 71) > 0.55) continue;
      const home = cell * 380 + 60 + hash(cell, 72) * 260;
      const Z = zoneAt(home, g);
      if (Z.burn > 0.1 || Math.abs(home - g.castleX) < 160) continue;
      const dk = home - g.kx,
        scare = clamp((70 - Math.abs(dk)) / 70, 0, 1);
      const off = Math.sign(dk || 1) * scare * 62,
        moving = scare > 0.05 && scare < 0.98;
      const rx = home + off,
        sx = Math.round(rx + ut),
        face = dk >= 0 ? 1 : -1;
      const hop = moving ? Math.abs(Math.sin(off * 0.35)) * 4 : 0;
      const by = y + 1 - Math.round(hop);
      const ear = moving ? 0 : Math.floor(t * 0.7 + cell) % 6 === 0 ? 1 : 0;
      px(P.stoneL, sx - 2, by - 2, 4, 2);
      px(P.stone, sx - 2, by - 1, 3, 1);
      px(P.stoneL, sx + face * 2, by - 3, 2, 2);
      px(P.stoneL, sx + face * 2 - (ear ? 0 : face), by - 5 + ear, 1, 2);
      px(P.capW, sx - face * 3, by - 2, 1, 1);
      px(P.burnD, sx + face * 3, by - 3, 1, 1);
    }
  }
  c.globalAlpha = 1;
}

// ------------------------------------------------------------ weather
let wxOverride = null;
export function setWeatherOverride(v) {
  wxOverride = v;
}
function rainAmount(t) {
  return wxOverride !== null ? wxOverride : clamp((Math.sin((t * Math.PI * 2) / 330 + 4.4) - 0.62) * 2.6, 0, 1);
}
export function weatherAmount(t) {
  return rainAmount(t);
}
export function drawWeather(c, L, g) {
  const r = rainAmount(g.t);
  if (r <= 0.02) return;
  const { w, h, y, t } = g;
  c.globalAlpha = r * 0.2;
  c.fillStyle = "#1a2638";
  c.fillRect(0, 0, w, h);
  c.globalAlpha = r * 0.55;
  c.fillStyle = "#b4c8e0";
  const n = Math.round(130 * r),
    wind = 0.35 + Math.sin(t * 0.4) * 0.12;
  for (let i = 0; i < n; i++) {
    const sp = 150 + hash(i, 3) * 90,
      x0 = hash(i, 1) * (w + 60) - 30;
    const yy = (hash(i, 2) * 400 + t * sp) % (y + 22),
      x = Math.round(((x0 + yy * wind) % (w + 30)) - 10 + (t * 6) % 1);
    c.fillRect(x, Math.round(yy), 1, 3 + (i & 1));
    if (yy > y - 2 && yy < y + 18 && i % 3 === 0) {
      c.globalAlpha = r * 0.45;
      c.fillRect(x - 1, Math.round(yy) + 3, 3, 1);
      c.globalAlpha = r * 0.55;
    }
  }
  c.globalAlpha = 1;
}
