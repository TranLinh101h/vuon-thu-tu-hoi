/** What the land, the sea floor and the mountain have in common. */
/** The whole land. The village garden keeps its own 900 × 560 square in the middle. */
export const bounds = { left: -1100, right: 3320, top: -800, bottom: 2350 };
export const radius = 14;

/** The sea starts south of this line. The painted land uses the same two waves. */
export const coast = { base: 1740, waves: [[28, 230], [9, 97]] };
export const shoreline = x => coast.base + coast.waves.reduce((sum, [high, long]) => sum + Math.sin(x / long) * high, 0);

/** Repeatable random numbers, equal on the server and in every browser. */
export function seeded(seed) {
  return () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
