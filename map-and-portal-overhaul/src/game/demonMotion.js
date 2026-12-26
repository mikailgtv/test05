// Emberwatch — demon procedural animation layer.
//
// The demon sprite sheets are small pre-rendered frame sets (march x4,
// attack x4, die x2, roar x4). On top of them this module runs a per-enemy
// animation state machine that is *driven by real gameplay state*:
//   - march frames advance with DISTANCE TRAVELLED (no foot sliding)
//   - attacks are anticipated using the real attackTimer / windup fields, so
//     the hit lands exactly on the strike frame (follow-through afterwards)
//   - every demon class has a personality profile (mass, hop, hover, crouch,
//     pounce, slam, turn weight, lean ...)
//   - hit reactions follow the direction of the blow; deaths topple that way
// Sprites are deformed with pixel-aligned strip shearing (no rotation blur).

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const ease = (t) => t * t * (3 - 2 * t);

// stride = ground distance per full 4-frame cycle, tau = acceleration lag (mass),
// W/F = anticipation / follow-through seconds, turn = body-turn time
export const PROFILE = {
  imp: { stride: 15, tau: 0.04, W: 0.24, F: 0.2, lean: 2.2, back: 2.5, lunge: 7, turn: 0.08, hop: 5, jitter: 1 },
  raider: { stride: 21, tau: 0.12, W: 0.42, F: 0.32, lean: 3.5, back: 6, lunge: 9, turn: 0.2, bob: 1.2, rise: 2, dust: 1 },
  brute: { stride: 27, tau: 0.36, W: 0.72, F: 0.5, lean: 2.5, back: 8, lunge: 6, turn: 0.38, bob: 2.4, rise: 3, slam: 1, dust: 2 },
  stalker: { stride: 23, tau: 0.07, W: 0.34, F: 0.3, lean: 6, back: 4, lunge: 12, turn: 0.12, crouch: 0.14, pounce: 1 },
  commander: { stride: 32, tau: 0.22, W: 0.56, F: 0.42, lean: -1.2, back: 6, lunge: 8, turn: 0.32, bob: 1.4, rise: 2, dust: 1, slam: 1 },
  warlock: { stride: 40, tau: 0.3, W: 0.85, F: 0.4, lean: 2.5, back: 0, lunge: 0, turn: 0.22, hover: 7 },
  overlord: { stride: 46, tau: 0.5, W: 0.95, F: 0.65, lean: -0.5, back: 6, lunge: 5, turn: 0.5, bob: 3, rise: 3, slam: 1, dust: 3, aura: 1 },
};

export function windupFor(kind, period) {
  const k = PROFILE[kind];
  return k ? Math.min(k.W, period * 0.5) : 0.3;
}

const AN = new WeakMap();

function spawnDust(s, x, n, big, colour) {
  for (let i = 0; i < n; i++) {
    if (s.fx.length > 26) s.fx.shift();
    s.fx.push({
      x: x + (Math.random() - 0.5) * 8,
      y: 1,
      vx: (Math.random() - 0.5) * (big ? 46 : 28),
      vy: 10 + Math.random() * (big ? 36 : 20),
      age: 0,
      life: 0.35 + Math.random() * 0.35,
      c: colour || "#7d6e68",
      sz: big && Math.random() < 0.5 ? 2 : 1,
    });
  }
}

