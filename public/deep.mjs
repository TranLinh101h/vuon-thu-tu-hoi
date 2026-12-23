import { bounds, radius, seeded, shoreline } from './ground.mjs';

/**
 * The sea floor. It lies far south of the land and keeps the x of the water above it,
 * so a diver is always right below the bubbles that friends in a boat can see.
 */
export const depth = 6000;
export const isDeep = ({ y }) => y > 5000;
export const below = ({ x, y }) => ({ x, y: y + depth });
export const above = ({ x, y }) => ({ x, y: Math.min(y - depth, bounds.bottom - 40) });
const south = 2720, edges = { reef: 960, kelp: 2200 };
/** Deeper water lies further east. `metres` is only for the display. */
export const deeps = {
  reef: { metres: 6, air: 1 },
  kelp: { metres: 14, air: 1.6 },
  wreck: { metres: 28, air: 2.6 },
};
export const deepRegion = x => x < edges.reef ? 'reef' : x < edges.kelp ? 'kelp' : 'wreck';

/** The sunken ship, a slanted hull made of circles nobody swims through. */
export const ship = { x: 2790, y: depth + 2110, turn: -.22, long: 560, wide: 168 };
const hull = Array.from({ length: 6 }, (_, i) => { const at = (i / 5 - .5) * (ship.long - ship.wide); return { x: ship.x + Math.cos(ship.turn) * at, y: ship.y - Math.sin(ship.turn) * at, r: ship.wide / 2 - (i === 5 ? 18 : 0) }; });
/** The island goes down to the floor. */
const pillar = { x: 1240, y: depth + 2110, r: 150 };
export const chest = { x: 2560, y: depth + 2395 };
export const chestReach = 105;
/** Both friends have to pull within this time, and the chest fills up again after that one. */
export const chestWindow = 5000, chestWait = 600000, chestCoins = 12;

/** Bubble columns that refill the air of whoever swims into them. */
export const vents = [[-860, 2060], [-430, 2430], [-60, 2070], [330, 2520], [700, 2150], [1010, 2560], [1420, 2380], [1820, 2100], [2090, 2540], [2420, 2130], [3130, 2420]].map(([x, y]) => ({ x, y: y + depth }));
export const ventReach = 52;

/** Rocks with corals on them: solid ground. */
export const boulders = (() => {
  const next = seeded(6601), list = [];
  for (let tries = 0; tries < 900 && list.length < 64; tries++) {
    const x = Math.round(bounds.left + 90 + next() * (bounds.right - bounds.left - 180)), y = Math.round(depth + 1850 + next() * (south - 1900)), size = .75 + next() * .7, turn = next() * 6.28;
    const r = 34 * size, free = (spot, room) => Math.hypot(spot.x - x, spot.y - y) > r + room;
    if (y - depth < shoreline(x) + 110 || !free(pillar, pillar.r + 50) || hull.some(part => !free(part, part.r + 70)) || !free(chest, 110)) continue;
    if (vents.some(vent => !free(vent, 80)) || list.some(other => !free(other, other.r + 46))) continue;
    list.push({ x, y, r, size, turn });
  }
  return list;
})();
const solid = [...boulders, ...hull, pillar];

export function canDive(x, y) {
  const high = y - depth;
  if (x < bounds.left + 40 || x > bounds.right - 40 || high < shoreline(x) + 60 || high > south) return false;
  return !solid.some(rock => Math.hypot(rock.x - x, rock.y - y) < rock.r + radius);
}

/** How long a breath lasts, in seconds. */
export const lungs = { bare: 30, tank: 120 };
export const mostAir = outfit => outfit?.back === 'tank' ? lungs.tank : lungs.bare;
export const nearVent = point => vents.some(({ x, y }) => Math.hypot(x - point.x, y - point.y) < ventReach);
/** Air used per second at this place. Negative while it is being refilled. A copper helmet keeps the pressure of the deep away. */
export const airRate = (point, outfit) => nearVent(point) ? -mostAir(outfit) / 4 : outfit?.hat === 'divehelm' ? 1 : deeps[deepRegion(point.x)].air;
/** air: { left, at, rate, most } as the server sent it. */
export const airLeft = (air, now) => Math.max(0, Math.min(air.most, air.left - air.rate * (now - air.at) / 1000));
export const flipperPace = 1.35;

/** Jellyfish drift around their spot. Touching one tingles and slows a diver down for a moment. */
export const jellies = (() => {
  const next = seeded(6602);
  return Array.from({ length: 13 }, (_, i) => ({ x: i < 3 ? -700 + i * 560 + next() * 200 : 1050 + (i - 3) * 230 + next() * 120, y: depth + 2020 + next() * 560, wide: 60 + next() * 70, high: 40 + next() * 60, beat: 9000 + next() * 7000, turn: next() * 6.28 }));
})();
export function jellyAt(index, time) {
  const { x, y, wide, high, beat, turn } = jellies[index], a = time / beat * Math.PI * 2 + turn;
  return { x: x + Math.cos(a) * wide, y: y + Math.sin(a * 2) * high * .5 };
}
export const stingReach = 34, stingTime = 3000, stingPace = .45;

/** Animals of the sea. They follow the clock alone, so everybody meets them at the same place. `reach`: how close counts as met. */
export const swimmers = {
  seaturtle: { label: 'Rùa biển', icon: '🐢', region: 'reef', x: 120, y: 2260, rx: 520, ry: 170, beat: 96000, high: 1.5, reach: 130, gift: 5 },
  octopus: { label: 'Bạch tuộc', icon: '🐙', region: 'reef', x: -560, y: 2190, rx: 110, ry: 80, beat: 52000, high: .1, reach: 115, gift: 5 },
  dolphin: { label: 'Cá heo', icon: '🐬', region: 'reef', x: 640, y: 2290, rx: 860, ry: 200, beat: 62000, high: 1.9, reach: 150, gift: 6 },
  ray: { label: 'Cá đuối', icon: '🪁', region: 'kelp', x: 1620, y: 2350, rx: 420, ry: 190, beat: 74000, high: 1.1, reach: 130, gift: 6 },
  whale: { label: 'Cá voi xanh', icon: '🐋', region: 'wreck', every: 270000, lasts: 82000, from: [3700, 1930], to: [500, 2080], high: 2.4, reach: 430, gift: 15 },
};
export function swimmerAt(id, time) {
  const { x, y, rx, ry, beat, every, lasts, from, to, high } = swimmers[id];
  if (every) {
    const t = time % every / lasts;
    if (t > 1) return null;
    const vx = to[0] - from[0], vy = to[1] - from[1], long = Math.hypot(vx, vy);
    return { x: from[0] + vx * t, y: depth + from[1] + vy * t + Math.sin(t * 9) * 26, vx: vx / long, vy: vy / long, high: high + Math.sin(t * 12) * .3 };
  }
  // A slow figure around the reef that never repeats exactly at the same speed.
  const a = time / beat * Math.PI * 2, wave = a + Math.sin(a * 2) * .3, turn = 1 + Math.cos(a * 2) * .6;
  const vx = -Math.sin(wave) * rx * turn, vy = Math.cos(wave) * ry * turn, long = Math.hypot(vx, vy) || 1;
  return { x: x + Math.cos(wave) * rx, y: depth + y + Math.sin(wave) * ry, vx: vx / long, vy: vy / long, high: high + Math.sin(a * 5) * .25 };
}
/** Ground that is free for things to lie on. */
export const isClear = (x, y) => canDive(x, y) && !vents.some(vent => Math.hypot(vent.x - x, vent.y - y) < 70);
