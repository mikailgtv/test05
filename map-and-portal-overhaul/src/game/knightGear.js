// Emberwatch — knight equipment visuals.
// The knight sprite sheet is generated from the *saved equipment state*
// ({ sword, shield, armor } each 0..3). This module turns that state into
// concrete art: per-piece palettes, helmet / torso / shield pixel grids and
// small overlay patches that unlock as the gear gets better.
//
// Visual stage (0..7) = armor tier * 2 + "kit bonus" (1 when sword+shield are
// well ahead of the armor). So a knight with the same armor but better
// weapons visibly gains extra pieces (studs, plates, gauntlets, trim).

const hex = (c, a = 255) => {
  const i = parseInt(c.slice(1), 16);
  return ((a << 24) | ((i & 255) << 16) | (i & 65280) | (i >> 16)) >>> 0;
};

export const STAGE_NAMES = [
  "Padded Tunic",
  "Padded Tunic + Leather Kit",
  "Leather Armor",
  "Reinforced Leather",
  "Chainmail",
  "Chainmail + Plate",
  "Full Plate",
  "Royal Legend Plate",
];

export function visualStage(eq) {
  const a = Math.max(0, Math.min(3, eq.armor | 0));
  const sw = Math.max(0, Math.min(3, eq.sword | 0));
  const sh = Math.max(0, Math.min(3, eq.shield | 0));
  const bonus = sw + sh >= Math.min(2 * a + 1, 6) ? 1 : 0;
  return { a, sub: bonus, stage: a * 2 + bonus, sw, sh };
}

// ---------------------------------------------------------------- palettes
const EXTRA = {
  s: hex("#e3ad80"),
  S: hex("#b57a52"),
  h: hex("#5b3b26"),
  H: hex("#8d5d36"),
  w: hex("#b8a27a"),
  W: hex("#dccba3"),
  x: hex("#7c694c"),
  q: hex("#b87f48"),
  m: hex("#8b95a3"),
  n: hex("#c7d0da"),
  o: hex("#545c6a"),
  r: hex("#e6dcc0"),
  e: hex("#161a2c"),
  p: hex("#8a1f2d"),
  P: hex("#4f1426"),
};

const BASE = {
  k: hex("#161a2c"),
  1: hex("#44506e"),
  2: hex("#7585a3"),
  3: hex("#b0bfd2"),
  4: hex("#eef4f8"),
  b: hex("#17244f"),
  B: hex("#26407f"),
  c: hex("#4569b4"),
  g: hex("#f2c84b"),
  G: hex("#b8802c"),
  v: hex("#0a0c16"),
  l: hex("#8b5635"),
  L: hex("#5a3526"),
  d: hex("#33201c"),
};

export function armorPalette(eq) {
  const { a, sub } = visualStage(eq);
  const p = { ...BASE, ...EXTRA };
  if (a === 0) {
    // padded linen tunic, dyed wool band
    p.p = hex(sub ? "#7c3a2e" : "#9a4a38");
    p.P = hex("#5a2a22");
  }
  if (a === 1) {
    p.q = hex(sub ? "#c78d52" : "#b87f48");
    p.p = hex("#7c3a2e");
  }
  if (a === 2) {
    p.B = hex("#2b4b9c");
    p.c = hex("#5d8ae0");
    p[3] = hex("#c5d4e6");
    p[4] = hex("#f6fbff");
    p.p = hex("#3b5aa8");
    p.P = hex("#22336b");
  }
  if (a === 3) {
    p[2] = hex("#8ea0be");
    p[3] = hex("#dce6f2");
    p.B = hex("#7e1d36");
    p.c = hex("#cc3c48");
    p.b = hex("#4f1426");
    p.g = hex("#fff08a");
    p.p = hex("#cc3c48");
    p.P = hex("#7e1d36");
    if (sub) {
      p[3] = hex("#f0e8ff");
      p[2] = hex("#a8a0d8");
      p.B = hex("#3a2a8a");
      p.c = hex("#7d6cf0");
      p.b = hex("#1f1658");
      p.g = hex("#ffe27a");
      p.G = hex("#d89a2c");
      p.p = hex("#ffd95c");
      p.P = hex("#d08b28");
    }
  }
  return p;
}