export function dmPose(h, b, sets, time) {
  const K = PROFILE[h.kind] || PROFILE.imp;
  let s = AN.get(h);
  if (!s) {
    s = {
      t: time, x: h.x, v: 0, dist: Math.random() * K.stride, face: h.facing >= 0 ? 1 : -1,
      from: 1, turnT: 0, fx: [], wMax: 0.8, wLast: 0, hitDir: 0, prevFlash: 0,
      seed: Math.random() * 6.28, foot: 0, prevFo: 0, emberT: 0, prevState: h.state,
    };
    AN.set(h, s);
  }
  const dt = clamp(time - s.t, 0, 0.1);
  s.t = time;
  const dx = h.x - s.x;
  s.x = h.x;
  const sp = dt > 0 ? Math.abs(dx) / dt : 0;
  s.v += (sp - s.v) * (1 - Math.exp(-dt / K.tau));
  const walking = h.state === "march" || h.state === "retreat";
  const grounded = !h.vx && walking && !h.dead;
  if (grounded) s.dist += Math.abs(dx);

  // ---- body turning (weighted by mass) ----
  const face = h.facing >= 0 ? 1 : -1;
  if (face !== s.face && !h.dead) {
    s.from = s.face;
    s.face = face;
    s.turnT = K.turn;
  }
  let drawFace = s.face,
    sxTurn = 1;
  if (s.turnT > 0) {
    s.turnT = Math.max(0, s.turnT - dt);
    const p = 1 - s.turnT / K.turn;
    drawFace = p < 0.5 ? s.from : s.face;
    sxTurn = p < 0.5 ? 1 - p * 2 * 0.62 : 0.38 + (p - 0.5) * 2 * 0.62;
  }
  const dir = s.face;

  // ---- hit direction (from knockback) ----
  if (h.hitFlash > s.prevFlash + 0.04) s.hitDir = h.vx ? Math.sign(h.vx) : -dir;
  s.prevFlash = h.hitFlash;
  const hd = s.hitDir || -dir;

  const P = {
    set: "march", fi: 0, dx: 0, dy: 0, shear: 0, sx: 1, sy: 1, shadow: 1, hover: 0,
    glow: 0, face: drawFace, aura: !!K.aura, s,
  };
  const frames = (name) => sets[name] || sets.march;
  const sway = Math.sin(time * 1.7 + s.seed);
  const moving = grounded && s.v > 4;

  if (h.dead) {
    const q = clamp(h.deathAge / 0.5, 0, 1),
      e = ease(q);
    P.set = "die";
    P.fi = Math.min(frames("die").length - 1, Math.floor(h.deathAge * 5));
    P.shear = hd * (6 + (K.slam ? 8 : 4)) * e;
    P.dx = hd * 5 * e;
    P.sy = 1 - 0.42 * e;
    P.sx = 1 + 0.1 * e;
    P.hover = 0;
  } else if (h.state === "roar") {
    P.set = "roar";
    const n = frames("roar").length;
    P.fi = Math.min(n - 1, Math.floor((h.roarAge / 1.2) * n));
    const q = Math.sin(clamp(h.roarAge / 1.2, 0, 1) * Math.PI);
    P.sy = 1 + 0.05 * q;
    P.shear = -dir * 3 * q;
    P.glow = q;
  } else if (h.state === "stagger" || h.staggerTimer > 0) {
    const q = clamp(h.staggerTimer / 0.5, 0, 1);
    P.fi = 0;
    P.shear = hd * (K.pounce ? 7 : 5) * q;
    P.dx = hd * 3 * q;
    P.sy = 1 - 0.07 * q;
    P.dy = K.hover ? -K.hover + 2 * q : 0;
  } else if (h.state === "attack" || h.windup > 0.02) {
    P.set = "attack";
    const per = b.attackPeriod,
      T = h.attackTimer;
    if (h.windup > s.wLast + 0.01) s.wMax = h.windup;
    s.wLast = h.windup;
    let wu = 0,
      fo = 0;
    if (h.windup > 0.02) wu = 1 - h.windup / Math.max(0.2, s.wMax);
    else if (T > 0 && T <= K.W) wu = 1 - T / K.W;
    else if (T > 0 && per - T >= 0 && per - T < K.F) fo = 1 - (per - T) / K.F;
    if (wu > 0) {
      const e = ease(clamp(wu, 0, 1));
      P.fi = wu < 0.45 ? 0 : 1;
      if (K.pounce) {
        // stalker: crouch first, then leap into the strike
        if (wu < 0.55) {
          const c = ease(wu / 0.55);
          P.sy = 1 - K.crouch * 2 * c;
          P.shear = -dir * K.back * c;
          P.dx = -dir * 2 * c;
        } else {
          const q = (wu - 0.55) / 0.45;
          P.dx = dir * K.lunge * q;
          P.dy = -Math.sin(q * Math.PI) * 9;
          P.shear = dir * 6 * q;
          P.sy = 1 + 0.08 * Math.sin(q * Math.PI);
          P.fi = 1;
        }
      } else {
        P.dx = -dir * K.back * 0.45 * e;
        P.shear = -dir * K.back * 0.9 * e;
        P.dy = -(K.rise || 0) * e;
        P.sy = 1 + (K.rise ? 0.025 : 0) * e;
        if (K.hover) {
          P.dy -= 4 * e;
          P.glow = e;
        }
      }
    } else if (fo > 0) {
      P.fi = fo > 0.55 ? 2 : 3;
      const f2 = fo * fo;
      P.dx = dir * K.lunge * f2;
      P.shear = dir * K.lunge * 0.8 * f2;
      P.sy = 1 - (K.slam ? 0.09 : 0.03) * fo;
      P.sx = 1 + (K.slam ? 0.04 : 0.01) * fo;
      if (K.hover) P.glow = fo * 0.8;
      if (s.prevFo === 0 && K.slam) spawnDust(s, h.x + dir * (b.reach * 0.7), 6 + (K.dust || 1) * 2, true);
    } else {
      // ready stance: weight shift
      P.fi = 0;
      P.shear = dir * (0.6 + 0.6 * sway);
      P.sy = 1 + 0.012 * sway;
    }
    s.prevFo = fo;
  } else {
    // ---------------- locomotion ----------------
    s.prevFo = 0;
    const n = frames("march").length;
    if (K.hover) {
      P.fi = Math.floor(time * 4 + s.seed) % n;
      const bob = Math.sin(time * 2.1 + s.seed) * 2.2;
      P.dy = -(K.hover + bob);
      P.hover = K.hover + bob;
      P.shear = dir * clamp(s.v / Math.max(1, b.speed), 0, 1.3) * K.lean + sway * 0.7;
      P.sy = 1 + 0.015 * Math.sin(time * 4.2);
    } else if (moving) {
      const ph = s.dist / K.stride;
      P.fi = Math.floor(ph * 4) % n;
      const step = ph * 2,
        cp = step - Math.floor(step); // 0 at footfall
      const fcount = Math.floor(step);
      if (fcount !== s.foot) {
        s.foot = fcount;
        if (K.dust && Math.random() < 0.9) spawnDust(s, h.x - dir * 3, 2 + K.dust, K.dust > 1);
      }
      if (K.hop) {
        // imp: short unstable hops with landing squash
        const jit = 0.7 + 0.5 * Math.sin(time * 5.3 + s.seed * 3);
        P.dy = -Math.sin(cp * Math.PI) * K.hop * jit;
        const land = Math.max(0, 1 - cp * 5);
        P.sy = 1 - 0.13 * land + 0.06 * Math.sin(cp * Math.PI);
        P.sx = 1 + 0.1 * land;
        P.shear = dir * (K.lean * 1.4) * clamp(s.v / b.speed, 0, 1.4) + Math.sin(time * 9 + s.seed) * K.jitter;
      } else {
        const land = Math.max(0, 1 - cp * 4);
        P.dy = (K.bob || 0.5) * land;
        P.sy = 1 - (K.bob ? 0.012 * K.bob : 0) * land;
        P.shear = dir * K.lean * clamp(s.v / b.speed, 0, 1.3) + (K.bob ? Math.sin(ph * Math.PI * 2) * 0.6 : 0);
        if (K.crouch) {
          P.sy = 1 - K.crouch;
          P.shear += dir * 2;
        }
      }
    } else {
      // idle / holding position: breathing + weight shift
      P.fi = 1 % n;
      P.sy = 1 + (K.bob ? 0.014 : 0.01) * sway;
      P.shear = dir * 0.5 * sway;
      if (K.crouch) P.sy = 1 - K.crouch * 0.8;
      s.foot = Math.floor((s.dist / K.stride) * 2);
    }
    // commander: periodic command gesture to rally the horde
    if (h.kind === "commander" && !h.dead && (time + s.seed * 3) % 9 < 0.85 && h.state === "march") {
      const n2 = frames("roar").length,
        q = ((time + s.seed * 3) % 9) / 0.85;
      P.set = "roar";
      P.fi = Math.min(n2 - 1, Math.floor(q * n2));
      P.shear = -dir * 1.5;
      P.glow = Math.sin(q * Math.PI) * 0.6;
    }
  }

  // ---- generic hit flinch, direction aware ----
  if (h.hitFlash > 0 && !h.dead) {
    const q = h.hitFlash / 0.16;
    P.dx += hd * 2.5 * q;
    P.shear += hd * 3.5 * q;
    P.sy *= 1 - 0.05 * q;
  }
  P.sx *= sxTurn;
  P.shadow = K.hover ? clamp(1 - P.hover / 26, 0.35, 1) : 1;

  // ---- fx: dust, overlord embers, update ----
  if (K.aura && !h.dead && Math.random() < dt * 5) {
    s.fx.push({ x: h.x + (Math.random() - 0.5) * 70, y: 10 + Math.random() * 60, vx: (Math.random() - 0.5) * 10, vy: 16 + Math.random() * 18, age: 0, life: 0.9 + Math.random() * 0.9, c: Math.random() < 0.5 ? "#ff8c26" : "#ffd85a", sz: 1, ember: true });
    if (s.fx.length > 26) s.fx.shift();
  }
  for (let i = s.fx.length - 1; i >= 0; i--) {
    const f = s.fx[i];
    f.age += dt;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    if (!f.ember) f.vy -= 70 * dt;
    if (f.age >= f.life) s.fx.splice(i, 1);
  }
  P.T = frames(P.set)[Math.min(P.fi, frames(P.set).length - 1)];
  return P;
}

