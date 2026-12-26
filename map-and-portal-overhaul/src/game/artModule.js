// ===== Emberwatch art module: pixel rasteriser, humans, demons, world =====
const hex = (c) => { const i = parseInt(c.slice(1), 16); return ((255 << 24) | ((i & 255) << 16) | (i & 65280) | (i >> 16)) >>> 0; };
const R3 = (a, b, c) => [hex(a), hex(b), hex(c)]; // dark, mid, light
const OUT = hex("#120f1c");
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const fract = (x) => x - Math.floor(x);
const hash = (a, b = 0) => fract(Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453);
export const stats = { demons: 0, humans: 0, world: 0, errors: 0 };

class Grid {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint32Array(w * h); }
  set(x, y, c) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; }
  rect(x, y, w, h, c) { x = Math.round(x); y = Math.round(y); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, c); }
  line(x0, y0, x1, y1, th, c) {
    const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1, t = Math.max(1, Math.round(th)), o = (t - 1) / 2;
    for (let k = 0; k <= n; k++) this.rect(x0 + (x1 - x0) * k / n - o, y0 + (y1 - y0) * k / n - o, t, t, c);
  }
  poly(p, c) {
    let a = Infinity, b = -Infinity;
    for (const q of p) { a = Math.min(a, q[1]); b = Math.max(b, q[1]); }
    for (let y = Math.floor(a); y <= Math.ceil(b); y++) {
      const xs = [], yy = y + 0.5;
      for (let i = 0; i < p.length; i++) {
        const [x1, y1] = p[i], [x2, y2] = p[(i + 1) % p.length];
        if ((y1 <= yy && y2 > yy) || (y2 <= yy && y1 > yy)) xs.push(x1 + (yy - y1) / (y2 - y1) * (x2 - x1));
      }
      xs.sort((m, n) => m - n);
      for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.round(xs[i]); x < Math.round(xs[i + 1]); x++) this.set(x, y, c);
    }
  }
  ell(cx, cy, rx, ry, c) {
    rx = Math.max(0.6, rx); ry = Math.max(0.6, ry);
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++)
      if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1) this.set(x, y, c);
  }
  outline(c = OUT) {
    const { w, h, d } = this, s = d.slice();
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!s[i] && ((x > 0 && s[i - 1]) || (x < w - 1 && s[i + 1]) || (y > 0 && s[i - w]) || (y < h - 1 && s[i + w]))) d[i] = c;
    }
  }
  canvas() {
    const cv = document.createElement("canvas"); cv.width = this.w; cv.height = this.h;
    const x = cv.getContext("2d"), im = x.createImageData(this.w, this.h);
    new Uint32Array(im.data.buffer).set(this.d); x.putImageData(im, 0, 0); return cv;
  }
}

// ============================ HUMANS (30x34, facing right) ============================
const STEEL = R3("#4a4a5c", "#8b90a4", "#d5dae6"), DSTEEL = R3("#2c2a38", "#4f4d60", "#85839a");
const GOLD = R3("#8a5a24", "#d09a30", "#fbe08a"), WOOD = R3("#2e1c18", "#65392a", "#a06a40");
const LEATHER = R3("#33201c", "#5a3a28", "#8a5e3c"), CRIMSON = R3("#4f1426", "#a02830", "#de5a48");
const BLUE = R3("#17244f", "#2f4a8c", "#5c7cc8"), GREEN = R3("#14302a", "#2a5238", "#4a7c4c");
const BROWN = R3("#3a241c", "#6a4230", "#9a6a48"), GREY = R3("#3c3a46", "#66636e", "#96929a");
const OCHRE = R3("#6e4e22", "#a67b34", "#dbb256"), CREAM = R3("#9a907c", "#cfc6ae", "#f3eee0");
const PURPLE = R3("#2c1840", "#54307a", "#8658b4"), ROSE = R3("#4e2038", "#843c62", "#b45a82");
const SKIN = [R3("#a96e52", "#dca07c", "#f4caa6"), R3("#8a5a3c", "#c08a60", "#dfae84"), R3("#b8846c", "#eac0a2", "#fbe0c8"), R3("#5a3a2c", "#8a5c40", "#ae7c58")];
const HAIR = ["#3a2418", "#7a4a22", "#c9a050", "#26262c", "#a8a8ac", "#8a3a1e"].map(hex);

const A = {
  worker: [
    { t: BROWN, l: LEATHER, hat: "cap", hc: OCHRE, hair: 1, tool: "hammer", apron: OCHRE, idle: "look" },
    { t: GREY, l: LEATHER, hat: "bandana", hc: CRIMSON, hair: 3, skin: 3, apron: LEATHER, bare: 1, beard: 3, bulk: 1, tool: "sledge", idle: "wipe" },
    { t: GREY, l: GREY, hat: "hood", hc: CREAM, hair: 4, beard: 4, apron: CREAM, tool: "pick", idle: "check" },
  ],
  lumberjack: [
    { t: GREEN, l: LEATHER, hat: "none", hair: 5, beard: 5, bulk: 1, fur: 1, tool: "axe", idle: "lean" },
    { t: CRIMSON, l: GREY, hat: "cap", hc: LEATHER, hair: 0, skin: 1, plaid: 1, logs: 1, tool: "axe", idle: "wipe" },
  ],
  farmer: [
    { t: OCHRE, l: BROWN, hat: "straw", hc: OCHRE, hair: 1, tool: "hoe", idle: "lean" },
    { t: ROSE, l: ROSE, hat: "kerchief", hc: CREAM, hair: 2, skin: 2, dress: 1, apron: CREAM, tool: "basket", idle: "look" },
    { t: GREEN, l: BROWN, hat: "straw", hc: CREAM, hair: 4, beard: 4, skin: 1, tool: "fork", idle: "lean" },
  ],
  archer: [
    { t: GREEN, l: LEATHER, hat: "hood", hc: GREEN, hair: 0, cloak: GREEN, tool: "bow", quiver: 1, idle: "check" },
    { t: BROWN, l: LEATHER, hat: "feather", hc: LEATHER, hair: 2, tool: "bow", quiver: 1, bracer: 1, idle: "look" },
    { t: GREY, l: LEATHER, hat: "mask", hc: DSTEEL, hair: 3, skin: 3, cloak: DSTEEL, tool: "xbow", quiver: 1, idle: "check" },
  ],
  guard: [
    { t: BLUE, l: BLUE, hat: "kettle", armor: "mail", shield: "kite", sc: BLUE, tool: "sword", hair: 0, idle: "stand" },
    { t: CRIMSON, l: CRIMSON, hat: "plume", armor: "royal", cloak: CRIMSON, tool: "halberd", hair: 0, idle: "stand" },
    { t: BROWN, l: LEATHER, hat: "conical", armor: "gambeson", shield: "round", sc: BROWN, tool: "spear", hair: 1, idle: "look" },
    { t: DSTEEL, l: DSTEEL, hat: "great", armor: "plate", shield: "tower", sc: DSTEEL, bulk: 1, tool: "mace", hair: 0, idle: "stand" },
    { t: OCHRE, l: GREY, hat: "nasal", armor: "gambeson", shield: "round", sc: BLUE, tool: "sword", hair: 2, beard: 2, idle: "check" },
    { t: BLUE, l: DSTEEL, hat: "crest", armor: "royal", cloak: CRIMSON, fur: 1, beard: 4, hair: 4, tool: "greatsword", idle: "command" },
  ],
  merchant: [{ t: PURPLE, l: LEATHER, hat: "merchant", hc: PURPLE, hair: 3, beard: 3, skin: 1, trim: 1, robe: 1, bulk: 1, tool: "purse", pack: 1, idle: "gesture" }],
  civilian: [
    { t: GREY, l: GREY, hat: "none", hair: 1, tool: "none", idle: "look" },
    { t: BLUE, l: BLUE, hat: "none", hair: 2, skin: 2, dress: 1, bun: 1, apron: CREAM, tool: "none", idle: "gesture" },
    { t: BROWN, l: LEATHER, hat: "cap", hc: GREY, hair: 4, beard: 4, tool: "cane", idle: "lean" },
  ],
};

