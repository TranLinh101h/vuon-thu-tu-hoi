import { inSea, regionAt, regions, woods } from './world.mjs';
import { beastAt, beasts, herd } from './wild.mjs';

export const bowPrice = 25;
export const arrowPrice = 1;
export const arrowPack = 5;
export const quiver = 99;
/** Arrows needed for one animal. What its meat sells for stands in farm.mjs. */
export const toughness = { turtle: 1, hedgehog: 1, monkey: 2, deer: 2, boar: 3, buffalo: 5, bear: 6, giraffe: 6, elephant: 8 };
/** A new animal walks out of the forest after this time, the big ones take longer. */
export const backAfter = { turtle: 120000, hedgehog: 120000, monkey: 120000, deer: 120000, boar: 120000, buffalo: 300000, bear: 300000, giraffe: 300000, elephant: 300000 };
export const arrowReach = 400;
export const arrowSpeed = 900;
export const reload = 650;
/** Nobody can shoot an animal that has just been fed. */
export const friendTime = 30000;
/** The last shooter comes first for the meat, after that anybody may take it. */
export const firstRight = 10000;
export const meatStays = 90000;
export const meatReach = 66;
/** Wounds of an animal that got away close after a while. */
export const healAfter = 60000;
export const arrowTime = far => far / arrowSpeed * 1000;
export const canHunt = point => Boolean(regions[regionAt(point)].r) && !inSea(point);
const bodies = { turtle: 26, hedgehog: 24, monkey: 24, deer: 32, boar: 32, buffalo: 44, bear: 42, giraffe: 44, elephant: 54 };

const flee = 1500, dash = 190;
/** Where a frightened animal runs: away from the shooter, but it stays in its own clearing. */
export function escape(index, from, spot, start) {
  const home = regions[herd[index].region], big = beasts[herd[index].kind].big, away = Math.atan2(spot.y - from.y, spot.x - from.x);
  let best = null;
  for (const turn of [0, .5, -.5, 1, -1, 1.5, -1.5, 2.1, -2.1]) {
    const far = dash * flee / 1000 * (big ? .8 : 1), x = spot.x + Math.cos(away + turn) * far, y = spot.y + Math.sin(away + turn) * far, out = Math.max(0, Math.hypot(x - home.x, y - home.y) - home.r + 10);
    if (!best || out < best.out - 1) best = { x, y, out };
  }
  const inside = Math.min(1, (home.r - 10) / (Math.hypot(best.x - home.x, best.y - home.y) || 1));
  const to = { x: Math.round(home.x + (best.x - home.x) * inside), y: Math.round(home.y + (best.y - home.y) * inside) }, end = start + flee;
  // Then it trots back to the path that everybody can work out from the clock.
  let back = end + 1200;
  for (let i = 0; i < 6; i++) { const goal = beastAt(index, back); back = end + Math.max(1200, Math.hypot(goal.x - to.x, goal.y - to.y) / 75 * 1000); }
  return { x: Math.round(spot.x), y: Math.round(spot.y), to, start, end, back };
}
/**
 * An animal as the hunt left it. `state` is what the server keeps for it: { hits, down, back, flee, fed }.
 * Without a state it simply follows its path.
 */
export function beastNow(index, time, state) {
  if (state?.down !== undefined && time >= state.down && time < state.back) return { ...beastAt(index, time), speed: 0, gone: true };
  // Until the arrow lands, the animal still does what it did before.
  const run = time < state?.flee?.start && state.flee.before ? state.flee.before : state?.flee;
  if (!run || time < run.start || time >= run.back) return beastAt(index, time);
  const first = time < run.end, goal = first ? run.to : beastAt(index, run.back), from = first ? run : run.to, t0 = first ? run.start : run.end, t1 = first ? run.end : run.back, t = (time - t0) / (t1 - t0);
  const gap = Math.hypot(goal.x - from.x, goal.y - from.y);
  return { x: from.x + (goal.x - from.x) * t, y: from.y + (goal.y - from.y) * t, vx: (goal.x - from.x) / (gap || 1), vy: (goal.y - from.y) / (gap || 1), speed: gap / (t1 - t0) * 1000, scared: first };
}

/** How far an arrow flies before a tree stops it. */
export function openLane(from, way, reach = arrowReach) {
  let free = reach;
  for (const tree of woods) {
    const dx = tree.x - from.x, dy = tree.y - from.y, along = dx * way.x + dy * way.y;
    if (along > 12 && along < free && Math.abs(dx * way.y - dy * way.x) < 11) free = along - 8;
  }
  return free;
}
/** The first animal in the path of an arrow that leaves at `time`. Returns { index, far } or nothing. */
export function firstHit(from, way, time, states, reach = openLane(from, way)) {
  for (let far = 10; far <= reach; far += 9) {
    const x = from.x + way.x * far, y = from.y + way.y * far, at = time + arrowTime(far);
    for (let index = 0; index < herd.length; index++) {
      const { kind, region } = herd[index], home = regions[region];
      if (Math.abs(home.x - x) > 520 || Math.abs(home.y - y) > 520) continue;
      const spot = beastNow(index, at, states[herd[index].id]);
      if (!spot.gone && Math.hypot(spot.x - x, spot.y - y) < bodies[kind]) return { index, far };
    }
  }
}
/** Helps a thumb: turns the aim onto an animal that is almost in line, ahead of its walk. */
export function steady(from, way, time, states, slack = .16) {
  let best = null;
  for (let index = 0; index < herd.length; index++) {
    const home = regions[herd[index].region];
    if (Math.hypot(home.x - from.x, home.y - from.y) > 760) continue;
    let spot = beastNow(index, time, states[herd[index].id]);
    if (spot.gone) continue;
    for (let i = 0; i < 3; i++) spot = beastNow(index, time + arrowTime(Math.hypot(spot.x - from.x, spot.y - from.y)), states[herd[index].id]);
    const dx = spot.x - from.x, dy = spot.y - from.y, far = Math.hypot(dx, dy);
    if (far > arrowReach || far < 1) continue;
    const off = Math.abs(Math.atan2(way.x * dy - way.y * dx, way.x * dx + way.y * dy));
    if (off < Math.max(slack, 40 / far) && (!best || off < best.off)) best = { off, x: dx / far, y: dy / far };
  }
  return best ? { x: best.x, y: best.y } : way;
}