// limb / piece colours derived from stage
export function limbStyle(eq) {
  const { a, sub } = visualStage(eq);
  const c = (s) => hex(s);
  if (a === 0)
    return {
      arm: [EXTRA.W, EXTRA.w, EXTRA.x],
      leg: [EXTRA.w, EXTRA.x, hex("#5a4a36")],
      legBack: [hex("#6b5a40"), hex("#5a4a36"), hex("#44382a")],
      knee: sub ? BASE.l : EXTRA.w,
      boot: [BASE.l, BASE.L, BASE.d],
      bootTop: sub ? EXTRA.q : BASE.L,
      hand: [EXTRA.s, EXTRA.S],
      cuff: sub ? BASE.l : EXTRA.x,
      shoulder: "cloth",
    };
  if (a === 1)
    return {
      arm: [EXTRA.q, BASE.l, BASE.L],
      leg: [EXTRA.q, BASE.l, BASE.L],
      legBack: [BASE.L, BASE.d, hex("#22151a")],
      knee: sub ? BASE[2] : BASE.l,
      boot: [BASE.l, BASE.L, BASE.d],
      bootTop: sub ? BASE[3] : EXTRA.q,
      hand: [BASE.l, BASE.L],
      cuff: sub ? BASE[2] : BASE.L,
      shoulder: "leather",
    };
  if (a === 2)
    return {
      arm: [EXTRA.n, EXTRA.m, EXTRA.o],
      leg: sub ? [BASE[3], BASE[2], BASE[1]] : [EXTRA.n, EXTRA.m, EXTRA.o],
      legBack: [BASE[1], EXTRA.o, hex("#2b303a")],
      knee: sub ? BASE[4] : BASE[3],
      boot: sub ? [BASE[3], BASE[2], BASE[1]] : [BASE.l, BASE.L, BASE.d],
      bootTop: sub ? BASE[4] : BASE[3],
      hand: sub ? [BASE[3], BASE[1]] : [BASE.l, BASE.L],
      cuff: BASE[3],
      shoulder: "steel",
    };
  return {
    arm: [BASE[4], BASE[3], BASE[2]],
    leg: [BASE[4], BASE[3], BASE[2]],
    legBack: [BASE[1], BASE[1], BASE.b],
    knee: sub ? BASE.g : BASE[4],
    boot: [BASE[3], BASE[2], BASE[1]],
    bootTop: sub ? BASE.g : BASE[4],
    hand: [BASE[3], BASE[2]],
    cuff: sub ? BASE.g : BASE[4],
    shoulder: sub ? "royal" : "plate",
  };
}

// ---------------------------------------------------------------- torso
const TORSO = {
  side: [
    // 0 padded tunic
    [
      "..kkkkkk..",
      ".kWWwwwwk.",
      ".kWwwwwxk.",
      ".kwwwwwxk.",
      ".kwwwwxxk.",
      ".kwwwwxxk.",
      ".kwwwxxxk.",
      ".kLLLlgLk.",
      ".kwwwwxxk.",
      ".kwwwwxxk.",
      "kwwwwxxxxk",
      "kkwxkkxxkk",
    ],
    // 1 leather
    [
      "..kkkkkk..",
      ".kqqlllLk.",
      ".kqlllLLk.",
      ".kqlrllLk.",
      ".kllllLLk.",
      ".kllrllLk.",
      ".kllllLLk.",
      ".kddddgdk.",
      ".kqllllLk.",
      ".kqllllLk.",
      "kqlLrLLLLk",
      "kkqLkkLLkk",
    ],
    // 2 chainmail
    [
      "..kkkkkk..",
      ".knnmmmok.",
      ".knmmnmok.",
      ".kmmnmmok.",
      ".kmnmmnok.",
      ".knmmnmok.",
      ".kmmnmmok.",
      ".kLLLlgLk.",
      ".kmnmmnok.",
      ".kmmnmmok.",
      "knmmnmmook",
      "kkmnkkookk",
    ],
    // 3 plate + tabard
    [
      "..kkkkkk..",
      ".k443332k.",
      ".k433222k.",
      ".k3cBBb2k.",
      ".k3cBBbbk.",
      ".k3cgggbk.",
      ".k3cBBbbk.",
      ".kLlgggLk.",
      ".k3cBBb2k.",
      ".k3cBBbbk.",
      "k3cBBBbbbk",
      "kkcBkkbbkk",
    ],
  ],
  front: [
    [
      "..kkkkkkkk..",
      ".kWWwwwwwwk.",
      "kWWwwwwwwxxk",
      "kWwwwwwwwxxk",
      "kkwwwwwwwxkk",
      "..kwwxxwwxk.".slice(0, 12),
      "..kwwwwwwxk.",
      "..kLLLglLLk.",
      ".kwwwwwwwxxk",
      ".kwwwwwwwxxk",
      ".kwwwwwwxxxk",
      ".kkwxkkkxxkk",
    ],
    [
      "..kkkkkkkk..",
      ".kqqllllLLk.",
      "kqqlllrlLLLk",
      "kqllllllLLLk",
      "kkllrllrLLkk",
      "..kllllllLk.",
      "..kllrllLLk.",
      "..kddddgddk.",
      ".kqllllllLLk",
      ".kqllrllLLLk",
      ".kqlLLrLLLLk",
      ".kkqLkkkLLkk",
    ],
    [
      "..kkkkkkkk..",
      ".knnmmmmmok.",
      "knnmmnmmnook",
      "knmmnmmnmmok",
      "kkmnmmnmmokk",
      "..kmmnmmnok.",
      "..knmmnmmok.",
      "..kLLLglLLk.",
      ".kmnmmnmnmok",
      ".kmmnmmnmmok",
      ".knmmnmmnmok",
      ".kkmnkkkookk",
    ],
    [
      "..kkkkkkkk..",
      ".k33444332k.",
      "k34cBBBBb32k",
      "k43cBBBBb21k",
      "kk2cBggBb1kk",
      "..kcggggbk..",
      "..kcBggBbk..",
      "..kcBBBBbk..",
      "..kLlggLLk..",
      ".k3cBBBBb2k.",
      ".k3cBBBBb2k.",
      ".kkcBkkBbkk.",
    ],
  ],
};