export function paintHuman(role, anim, i, variant) {
  const set = A[role] || A.worker, a = set[(variant || 0) % set.length];
  const g = new Grid(30, 34), R = g.rect.bind(g), L = g.line.bind(g), ph = (i || 0) % 4;
  const walk = anim === "walk" || anim === "carry" || anim === "run";
  const act = anim === "work" || anim === "attack" || anim === "fight";
  const hurt = anim === "hit" || anim === "hurt";
  const sw = walk ? [-3, 0, 3, 0][ph] : 0;
  const bob = walk ? (ph % 2 ? -1 : 0) : anim === "idle" && ph >= 2 ? 1 : 0;
  // combat/work: ready -> wind-up -> strike (weight forward) -> recover
  let lean = act ? [0, -1, 2, 1][ph] : hurt ? -2 : 0, hx = 0, raise = 0;
  if (anim === "idle") {
    if (a.idle === "look") hx = [0, 1, 0, -1][ph];
    if (a.idle === "lean") lean = [0, 0, 1, 1][ph];
    if (a.idle === "wipe") raise = [0, 0, 5, 5][ph];
    if (a.idle === "gesture") raise = [0, 2, 4, 2][ph];
    if (a.idle === "check") raise = [0, 1, 2, 0][ph];
    if (a.idle === "command") raise = [0, 0, 7, 6][ph];
  }
  const sk = SKIN[a.skin || 0], hair = HAIR[a.hair || 0], t = a.t;
  const y = 16 + bob, bw = a.bulk ? 10 : 8, bx = 15 - (bw >> 1) + lean, cx = 15 + lean;

  // ---- back layer: cloak, quiver, pack
  if (a.cloak) {
    const fl = walk ? [1, 2, 3, 2][ph] : ph >= 2 ? 1 : 0;
    g.poly([[bx + 1, y], [bx + 4, y], [bx + 3, 31], [bx - 3 - fl, 30 - (fl >> 1)], [bx - 1, y + 4]], a.cloak[1]);
    L(bx, y + 3, bx - 2 - fl, 29, 1, a.cloak[0]); L(bx + 1, y + 1, bx - 1, y + 10, 1, a.cloak[2]);
  }
  if (a.quiver) { L(bx - 2, y - 1, bx + 2, y + 9, 3, LEATHER[1]); for (let k = 0; k < 3; k++) { R(bx - 4 + k, y - 4 + (k & 1), 1, 3, WOOD[2]); R(bx - 4 + k, y - 5 + (k & 1), 1, 2, k === 1 ? CRIMSON[2] : CREAM[2]); } }
  if (a.pack) { g.ell(bx - 1, y + 4, 4, 5, LEATHER[1]); R(bx - 4, y + 2, 5, 1, LEATHER[2]); R(bx - 2, y - 2, 3, 2, CREAM[1]); }

  // ---- legs (two-segment with lifting boot)
  const leg = (hipx, off, lift, near) => {
    const col = a.l[near ? 1 : 0], fx = hipx + off, fy = 32 - lift;
    const kx = hipx + Math.round(off / 2) + (lift ? 1 : 0), ky = 28 - (lift >> 1);
    L(hipx, 25 + bob, kx, ky, 3, col); L(kx, ky, fx, fy - 2, 2, col);
    const boot = a.armor === "plate" || a.armor === "royal" ? STEEL[near ? 1 : 0] : LEATHER[near ? 1 : 0];
    R(fx - 1, fy - 2, 3, 3, boot); R(fx + 2, fy, 1, 1, boot);
    if (near) R(fx - 1, fy - 2, 3, 1, LEATHER[2]);
  };
  const stance = act ? 3 : 2;
  if (a.dress || a.robe) {
    const s2 = Math.round(sw / 3);
    R(12 - s2, 31, 3, 2, LEATHER[0]); R(16 + s2, 31, 3, 2, LEATHER[1]);
  } else {
    leg(cx - 2, -sw - (act ? stance : 1), walk && ph === 1 ? 2 : 0, false);
    leg(cx + 1, sw + (act ? stance : 1), walk && ph === 3 ? 2 : 0, true);
  }

  // ---- far arm
  L(bx, y + 2, bx - 1 + Math.round(sw / 2), y + 8, 2, t[0]);

  // ---- torso with 3-tone shading
  g.poly([[bx, y], [bx + bw, y], [bx + bw - 1, y + 10], [bx + 1, y + 10]], t[1]);
  R(bx, y, 2, 8, t[0]); R(bx + bw - 3, y + 1, 2, 7, t[2]);
  if (a.plaid) { for (let k = 1; k < bw; k += 3) R(bx + k, y + 1, 1, 9, t[0]); R(bx + 1, y + 4, bw - 2, 1, t[0]); }
  if (a.armor === "mail") { for (let yy = y; yy < y + 10; yy++) for (let xx = bx + 1; xx < bx + bw - 1; xx++) g.set(xx, yy, (xx + yy) & 1 ? STEEL[1] : STEEL[0]); R(cx - 2, y + 1, 5, 11, t[1]); R(cx, y + 2, 1, 5, GOLD[2]); R(cx - 1, y + 3, 3, 1, GOLD[2]); }
  if (a.armor === "gambeson") { for (let k = 1; k < bw; k += 2) R(bx + k, y + 1, 1, 10, t[0]); R(bx, y + 10, bw, 2, t[1]); }
  if (a.armor === "plate") { g.ell(cx, y + 4, bw / 2, 5, STEEL[1]); R(cx, y + 1, 2, 7, STEEL[2]); R(bx, y + 4, 2, 4, STEEL[0]); R(bx, y + 7, bw, 1, STEEL[0]); R(bx, y + 9, bw, 1, STEEL[0]); R(bx, y + 10, bw, 2, DSTEEL[1]); }
  if (a.armor === "royal") { R(bx, y, bw, 4, STEEL[1]); R(cx, y + 1, 2, 3, STEEL[2]); R(cx - 2, y + 3, 5, 10, t[1]); R(cx - 2, y + 3, 1, 10, GOLD[1]); R(cx + 2, y + 3, 1, 10, GOLD[1]); R(cx, y + 6, 1, 3, GOLD[2]); R(cx - 1, y + 7, 3, 1, GOLD[2]); }
  if (a.dress || a.robe) {
    const s = walk ? Math.round(sw / 3) : 0;
    g.poly([[bx + 1, y + 9], [bx + bw - 1, y + 9], [bx + bw + 2 + s, 31], [bx - 2 + s, 31]], t[1]);
    L(bx + 1, y + 11, bx - 1 + s, 30, 1, t[0]); L(cx + 1, y + 11, cx + 2 + s, 30, 1, t[2]); R(bx - 1 + s, 30, bw + 2, 1, a.trim ? GOLD[1] : t[0]);
  }
  R(bx, y + 8, bw, 1, LEATHER[0]); R(cx, y + 8, 2, 1, GOLD[1]); R(bx + 1, y + 9, 2, 2, LEATHER[1]);
  if (a.apron) { g.poly([[cx - 2, y + 4], [cx + 3, y + 4], [cx + 4, y + 13], [cx - 3, y + 13]], a.apron[1]); R(cx - 2, y + 4, 5, 1, a.apron[2]); R(cx - 1, y + 9, 3, 2, a.apron[0]); }
  if (a.trim) { L(bx + 1, y, cx + 1, y + 8, 1, GOLD[2]); R(cx + 1, y + 3, 1, 1, GOLD[2]); }
  if (a.fur) { g.ell(cx, y, bw / 2 + 1, 2, BROWN[2]); for (let k = 0; k < bw; k += 2) g.set(bx + k, y + 2, BROWN[2]); }
  if (a.armor === "plate" || a.armor === "royal") { const pc = a.idle === "command" ? GOLD : STEEL; g.ell(bx + 1, y + 1, 2.5, 2, pc[1]); g.ell(bx + bw - 1, y + 1, 2.5, 2, pc[2]); R(bx + bw - 2, y + 2, 3, 1, pc[0]); }
  if (a.logs && anim === "carry") { for (let k = 0; k < 2; k++) { R(bx - 4, y - 3 + k * 3, bw + 8, 3, WOOD[1]); R(bx - 4, y - 3 + k * 3, bw + 8, 1, WOOD[2]); g.ell(bx + bw + 4, y - 1.5 + k * 3, 1.5, 1.5, OCHRE[2]); } }

  // ---- head
  const hxx = cx + hx + (hurt ? -1 : act && ph === 2 ? 1 : 0), hy = y - 7;
  R(hxx - 1, y - 1, 3, 2, sk[0]);
  R(hxx - 3, hy, 7, 6, sk[1]); R(hxx - 3, hy, 2, 6, sk[0]); R(hxx + 1, hy + 1, 3, 2, sk[2]);
  g.set(hxx + 2, hy + 3, hurt ? sk[0] : OUT); g.set(hxx, hy + 3, hurt ? sk[0] : OUT); g.set(hxx + 4, hy + 3, sk[1]); R(hxx + 1, hy + 5, 2, 1, sk[0]);
  R(hxx - 3, hy - 1, 6, 2, hair); R(hxx - 4, hy, 2, a.dress ? 8 : 4, hair);
  if (a.bun) g.ell(hxx - 4, hy + 1, 2, 2, hair);
  if (a.beard != null) { const bc = HAIR[a.beard]; R(hxx - 2, hy + 4, 6, 2, bc); R(hxx - 1, hy + 6, 4, a.fur ? 2 : 1, bc); R(hxx + 1, hy + 4, 2, 1, sk[0]); }

  const hc = a.hc || STEEL;
  switch (a.hat) {
    case "cap": g.ell(hxx, hy, 4.2, 2.6, hc[1]); R(hxx - 4, hy, 9, 1, hc[0]); R(hxx + 3, hy + 1, 3, 1, hc[0]); R(hxx - 1, hy - 2, 3, 1, hc[2]); break;
    case "straw": R(hxx - 6, hy, 13, 1, hc[1]); R(hxx - 5, hy + 1, 3, 1, hc[0]); R(hxx - 3, hy - 3, 7, 3, hc[2]); R(hxx - 3, hy - 1, 7, 1, CRIMSON[1]); break;
    case "hood": g.ell(hxx - 1, hy + 1, 4.8, 4, hc[1]); R(hxx, hy + 1, 4, 5, sk[1]); g.set(hxx + 2, hy + 3, OUT); R(hxx, hy + 1, 4, 1, hc[0]); R(hxx - 5, hy + 3, 3, 5, hc[1]); L(hxx - 3, hy - 2, hxx + 2, hy - 2, 1, hc[2]); if (a.beard != null) R(hxx, hy + 5, 4, 2, HAIR[a.beard]); break;
    case "mask": g.ell(hxx - 1, hy + 1, 4.8, 4, hc[1]); R(hxx, hy + 2, 4, 2, sk[1]); g.set(hxx + 2, hy + 3, OUT); R(hxx, hy + 4, 4, 2, CRIMSON[0]); break;
    case "kettle": g.ell(hxx, hy, 4, 3.4, STEEL[1]); R(hxx - 5, hy + 1, 11, 1, STEEL[2]); R(hxx - 5, hy + 2, 3, 1, STEEL[0]); R(hxx - 4, hy + 2, 2, 5, DSTEEL[2]); R(hxx, hy - 3, 2, 1, STEEL[2]); break;
    case "conical": g.poly([[hxx - 4, hy + 2], [hxx, hy - 6], [hxx + 5, hy + 2]], STEEL[1]); L(hxx, hy - 5, hxx + 3, hy + 1, 1, STEEL[2]); R(hxx - 4, hy + 1, 9, 1, STEEL[0]); R(hxx - 4, hy + 2, 2, 4, LEATHER[1]); break;
    case "nasal": g.ell(hxx, hy, 4.2, 4, STEEL[1]); R(hxx - 4, hy + 1, 9, 1, STEEL[0]); R(hxx + 2, hy + 1, 1, 4, STEEL[2]); R(hxx - 1, hy - 3, 2, 2, STEEL[2]); R(hxx - 4, hy + 2, 2, 5, DSTEEL[2]); break;
    case "great": R(hxx - 4, hy - 2, 9, 10, STEEL[1]); R(hxx - 4, hy - 2, 2, 10, STEEL[0]); R(hxx + 1, hy - 2, 2, 10, STEEL[2]); R(hxx - 1, hy + 2, 6, 1, OUT); R(hxx + 2, hy + 3, 1, 4, STEEL[0]); g.set(hxx + 4, hy + 5, OUT); R(hxx - 3, hy - 3, 7, 1, DSTEEL[2]); break;
    case "plume": case "crest": {
      g.ell(hxx, hy + 1, 4.3, 4, STEEL[1]); R(hxx - 4, hy + 1, 3, 6, STEEL[0]); R(hxx + 1, hy - 1, 2, 2, STEEL[2]); R(hxx - 1, hy + 2, 6, 1, GOLD[1]); R(hxx + 3, hy + 3, 1, 3, STEEL[2]);
      R(hxx, hy + 3, 3, 3, sk[1]); g.set(hxx + 2, hy + 3, OUT);
      const fl = walk ? ph % 2 : ph >= 2 ? 1 : 0;
      if (a.hat === "plume") { L(hxx - 1, hy - 3, hxx - 4, hy - 5 + fl, 3, CRIMSON[1]); L(hxx - 4, hy - 5 + fl, hxx - 7, hy - 2 + fl, 2, CRIMSON[0]); g.set(hxx - 2, hy - 5, CRIMSON[2]); }
      else { for (let k = -4; k <= 3; k++) R(hxx + k, hy - 6 + Math.abs(k >> 1), 1, 4, k & 1 ? GOLD[1] : CRIMSON[2]); }
      break;
    }
    case "feather": g.poly([[hxx - 4, hy + 1], [hxx - 1, hy - 3], [hxx + 6, hy + 1]], hc[1]); R(hxx - 4, hy, 10, 1, hc[0]); L(hxx - 2, hy - 1, hxx - 6, hy - 6, 1, CRIMSON[2]); break;
    case "kerchief": g.ell(hxx - 1, hy, 4.5, 2.6, hc[1]); R(hxx - 5, hy + 1, 2, 4, hc[0]); R(hxx, hy - 2, 2, 1, hc[2]); break;
    case "bandana": R(hxx - 3, hy - 1, 7, 2, hc[1]); R(hxx - 5, hy, 2, 2, hc[1]); R(hxx - 6, hy + 2, 1, 2, hc[0]); break;
    case "merchant": g.ell(hxx - 1, hy - 1, 5.5, 2.8, hc[1]); R(hxx - 4, hy, 9, 1, GOLD[1]); L(hxx - 4, hy - 2, hxx - 7, hy + 3, 2, hc[0]); g.set(hxx + 3, hy, CRIMSON[2]); break;
  }

  // ---- near arm + tool. Hand position follows the action.
  const sx = bx + bw - 2, sy = y + 2;
  let hdx = sx + 3 - Math.round(sw / 2), hdy = sy + 6;
  if (act) { hdx = sx + [2, -2, 3, 2][ph]; hdy = sy + [4, -4, 4, 6][ph]; }
  if (raise) { hdx = sx + 3; hdy = sy + 6 - raise; }
  if (hurt) { hdx = sx + 1; hdy = sy + 3; }
  if (a.logs && anim === "carry") { hdx = sx + 2; hdy = y - 2; }
  const elx = (sx + hdx) / 2 - 1, ely = (sy + hdy) / 2 + 2;
  L(sx, sy, elx, ely, 3, a.bare ? sk[1] : a.armor === "plate" || a.armor === "royal" ? STEEL[1] : t[1]);
  L(elx, ely, hdx, hdy, 2, a.bare ? sk[2] : a.armor === "plate" ? STEEL[2] : t[2]);
  if (a.bracer) R(hdx - 2, hdy - 1, 2, 3, LEATHER[2]);

  // weapon direction: angle from vertical, positive = toward front
  const ang = act ? [0.35, -0.9, 1.75, 2.1][ph] : raise && a.idle === "command" ? 0.25 : walk ? 0.3 : 0.15;
  const tip = (len) => [hdx + Math.sin(ang) * len, hdy - Math.cos(ang) * len];
  const shaft = (up, down, col) => { const [x1, y1] = tip(up), [x0, y0] = tip(-down); L(x0, y0, x1, y1, 1, col); return [x1, y1]; };
  const px = Math.cos(ang), py = Math.sin(ang); // perpendicular
  const head = (x, yy, w, h, c) => g.poly([[x - px * h, yy - py * h], [x + px * w, yy + py * w], [x + px * w - py * 3, yy + py * w + px * 3], [x - px * h - py * 2, yy - py * h + px * 2]], c);
  switch (a.tool) {
    case "sword": { const [x, yy] = tip(act && ph >= 2 ? 8 : 11); L(...tip(2), x, yy, 2, STEEL[2]); L(...tip(3), ...tip(9), 1, STEEL[1]); L(hdx - px * 2, hdy - py * 2, hdx + px * 2, hdy + py * 2, 1, GOLD[1]); shaft(0, 3, LEATHER[1]); break; }
    case "greatsword": { const n = act && ph >= 2 ? 9 : 14, [x, yy] = tip(n); L(...tip(2), x, yy, 3, STEEL[2]); L(...tip(3), ...tip(n - 2), 1, STEEL[0]); L(hdx - px * 4, hdy - py * 4, hdx + px * 4, hdy + py * 4, 2, GOLD[1]); shaft(0, 4, CRIMSON[1]); g.set(...tip(-5), GOLD[2]); break; }
    case "spear": { const [x, yy] = shaft(act && ph >= 2 ? 6 : 17, 8, WOOD[2]); g.poly([[x - px * 2, yy - py * 2], [x + py * 5, yy - px * 5], [x + px * 2, yy + py * 2]], STEEL[2]); R(x - 2, yy + 2, 2, 3, CRIMSON[1]); break; }
    case "halberd": { const n = act && ph >= 2 ? 8 : 16, [x, yy] = shaft(n, 8, WOOD[1]); head(...tip(n - 3), 6, 0, STEEL[1]); L(...tip(n - 3), ...tip(n + 3), 1, STEEL[2]); g.set(x, yy, STEEL[2]); L(...tip(n - 5), ...tip(n - 8), 2, CRIMSON[2]); break; }
    case "mace": { const [x, yy] = shaft(8, 2, WOOD[1]); g.ell(x, yy, 2.6, 2.6, STEEL[1]); for (const [dx, dy] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) g.set(x + dx, yy + dy, STEEL[2]); break; }
    case "axe": { const [x, yy] = shaft(11, 3, WOOD[2]); head(x, yy, 5, 1, STEEL[1]); L(x + px * 5, yy + py * 5, x + px * 5 - py * 3, yy + py * 5 + px * 3, 1, STEEL[2]); break; }
    case "hammer": { const [x, yy] = shaft(7, 2, WOOD[2]); L(x - px * 3, yy - py * 3, x + px * 3, yy + py * 3, 3, DSTEEL[2]); break; }
    case "sledge": { const [x, yy] = shaft(10, 3, WOOD[1]); L(x - px * 3, yy - py * 3, x + px * 4, yy + py * 4, 5, DSTEEL[1]); L(x - px * 2, yy - py * 2, x + px * 3, yy + py * 3, 1, DSTEEL[2]); if (act && ph === 2) for (let k = 0; k < 5; k++) g.set(x + 1 + k, yy + 3 - ((k * 3) % 6), GOLD[2]); break; }
    case "pick": { const [x, yy] = shaft(10, 3, WOOD[2]); L(x - px * 5 - py, yy - py * 5 + px * 2, x, yy, 2, STEEL[1]); L(x, yy, x + px * 5 - py, yy + py * 5 + px * 2, 2, STEEL[1]); break; }
    case "hoe": { const [x, yy] = shaft(12, 5, WOOD[2]); L(x, yy, x + px * 4, yy + py * 4, 2, DSTEEL[2]); break; }
    case "fork": { const [x, yy] = shaft(11, 6, WOOD[2]); for (let k = -2; k <= 2; k += 2) L(x + px * k, yy + py * k, x + px * k + py * 4, yy + py * k - px * 4, 1, STEEL[1]); L(x - px * 2, yy - py * 2, x + px * 2, yy + py * 2, 1, STEEL[0]); break; }
    case "bow": {
      const drawn = act && (ph === 1 || ph === 2), bx0 = drawn ? sx + 8 : hdx + 1, by0 = drawn ? sy + 1 : hdy - 1;
      if (drawn) L(sx, sy, bx0, by0, 2, t[2]);
      L(bx0 - 3, by0 - 9, bx0 + 1, by0 - 4, 2, WOOD[1]); L(bx0 + 1, by0 - 4, bx0 + 1, by0 + 4, 2, WOOD[2]); L(bx0 + 1, by0 + 4, bx0 - 3, by0 + 9, 2, WOOD[1]);
      const pull = act && ph === 1 ? bx0 - 8 : bx0 - 3;
      L(bx0 - 3, by0 - 9, pull, by0, 1, CREAM[1]); L(pull, by0, bx0 - 3, by0 + 9, 1, CREAM[1]);
      if (act && ph === 1) { L(pull, by0, bx0 + 5, by0, 1, OCHRE[2]); g.set(bx0 + 6, by0, STEEL[2]); }
      break;
    }
    case "xbow": { const kick = act && ph === 2 ? -2 : 0, ax = sx + 2 + kick, ay = act ? sy + 2 : hdy; L(ax - 2, ay + 1, ax + 8, ay, 2, WOOD[1]); L(ax + 6, ay - 4, ax + 8, ay, 1, STEEL[1]); L(ax + 8, ay, ax + 6, ay + 4, 1, STEEL[1]); L(ax + 6, ay - 4, ax + (act && ph < 2 ? 1 : 6), ay, 1, CREAM[1]); break; }
    case "basket": R(hdx - 2, hdy + 1, 7, 4, OCHRE[1]); R(hdx - 2, hdy + 1, 7, 1, OCHRE[2]); R(hdx - 1, hdy + 3, 5, 1, OCHRE[0]); R(hdx - 1, hdy, 2, 1, CRIMSON[2]); R(hdx + 2, hdy - 1, 2, 2, GREEN[2]); L(hdx - 1, hdy + 1, hdx + 1, hdy - 3, 1, OCHRE[0]); L(hdx + 1, hdy - 3, hdx + 4, hdy + 1, 1, OCHRE[0]); break;
    case "purse": g.ell(hdx + 1, hdy + 3, 2.5, 2.5, LEATHER[2]); R(hdx, hdy, 2, 1, GOLD[2]); if (raise > 2) { g.set(hdx + 3, hdy - 2, GOLD[2]); g.set(hdx + 1, hdy - 3, GOLD[1]); } break;
    case "cane": L(hdx, hdy, hdx + 2, 32, 1, WOOD[2]); R(hdx - 1, hdy - 1, 3, 1, WOOD[1]); break;
  }
  R(hdx - 1, hdy - 1, 2, 2, sk[2]);

  // ---- shield in front, braced forward when fighting
  if (a.shield) {
    const c = a.sc, ox = bx + (act ? [2, 4, 0, 1][ph] : 0) - (a.shield === "tower" ? 1 : 2), oy = y + (act && ph === 1 ? -1 : 1) + (walk && ph % 2 ? 1 : 0);
    if (a.shield === "round") { g.ell(ox + 2, oy + 5, 4.6, 5, STEEL[0]); g.ell(ox + 2, oy + 5, 3.6, 4, c[1]); R(ox - 1, oy + 4, 7, 1, c[2]); g.ell(ox + 2, oy + 5, 1.5, 1.5, STEEL[2]); }
    if (a.shield === "kite") { g.poly([[ox - 2, oy], [ox + 6, oy], [ox + 5, oy + 7], [ox + 2, oy + 13], [ox - 1, oy + 7]], c[1]); R(ox - 2, oy, 8, 1, STEEL[2]); R(ox + 1, oy + 2, 2, 8, GOLD[1]); R(ox - 1, oy + 4, 6, 2, GOLD[1]); R(ox - 1, oy + 1, 1, 6, c[2]); }
    if (a.shield === "tower") { R(ox - 2, oy - 1, 8, 15, c[1]); R(ox - 2, oy - 1, 8, 1, STEEL[2]); R(ox - 2, oy + 13, 8, 1, STEEL[1]); R(ox - 2, oy - 1, 1, 15, STEEL[1]); R(ox + 5, oy - 1, 1, 15, STEEL[0]); g.ell(ox + 2, oy + 6, 2, 2, GOLD[1]); for (const k of [1, 11]) { g.set(ox - 1, oy + k, STEEL[2]); g.set(ox + 4, oy + k, STEEL[2]); } }
  }
  g.outline();
  return g;
}

