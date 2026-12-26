// Emberwatch — human archetype sprites (30x34, facing right).
// Each role has several archetype variants with their own silhouette, clothing,
// equipment, palette, idle behaviour and combat/work animation.

const hex = (c, a = 255) => {
  const i = parseInt(c.slice(1), 16);
  return ((a << 24) | ((i & 255) << 16) | (i & 65280) | (i >> 16)) >>> 0;
};
const H = (arr) => arr.map((c) => hex(c));
const OUT = hex("#161a2c");

const SKIN = [H(["#efc19d", "#c98d68"]), H(["#d9a579", "#a97650"]), H(["#f3d2b3", "#d8a98a"]), H(["#b27a55", "#82563a"])];
const HAIR = H(["#3a2418", "#7a4a22", "#c9a050", "#26262c", "#9a9a9a", "#8a3a1e"]);
const STEEL = H(["#3d3847", "#5d5561", "#837778", "#a89a8b", "#c8b89c", "#e2d3b0", "#f3e8c8"]);
const STEEL2 = H(["#44506e", "#7585a3", "#b0bfd2", "#eef4f8"]);
const GOLD = H(["#8a5a24", "#c8902f", "#f2c84b", "#fff0a8"]);
const WOOD = H(["#22151a", "#412520", "#65392a", "#8b5635", "#b07a45"]);

