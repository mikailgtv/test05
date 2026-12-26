// Single source of truth for the expanded map: bounds, portal positions and the
// kingdom → forest → corruption gradient. Pure functions of world-x, so nothing
// here ever needs to be saved.

export const CASTLE_X = 1600; // unchanged, so old saves stay valid
export const MIN_X = -900;
export const MAX_X = 4100;
export const PORTAL_OFFSET = 2200;
export const PORTAL_WEST_X = CASTLE_X - PORTAL_OFFSET;
export const PORTAL_EAST_X = CASTLE_X + PORTAL_OFFSET;

// distances from the castle
const FOREST_START = 1120; // just past the outer walls
const FOREST_FULL = 1520;
const CORRUPT_START = 1550;
const CORRUPT_FULL = 2150;

export const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
export const smooth = (t) => t * t * (3 - 2 * t);
export const fract = (x) => x - Math.floor(x);
export const hash = (a, b = 0) => fract(Math.sin(a * 127.1 + b * 311.7 + 17.3) * 43758.5453);
export function vnoise(x, seed = 0) {
  const i = Math.floor(x),
    f = smooth(x - i);
  return hash(i, seed) * (1 - f) + hash(i + 1, seed) * f;
}

const band = (d, a, b) => smooth(clamp01((d - a) / (b - a)));
export const forestAt = (wx) => band(Math.abs(wx - CASTLE_X), FOREST_START, FOREST_FULL);
export const corruptAt = (wx) => band(Math.abs(wx - CASTLE_X), CORRUPT_START, CORRUPT_FULL);

// Demons force-march through the deep forest so the longer map does not stretch
// the length of a siege: 1x around the kingdom, up to 3.1x beyond the walls.
export const marchHaste = (wx) => 1 + 2.1 * band(Math.abs(wx - CASTLE_X), 940, 1120);