export function makeHumanInto(DT, role, anim, i, variant) {
  const g = paintHuman(role, anim, i, variant), l = new DT(30, 34);
  for (let y = 0; y < 34; y++) for (let x = 0; x < 30;) {
    const c = g.d[y * 30 + x]; let n = 1;
    while (x + n < 30 && g.d[y * 30 + x + n] === c) n++;
    if (c) l.rect(x, y, n, 1, c);
    x += n;
  }
  stats.humans++;
  return l;
}

// ============================ DEMONS (rigs in height units) ============================
const FIRE = R3("#c8321a", "#ff7a1c", "#ffe27a");
const BONE = R3("#7a6a5a", "#bba98a", "#eee0bc"), IRON = R3("#1c1a26", "#38354a", "#6a6680");

export function paintDemon(kind, H, st) {
  const W = Math.ceil(H * 2.6), Hh = Math.ceil(H * 1.7), g = new Grid(W, Hh);
  const ox = W / 2, oy = Hh - 3;
  const { walk = -1, wind = 0, foll = 0, hit = 0, idle = 0, lean = 0 } = st;
  const moving = walk >= 0, w = moving ? walk * Math.PI * 2 : 0, br = Math.sin(idle * Math.PI * 2);
  const atk = wind > 0 || foll > 0;
  // weapon angle: 0 = up, + forward. anticipation pulls back, follow-through sweeps down
  const swing = wind > 0 ? 0.5 - wind * 1.7 : foll > 0 ? 2.5 - (1 - foll) * 1.6 : 0.6 + br * 0.08 + (moving ? Math.sin(w) * 0.15 : 0);
  const body = (atk ? (wind > 0 ? -0.08 * wind : 0.14 * foll) : 0) - hit * 0.14 + lean;
  const X = (u, v = 0) => ox + (u + body * clamp(v, 0, 1.2)) * H, Y = (v) => oy - v * H;
  const L = (u0, v0, u1, v1, th, c) => g.line(X(u0, v0), Y(v0), X(u1, v1), Y(v1), th * H, c);
  const P = (pts, c) => g.poly(pts.map(([u, v]) => [X(u, v), Y(v)]), c);
  const E = (u, v, ru, rv, c) => g.ell(X(u, v), Y(v), ru * H, rv * H, c);
  const D = (u, v, c, n = 1) => g.rect(X(u, v), Y(v), Math.max(1, Math.round(n * H / 40)), Math.max(1, Math.round(n * H / 40)), c);
  const horn = (u, v, du, dv, th, c = BONE) => { L(u, v, u + du * 0.6, v + dv * 0.35, th, c[1]); L(u + du * 0.6, v + dv * 0.35, u + du, v + dv, th * 0.55, c[2]); };
  const claws = (u, v, dir, c = BONE) => { for (let k = -1; k <= 1; k++) L(u, v, u + 0.08 * dir, v - 0.04 + k * 0.035, 0.018, c[2]); };
  // digitigrade leg; planted during first half, lifted during second
  const leg = (hu, hv, phase, th, c, stride, kneeFwd = 0.08) => {
    const fu = hu + (moving ? Math.cos(phase) * stride : (hu < 0 ? -0.05 : 0.07));
    const fv = moving ? Math.max(0, -Math.sin(phase)) * stride * 0.6 : 0;
    const ku = (hu + fu) / 2 + kneeFwd, kv = hv * 0.55 + fv * 0.4, au = fu - kneeFwd, av = fv + 0.12;
    L(hu, hv, ku, kv, th, c[1]); L(ku, kv, au, av, th * 0.72, c[1]); L(au, av, fu, fv + 0.02, th * 0.55, c[0]);
    L(fu, fv + 0.015, fu + 0.09, fv + 0.01, 0.035, c[0]); D(fu + 0.11, fv + 0.02, BONE[2]);
  };
  const wing = (u, v, sc, c, m, flap) => {
    const tips = [[-0.62, 0.34 + flap], [-0.7, 0.04 + flap * 0.6], [-0.52, -0.22 + flap * 0.3], [-0.24, -0.26]];
    const el = [u - 0.22 * sc, v + (0.28 + flap * 0.5) * sc];
    P([[u, v], el, ...tips.map(([a, b]) => [u + a * sc, v + b * sc]), [u - 0.05 * sc, v - 0.12 * sc]], m);
    L(u, v, el[0], el[1], 0.04 * sc, c);
    for (const [a, b] of tips) L(el[0], el[1], u + a * sc, v + b * sc, 0.018 * sc, c);
    D(el[0], el[1] + 0.04, BONE[2], 2);
  };
  const arm = (su, sv, len, ang, th, c) => {
    const eu = su + Math.sin(ang - 0.5) * len * 0.55, ev = sv - Math.cos(ang - 0.5) * len * 0.55;
    const hu = eu + Math.sin(ang + 0.5) * len * 0.55, hv = Math.max(0.02, ev - Math.cos(ang + 0.5) * len * 0.55);
    L(su, sv, eu, ev, th, c[1]); L(eu, ev, hu, hv, th * 0.85, c[1]); L(su + 0.02, sv, eu + 0.02, ev, th * 0.3, c[2]);
    return [hu, hv];
  };
  const blade = (hu, hv, ang, len, wide, fill, edge) => {
    const s = Math.sin(ang), c = Math.cos(ang), tu = hu + s * len, tv = Math.max(0, hv + c * len);
    L(hu - s * 0.1, hv - c * 0.1, hu + s * len * 0.3, hv + c * len * 0.3, 0.035, hex("#3a241c"));
    P([[hu + s * len * 0.28 - c * wide, hv + c * len * 0.28 + s * wide], [tu, tv], [hu + s * len * 0.6 + c * wide * 1.6, hv + c * len * 0.6 - s * wide * 1.6], [hu + s * len * 0.3 + c * wide, hv + c * len * 0.3 - s * wide]], fill);
    L(hu + s * len * 0.28 - c * wide, hv + c * len * 0.28 + s * wide, tu, tv, 0.018, edge);
  };

  if (kind === "imp") {
    const S = R3("#6e1c18", "#c2401f", "#f3823a"), flap = Math.sin(idle * Math.PI * 4 + w) * 0.18;
    wing(-0.08, 0.55, 0.7, S[0], hex("#4a1420"), flap);
    L(-0.12, 0.3, -0.38, 0.22 + br * 0.06, 0.05, S[0]); L(-0.38, 0.22 + br * 0.06, -0.48, 0.44 + br * 0.08, 0.03, S[0]);
    P([[-0.5, 0.52], [-0.42, 0.42], [-0.54, 0.42]], S[2]);
    leg(-0.07, 0.3, w + Math.PI, 0.085, [S[0], S[0]], 0.18, 0.12);
    arm(-0.06, 0.48, 0.28, 0.4, 0.05, [S[0], S[0], S[0]]);
    E(0.02, 0.4, 0.14, 0.17, S[1]); E(0.06, 0.37, 0.07, 0.11, S[2]); E(-0.07, 0.45, 0.08, 0.11, S[0]);
    leg(0.06, 0.3, w, 0.095, S, 0.18, 0.12);
    const hv = 0.69 + br * 0.015;
    E(0.09, hv, 0.19, 0.16, S[1]); E(0.14, hv + 0.04, 0.1, 0.08, S[2]);
    P([[-0.06, hv + 0.02], [-0.34, hv + 0.2], [-0.08, hv - 0.09]], S[1]); L(-0.08, hv, -0.26, hv + 0.14, 0.025, S[0]);
    horn(0.0, hv + 0.13, -0.08, 0.2, 0.05); horn(0.16, hv + 0.13, 0.08, 0.2, 0.05);
    D(0.13, hv + 0.02, FIRE[2], 2); D(0.22, hv + 0.02, FIRE[1], 2);
    const open = atk ? 0.07 : 0.025;
    P([[0.08, hv - 0.06], [0.27, hv - 0.04], [0.19, hv - 0.06 - open]], OUT);
    for (let k = 0; k < 4; k++) D(0.1 + k * 0.042, hv - 0.055, BONE[2]);
    const [au, av] = arm(0.1, 0.48, 0.32, atk ? swing : 1.1 + Math.sin(w) * 0.5, 0.065, S); claws(au, av, 1);
  } else if (kind === "raider") {
    const S = R3("#4e1420", "#9c2a2a", "#d0503a");
    leg(-0.09, 0.42, w + Math.PI, 0.11, [S[0], S[0]], 0.19);
    arm(-0.12, 0.7, 0.34, 0.2 - Math.sin(w) * 0.4, 0.09, [S[0], S[0], S[0]]);
    P([[-0.13, 0.42], [-0.17, 0.74], [-0.04, 0.8], [0.19, 0.74], [0.11, 0.42]], S[1]);
    P([[-0.13, 0.42], [-0.17, 0.74], [-0.07, 0.72], [-0.06, 0.42]], S[0]);
    E(0.09, 0.66, 0.08, 0.06, S[2]); for (let k = 0; k < 3; k++) L(0.0, 0.58 - k * 0.055, 0.11, 0.58 - k * 0.055, 0.012, S[0]);
    L(-0.14, 0.76, 0.12, 0.48, 0.045, LEATHER[1]); D(-0.01, 0.62, GOLD[1], 2);
    leg(0.06, 0.42, w, 0.12, S, 0.19);
    P([[-0.14, 0.46], [0.13, 0.46], [0.15, 0.24], [0.08, 0.31], [0.03, 0.19], [-0.04, 0.3], [-0.12, 0.22]], hex("#33201c"));
    L(-0.14, 0.46, 0.13, 0.46, 0.045, IRON[2]); E(0.02, 0.45, 0.035, 0.035, BONE[2]);
    const hv = 0.86 + br * 0.008;
    E(0.07, hv, 0.1, 0.11, S[1]); E(0.11, hv + 0.03, 0.05, 0.05, S[2]);
    horn(0.0, hv + 0.07, -0.2, 0.07, 0.07); horn(-0.18, hv + 0.1, 0.02, -0.17, 0.045); horn(0.12, hv + 0.08, 0.1, 0.14, 0.05);
    D(0.13, hv + 0.01, FIRE[2], 2); L(0.08, hv - 0.05, 0.17, hv - 0.045, 0.015, OUT); D(0.14, hv - 0.05, BONE[2]);
    E(-0.13, 0.76, 0.11, 0.09, IRON[1]); E(-0.12, 0.79, 0.07, 0.04, IRON[2]);
    horn(-0.18, 0.82, -0.08, 0.13, 0.04); horn(-0.08, 0.83, 0.0, 0.13, 0.04);
    const [au, av] = arm(0.14, 0.72, 0.38, atk ? swing : 0.7, 0.1, S);
    blade(au, av, atk ? swing : 0.85, 0.52, 0.055, IRON[2], FIRE[1]); E(au, av, 0.045, 0.045, S[2]);
  } else if (kind === "stalker") {
    const S = R3("#17121f", "#2e2438", "#4e3c58");
    const crouch = wind > 0 ? Math.sin(Math.min(1, wind * 1.5) * Math.PI / 2) * 0.14 : br * 0.012;
    const hipV = 0.5 - crouch, shV = 0.55 - crouch * 0.8 + foll * 0.08;
    const quad = (hu, hv, ph, c, front) => {
      const reach = front && foll > 0 ? foll * 0.3 : front && wind > 0.55 ? (wind - 0.55) * 0.5 : 0;
      const fu = hu + (moving ? Math.cos(ph) * 0.24 : front ? 0.12 : -0.04) + reach;
      const fv = (moving ? Math.max(0, -Math.sin(ph)) * 0.16 : 0) + reach * 0.6;
      const ku = hu + (front ? -0.05 : 0.16), kv = hv * 0.6 + fv * 0.3;
      const au = front ? fu - 0.05 : fu - 0.14, av = fv + (front ? 0.14 : 0.2);
      L(hu, hv, ku, kv, 0.11, c[1]); L(ku, kv, au, av, 0.07, c[1]); L(au, av, fu, fv + 0.02, 0.055, c[1]); claws(fu + 0.02, fv + 0.035, 1);
    };
    const tl = Math.sin(idle * Math.PI * 2 + w) * 0.08;
    L(-0.42, hipV, -0.68, hipV + 0.08 + tl, 0.08, S[1]); L(-0.68, hipV + 0.08 + tl, -0.95, hipV - 0.04 - tl, 0.045, S[1]);
    P([[-1.05, hipV - 0.02 - tl], [-0.93, hipV + 0.04 - tl], [-0.92, hipV - 0.1 - tl]], FIRE[1]);
    quad(-0.36, hipV - 0.05, w + Math.PI, [S[0], S[0]], false); quad(0.24, shV - 0.05, w + 4.2, [S[0], S[0]], true);
    E(-0.3, hipV, 0.19, 0.15, S[1]); E(0.2, shV, 0.22, 0.18, S[1]);
    P([[-0.34, hipV + 0.12], [0.15, shV + 0.16], [0.24, shV - 0.14], [-0.3, hipV - 0.1]], S[1]);
    L(-0.3, hipV + 0.11, 0.18, shV + 0.14, 0.03, S[2]);
    for (let k = 0; k < 7; k++) { const u = -0.4 + k * 0.1, v = hipV + 0.12 + (shV - hipV + 0.05) * (k / 6); horn(u, v, -0.08, 0.1 + 0.05 * Math.sin(k) + br * 0.015, 0.045, R3("#3a1c24", "#6a2c30", "#e05a2a")); }
    for (let k = 0; k < 4; k++) { const u = -0.24 + k * 0.13; L(u, hipV + 0.04, u - 0.05, hipV - 0.09, 0.016, k & 1 ? FIRE[1] : FIRE[0]); }
    quad(-0.26, hipV - 0.05, w, S, false); quad(0.34, shV - 0.06, w + 1.1, S, true);
    const hu = 0.52 + foll * 0.1 - hit * 0.06, hv = shV + 0.03 + (wind > 0 ? -0.07 * wind : 0), jaw = atk ? 0.11 : 0.025 + Math.max(0, br) * 0.02;
    L(0.3, shV + 0.05, hu - 0.04, hv + 0.02, 0.16, S[1]);
    E(hu, hv + 0.02, 0.12, 0.095, S[1]); P([[hu + 0.04, hv + 0.09], [hu + 0.27, hv + 0.01], [hu + 0.05, hv - 0.02]], S[1]);
    L(hu + 0.01, hv - 0.04 - jaw, hu + 0.22, hv - 0.02 - jaw, 0.04, S[2]); L(hu - 0.02, hv - 0.02, hu + 0.03, hv - 0.05 - jaw, 0.06, S[1]);
    for (let k = 0; k < 4; k++) { D(hu + 0.08 + k * 0.045, hv - 0.02, BONE[2]); D(hu + 0.06 + k * 0.045, hv - jaw, BONE[2]); }
    horn(hu - 0.05, hv + 0.09, -0.24, 0.09, 0.045); horn(hu - 0.02, hv + 0.09, -0.14, 0.17, 0.035);
    D(hu + 0.07, hv + 0.05, FIRE[2], 2); D(hu + 0.11, hv + 0.045, FIRE[1]);
  } else if (kind === "brute") {
    const S = R3("#3a221e", "#6e4236", "#9e654c"), ROCK = R3("#1e1a20", "#423a40", "#6c6066");
    const slam = wind > 0 ? wind : 0, rise = slam * 0.1 - foll * 0.08 + br * 0.012;
    const fist = (su, sv, ph, c, off) => {
      let fu = su + 0.16 + (moving ? Math.cos(ph) * 0.2 : off), fv = 0.1 + (moving ? Math.max(0, -Math.sin(ph)) * 0.12 : 0);
      if (wind > 0) { fu = su + 0.2 - wind * 0.35; fv = 0.1 + wind * 1.05; }
      if (foll > 0) { fu = su + 0.42; fv = 0.1 + (1 - foll) * 0.12; }
      const eu = (su + fu) / 2 - 0.1, ev = (sv + fv) / 2 + 0.02;
      L(su, sv, eu, ev, 0.19, c[1]); L(eu, ev, fu, fv, 0.21, c[1]); L(eu, ev + 0.02, fu, fv + 0.05, 0.06, c[2]);
      E(fu, fv, 0.15, 0.11, c[1]); E(fu - 0.02, fv + 0.04, 0.11, 0.05, c[2]); L(eu + 0.02, ev - 0.04, fu - 0.02, fv + 0.06, 0.07, IRON[1]);
      for (let k = 0; k < 3; k++) D(fu + 0.1, fv - 0.04 + k * 0.04, BONE[1], 2);
    };
    const stump = (u, ph, c) => {
      const fu = u + (moving ? Math.cos(ph) * 0.11 : 0), fv = moving ? Math.max(0, -Math.sin(ph)) * 0.08 : 0;
      L(u, 0.4, fu - 0.04, 0.2 + fv, 0.2, c); L(fu - 0.04, 0.2 + fv, fu, 0.06 + fv, 0.14, c); E(fu + 0.04, fv + 0.045, 0.12, 0.05, c); D(fu + 0.15, fv + 0.04, BONE[1], 2);
    };
    stump(-0.28, w + Math.PI, S[0]); fist(0.1, 0.66 + rise, w, [S[0], S[0], S[0]], -0.06);
    E(-0.1, 0.62 + rise, 0.42, 0.3, S[1]); E(-0.24, 0.57 + rise, 0.27, 0.24, S[0]); E(0.1, 0.57 + rise, 0.22, 0.18, S[2]); E(0.08, 0.52 + rise, 0.2, 0.15, S[1]);
    for (let k = 0; k < 5; k++) { const u = -0.46 + k * 0.14, v = 0.76 + rise + Math.sin((k + 0.7) * 0.6) * 0.13; P([[u - 0.09, v - 0.07], [u - 0.05, v + 0.11], [u + 0.04, v + 0.14], [u + 0.1, v - 0.02]], ROCK[1]); L(u - 0.05, v + 0.11, u + 0.04, v + 0.13, 0.025, ROCK[2]); L(u + 0.07, v - 0.05, u + 0.03, v + 0.04, 0.018, FIRE[0]); }
    L(-0.2, 0.62 + rise, -0.08, 0.52 + rise, 0.022, FIRE[1]); L(-0.08, 0.52 + rise, -0.1, 0.42, 0.018, FIRE[0]); L(0.06, 0.6 + rise, 0.16, 0.48 + rise, 0.022, FIRE[1]); D(-0.08, 0.53 + rise, FIRE[2], 2);
    L(-0.3, 0.38, 0.16, 0.38, 0.08, IRON[1]); E(0.06, 0.37, 0.06, 0.06, BONE[2]); D(0.04, 0.39, OUT, 2); D(0.09, 0.39, OUT, 2);
    stump(-0.04, w, S[1]);
    const hv = 0.71 + rise - foll * 0.05;
    E(0.32, hv, 0.13, 0.12, S[1]); L(0.24, hv + 0.08, 0.43, hv + 0.06, 0.05, S[0]); E(0.37, hv - 0.07, 0.12, 0.06, S[2]);
    horn(0.26, hv + 0.09, -0.04, 0.23, 0.09, ROCK); horn(0.4, hv + 0.08, 0.2, 0.1, 0.07);
    D(0.37, hv + 0.02, FIRE[2], 2); D(0.43, hv + 0.02, FIRE[2]);
    horn(0.33, hv - 0.09, 0.02, 0.09, 0.035); horn(0.43, hv - 0.09, 0.04, 0.09, 0.035);
    fist(0.14, 0.64 + rise, w + Math.PI, S, 0.06);
  } else if (kind === "warlock") {
    const C = R3("#150c22", "#351c54", "#5c3688"), M = R3("#2c7a4a", "#58d878", "#d8ffc8");
    const sway = Math.sin(idle * Math.PI * 2) * 0.06, cast = Math.max(wind, foll);
    P([[-0.13, 0.7], [-0.34 - sway, 0.06], [-0.2, 0.18], [-0.14 - sway, 0.0], [-0.06, 0.15], [0.03 + sway, 0.02], [0.09, 0.19], [0.2 + sway, 0.08], [0.14, 0.7]], C[1]);
    P([[-0.13, 0.7], [-0.32 - sway, 0.08], [-0.14, 0.24], [-0.06, 0.66]], C[0]);
    L(0.06, 0.62, 0.09 + sway * 0.6, 0.2, 0.04, GOLD[0]); for (let k = 0; k < 4; k++) D(0.07 + sway * 0.1 * k, 0.55 - k * 0.09, M[1]);
    arm(-0.1, 0.68, 0.34, -0.4 - cast * 1.8, 0.09, [C[0], C[0], C[0]]);
    E(0.0, 0.7, 0.17, 0.09, C[2]); for (let k = -2; k <= 2; k++) E(k * 0.06, 0.66 - Math.abs(k) * -0.005, 0.022, 0.028, BONE[1]);
    const hv = 0.85 + sway * 0.2;
    E(0.02, hv + 0.02, 0.14, 0.15, C[1]); E(0.07, hv - 0.01, 0.085, 0.11, OUT);
    E(0.09, hv, 0.06, 0.07, BONE[2]); P([[0.05, hv - 0.04], [0.14, hv - 0.04], [0.1, hv - 0.13]], BONE[1]);
    D(0.07, hv + 0.01, M[1], 2); D(0.12, hv + 0.01, M[1], 2);
    horn(-0.02, hv + 0.13, -0.22, 0.24, 0.045); horn(-0.13, hv + 0.21, -0.14, 0.02, 0.028); horn(0.07, hv + 0.13, 0.17, 0.25, 0.045); horn(0.15, hv + 0.23, 0.13, 0.01, 0.028);
    const [au, av] = arm(0.12, 0.68, 0.34, 1.1 + wind * 1.0 + foll * 0.4, 0.085, C);
    const tu = au + 0.05 + foll * 0.18, tv = av + 0.42 - foll * 0.2;
    L(au - 0.07, 0.1, tu, tv, 0.032, WOOD[1]); claws(au, av, 1);
    horn(tu, tv, -0.11, 0.13, 0.03); horn(tu, tv, 0.11, 0.13, 0.03);
    const or = 0.055 + cast * 0.075;
    E(tu, tv + 0.11, or, or, M[0]); E(tu, tv + 0.11, or * 0.65, or * 0.65, M[1]); E(tu - 0.01, tv + 0.125, or * 0.3, or * 0.3, M[2]);
    for (let k = 0; k < 4; k++) { const a = idle * Math.PI * 2 + k * 1.57; const u = Math.cos(a) * 0.38, v = 0.55 + Math.sin(a) * 0.16; D(u, v, M[1], 2); D(u, v + 0.04, M[2]); }
  } else if (kind === "commander") {
    const AR = R3("#14111c", "#2e2a3e", "#5a5472"), RD = R3("#4a0e18", "#8c1c22", "#c8362c"), S = R3("#4e1420", "#8a2426", "#b84434");
    const fl = Math.sin(idle * Math.PI * 2 + w) * 0.06;
    P([[-0.1, 0.8], [-0.34 - fl, 0.55], [-0.48 - fl, 0.08], [-0.38, 0.16], [-0.3 + fl, 0.03], [-0.22, 0.17], [-0.12, 0.07], [0.02, 0.76]], RD[1]);
    P([[-0.1, 0.78], [-0.3 - fl, 0.5], [-0.4 - fl, 0.14], [-0.22, 0.4]], RD[0]);
    leg(-0.09, 0.43, w + Math.PI, 0.12, [AR[0], AR[0]], 0.17);
    arm(-0.14, 0.72, 0.36, 0.3, 0.1, [AR[0], AR[0], AR[0]]);
    P([[-0.11, 0.43], [-0.19, 0.76], [0.0, 0.81], [0.2, 0.76], [0.11, 0.43]], AR[1]);
    P([[0.02, 0.76], [0.18, 0.74], [0.11, 0.55], [0.03, 0.57]], AR[2]); L(0.04, 0.8, 0.04, 0.45, 0.022, GOLD[1]);
    E(0.07, 0.65, 0.035, 0.035, FIRE[1]); D(0.06, 0.66, FIRE[2], 2);
    leg(0.07, 0.43, w, 0.13, AR, 0.17); L(0.11, 0.3, 0.13, 0.2, 0.06, AR[2]);
    for (let k = -1; k <= 1; k++) P([[k * 0.09 - 0.045, 0.46], [k * 0.09 + 0.045, 0.46], [k * 0.09 + 0.02, 0.29]], k ? AR[1] : RD[1]);
    L(-0.13, 0.46, 0.13, 0.46, 0.04, GOLD[0]); E(0.02, 0.455, 0.03, 0.03, BONE[2]);
    const hv = 0.89 + br * 0.006;
    E(0.05, hv, 0.1, 0.11, AR[1]); P([[0.03, hv + 0.03], [0.17, hv + 0.01], [0.13, hv - 0.11], [0.04, hv - 0.09]], AR[2]);
    L(0.07, hv, 0.16, hv - 0.002, 0.022, OUT); D(0.11, hv + 0.006, FIRE[2], 2); L(0.12, hv - 0.03, 0.12, hv - 0.09, 0.014, OUT);
    horn(-0.02, hv + 0.07, -0.22, 0.2, 0.075, R3("#2a1c20", "#4a343a", "#d8c8a8")); horn(0.11, hv + 0.07, 0.18, 0.22, 0.075, R3("#2a1c20", "#4a343a", "#d8c8a8"));
    horn(0.04, hv + 0.1, -0.02, 0.14, 0.035);
    for (const [u, c] of [[-0.19, AR[1]], [0.19, AR[2]]]) { E(u, 0.77, 0.12, 0.085, c); L(u - 0.1, 0.73, u + 0.1, 0.73, 0.022, GOLD[1]); horn(u, 0.83, u < 0 ? -0.09 : 0.08, 0.12, 0.045); E(u, 0.775, 0.025, 0.025, BONE[2]); }
    const ang = atk ? swing : 0.45 + br * 0.04;
    const [au, av] = arm(0.18, 0.72, 0.36, atk ? swing : 0.9, 0.11, AR);
    blade(au, av, ang, 0.76, 0.05, AR[2], FIRE[1]);
    for (let k = 3; k < 10; k++) { const t = k / 12, f = Math.sin(idle * 12.6 + k * 2) * 0.035; D(au + Math.sin(ang) * 0.76 * t + Math.cos(ang) * (0.07 + f), av + Math.cos(ang) * 0.76 * t - Math.sin(ang) * (0.07 + f), k & 1 ? FIRE[2] : FIRE[1], 2); }
    L(au - Math.cos(ang) * 0.11, av + Math.sin(ang) * 0.11, au + Math.cos(ang) * 0.11, av - Math.sin(ang) * 0.11, 0.035, GOLD[1]); E(au, av, 0.05, 0.05, AR[2]);
  } else { // overlord
    const S = R3("#24101a", "#5a1c24", "#8e3030"), OB = R3("#0e0b14", "#231d2e", "#46385a");
    const pulse = 0.5 + br * 0.5, flap = br * 0.14 + wind * 0.3 - foll * 0.2;
    wing(-0.16, 0.76, 1.0, OB[2], hex("#35101e"), flap);
    wing(0.02, 0.8, 0.62, OB[1], hex("#240a16"), flap + 0.12);
    const tl = Math.sin(idle * Math.PI * 2) * 0.07;
    L(-0.18, 0.4, -0.46, 0.15 + tl, 0.1, S[0]); L(-0.46, 0.15 + tl, -0.74, 0.1, 0.06, S[0]); L(-0.74, 0.1, -0.86, 0.26 - tl, 0.035, S[0]); P([[-0.92, 0.36 - tl], [-0.8, 0.26 - tl], [-0.93, 0.21 - tl]], FIRE[1]);
    leg(-0.13, 0.45, w + Math.PI, 0.15, [S[0], S[0]], 0.15, 0.13);
    arm(-0.18, 0.74, 0.46, 0.15 + wind * -1.2, 0.13, [S[0], S[0], S[0]]);
    P([[-0.13, 0.42], [-0.26, 0.76], [-0.08, 0.84], [0.27, 0.77], [0.14, 0.42]], S[1]);
    P([[-0.13, 0.42], [-0.26, 0.76], [-0.13, 0.74], [-0.05, 0.42]], S[0]);
    E(-0.05, 0.72, 0.11, 0.075, S[2]); E(0.16, 0.71, 0.1, 0.07, S[2]);
    E(0.07, 0.62, 0.075 + pulse * 0.012, 0.085 + pulse * 0.012, FIRE[0]); E(0.07, 0.62, 0.048, 0.055, FIRE[1]); E(0.07, 0.63, 0.022, 0.025 + pulse * 0.008, FIRE[2]);
    for (const [u, v] of [[-0.13, 0.66], [0.24, 0.68], [-0.06, 0.48], [0.16, 0.48], [0.07, 0.77]]) L(0.07, 0.62, u, v, 0.014, FIRE[0]);
    for (let k = 0; k < 3; k++) { L(0.02, 0.55 - k * 0.04, -0.09, 0.57 - k * 0.04, 0.012, OB[0]); L(0.11, 0.55 - k * 0.04, 0.18, 0.57 - k * 0.04, 0.012, OB[0]); }
    leg(0.09, 0.45, w, 0.17, S, 0.15, 0.13);
    P([[-0.16, 0.47], [0.17, 0.47], [0.2, 0.22], [0.12, 0.29], [0.08, 0.13], [0.0, 0.27], [-0.08, 0.17], [-0.17, 0.3]], OB[1]);
    L(-0.16, 0.47, 0.17, 0.47, 0.055, GOLD[0]); E(0.03, 0.46, 0.055, 0.055, BONE[1]); D(0.01, 0.48, FIRE[2], 2); D(0.05, 0.48, FIRE[2], 2);
    const hv = 0.91 + br * 0.008;
    L(0.04, 0.78, 0.09, hv, 0.14, S[1]); E(0.1, hv, 0.11, 0.11, S[1]); E(0.14, hv - 0.05, 0.085, 0.065, S[2]); P([[0.06, hv - 0.07], [0.22, hv - 0.07], [0.14, hv - 0.19]], OB[1]);
    D(0.12, hv + 0.01, FIRE[2], 2); D(0.19, hv + 0.01, FIRE[2], 2); L(0.09, hv + 0.045, 0.23, hv + 0.035, 0.03, S[0]);
    L(0.09, hv - 0.06, 0.2, hv - 0.06, 0.02, atk ? FIRE[1] : OUT); D(0.11, hv - 0.06, BONE[2]); D(0.18, hv - 0.06, BONE[2]);
    const HR = R3("#1a1216", "#3c2a30", "#c8b294");
    horn(0.02, hv + 0.07, -0.28, 0.08, 0.1, HR); horn(-0.25, hv + 0.11, -0.04, 0.2, 0.06, HR); horn(0.17, hv + 0.07, 0.24, 0.09, 0.1, HR); horn(0.4, hv + 0.11, 0.03, 0.2, 0.06, HR);
    horn(0.05, hv + 0.1, -0.05, 0.19, 0.05, HR); horn(0.14, hv + 0.1, 0.06, 0.19, 0.05, HR);
    for (let k = 0; k < 3; k++) D(0.06 + k * 0.045, hv + 0.14 + (k === 1 ? 0.06 : 0) + Math.sin(idle * 9 + k) * 0.015, k === 1 ? FIRE[2] : FIRE[1], 2);
    for (const [u, c] of [[-0.25, OB[1]], [0.26, OB[2]]]) { E(u, 0.79, 0.13, 0.09, c); horn(u, 0.85, u < 0 ? -0.13 : 0.11, 0.16, 0.055, HR); horn(u + 0.04, 0.83, u < 0 ? -0.04 : 0.14, 0.07, 0.04, HR); E(u, 0.79, 0.03, 0.03, FIRE[1]); }
    const ang = atk ? swing : 0.25;
    const [au, av] = arm(0.25, 0.74, 0.46, atk ? swing : 1.0, 0.14, S);
    const s = Math.sin(ang), c = Math.cos(ang), tu = au + s * 0.55, tv = Math.max(0.05, av + c * 0.55);
    L(au - s * 0.4, Math.max(0, av - c * 0.4), tu, tv, 0.045, OB[2]);
    P([[tu - c * 0.05, tv + s * 0.05], [tu + s * 0.28, tv + c * 0.28], [tu + c * 0.22, tv - s * 0.22], [tu + c * 0.12 - s * 0.14, tv - s * 0.12 - c * 0.14]], OB[2]);
    L(tu + s * 0.28, tv + c * 0.28, tu + c * 0.22, tv - s * 0.22, 0.025, FIRE[1]); E(tu, tv, 0.05, 0.05, FIRE[1]); E(au, av, 0.065, 0.065, S[2]);
  }
  g.outline();
  if (st.flash) for (let i = 0; i < g.d.length; i++) if (g.d[i] && g.d[i] !== OUT) g.d[i] = hex("#fff1d8");
  return { g, ox, oy };
}