// archetype table ---------------------------------------------------------
// hat: cap straw hood kettle nasal great plume conical crest kerchief feather bandana merchant none
// armor: none mail plate gambeson tabard ; shield: none round kite tower
const A = {
  worker: [
    { tunic: H(["#65392a", "#8b5635"]), legs: H(["#412520", "#5a3526"]), hat: "cap", hatC: H(["#412520", "#8b5635"]), hair: 1, tool: "hammer", idle: "look" },
    // blacksmith: sooty skin, leather apron, bandana, huge hammer
    { tunic: H(["#3a2a2a", "#5a4238"]), legs: H(["#22151a", "#33201c"]), hat: "bandana", hatC: H(["#8a1f2d", "#bd3434"]), hair: 3, skin: 3, apron: H(["#1d1418", "#3a2a2a"]), bare: true, tool: "sledge", idle: "wipe" },
    { tunic: H(["#696369", "#918885"]), legs: H(["#47444f", "#696369"]), hat: "hood", hatC: H(["#47444f", "#837778"]), hair: 4, tool: "pick", idle: "look" },
  ],
  lumberjack: [
    { tunic: H(["#23472f", "#346138"]), legs: H(["#412520", "#573a2e"]), hat: "none", hair: 5, beard: 5, tool: "axe", idle: "look" },
    { tunic: H(["#8a1f2d", "#bd3434"]), legs: H(["#22151a", "#412520"]), hat: "cap", hatC: H(["#33201c", "#5a3526"]), hair: 0, skin: 1, tool: "axe", idle: "wipe" },
  ],
  farmer: [
    { tunic: H(["#a67b34", "#dbb256"]), legs: H(["#5a3526", "#7a5539"]), hat: "straw", hatC: H(["#c8902f", "#f2c84b"]), hair: 1, tool: "hoe", idle: "lean" },
    // farmer woman: dress, kerchief, basket
    { tunic: H(["#7d3a5e", "#b0527a"]), legs: H(["#7d3a5e", "#b0527a"]), hat: "kerchief", hatC: H(["#d8d4cc", "#f3eee0"]), hair: 2, skin: 2, dress: true, apron: H(["#d8d4cc", "#f3eee0"]), tool: "basket", idle: "look" },
    { tunic: H(["#6a8a4a", "#8aaa5a"]), legs: H(["#5a4a36", "#7c694c"]), hat: "straw", hatC: H(["#b8a27a", "#dccba3"]), hair: 4, beard: 4, skin: 1, tool: "hoe", idle: "lean" },
  ],
  archer: [
    { tunic: H(["#1f4737", "#2d5d3d"]), legs: H(["#33201c", "#573a2e"]), hat: "hood", hatC: H(["#163431", "#2d5d3d"]), hair: 0, tool: "bow", quiver: true, idle: "check" },
    { tunic: H(["#5a4238", "#8b5635"]), legs: H(["#33201c", "#5a3526"]), hat: "feather", hatC: H(["#33201c", "#65392a"]), hair: 2, tool: "bow", quiver: true, idle: "look" },
    { tunic: H(["#47444f", "#696369"]), legs: H(["#22151a", "#412520"]), hat: "hood", hatC: H(["#2b2a35", "#47444f"]), hair: 3, skin: 3, cloak: H(["#2b2a35", "#47444f"]), tool: "bow", quiver: true, idle: "check" },
  ],
  guard: [
    // 0 castle guard: coif + kettle hat, sword, kite shield
    { tunic: H(["#1d3266", "#3659a3"]), legs: H(["#22304a", "#33466e"]), hat: "kettle", hatC: STEEL.slice(2, 6), armor: "mail", shield: "kite", shC: H(["#1d3266", "#3659a3"]), tool: "sword", hair: 0, idle: "stand" },
    // 1 royal guard: plumed helm, crimson tabard with gold, halberd
    { tunic: H(["#8a1f2d", "#bd3434"]), legs: H(["#4f1426", "#8a1f2d"]), hat: "plume", hatC: STEEL.slice(3, 7), plumeC: H(["#8a1f2d", "#e25c45"]), armor: "plate", tab: H(["#8a1f2d", "#bd3434"]), trim: true, tool: "halberd", hair: 0, idle: "stand" },
    // 2 spearman: leather jerkin, conical helm, long spear, small round shield
    { tunic: H(["#573a2e", "#8b5635"]), legs: H(["#33201c", "#5a3526"]), hat: "conical", hatC: STEEL.slice(2, 6), armor: "gambeson", shield: "round", shC: H(["#573a2e", "#b07a45"]), tool: "spear", hair: 1, idle: "stand" },
    // 3 heavy infantry: full plate, great helm, tower shield, mace
    { tunic: H(["#5d5561", "#a89a8b"]), legs: H(["#3d3847", "#837778"]), hat: "great", hatC: STEEL.slice(2, 7), armor: "plate", shield: "tower", shC: H(["#3d3847", "#837778"]), tool: "mace", bulk: true, hair: 0, idle: "stand" },
    // 4 regular infantry: gambeson, nasal helm, sword + round shield
    { tunic: H(["#a8934f", "#d8c47c"]), legs: H(["#5a4a36", "#7c694c"]), hat: "nasal", hatC: STEEL.slice(2, 6), armor: "gambeson", shield: "round", shC: H(["#3a5a98", "#7585a3"]), tool: "sword", hair: 2, idle: "stand" },
    // 5 commander: crimson cloak, crested helm, gold pauldrons, raised blade
    { tunic: H(["#26407f", "#4569b4"]), legs: H(["#17244f", "#26407f"]), hat: "crest", hatC: STEEL.slice(3, 7), plumeC: GOLD.slice(1), armor: "plate", cloak: H(["#4f1426", "#bd3434"]), trim: true, tool: "sword", hair: 0, idle: "command", cmd: true },
  ],
  merchant: [
    { tunic: H(["#4a2a6a", "#7a4aa8"]), legs: H(["#22151a", "#412520"]), hat: "merchant", hatC: H(["#4a2a6a", "#7a4aa8"]), hair: 3, beard: 3, skin: 1, apron: GOLD.slice(1, 3), tool: "purse", idle: "gesture", plump: true },
  ],
  civilian: [
    { tunic: H(["#696369", "#a89a8b"]), legs: H(["#47444f", "#5d5561"]), hat: "none", hair: 1, tool: "none", idle: "look" },
    { tunic: H(["#3a5a98", "#6a8ad0"]), legs: H(["#3a5a98", "#6a8ad0"]), hat: "none", hair: 2, skin: 2, dress: true, bun: true, tool: "none", idle: "look" },
    { tunic: H(["#8b5635", "#b07a45"]), legs: H(["#33201c", "#5a3526"]), hat: "cap", hatC: H(["#33201c", "#65392a"]), hair: 4, beard: 4, tool: "none", idle: "lean" },
  ],
};
export const VARIANTS = Object.fromEntries(Object.entries(A).map(([k, v]) => [k, v.length]));

// deterministic variant choice from villager id (guards mix archetypes)
const GUARD_ORDER = [0, 1, 2, 3, 4, 0, 2, 1, 3, 4, 5];
export function variantOf(role, id) {
  const n = VARIANTS[role] || 1;
  return role === "guard" ? GUARD_ORDER[id % GUARD_ORDER.length] : id % n;
}

