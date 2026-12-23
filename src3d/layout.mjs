import { fold, isPeak } from '../public/peak.mjs';
import { height, width } from '../public/world.mjs';

/** Server coordinates stay in the original 900 × 560 plane; the scene uses 40 of them per unit. */
export const unit = 40;
export const toX = x => (x - width / 2) / unit;
export const toZ = y => (y - height / 2) / unit;
export const fromX = x => x * unit + width / 2;
export const fromZ = z => z * unit + height / 2;
/** Where something at this place of the map stands: `h` is the height of the ground. */
export const stand = ({ x, y }) => isPeak({ y }) ? { x: toX(x), ...fold(x, y) } : { x: toX(x), h: 0, z: toZ(y) };
export const petScale = .66;
export const childScale = .4;

/** Repeatable scatter so every player sees the same garden. */
export function random(seed) {
  return () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

/** Stool positions around a garden table. */
export function stool(table, index, capacity) {
  const angle = Math.PI / 2 + index / capacity * Math.PI * 2 + (capacity === 3 ? 0 : Math.PI / 6);
  return { x: table.x + Math.cos(angle) * 58, y: table.y + Math.sin(angle) * 54, heading: Math.atan2(-Math.cos(angle), -Math.sin(angle)) };
}