const demonCache = new Map();
export function demonSprite(kind, H, st) {
  const q = (v, n) => Math.round(v * n) / n;
  const s = { walk: st.walk >= 0 ? q(st.walk % 1, 12) : -1, wind: q(st.wind || 0, 8), foll: q(st.foll || 0, 8), hit: q(st.hit || 0, 3), idle: q(st.idle || 0, 6), lean: q(st.lean || 0, 24), flash: !!st.flash };
  const key = kind + H + Object.values(s).join(",");
  let e = demonCache.get(key);
  if (!e) {
    const r = paintDemon(kind, H, s);
    e = { cv: r.g.canvas(), ox: r.ox, oy: r.oy };
    if (demonCache.size > 450) demonCache.delete(demonCache.keys().next().value);
    demonCache.set(key, e);
  }
  return e;
}

// ---- integration: locate the original sprite on screen, replace only that
const boundsCache = new WeakMap();
function opaqueBounds(src) {
  let b = boundsCache.get(src);
  if (b !== undefined) return b;
  const w = src.width, h = src.height; b = null;
  if (w && h && w <= 600 && h <= 600) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const x = c.getContext("2d", { willReadFrequently: true }); x.drawImage(src, 0, 0);
    const d = x.getImageData(0, 0, w, h).data;
    let a = w, t = h, r = -1, m = -1;
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (d[(j * w + i) * 4 + 3] > 40) { a = Math.min(a, i); r = Math.max(r, i); t = Math.min(t, j); m = Math.max(m, j); }
    if (r >= 0) b = [a, t, r + 1, m + 1];
  }
  boundsCache.set(src, b);
  return b;
}
const proxy = (ctx, onDraw) => new Proxy(ctx, {
  get(t, p) {
    if (p === "drawImage") return (...a) => onDraw(t, a);
    const v = t[p]; return typeof v === "function" ? v.bind(t) : v;
  },
  set(t, p, v) { t[p] = v; return true; },
});
const nominal = {};
let scratch;
export function renderDemon(orig, args) {
  const P = args.find((a) => a && typeof a === "object" && a.ew);
  const ci = args.findIndex((a) => a && typeof a.drawImage === "function" && typeof a.getTransform === "function");
  if (!P || ci < 0 || stats.errors > 20) return orig(...args);
  const ctx = args[ci], calls = [];
  try {
    scratch = scratch || document.createElement("canvas").getContext("2d");
    scratch.setTransform(ctx.getTransform()); scratch.globalAlpha = ctx.globalAlpha; scratch.globalCompositeOperation = ctx.globalCompositeOperation;
    const probeArgs = args.slice();
    probeArgs[ci] = proxy(scratch, (t, a) => {
      if (t.globalCompositeOperation !== "source-over") return;
      const src = a[0];
      let sx = 0, sy = 0, sw = src.width, sh = src.height, dx, dy, dw, dh;
      if (a.length >= 9) [, sx, sy, sw, sh, dx, dy, dw, dh] = a;
      else { [, dx, dy] = a; dw = a.length >= 5 ? a[3] : sw; dh = a.length >= 5 ? a[4] : sh; }
      calls.push({ src, sx, sy, sw, sh, dx, dy, dw, dh, m: t.getTransform(), alpha: t.globalAlpha });
    });
    orig(...probeArgs);
    // the body frame is the source covering the largest drawn area
    const area = new Map();
    for (const c of calls) area.set(c.src, (area.get(c.src) || 0) + Math.abs(c.dw * c.dh));
    const main = [...area.entries()].sort((a, b) => b[1] - a[1])[0];
    if (!main) return orig(...args);
    const src = main[0], bb = opaqueBounds(src);
    if (!bb) return orig(...args);
    let top = Infinity, bot = -Infinity, footX = 0, scale = 1, alpha = 1;
    for (const c of calls) {
      if (c.src !== src) continue;
      const u0 = Math.max(c.sx, bb[0]), u1 = Math.min(c.sx + c.sw, bb[2]), v0 = Math.max(c.sy, bb[1]), v1 = Math.min(c.sy + c.sh, bb[3]);
      if (u1 <= u0 || v1 <= v0) continue;
      const fx = c.dw / c.sw, fy = c.dh / c.sh;
      const p = c.m.transformPoint({ x: c.dx + (u0 + u1 - 2 * c.sx) / 2 * fx, y: c.dy + (v0 - c.sy) * fy });
      const r = c.m.transformPoint({ x: c.dx + (u0 + u1 - 2 * c.sx) / 2 * fx, y: c.dy + (v1 - c.sy) * fy });
      top = Math.min(top, p.y, r.y);
      if (Math.max(p.y, r.y) > bot) { bot = Math.max(p.y, r.y); footX = r.x; scale = Math.hypot(c.m.a, c.m.b) * Math.abs(fx); alpha = c.alpha; }
    }
    if (bot === -Infinity) return orig(...args);
    // let the original draw everything except the body (auras, glows stay)
    const realArgs = args.slice();
    realArgs[ci] = proxy(ctx, (t, a) => { if (a[0].width !== src.width || a[0].height !== src.height || t.globalCompositeOperation !== "source-over") t.drawImage(...a); });
    orig(...realArgs);

    const { h, b, s, time } = P.ew;
    const kind = h.kind || "imp";
    if (P.set === "march" || !nominal[kind]) nominal[kind] = Math.max(16, Math.round((bot - top) / scale / (P.sy || 1)));
    const H = nominal[kind];
    const K = P.ew.profile;
    const st = { walk: -1, wind: 0, foll: 0, hit: 0, idle: fract(time * (kind === "imp" ? 1.5 : kind === "brute" || kind === "overlord" ? 0.35 : 0.6) + (s.seed || 0)), lean: 0, flash: !h.dead && h.hitFlash > 0.06 };
    if (!h.dead) {
      if (h.staggerTimer > 0) st.hit = clamp(h.staggerTimer / 0.5, 0, 1);
      else if (h.state === "attack" || h.windup > 0.02) {
        const T = h.attackTimer, per = b.attackPeriod;
        if (h.windup > 0.02) st.wind = clamp(1 - h.windup / Math.max(0.2, s.wMax), 0.05, 1);
        else if (T > 0 && T <= K.W) st.wind = clamp(1 - T / K.W, 0.05, 1);
        else if (per - T >= 0 && per - T < K.F) st.foll = clamp(1 - (per - T) / K.F, 0.05, 1);
      } else if (h.state === "roar") st.wind = clamp(Math.sin(h.roarAge / 1.2 * Math.PI), 0, 1);
      else if ((h.state === "march" || h.state === "retreat") && s.v > 4) st.walk = fract(s.dist / K.stride);
      st.lean = clamp((P.shear || 0) * (P.face || 1) / H * 0.5, -0.12, 0.16);
    }
    const spr = demonSprite(kind, H, st), face = P.face >= 0 ? 1 : -1;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = alpha;
    ctx.translate(Math.round(footX), Math.round(bot));
    let sx = P.sx || 1, sy = P.sy || 1;
    if (h.dead) {
      // topple in the direction of the killing blow, then settle
      const q = clamp((h.deathAge || 0) / 0.7, 0, 1), e = q * q * (3 - 2 * q), hd = s.hitDir || -face;
      if (kind === "warlock") { ctx.translate(0, -e * H * scale * 0.2); sx = 1 - 0.5 * e; sy = 1 + 0.2 * e; ctx.globalAlpha = alpha * (1 - e * 0.7); }
      else { ctx.rotate(hd * e * (kind === "brute" || kind === "overlord" ? 1.0 : 1.4)); sy = 1 - 0.25 * e; sx = 1; }
    }
    ctx.scale(face * scale * sx, scale * sy);
    ctx.drawImage(spr.cv, -spr.ox, -spr.oy - 1);
    ctx.restore();
    stats.demons++;
  } catch (e) {
    stats.errors++; console.warn("[ew] demon render fallback", e);
    return orig(...args);
  }
}

