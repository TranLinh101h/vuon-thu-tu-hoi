import { finds } from './farm.mjs';
import { inCourt } from './beach.mjs';
import { isClear } from './deep.mjs';
import { isOpen } from './peak.mjs';
import { canMove, inSea, pier, regionAt, regions, seeded } from './world.mjs';

/** `big` animals tower over the pets. `likes` is the food that earns a gift. */
export const beasts = {
  deer: { label: 'Nai', icon: '🦌', region: 'pine', likes: 'carrot', pace: 62, count: 3, tall: 2.3 },
  bear: { label: 'Gấu nâu', icon: '🐻', region: 'pine', likes: 'berry', pace: 40, count: 1, tall: 2.5, big: true },
  monkey: { label: 'Khỉ', icon: '🐒', region: 'bamboo', likes: 'corn', pace: 75, count: 3, tall: 1.5 },
  buffalo: { label: 'Trâu', icon: '🐃', region: 'bamboo', likes: 'melon', pace: 36, count: 2, tall: 2.1, big: true },
  elephant: { label: 'Voi', icon: '🐘', region: 'savanna', likes: 'melon', pace: 40, count: 2, tall: 3.4, big: true },
  giraffe: { label: 'Hươu cao cổ', icon: '🦒', region: 'savanna', likes: 'sunflower', pace: 46, count: 2, tall: 4.4, big: true },
  turtle: { label: 'Rùa', icon: '🐢', region: 'mushroom', likes: 'tomato', pace: 18, count: 2, tall: .9 },
  hedgehog: { label: 'Nhím', icon: '🦔', region: 'mushroom', likes: 'berry', pace: 42, count: 3, tall: .8 },
  boar: { label: 'Heo rừng', icon: '🐗', region: 'maple', likes: 'pumpkin', pace: 58, count: 3, tall: 1.3 },
};
export const herd = Object.entries(beasts).flatMap(([kind, { region, count }]) =>
  Array.from({ length: count }, (_, index) => ({ id: kind + '-' + index, kind, region })));
export const petReach = 105;

const leg = 9000;
const roll = (index, turn, salt) => seeded(index * 7919 + turn * 104729 + salt * 31)();
function stop(index, turn) {
  const { region, kind } = herd[index], home = regions[region];
  const angle = roll(index, turn, 1) * Math.PI * 2, far = Math.sqrt(roll(index, turn, 2)) * (home.r - (beasts[kind].big ? 55 : 20));
  return { x: home.x + Math.cos(angle) * far, y: home.y + Math.sin(angle) * far };
}
/** Wild animals follow a path that depends only on the clock, so everybody sees them in the same place. */
export function beastAt(index, time) {
  const shifted = time + index * 2371, turn = Math.floor(shifted / leg), into = shifted - turn * leg;
  const from = stop(index, turn), to = stop(index, turn + 1), gap = Math.hypot(to.x - from.x, to.y - from.y);
  const pace = beasts[herd[index].kind].pace, needed = Math.min(leg * .8, gap / pace * 1000);
  const t = Math.min(1, into / needed), walking = t < 1;
  return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t, vx: (to.x - from.x) / (gap || 1), vy: (to.y - from.y) / (gap || 1),
    speed: walking ? gap / needed * 1000 : 0 };
}

const wait = 150000;
/** Eight spots spread over a zone away from the land. They have random numbers of their own, so older spots never move. */
function scatter(kind, region) {
  const next = seeded(4712 + region.length * 97 + region.charCodeAt(0)), home = regions[region], list = [];
  for (let tries = 0; list.length < 8 && tries < 600; tries++) {
    const x = Math.round(home.x + (next() - .5) * 1300), y = Math.round(home.y + (next() - .5) * 760);
    if (!canMove(x, y) || regionAt({ x, y }) !== region || !(home.zone === 'deep' ? isClear : isOpen)(x, y) || list.some(spot => Math.hypot(spot.x - x, spot.y - y) < 150)) continue;
    list.push({ x, y, kind, region });
  }
  return list;
}
/** Fixed spots where something grows back every few minutes. */
export const findSpots = (() => {
  const next = seeded(4711), list = [];
  for (const [kind, { region }] of Object.entries(finds)) {
    if (!region) continue;
    const home = regions[region];
    if (home.zone) { list.push(...scatter(kind, region)); continue; }
    for (let tries = 0, made = 0; made < (region === 'beach' ? 5 : 9) && tries < 400; tries++) {
      const angle = next() * Math.PI * 2, far = 60 + next() * 400;
      const x = Math.round(home.x + Math.cos(angle) * far), y = Math.round(home.y + Math.sin(angle) * far);
      if (region === 'beach' && (y < 1450 || inSea({ x, y }) || inCourt({ x, y }, 20) || Math.abs(x - pier.x) < 50)) continue;
      if (!canMove(x, y) || list.some(spot => Math.hypot(spot.x - x, spot.y - y) < 70)) continue;
      list.push({ x, y, kind, region });
      made++;
    }
  }
  return list;
})();
/** What lies on a spot now. `cycle` changes each time it grows back. */
export function findAt(index, time) {
  // Finds of the sea and the mountain are worth more and take longer.
  const cycle = Math.floor((time + index * 13007) / (regions[findSpots[index].region].zone ? wait * 2.4 : wait));
  return { cycle, kind: seeded(index * 599 + cycle * 8191)() < .09 ? 'crystal' : findSpots[index].kind };
}
export const findReach = 62;