export function makeHuman(DT, role, anim, i, variant) {
  const arche = (A[role] || A.worker)[variant % (A[role] || A.worker).length];
  const W = 30, Hh = 34, o = 15, r = 33;
  const l = new DT(W, Hh);
  const sk = SKIN[arche.skin ?? 0];
  const hairC = HAIR[arche.hair ?? 0];
  const wk = anim === "walk" || anim === "carry";
  const ph = i % 4;
  const sw = wk ? [-3, 0, 3, 0][ph] : 0;
  let bob = wk && ph % 2 ? -1 : anim === "idle" && i >= 2 ? 1 : 0;
  if (arche.bulk) bob = wk && ph % 2 ? -1 : bob;
  const g = anim === "work" ? [0, -4, 4, 1][ph] : 0;
  const y = r - 18 + bob;
  // idle behaviours
  let hx = 0, lean = 0, handUp = 0;
  if (anim === "idle") {
    if (arche.idle === "look") hx = [0, 1, 1, -1][ph];
    if (arche.idle === "lean") lean = [0, 0, 1, 1][ph];
    if (arche.idle === "wipe") handUp = [0, 0, 7, 7][ph];
    if (arche.idle === "gesture") handUp = [0, 3, 5, 2][ph];
    if (arche.idle === "check") handUp = [0, 2, 3, 0][ph];
    if (arche.idle === "command") handUp = [0, 0, 8, 6][ph];
  }
  const bw = arche.bulk ? 10 : arche.plump ? 10 : 8; // body width
  const bx = o - (bw >> 1) + lean;
  const R = (a, b, w, h, c) => l.rect(a, b, w, h, c);
  const swing = Math.round(sw * 0.7);

  // cloak (behind body)
  if (arche.cloak) {
    R(bx - 3, y + 1, 4, 14, arche.cloak[0]);
    R(bx - 2, y + 2, 2, 12, arche.cloak[1]);
    R(bx - 3 + (wk ? -swing : 0), y + 14, 4, 2, arche.cloak[0]);
  }
  // legs
  if (arche.dress) {
    for (let k = 0; k < 8; k++) {
      const hw = 4 + (k >> 1);
      R(o - hw + lean, y + 10 + k, hw * 2, 1, k % 3 === 2 ? arche.tunic[0] : arche.tunic[1]);
    }
    R(o - 2 - swing, r - 1, 3, 1, WOOD[1]);
    R(o + swing, r - 1, 3, 1, WOOD[1]);
  } else {
    R(o - 2 - swing, r - 7, 3, 6, arche.legs[0]);
    R(o - 2 - swing, r - 2, 4, 2, WOOD[0]);
    R(o + swing, r - 7, 3, 6, arche.legs[1]);
    R(o + swing, r - 2, 4, 2, arche.armor === "plate" ? STEEL[3] : WOOD[1]);
    if (arche.armor === "plate" || arche.armor === "mail") R(o + swing, r - 6, 3, 3, STEEL[3]);
  }
  // back arm
  R(bx - 1, y + 1, 2, 6, arche.bare ? sk[1] : arche.tunic[0]);
  // torso
  R(bx, y, bw, 10, arche.tunic[0]);
  R(bx + 1, y + 1, bw - 3, 8, arche.tunic[1]);
  if (arche.armor === "mail") {
    for (let yy = 1; yy < 10; yy++) for (let xx = 0; xx < bw; xx++) l.set(bx + xx, y + yy, (xx + yy) % 2 ? STEEL[4] : STEEL[2]);
    R(bx, y + 9, bw, 2, STEEL[2]);
  } else if (arche.armor === "plate") {
    R(bx, y, bw, 10, STEEL[3]);
    R(bx + 1, y + 1, bw - 3, 4, STEEL[5]);
    R(bx + 1, y + 5, bw - 3, 4, STEEL[4]);
    R(bx, y + 9, bw, 2, STEEL[2]);
    R(bx - 1, y - 1, 3, 3, STEEL[5]);
    R(bx + bw - 2, y - 1, 3, 3, STEEL[5]);
    arche.trim && (R(bx - 1, y - 1, 3, 1, GOLD[2]), R(bx + bw - 2, y - 1, 3, 1, GOLD[2]));
  } else if (arche.armor === "gambeson") {
    for (let yy = 0; yy < 10; yy += 3) R(bx, y + yy, bw, 1, arche.tunic[0]);
    R(bx + 1, y + 2, 1, 7, arche.tunic[0]);
    R(bx + bw - 3, y + 2, 1, 7, arche.tunic[0]);
  }
  if (arche.tab) {
    R(o - 2 + lean, y + 1, 5, 12, arche.tab[0]);
    R(o - 1 + lean, y + 1, 3, 12, arche.tab[1]);
    l.set(o + lean, y + 4, GOLD[3]);
    l.set(o + lean, y + 5, GOLD[2]);
    R(o - 2 + lean, y + 12, 5, 1, GOLD[2]);
  }
  if (arche.apron) {
    R(o - 3 + lean, y + 3, 6, 9, arche.apron[0]);
    R(o - 2 + lean, y + 3, 4, 8, arche.apron[1]);
  }
  // belt
  R(bx, y + 7, bw, 2, WOOD[1]);
  l.set(o + lean, y + 7, arche.trim ? GOLD[3] : GOLD[2]);
  // neck + head
  const hy = y - 6;
  R(o - 2 + lean, y - 1, 4, 2, sk[0]);
  const head = (dx) => {
    R(o - 3 + lean + dx, hy, 6, 5, sk[0]);
    R(o - 3 + lean + dx, hy, 2, 5, sk[1]);
    l.set(o + 1 + lean + dx, hy + 2, OUT);
    l.set(o + 1 + lean + dx, hy + 4, sk[1]);
  };
  const full = arche.hat === "great";
  if (!full) head(hx);
  // hair
  if (!full && arche.hat !== "hood" && arche.hat !== "kerchief" && arche.hat !== "great") {
    R(o - 3 + lean + hx, hy - 1, 6, 2, hairC);
    R(o - 4 + lean + hx, hy, 2, 4, hairC);
    if (arche.dress || arche.hair === 2) R(o - 4 + lean + hx, hy + 3, 2, 5, hairC);
    if (arche.bun) R(o - 6 + lean + hx, hy - 2, 3, 3, hairC);
  }
  if (arche.beard !== undefined && !full) R(o - 1 + lean + hx, hy + 4, 4, 3, HAIR[arche.beard]);
  // hats / helmets
  const hc = arche.hatC || STEEL.slice(2, 6);
  const L2 = lean + hx;
  switch (arche.hat) {
    case "cap": R(o - 4 + L2, hy - 3, 8, 3, hc[0]); R(o - 3 + L2, hy - 4, 6, 2, hc[1]); break;
    case "straw": R(o - 6 + L2, hy - 1, 12, 2, hc[1]); R(o - 4 + L2, hy - 3, 8, 2, hc[1]); R(o - 3 + L2, hy - 3, 5, 1, GOLD[3]); R(o - 4 + L2, hy - 1, 8, 1, WOOD[2]); break;
    case "hood": R(o - 5 + L2, hy - 3, 9, 3, hc[0]); R(o - 4 + L2, hy - 4, 7, 2, hc[1]); R(o - 6 + L2, hy - 1, 3, 6, hc[0]); R(o - 3 + L2, hy + 3, 7, 1, hc[0]); break;
    case "kettle": R(o - 3, hy - 5, 7, 3, hc[1]); R(o - 6 + lean, hy - 2, 13, 1, hc[2]); R(o - 3, hy - 4, 5, 1, hc[3]); R(o - 5, hy - 1, 2, 5, STEEL[2]); break;
    case "nasal": R(o - 4 + lean, hy - 4, 9, 4, hc[1]); R(o - 3 + lean, hy - 4, 6, 1, hc[3]); R(o + 1 + lean, hy, 1, 3, hc[2]); break;
    case "great":
      R(o - 4 + lean, hy - 4, 9, 10, hc[1]);
      R(o - 3 + lean, hy - 4, 6, 3, hc[3]);
      R(o - 1 + lean, hy + 1, 5, 1, OUT);
      R(o + 2 + lean, hy + 2, 1, 3, OUT);
      R(o - 4 + lean, hy + 5, 9, 1, hc[0]);
      break;
    case "plume": R(o - 4 + lean, hy - 4, 9, 4, hc[1]); R(o - 3 + lean, hy - 4, 6, 1, hc[3]); R(o + 1 + lean, hy, 1, 3, hc[2]); R(o - 1 + lean, hy - 8, 2, 4, arche.plumeC[1]); R(o - 5 + lean + (ph % 2), hy - 7, 5, 2, arche.plumeC[0]); break;
    case "conical": R(o - 4 + lean, hy - 3, 9, 3, hc[1]); R(o - 3 + lean, hy - 5, 7, 2, hc[2]); R(o - 1 + lean, hy - 7, 3, 2, hc[3]); l.set(o + lean, hy - 8, GOLD[2]); R(o + 1 + lean, hy, 1, 3, hc[2]); break;
    case "crest": R(o - 4 + lean, hy - 4, 9, 4, hc[1]); R(o - 3 + lean, hy - 4, 6, 1, hc[3]); R(o + 1 + lean, hy, 1, 3, hc[2]); R(o - 5 + lean, hy - 8, 11, 3, arche.plumeC[0]); R(o - 4 + lean, hy - 9, 9, 1, arche.plumeC[1]); break;
    case "kerchief": R(o - 4 + L2, hy - 2, 8, 3, hc[0]); R(o - 3 + L2, hy - 3, 6, 1, hc[1]); R(o - 6 + L2 - (ph % 2), hy, 3, 3, hc[1]); break;
    case "feather": R(o - 4 + L2, hy - 3, 8, 3, hc[0]); R(o - 3 + L2, hy - 4, 6, 2, hc[1]); l.line(o + L2, hy - 4, o - 4 + L2, hy - 8, GOLD[3], 1); l.set(o - 5 + L2, hy - 9, hex("#e25c45")); break;
    case "bandana": R(o - 4 + L2, hy - 1, 8, 2, hc[1]); R(o - 6 + L2 - (ph % 2), hy, 3, 3, hc[0]); break;
    case "merchant": R(o - 5 + L2, hy - 2, 10, 2, hc[0]); R(o - 3 + L2, hy - 5, 6, 3, hc[1]); R(o - 3 + L2, hy - 3, 6, 1, GOLD[2]); l.line(o + 2 + L2, hy - 5, o + 5 + L2, hy - 8, GOLD[3], 1); break;
    default: break;
  }
  // front arm + equipment
  const b = o + 2 + lean, p = y + 3 - handUp;
  const hand = (hx0, hy0) => R(hx0, hy0, 3, 2, arche.bare ? sk[0] : sk[0]);
  const sleeveC = arche.armor === "plate" ? STEEL[4] : arche.bare ? sk[0] : arche.tunic[1];
  const tool = arche.tool;
  if (anim === "carry" && role !== "guard") {
    R(b - 1, p - 2, 4, 3, sk[0]);
    const M = role === "lumberjack" ? WOOD[3] : role === "farmer" ? GOLD[2] : STEEL[4];
    R(o + 2, p - 5, 6, 5, M);
    R(o + 3, p - 5, 4, 2, GOLD[3]);
  } else {
    R(b - 1, y + 1, 3, 5, sleeveC);
    hand(b, p + 1 + (handUp ? -2 : 0));
    switch (tool) {
      case "hammer": l.line(b, p + 1, b + 5 + g, p - 5 + Math.abs(g), WOOD[4], 1); R(b + 4 + g, p - 7 + Math.abs(g), 4, 4, STEEL[5]); break;
      case "sledge": l.line(b, p + 2, b + 5 + g, p - 6 + Math.abs(g), WOOD[4], 1); R(b + 3 + g, p - 9 + Math.abs(g), 6, 5, STEEL[3]); R(b + 3 + g, p - 9 + Math.abs(g), 6, 1, STEEL[6]); break;
      case "pick": l.line(b, p + 1, b + 5 + g, p - 4 + Math.abs(g), WOOD[4], 1); R(b + 3 + g, p - 7 + Math.abs(g), 7, 2, STEEL[5]); l.set(b + 10 + g, p - 6 + Math.abs(g), STEEL[3]); break;
      case "axe": l.line(b, p + 1, b + 5 + g, p - 5 + Math.abs(g), WOOD[4], 1); R(b + 4 + g, p - 8 + Math.abs(g), 5, 5, STEEL[5]); R(b + 4 + g, p - 8 + Math.abs(g), 2, 5, STEEL[3]); break;
      case "hoe": l.line(b, p + 2, b + 6 + g, p - 3 + g, WOOD[4], 1); R(b + 5 + g, p - 4 + g, 4, 2, STEEL[5]); break;
      case "basket": R(b, p + 1, 6, 5, WOOD[3]); R(b + 1, p, 4, 1, GOLD[3]); R(b + 1, p - 1, 2, 1, hex("#e25c45")); R(b, p + 3, 6, 1, WOOD[2]); break;
      case "purse": R(b + 1, p + 2, 3, 3, GOLD[1]); R(b + 2, p + 2, 1, 1, GOLD[3]); if (anim === "idle" && ph > 0) R(b + 3, p - 1, 2, 2, GOLD[3]); break;
      case "bow": {
        const M = anim === "work" && (ph === 1 || ph === 2) ? 1 : 0;
        R(b, p, 4, 2, sk[0]);
        l.line(o + 6, y - 2, o + 8, y + 4, WOOD[4], 1);
        l.line(o + 8, y + 4, o + 6, y + 10, WOOD[4], 1);
        l.line(o + 6 - M, y - 1, o + 6 - M, y + 9, STEEL[6], 1);
        M && R(o + 4, y + 4, 7, 1, STEEL[6]);
        break;
      }
      case "sword": {
        const M = anim === "work" ? [0, -3, 7, 3][ph] : 0;
        const up = arche.cmd && anim === "idle" ? handUp : 0;
        l.line(b + M * 0.3, p + 1, b + 9 + M, p - 2 - up, STEEL[6], 1);
        R(b + M * 0.3 - 1, p, 2, 3, GOLD[2]);
        break;
      }
      case "spear": case "halberd": {
        const th = anim === "work" ? [0, -3, 8, 3][ph] : 0;
        const tipX = anim === "work" ? b + 14 + th : b + 2 + (wk ? 2 : 0), tipY = anim === "work" ? p - 1 : p - 14;
        l.line(anim === "work" ? b - 5 + th : b, anim === "work" ? p + 2 : p + 8, tipX, tipY, WOOD[4], 1);
        R(tipX - 1, tipY - 2, 3, 4, STEEL[6]);
        if (tool === "halberd") { R(tipX - 3, tipY + 1, 3, 3, STEEL[5]); R(tipX - 1, tipY - 4, 1, 2, GOLD[3]); }
        break;
      }
      case "mace": {
        const sw2 = anim === "work" ? [0, -4, 5, 2][ph] : 0;
        l.line(b, p + 1, b + 4 + sw2, p - 5 + Math.abs(sw2), WOOD[3], 1);
        R(b + 3 + sw2, p - 8 + Math.abs(sw2), 4, 4, STEEL[4]);
        l.set(b + 5 + sw2, p - 9 + Math.abs(sw2), STEEL[6]);
        break;
      }
      default: break;
    }
  }
  // shields (drawn over torso front, in the shield arm)
  const sh = arche.shield;
  if (sh && !(anim === "carry")) {
    const c1 = arche.shC;
    const sx = o + 2 + lean, sy = y + 1;
    if (sh === "round") {
      for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) if (dx * dx + dy * dy <= 10) l.set(sx + 2 + dx, sy + 4 + dy, dx * dx + dy * dy > 6 ? WOOD[1] : dx < 0 ? c1[0] : c1[1]);
      l.set(sx + 2, sy + 4, STEEL[6]);
    } else if (sh === "kite") {
      R(sx, sy, 6, 7, c1[0]); R(sx + 1, sy, 4, 6, c1[1]); R(sx + 2, sy + 7, 2, 2, c1[0]); R(sx + 2, sy + 1, 2, 5, GOLD[2]); R(sx, sy, 6, 1, STEEL[4]);
    } else {
      R(sx, sy - 2, 7, 13, c1[0]); R(sx + 1, sy - 2, 5, 12, c1[1]); R(sx, sy - 2, 7, 1, STEEL[5]); R(sx + 3, sy, 1, 8, STEEL[2]); R(sx + 1, sy + 4, 5, 1, STEEL[2]);
    }
  }
  l.outline(OUT);
  return l;
}