// extra overlay patches ("." = transparent) unlocked by the kit bonus
const PATCH = {
  side: [
    // a0+: leather baldric + pouch
    [[2, 1, ["l.", ".l", ".Ll"]], [1, 7, ["Ll"]]],
    // a1+: steel plates riveted on
    [[2, 1, ["33", "3r"]], [2, 4, ["23", "r2"]], [6, 4, ["3."]]],
    // a2+: breastplate over the mail
    [[2, 2, ["3443", "3432", "3322"]], [2, 5, ["3r2", "322"]]],
    // a3+: gold trim + gem
    [[2, 1, ["gggggg"]], [2, 7, ["gGgGgG"]], [5, 4, ["c"]]],
  ],
  front: [
    [[2, 2, ["l....", ".l...", "..lL.", "...lL"]], [8, 8, ["Ll."]]],
    [[3, 2, ["3r", "r3"]], [7, 2, [".3", "r3"]], [5, 4, ["33", "3r"]]],
    [[3, 2, ["3443", "4332", "3322"]], [4, 5, ["3443", "3322"]]],
    [[2, 1, ["gggggggg"]], [3, 3, ["gG", "G."]], [8, 3, [".g", "gG"]], [5, 5, ["gg"]]],
  ],
};

// ---------------------------------------------------------------- heads
const HEAD = {
  side: [
    // 0 bare head, headband
    [
      "...kkkkk....",
      "..khhhhhk...",
      ".khhHHhhhk..",
      ".khhhhhhhsk.",
      ".kppppppppk.",
      ".khhhsssesSk",
      ".khhhssssSSk",
      ".kkhhsssSSk.",
      "..khhssSSk..",
      "...kkhSSk...",
      "....kkSk....",
      ".....kk.....",
    ],
    // 1 leather cap with ear flaps
    [
      "...kkkkkk...",
      "..kqqqqqqk..",
      ".kqqllllllk.",
      ".klllLLLLLLk",
      ".kLLLLLLLLk.",
      ".kllhsssesSk",
      ".klLhsssssSk",
      ".kLLhhssSSk.",
      "..kLLhsSSk..",
      "...kkLhSk...",
      "....kkSk....",
      ".....kk.....",
    ],
    // 2 nasal helm + mail coif
    [
      "...kkkkkk...",
      "..k344332k..",
      ".k3443322k..",
      ".k33333222k.",
      ".knmmm3nsk..".replace("sk..", "Sk.."),
      ".kmnmnsesnSk",
      ".knmmnssSnok",
      ".kmnmmnsSook",
      "..kmnmnSook.",
      "..kkmnmoookk".slice(0, 12),
      "...kkmmook..",
      ".....kkk....",
    ],
    // 3 full great helm
    [
      "...kkkkkk...",
      "..k344332k..",
      ".k34433221k.",
      ".k34433222k.",
      ".kgggggggggk",
      ".k322kvvvvvv",
      ".k321k33322k",
      ".k322k32322k",
      ".k221k33321k",
      "..k21k3221k.",
      "..kk1kkkkk..",
      "...kkk......",
    ],
  ],
  front: [
    [
      "...kkkkkk...",
      "..khhhhhhk..",
      ".khhHhhHhhk.",
      ".khhhhhhhhk.",
      ".kppppppppk.",
      ".khsssssssSk".slice(0, 12),
      ".khsessessSk".slice(0, 12),
      ".khsssssssSk".slice(0, 12),
      "..ksssSSssk.",
      "..kksssSskk.",
      "...kkSSSkk..",
      "....kkkk....",
    ],
    [
      "...kkkkkk...",
      "..kqqqqqqk..",
      ".kqqllllllk.",
      ".kllLLLLLlk.",
      ".kLLLLLLLLk.",
      ".kLhsssssSk.",
      ".kLhsessSSk.".replace("sessSS", "sesseS"),
      ".kLhsssssSk.",
      "..kLsssSSk..",
      "..kkLssSkk..",
      "...kkSSSkk..",
      "....kkkk....",
    ],
    [
      "...kkkkkk...",
      "..k344332k..",
      ".k34433221k.",
      ".k33333222k.",
      ".knmm33mmok.",
      ".kmnsessnok.".replace("sessn", "sesSn"),
      ".kmnssSsnok.",
      ".kmnmssmnok.",
      "..kmnSSmok..",
      "..kkmnmokk..",
      "...kkmmkk...",
      "....kkkk....",
    ],
    [
      "...kkkkkk...",
      "..k344332k..",
      ".k34433221k.",
      ".k34433221k.",
      ".kggggggggk.",
      ".kvvvggvvvk.",
      ".k333gg221k.",
      ".k313gg211k.",
      ".k333gg221k.",
      "..k33gg21k..",
      "...kkkkkk...",
      "....kkkk....",
    ],
  ],
};
// head patches (kit bonus): crest / gorget / brow guard etc. y may be negative
const HEAD_PATCH = {
  side: [
    [[2, 0, ["rr"]]],
    [[2, 1, ["33", "3r"]], [8, 4, ["3"]]],
    [[8, 5, ["3", "3", "3"]], [3, 2, ["rr"]]],
    [[3, -1, ["gg", "GggG"]], [1, 4, ["g"]], [10, 4, ["gg"]]],
  ],
  front: [
    [[2, 0, ["rr"]]],
    [[4, 1, ["33", "3r"]]],
    [[5, 4, ["3", "3"]], [3, 2, ["rr"]]],
    [[4, -1, ["gggg"]], [3, 0, ["gGGg"]], [1, 4, ["g"]], [10, 4, ["g"]]],
  ],
};

