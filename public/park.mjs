import { onTrack, paces, seeded, track, trackPoint } from './world.mjs';

/** Tickets and prizes in xu. The server alone counts the points and pays. */
export const tickets = { coaster: 2, archery: 2, race: 0, wheel: 1, karts: 2, toss: 2 };
export const rideSeats = 6;
/** How long a train or a wheel waits for friends after the first guest got in. */
export const boarding = 9000;

/* ---------- Roller coaster ---------- */

const loop = { x: 2590, r: 1.75, low: .9, from: -212, to: -160 };
const plan = [
  // x, y on the land, height in scene units
  [2650, 70, .9], [2790, 70, .9], [2930, 66, 1], [3030, 34, 1.5], [3060, -60, 2.6], [3025, -160, 3.9], [2930, -212, 5.2], [2830, -216, 6.3], [2760, -216, 5.9], [2700, -214, 3.2], [2650, -213, 1.25],
  ...Array.from({ length: 13 }, (_, i) => { const a = i / 12 * Math.PI * 2; return [loop.x - Math.sin(a) * loop.r * 40, loop.from + (loop.to - loop.from) * i / 12, loop.low + loop.r - Math.cos(a) * loop.r, [Math.sin(a), Math.cos(a), 0]]; }),
  [2510, -158, 1], [2430, -146, 1.7], [2384, -100, 2.7], [2400, -46, 2.5], [2470, -34, 1.2], [2560, -44, 2.7], [2650, -52, 1.2], [2750, -56, 2.9], [2850, -60, 1.2], [2930, -58, 1.7], [2972, -24, 2.1], [2930, 8, 1.6],
  [2830, 10, 1.1], [2720, 6, 2], [2610, 8, 1.1], [2500, 14, 1.7], [2420, 24, 1.8], [2392, 50, 1.4], [2440, 72, 1.1], [2540, 71, .9],
];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = v => { const long = Math.hypot(...v) || 1; return v.map(value => value / long); };
let rails;
/** The track as evenly spaced samples: place, direction and the side that points up, all in scene axes (x, height, z). */
function layRails() {
  if (rails) return rails;
  const points = plan.map(([x, y, h, up]) => ({ p: [x / 40, h, y / 40], up: up ?? [0, 1, 0] })), n = points.length, fine = [];
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map(k => points[(i + k + n) % n]);
    for (let k = 0; k < 40; k++) {
      const t = k / 40, t2 = t * t, t3 = t2 * t;
      fine.push({ p: b.p.map((_, axis) => .5 * (2 * b.p[axis] + (c.p[axis] - a.p[axis]) * t + (2 * a.p[axis] - 5 * b.p[axis] + 4 * c.p[axis] - d.p[axis]) * t2 + (3 * b.p[axis] - a.p[axis] - 3 * c.p[axis] + d.p[axis]) * t3)),
        up: b.up.map((value, axis) => value + (c.up[axis] - value) * t) });
    }
  }
  let length = 0;
  fine.forEach((spot, i) => { spot.s = length; const next = fine[(i + 1) % fine.length]; length += Math.hypot(...next.p.map((value, axis) => value - spot.p[axis])); });
  const count = 1200, samples = [];
  for (let i = 0, k = 0; i < count; i++) {
    const s = i / count * length;
    while (k < fine.length - 1 && fine[k + 1].s <= s) k++;
    const from = fine[k], to = fine[(k + 1) % fine.length], t = (s - from.s) / ((k + 1 < fine.length ? to.s : length) - from.s);
    samples.push({ p: from.p.map((value, axis) => value + (to.p[axis] - value) * t), up: from.up.map((value, axis) => value + (to.up[axis] - value) * t) });
  }
  const at = i => samples[(i + count) % count];
  samples.forEach((spot, i) => { spot.t = unit(at(i + 2).p.map((value, axis) => value - at(i - 2).p[axis])); });
  // Curves lean inwards, as on real rails.
  const lean = samples.map((spot, i) => { const turn = at(i + 14).t.map((value, axis) => value - at(i - 14).t[axis]); return [turn[0], 0, turn[2]]; });
  samples.forEach((spot, i) => {
    const level = Math.max(0, spot.up[1]), wish = spot.up.map((value, axis) => value + lean[i][axis] * .75 * level), side = unit(cross(spot.t, wish));
    spot.u = cross(side, spot.t);
  });
  // Speed comes from the height that was lost, slowly up the first hill and with brakes in the station.
  const top = samples.reduce((best, { p }, i) => p[1] > samples[best].p[1] ? i : best, 0), high = samples[top].p[1], times = [0], step = length / count;
  for (let i = 0; i < count; i++) {
    const s = i * step, left = length - s;
    let v = i < top ? 2.1 : Math.max(2.4, Math.sqrt(3.2 + 2 * 3.3 * Math.max(0, high - samples[i].p[1] - (i - top) / count * .8)));
    v = Math.min(v, .35 + Math.sqrt(2 * 1.1 * s), .3 + Math.sqrt(2 * 1.7 * left));
    times.push(times[i] + step / v);
  }
  return rails = { length, count, samples, times, duration: times[count] * 1000 };
}
export const coasterTime = () => layRails().duration;
export const coasterRails = () => layRails();
/** Distance covered `ms` after the start. */
export function coasterRun(ms) {
  const { times, count, length } = layRails(), t = ms / 1000;
  if (t <= 0) return 0;
  if (t >= times[count]) return length;
  let low = 0, high = count;
  while (high - low > 1) { const middle = low + high >> 1; if (times[middle] <= t) low = middle; else high = middle; }
  return (low + (t - times[low]) / (times[high] - times[low])) / count * length;
}
/** Place on the rails at a distance from the station. */
export function coasterAt(s) {
  const { length, count, samples } = layRails(), exact = (s % length + length) % length / length * count, i = Math.floor(exact), t = exact - i, a = samples[i % count], b = samples[(i + 1) % count];
  const mix = key => a[key].map((value, axis) => value + (b[key][axis] - value) * t);
  return { p: mix('p'), t: unit(mix('t')), u: unit(mix('u')) };
}
/** Six seats in three cars of two. */
export const carGap = 1.28;
export const seatPlace = index => ({ car: Math.floor(index / 2), side: index % 2 ? -1 : 1 });