// ============================ WORLD DRESSING ============================
let lastG = null, lastL = null;
function painter(c, L) {
  const cache = new Map();
  return (col, x, y, w = 1, h = 1) => {
    let v = cache.get(col);
    if (v === undefined) cache.set(col, (v = L && L.litColour ? L.litColour(col, "terrain") : "#" + [col & 255, (col >> 8) & 255, (col >> 16) & 255].map((n) => n.toString(16).padStart(2, "0")).join("")));
    c.fillStyle = v; c.fillRect(Math.round(x), Math.round(y), w, h);
  };
}
const darkness = (L) => {
  try {
    const v = L.litColour(0xffffffff, "terrain");
    const n = typeof v === "number" ? [v & 255, (v >> 8) & 255, (v >> 16) & 255] : String(v)[0] === "#" ? [1, 3, 5].map((i) => parseInt(v.substr(i, 2), 16)) : String(v).match(/\d+/g).slice(0, 3).map(Number);
    return clamp(1 - (n[0] * 0.3 + n[1] * 0.6 + n[2] * 0.1) / 255, 0, 1);
  } catch { return 0.3; }
};
const C = Object.fromEntries(Object.entries({
  g0: "#24432c", g1: "#3f6a34", g2: "#6f9a40", rock0: "#47444f", rock1: "#77727c", rock2: "#aaa2a0", wood0: "#2e1c18", wood1: "#5a3a28", wood2: "#8a6444",
  bone: "#d8c8a4", iron: "#6a6680", char: "#1d141a", char2: "#3a2a30", red: "#8a1f2d", red2: "#c23c34", gold: "#c8902f", fw: "#f3e8c8", fy: "#f2c84b", fp: "#b884e8",
}).map(([k, v]) => [k, hex(v)]));