export function headGrid(eq, view) {
  const { a, sub } = visualStage(eq);
  const set = HEAD[view === "front" ? "front" : "side"][a];
  let rows = set;
  if (view === "quarter") {
    const f = HEAD.front[a];
    // quarter = front view nudged toward the facing direction
    rows = f.map((r) => (r.slice(0, 1) === "." ? "." + r.slice(0, 11) : r));
  }
  return { rows, patch: sub ? HEAD_PATCH[view === "side" ? "side" : "front"][a] : null };
}

export function torsoGrid(eq, front) {
  const { a, sub } = visualStage(eq);
  const k = front ? "front" : "side";
  return { rows: TORSO[k][a], patch: sub ? PATCH[k][a] : null };
}

// ---------------------------------------------------------------- shield
export function shieldPalette(eq) {
  const t = eq.shield | 0;
  const P = { ...BASE, ...EXTRA };
  if (t === 0) {
    P.R = hex("#5a3526");
    P.F = hex("#8b5635");
    P.f = hex("#a8693c");
    P.E = hex("#a9a39c");
    P.e = hex("#6a6a72");
  } else if (t === 1) {
    P.R = hex("#7585a3");
    P.F = hex("#3a5a98");
    P.f = hex("#4a72b8");
    P.E = hex("#c5d4e6");
    P.e = hex("#8ea0be");
  } else if (t === 2) {
    P.R = hex("#f2c84b");
    P.F = hex("#7d1c32");
    P.f = hex("#b02a40");
    P.E = hex("#ffe58a");
    P.e = hex("#d49a30");
  } else {
    P.R = hex("#ffd95c");
    P.F = hex("#1f4d9e");
    P.f = hex("#3a78d8");
    P.E = hex("#8cf0ff");
    P.e = hex("#fffbe0");
  }
  P.k = BASE.k;
  return P;
}

