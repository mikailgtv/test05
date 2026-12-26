// Visual-overhaul adapter: applies artModule.js on top of the original modules.
// (Previously done at runtime by the old loader's source patching.)
import { world, atmosphere, makeHumanInto, renderDemon } from "./artModule.js";
import { drawGround as baseGround, drawWeather as baseWeather } from "./worldDetail.js";
import { makeHuman as baseHuman } from "./humanSprites.js";
import { dmPose as basePose, dmDraw as baseDraw, PROFILE } from "./demonMotion.js";

export const drawGround = (...a) => world(baseGround, a);
export const drawWeather = (...a) => atmosphere(baseWeather, a);

export function makeHuman(DT, role, anim, i, variant) {
  try {
    return makeHumanInto(DT, role, anim, i, variant);
  } catch (e) {
    console.warn(e);
    return baseHuman(DT, role, anim, i, variant);
  }
}

export function dmPose(h, b, sets, time) {
  const P = basePose(h, b, sets, time);
  P.ew = { h, b, time, s: P.s, profile: PROFILE[h.kind] || PROFILE.imp };
  return P;
}
export const dmDraw = (...a) => renderDemon(baseDraw, a);