function decorate(c, L, g) {
  const px = painter(c, L), { ut, y, t, w } = g, rifts = g.rifts || [], castle = g.castleX || 0;
  const wind = Math.sin(t * 1.3) + Math.sin(t * 0.47) * 0.5, CELL = 22;
  for (let i = Math.floor((-ut - 60) / CELL); i <= Math.floor((-ut + w + 60) / CELL); i++) {
    const r = hash(i, 201), wx = i * CELL + hash(i, 202) * 14, x = wx + ut;
    const burn = rifts.some((q) => Math.abs(wx - q) < 150), town = Math.abs(wx - castle) < 260;
    if (burn) {
      if (r < 0.16) { px(C.char, x, y - 9, 3, 9); px(C.char2, x + 1, y - 9, 1, 8); px(C.char, x - 3, y - 7, 3, 1); px(C.char, x + 3, y - 5, 3, 1); px(C.char, x + 5, y - 7, 1, 2); px(C.char, x - 2, y - 1, 7, 1); }
      else if (r < 0.28) { px(C.bone, x, y - 3, 4, 3); px(C.char, x + 1, y - 2); px(C.char, x + 3, y - 2); px(C.bone, x + 5, y - 1, 5, 1); px(C.bone, x + 6, y - 2); }
      else if (r < 0.38) { for (let k = 0; k < 8; k++) px(C.wood1, x + k, y - k - 1); px(C.iron, x + 8, y - 11, 2, 2); px(C.iron, x + 9, y - 12); px(C.red, x + 3, y - 4, 2, 2); }
      else if (r < 0.52) {
        c.globalAlpha = 1; px(C.char2, x, y - 6, 3, 6); px(C.char2, x + 4, y - 4, 2, 4); px(C.char, x - 1, y - 1, 8, 1);
        c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 2.5 + i); c.fillStyle = "#ff5a2a"; c.fillRect(Math.round(x + 1), y - 5, 1, 4); c.fillRect(Math.round(x + 4), y - 3, 1, 2); c.globalAlpha = 1;
      }
      continue;
    }
    if (r < 0.2) { // grass clump bending with the wind
      for (let k = 0; k < 7; k++) { const h = 3 + Math.floor(hash(i, k) * 6), bend = Math.round(wind * 0.9 * hash(i, k + 9)); px(k & 1 ? C.g1 : C.g0, x + k, y - h + 2, 1, h - 2); px(C.g2, x + k + bend, y - h, 1, 2); }
    } else if (r < 0.27 && !town) { // bush
      for (const [dx, dy, s] of [[0, 0, 8], [-4, 2, 6], [6, 2, 6]]) { px(C.g0, x + dx, y - 6 + dy, s, 6 - dy); px(C.g1, x + dx + 1, y - 7 + dy, s - 2, 3); px(C.g2, x + dx + 2, y - 7 + dy, 2, 1); }
      if (hash(i, 5) > 0.5) { px(C.red2, x + 1, y - 4); px(C.red2, x + 6, y - 3); px(C.red2, x + 4, y - 6); }
    } else if (r < 0.34) { // rock group
      px(C.rock0, x, y - 4, 8, 4); px(C.rock1, x + 1, y - 5, 5, 3); px(C.rock2, x + 2, y - 5, 2, 1); px(C.rock0, x + 9, y - 2, 4, 2); px(C.rock1, x + 9, y - 2, 2, 1); px(C.g1, x + 1, y - 1, 3, 1);
    } else if (r < 0.39) { // fallen branch with roots
      px(C.wood1, x, y - 2, 13, 2); px(C.wood2, x + 1, y - 2, 9, 1); px(C.wood0, x + 4, y - 4, 1, 2); px(C.wood1, x + 3, y - 5); px(C.wood0, x + 9, y - 3, 1, 1); px(C.wood1, x + 10, y - 5, 1, 2); px(C.wood2, x + 12, y - 2, 1, 2);
    } else if (r < 0.47 && !town) { // flowers
      const col = [C.fw, C.fy, C.fp][Math.floor(hash(i, 8) * 3)];
      for (let k = 0; k < 3; k++) { const fx = x + k * 4, h = 3 + (k & 1) * 2, b = Math.round(wind * 0.5); px(C.g1, fx, y - h, 1, h); px(col, fx - 1 + b, y - h - 1, 3, 1); px(col, fx + b, y - h - 2); px(C.gold, fx + b, y - h - 1); }
    } else if (r < 0.485) { // ruined masonry
      px(C.rock0, x, y - 11, 6, 11); px(C.rock0, x + 6, y - 5, 7, 5); px(C.rock1, x + 1, y - 11, 4, 3); px(C.rock1, x + 1, y - 7, 2, 3); px(C.rock1, x + 7, y - 5, 5, 2); px(C.rock2, x + 1, y - 12, 2, 1); px(C.g1, x, y - 9, 1, 6); px(C.g2, x + 1, y - 8); px(C.rock1, x + 15, y - 2, 3, 2);
    }
  }
  // braziers and waving banners flanking the castle approach
  const dark = darkness(L);
  for (const off of [-430, -250, 250, 430]) {
    const x = Math.round(castle + off + ut);
    if (x < -40 || x > w + 40) continue;
    if (Math.abs(off) > 300) {
      px(C.wood0, x, y - 34, 2, 34); px(C.gold, x, y - 36, 2, 2);
      for (let k = 0; k < 13; k++) { const dy = Math.round(Math.sin(t * 5 - k * 0.55 + off) * (k / 7)); px(k % 5 === 4 ? C.wood0 : C.red, x + 2 + k, y - 33 + dy, 1, k > 10 ? 4 : 10); px(C.red2, x + 2 + k, y - 33 + dy, 1, 2); if (k >= 4 && k <= 6) px(C.gold, x + 2 + k, y - 29 + dy, 1, 2); }
    } else {
      px(C.iron, x - 4, y - 11, 9, 3); px(C.char2, x - 3, y - 8, 7, 1); px(C.iron, x - 3, y - 7, 1, 7); px(C.iron, x + 3, y - 7, 1, 7); px(C.iron, x, y - 7, 1, 5);
      for (let k = 0; k < 7; k++) { const h = 3 + Math.floor(3 + 3 * Math.sin(t * 11 + k * 2.3 + off)); c.fillStyle = "#e8481c"; c.fillRect(x - 3 + k, y - 11 - h, 1, h); c.fillStyle = "#ffa32a"; c.fillRect(x - 3 + k, y - 11 - (h >> 1) - 1, 1, (h >> 1) + 1); }
      c.fillStyle = "#fff1a6"; c.fillRect(x - 1, y - 13, 3, 2);
      for (let k = 0; k < 4; k++) { const p = fract(t * 0.7 + k / 4 + off); c.globalAlpha = 1 - p; c.fillStyle = "#ffa32a"; c.fillRect(Math.round(x + Math.sin(p * 9 + k) * 3 + p * 4), Math.round(y - 16 - p * 22), 1, 1); }
      c.globalAlpha = 1;
      glow(c, x, y - 12, 34 + Math.sin(t * 9 + off) * 3, "255,130,40", 0.08 + dark * 0.28);
    }
  }
  stats.world++;
}
function glow(c, x, y, r, rgb, a) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, "rgba(" + rgb + "," + a + ")"); g.addColorStop(1, "rgba(" + rgb + ",0)");
  c.save(); c.globalCompositeOperation = "lighter"; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore();
}
export function world(orig, args) {
  const out = orig(...args);
  const [c, L, g] = args;
  if (c && g && Number.isFinite(g.ut) && Number.isFinite(g.y) && Number.isFinite(g.w)) {
    lastG = g; lastL = L;
    try { c.save(); decorate(c, L, g); c.restore(); } catch (e) { c.restore(); stats.errors++; console.warn(e); }
  }
  return out;
}
export function atmosphere(orig, args) {
  const out = orig(...args);
  const c = args[0], g = lastG;
  if (!g || !c || typeof c.fillRect !== "function") return out;
  try {
    const { ut, y, t, w } = g, dark = darkness(lastL), px = painter(c, lastL);
    c.save();
    for (const rx of g.rifts || []) {
      const x = Math.round(rx + ut);
      if (x < -130 || x > w + 130) continue;
      glow(c, x, y - 6, 95 + Math.sin(t * 2 + rx) * 8, "255,60,30", 0.1 + dark * 0.14);
      for (let k = 0; k < 12; k++) { const p = fract(t * (0.14 + hash(k, 3) * 0.12) + hash(k, rx)); c.globalAlpha = (1 - p) * 0.9; c.fillStyle = k & 1 ? "#ff7a1c" : "#ffd060"; c.fillRect(Math.round(x + (hash(k, 7) - 0.5) * 90 + Math.sin(p * 7 + k) * 5), Math.round(y - p * 85), 1, 1); }
      c.globalAlpha = 1;
    }
    // drifting low mist, thicker at night and in rain
    const fog = 0.035 + dark * 0.09 + (g.rain || 0) * 0.06;
    for (let k = 0; k < 9; k++) {
      const span = w + 240, x = (((k * 137 + t * (4 + (k % 3) * 2) + ut * 0.6) % span) + span) % span - 120;
      c.save(); c.translate(x, y - 3 - (k % 3) * 4); c.scale(1, 0.16);
      const gr = c.createRadialGradient(0, 0, 0, 0, 0, 80);
      gr.addColorStop(0, "rgba(185,190,215," + fog + ")"); gr.addColorStop(1, "rgba(185,190,215,0)");
      c.fillStyle = gr; c.fillRect(-80, -80, 160, 160); c.restore();
    }
    // sparse foreground blades just in front of the walk line
    for (let i = Math.floor((-ut - 20) / 61); i <= Math.floor((-ut + w + 20) / 61); i++) {
      if (hash(i, 301) > 0.45) continue;
      const wx = i * 61 + hash(i, 302) * 30;
      if ((g.rifts || []).some((q) => Math.abs(wx - q) < 150)) continue;
      for (let k = 0; k < 6; k++) { const h = 3 + Math.floor(hash(i, k + 3) * 5); px(C.g0, wx + ut + k * 2, y + 10 - h, 1, h); px(C.g1, wx + ut + k * 2 + Math.round(Math.sin(t * 1.4 + i + k * 0.3)), y + 9 - h, 1, 1); }
    }
    c.restore();
  } catch (e) { c.restore(); stats.errors++; console.warn(e); }
  return out;
}