/* ---------- Archery ---------- */

export const lanes = Array.from({ length: 6 }, (_, i) => ({ x: 2424 + i * 38.5, y: 622, targetY: 335 }));
export const arrowsPerRound = 5;
const reachOf = [.65, .8, .95, 1.1, 1.25];
/** wind: −1 … 1. The later arrows fly farther, so the wind moves them more. Distances are in radii of the target. */
export const drift = (wind, arrow) => wind * .95 * reachOf[arrow];
export const ringPoints = (x, y) => Math.max(0, 10 - Math.floor(Math.hypot(x, y) * 10));
/** Prize for a round of five arrows. */
export const archeryPrize = score => score >= 45 ? 8 : score >= 39 ? 5 : score >= 32 ? 3 : score >= 24 ? 2 : score >= 14 ? 1 : 0;

/* ---------- Bicycle race ---------- */

export const laps = 2;
export const sectors = 8;
export const racePrize = 5;
/** First prize is paid once in this time, so that two friends cannot ride in circles for coins. */
export const racePrizeWait = 5 * 60000;
const onLane = (turn, off) => { const at = trackPoint(turn), next = trackPoint(turn + .01), long = Math.hypot(next.x - at.x, next.y - at.y); return { x: at.x + (next.y - at.y) / long * off, y: at.y - (next.x - at.x) / long * off }; };
/** Lightning bolts that speed a bicycle up, and puddles of mud that slow it down. */
export const bolts = [[.7, 20], [1.45, -22], [2.35, 16], [3.2, -18], [4.0, 22], [4.85, -14], [5.6, 18]].map(([turn, off]) => onLane(turn, off));
export const mud = [[1.05, -6], [1.95, 18], [2.8, -20], [3.65, 6], [4.45, -20], [5.25, 12]].map(([turn, off]) => ({ ...onLane(turn, off), r: 25 }));
export const boltTime = 1700;
export const boltWait = 4500;
export const grid = Array.from({ length: 6 }, (_, i) => onLane(-.05 - Math.floor(i / 2) * .075, i % 2 ? -17 : 17));
/** Speed of a racing bicycle compared with an ordinary one. */
export function racePace(point, boosted) {
  if (mud.some(({ x, y, r }) => Math.hypot(x - point.x, y - point.y) < r)) return .5;
  return (onTrack(point).off > track.half + 8 ? .6 : 1) * (boosted ? 1.42 : 1);
}
export const raceSpeed = paces.bike;
export const sectorOf = point => Math.floor(onTrack(point).turn / (Math.PI * 2) * sectors) % sectors;