// Pixel-aligned transform draw: scale about the feet, lean via strip shear.
export function dmDraw(c, img, A, L, w, h, P) {
  const dw = Math.max(1, Math.round(w * P.sx)),
    dh = Math.max(1, Math.round(h * P.sy));
  const x0 = Math.round(A + (w - dw) / 2 + P.dx),
    y0 = Math.round(L + h - dh + P.dy);
  if (Math.abs(P.shear) < 0.6) {
    c.drawImage(img, 0, 0, w, h, x0, y0, dw, dh);
    return;
  }
  const S = h > 70 ? 3 : 2;
  for (let r = 0; r < dh; r += S) {
    const rh = Math.min(S, dh - r),
      off = Math.round(P.shear * Math.pow(1 - (r + rh / 2) / dh, 1.25)),
      sr = Math.floor((r * h) / dh),
      srh = Math.max(1, Math.min(h - sr, Math.round((rh * h) / dh)));
    c.drawImage(img, 0, sr, w, srh, x0 + off, y0 + r, dw, rh);
  }
}

export function dmShadow(c, x, groundY, width, P) {
  const R = Math.round(width * 0.55 * P.shadow);
  c.fillStyle = "#0b0d1a";
  c.globalAlpha = 0.42 * P.shadow;
  c.fillRect(x - (R >> 1), groundY, R, 2);
  c.globalAlpha = 0.22 * P.shadow;
  c.fillRect(x - (R >> 1) + 2, groundY + 2, Math.max(1, R - 4), 1);
  c.globalAlpha = 1;
}