// Procedural shield: shape by tier, rim + field + emblem.
export function shieldGrid(tier, w, h) {
  const rows = [];
  for (let y = 0; y < h; y++) {
    const t = y / (h - 1);
    let hw; // half width
    if (tier === 0) hw = Math.sqrt(Math.max(0, 1 - Math.pow(t * 2 - 1, 2))) * (w / 2);
    else if (tier === 1) hw = (w / 2) * (t < 0.45 ? 0.9 + t * 0.2 : 1 - (t - 0.45) * 1.55);
    else if (tier === 2) hw = (w / 2) * (t < 0.12 ? 0.8 + t * 1.6 : t < 0.5 ? 1 : Math.max(0.12, 1 - Math.pow((t - 0.5) / 0.5, 1.5) * 0.95));
    else hw = (w / 2) * (t < 0.08 ? 0.55 + t * 5 : t < 0.7 ? 1 : Math.max(0.1, 1 - (t - 0.7) * 3.1));
    hw = Math.max(0.6, hw);
    const row = [];
    for (let x = 0; x < w; x++) {
      const dx = Math.abs(x + 0.5 - w / 2);
      if (dx > hw) {
        row.push(".");
        continue;
      }
      const edge = dx > hw - 1;
      const top = y === 0 || (tier === 3 && y === 1);
      const bot = y === h - 1;
      if (edge || y === 0 || bot) {
        row.push(y === 0 || bot || dx > hw - 0.5 ? "k" : "R");
      } else if (top || dx > hw - 2 || y === 1) {
        row.push(x < w / 2 ? "R" : "e");
      } else {
        row.push(x < w / 2 ? "F" : "f");
      }
    }
    rows.push(row);
  }
  const cx = Math.floor(w / 2);
  const mid = Math.floor(h * 0.42);
  const put = (x, y, ch) => {
    if (rows[y] && rows[y][x] && rows[y][x] !== "." && rows[y][x] !== "k") rows[y][x] = ch;
  };
  if (tier === 0) {
    // iron boss + planks
    for (let y = 2; y < h - 2; y++) put(cx, y, "L");
    put(cx, mid, "E");
    put(cx - 1, mid, "e");
    put(cx, mid - 1, "e");
  } else if (tier === 1) {
    // iron cross band
    for (let y = 2; y < h - 3; y++) put(cx, y, "E");
    for (let x = 2; x < w - 2; x++) put(x, mid, "E");
    put(cx, mid, "e");
  } else if (tier === 2) {
    // gilded lion-ish pale + boss
    for (let y = 2; y < h - 3; y++) put(cx, y, "E");
    put(cx - 1, mid, "E");
    put(cx + 1, mid, "E");
    put(cx, mid, "4");
    put(cx - 1, mid - 2, "e");
    put(cx + 1, mid - 2, "e");
  } else {
    // royal aegis: rune diamond + gem
    for (let d = 0; d < 4; d++) {
      put(cx - d, mid - 3 + d, "E");
      put(cx + d, mid - 3 + d, "E");
      put(cx - d, mid + 3 - d, "E");
      put(cx + d, mid + 3 - d, "E");
    }
    put(cx, mid, "e");
    put(cx - 1, mid, "E");
    put(cx + 1, mid, "E");
    put(cx, 2, "e");
  }
  return rows.map((r) => r.join(""));
}

// ---------------------------------------------------------------- cape
export function capeStyle(eq) {
  const { a, sub } = visualStage(eq);
  const c = (arr) => arr.map((s) => hex(s));
  if (a === 0) return null; // nothing to hide behind
  if (a === 1) return { len: 13, pal: c(["#2a1a17", "#4a3226", "#6a4a34", "#8a6444"]), width: 0.8 };
  if (a === 2) return { len: 0, pal: c(["#17244f", "#26407f", "#3a5aa8", "#5d8ae0"]), width: 0.95 };
  if (sub) return { len: 0, pal: c(["#2a1a60", "#4a34a8", "#7a64e8", "#c8b8ff"]), width: 1.15 };
  return { len: 0, pal: c(["#4f1426", "#8a1f2d", "#bd3434", "#e25c45"]), width: 1.05 };
}

export function plumeStyle(eq) {
  const { a, sub } = visualStage(eq);
  if (a < 3) return null;
  return sub
    ? { top: hex("#fff3b0"), bot: hex("#ffc94a"), long: 1.25 }
    : { top: hex("#e24a42"), bot: hex("#941e2e"), long: 1 };
}

export function describeGear(eq) {
  const s = visualStage(eq);
  return STAGE_NAMES[s.stage];
}