export function dmFx(c, h, sx, groundY, P, time) {
  const s = P.s;
  for (const f of s.fx) {
    const q = clamp(1 - f.age / f.life, 0, 1),
      x = Math.round(sx + f.x - h.x + (h.x - h.x)),
      y = Math.round(groundY - f.y);
    c.globalAlpha = q * (f.ember ? 0.9 : 0.55);
    c.fillStyle = f.c;
    c.fillRect(x, y, f.sz, f.sz);
  }
  c.globalAlpha = 1;
  if (h.kind === "warlock" && !h.dead && h.state !== "emerge") {
    // orbiting arcane motes — brighter while casting
    c.globalCompositeOperation = "lighter";
    const g = 0.45 + P.glow * 0.5;
    for (let i = 0; i < 4; i++) {
      const a = time * (2 + P.glow * 3) + i * 1.57 + s.seed,
        rx = 15 + Math.sin(time * 1.3 + i) * 3,
        px = Math.round(sx + Math.cos(a) * rx),
        py = Math.round(groundY - 30 - P.hover + Math.sin(a) * 9);
      c.globalAlpha = g * (0.6 + 0.4 * Math.sin(a * 2));
      c.fillStyle = i % 2 ? "#c084fc" : "#f0d0ff";
      c.fillRect(px, py, 2, 2);
    }
    c.globalCompositeOperation = "source-over";
    c.globalAlpha = 1;
  }
}
