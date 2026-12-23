import { radius, seeded } from './ground.mjs';

/**
 * The mountain. It lies far north of the land. Walking north there means walking up: flat terraces take turns with
 * steep slopes, and `fold` turns a place on this unrolled map into a real one with a height.
 */
export const isPeak = ({ y }) => y < -5000;
const unit = 40;

/** From the camp to the top. `from` and `to`: south and north edge. A slope climbs `up` units over `back` units of ground. */
const camp = { from: -5250, to: -5860, left: -650, right: 1550 }, spring = { from: -6150, to: -6620, left: -560, right: 1470 },
  cave = { from: -6950, to: -7430, left: -460, right: 1390 }, summit = { from: -7800, to: -8210, left: 60, right: 1000 };
export const terraces = { camp, spring, cave, summit };
export const slopes = [
  { from: camp.to, to: spring.from, up: 7.2, back: 4.6, wall: [250, 950], trail: [[-20, -5840], [-520, -5955], [-20, -6055], [-510, -6170]], rows: 5, step: 92, ledges: [[560, -6010]] },
  { from: spring.to, to: cave.from, up: 8.2, back: 5.2, wall: [-260, 440], trail: [[750, -6600], [1240, -6735], [750, -6845], [1230, -6970]], rows: 6, step: 104, ledges: [[-90, -6740], [270, -6850]] },
  { from: cave.to, to: summit.from, up: 9.2, back: 5.8, wall: [380, 900], trail: [[-280, -7410], [230, -7560], [-280, -7690], [240, -7820]], rows: 6, step: 118, ledges: [[540, -7560], [770, -7690]] },
];
/** Every strip of the mountain with its height and depth in the world, south to north. */
const strips = [];
{
  let high = 0, deep = 0;
  for (const [i, terrace] of Object.values(terraces).entries()) {
    strips.push({ ...terrace, high, deep, up: 0, back: (terrace.from - terrace.to) / unit });
    deep += (terrace.from - terrace.to) / unit;
    const slope = slopes[i];
    if (!slope) break;
    strips.push({ ...slope, high, deep, slope });
    high += slope.up; deep += slope.back;
  }
}
export const levels = strips;
const stripAt = y => strips.find(({ to }) => y >= to) ?? strips.at(-1);
/** South edge of the camp in the coordinates of the 3D world. */
const start = (camp.from - 280) / unit;

export const laneHalf = 27, ledge = { wide: 74, half: 26 }, holdReach = 31;
const lanes = slopes.map(({ trail }) => trail.slice(1).map((to, i) => ({ from: trail[i], to, tilt: (to[1] - trail[i][1]) / (to[0] - trail[i][0]) })));
/** The piece of the trail under a point of a slope: its middle there, and how far away that is. Where two pieces meet, the lower one only counts for people on the way down. */
function laneAt({ slope }, x, y, down = false) {
  let best = null;
  for (const lane of lanes[slopes.indexOf(slope)]) {
    const left = Math.min(lane.from[0], lane.to[0]), right = Math.max(lane.from[0], lane.to[0]);
    if (x < left - laneHalf || x > right + laneHalf) continue;
    const middle = lane.from[1] + (Math.max(left, Math.min(right, x)) - lane.from[0]) * lane.tilt, off = Math.abs(y - middle);
    if (off > laneHalf || best && (down ? middle < best.middle : middle > best.middle) && Math.abs(best.middle - middle) < laneHalf * 2) continue;
    if (!best || off < best.off || Math.abs(best.middle - middle) < laneHalf * 2) best = { lane, middle, off };
  }
  return best;
}
const ledgeAt = ({ slope }, x, y) => slope.ledges.find(([lx, ly]) => Math.abs(x - lx) < ledge.wide && Math.abs(y - ly) < ledge.half);

/** Hand holds on the walls, the same for everybody. */
export const holds = slopes.map(({ from, to, wall, rows, step, ledges }, index) => {
  const next = seeded(5150 + index), list = [], high = (from - to) / rows;
  for (let row = 0; row < rows; row++) for (let x = wall[0] + 30 + row % 2 * step / 2; x < wall[1] - 20; x += step) {
    const hold = { x: Math.round(x + (next() - .5) * 34), y: Math.round(from - (row + .5) * high + (next() - .5) * 14), size: .8 + next() * .5, turn: next() * 6.28 };
    if (!ledges.some(([lx, ly]) => Math.abs(hold.x - lx) < ledge.wide && Math.abs(hold.y - ly) < ledge.half)) list.push(hold);
  }
  return list;
});
/** What is under a point: 'flat', 'trail', 'ledge', 'hold' or 'rock'. */
export function surfaceAt({ x, y }) {
  const strip = stripAt(y);
  if (!strip.slope) return 'flat';
  if (x >= strip.wall[0] && x <= strip.wall[1]) {
    if (ledgeAt(strip, x, y)) return 'ledge';
    return holds[slopes.indexOf(strip.slope)].some(hold => Math.hypot(hold.x - x, hold.y - y) < holdReach) ? 'hold' : 'rock';
  }
  return 'trail';
}
export const onWall = point => { const strip = stripAt(point.y); return Boolean(strip.slope) && point.x >= strip.wall[0] && point.x <= strip.wall[1]; };

const smooth = t => { const k = Math.max(0, Math.min(1, t)); return k * k * (3 - 2 * k); };
/** Height `h` and ground position `z` of a place, both in units of the 3D world. */
export function fold(x, y) {
  const strip = stripAt(y), part = at => (strip.from - at) / (strip.from - strip.to);
  const place = (at, out) => ({ h: strip.high + strip.up * Math.max(0, Math.min(1, part(at))), z: start - strip.deep - strip.back * part(at) + out });
  if (!strip.slope) return place(y, 0);
  // Trails and ledges stick out of the slope and are level across.
  const step = x >= strip.wall[0] && x <= strip.wall[1] ? ledgeAt(strip, x, y)?.[1] : laneAt(strip, x, y)?.middle;
  if (step === undefined) return place(y, 0);
  const middle = Math.max(strip.to, Math.min(strip.from, step)), out = smooth(Math.min(strip.from - middle, middle - strip.to) / 45);
  const spot = place(middle, .52 * out);
  spot.z += (y - middle) / unit * (out * .9 + (1 - out) * .3);
  return spot;
}
/** The bare slope or terrace at this row, without trails and ledges. */
export function sheet(y) {
  const strip = stripAt(y), share = (strip.from - y) / (strip.from - strip.to);
  return { h: strip.high + strip.up * Math.max(0, Math.min(1, share)), z: start - strip.deep - strip.back * share };
}
/** The place on the unrolled map that a line of sight meets first. from and to: { y, z } on the line, y is the height. */
export function unfold(eye, way) {
  let best = null;
  for (const { from, to, high, deep, up, back } of strips) {
    // Every strip is a flat sheet: height = high + up * s, ground = start - deep - back * s with s from 0 to 1.
    const a = way.y * back + way.z * up;
    if (Math.abs(a) < 1e-6) continue;
    const t = ((high - eye.y) * back + (start - deep - eye.z) * up) / a;
    if (t <= 0 || best && t >= best.t) continue;
    const s = back > .01 ? (start - deep - eye.z - way.z * t) / back : (eye.y + way.y * t - high) / up;
    if (s < 0 || s > 1) continue;
    best = { t, y: from + (to - from) * s };
  }
  return best;
}

/** Warm water between the snow: it gives back all strength and keeps the paws warm for a while. */
export const pool = { x: 610, y: -6405, rx: 128, ry: 74 };
export const inPool = ({ x, y }) => ((x - pool.x) / pool.rx) ** 2 + ((y - pool.y) / pool.ry) ** 2 < 1;
export const warmTime = 180000;
/** Places people come to. */
export const stall = { x: 830, y: -5470, wall: [760, -5590, 900, -5520] };
export const exit = { x: 450, y: -5285 };
export const arrival = { x: 450, y: -5370 };
export const fire = { x: 330, y: -5560, r: 24 };
export const flag = { x: 530, y: -8040 };
export const scope = { x: 800, y: -8010 };
export const launch = { x: 230, y: -7900 };
export const sledge = { x: 930, y: -7900 };
/** The mountain gate on the land, behind the pine forest. */
export const gate = { x: 540, y: -725 };
export const near = (point, spot, reach = 85) => Math.hypot(point.x - spot.x, point.y - spot.y) <= reach;

/** The crystal grotto at the back of the third terrace. */
export const grotto = { x: 1010, y: -7340, r: 150 };
const tents = [{ x: 60, y: -5650, r: 62 }, { x: 640, y: -5700, r: 56 }];
export { tents };

export function canHike(x, y) {
  if (y > camp.from - radius || y < summit.to + radius) return false;
  const strip = stripAt(y);
  if (strip.slope) {
    if (x >= strip.wall[0] + 4 && x <= strip.wall[1] - 4) return true;
    return Boolean(laneAt(strip, x, y));
  }
  if (x < strip.left + radius || x > strip.right - radius) return false;
  if (y > stall.wall[1] - radius && y < stall.wall[3] + radius && x > stall.wall[0] - radius && x < stall.wall[2] + radius) return false;
  return !solid.some(rock => Math.hypot(rock.x - x, rock.y - y) < rock.r + radius);
}
/** Flat, dry ground where something can lie. */
export const isOpen = (x, y) => canHike(x, y) && surfaceAt({ x, y }) === 'flat' && !inPool({ x, y }) && !onRun(x, y, 58);

/**
 * Trails wind up the slopes. Pushing the stick straight up or down follows the bends, pushing it sideways follows the tilt.
 * Returns the direction to walk in.
 */
export function guide(point, x, y) {
  const strip = stripAt(point.y);
  if (!strip.slope || point.x >= strip.wall[0] && point.x <= strip.wall[1] || !x && !y) return { x, y };
  const found = laneAt(strip, point.x, point.y, y > 0);
  if (!found) return { x, y };
  const { lane: { tilt, from, to }, middle } = found, centre = (middle - point.y) / 60;
  if (Math.abs(x) < Math.abs(y) * .35) {
    const long = Math.hypot(1, tilt), way = Math.sign(to[0] - from[0]) * (y < 0 ? 1 : -1), power = Math.min(1, Math.hypot(x, y)) / long;
    // At the end of a piece the next one takes over.
    return { x: way * power, y: way * power * tilt + centre * power };
  }
  return { x, y: Math.abs(y) < Math.abs(x) * .35 ? x * tilt + centre * Math.abs(x) : y };
}

/** Strength of the arms, from 1 to 0. Rates are per second; the rock itself tires quickly, holds hardly. */
const tiring = { rock: .4, hold: .05, ledge: -.38, trail: -.6, flat: -.6 };
export const climbPace = .43, ropePace = 1.8, ropeReach = 32, ropeTime = 90000;
/** help: { rope, shoes, warm } */
export function gripRate(point, { rope = false, shoes = false, warm = false } = {}) {
  const rate = inPool(point) ? -1 : tiring[surfaceAt(point)];
  return rate < 0 ? rate : rope ? 0 : rate * (shoes ? .6 : 1) * (warm ? .75 : 1);
}
/** grip: { left, at, rate } as the server sent it. */
export const gripLeft = (grip, now) => Math.max(0, Math.min(1, grip.left - grip.rate * (now - grip.at) / 1000));
/** Where someone who loses the hold lands: the next ledge or terrace below. */
export function landing({ x, y }) {
  const strip = stripAt(y), below = strip.slope.ledges.filter(([lx, ly]) => ly > y + ledge.half && Math.abs(lx - x) < ledge.wide).sort((a, b) => a[1] - b[1])[0];
  return below ? { x, y: below[1] } : { x, y: strip.from + 34 };
}
/** The slope whose upper edge is right in front of someone, for letting down a rope. */
export const ropeSlope = ({ x, y }) => slopes.findIndex(({ to, wall }) => y < to && y > to - 95 && x > wall[0] + 20 && x < wall[1] - 20);
export const onRope = (ropes, point) => { const strip = stripAt(point.y); return Boolean(strip.slope) && ropes.some(rope => slopes[rope.slope] === strip.slope && Math.abs(rope.x - point.x) < ropeReach); };
export const ropePrice = 30, shoePrice = 20;
/** Name of the terrace a point belongs to. Slopes count as part of the terrace below. */
export const terraceAt = y => Object.keys(terraces).find((_, i) => y > (Object.values(terraces)[i + 1]?.from ?? -Infinity));
export const metres = point => Math.round(820 + fold(point.x, point.y).h * 26);

/** The animals of the mountain follow the clock like all others. They become friends with someone who brings a treat. */
export const highlanders = {
  goat: { label: 'Dê núi', icon: '🐐', region: 'spring', x: 120, y: -6400, rx: 300, ry: 90, beat: 68000, gift: 8, reach: 85, treat: 'cà rốt, khoai lang' },
  leopard: { label: 'Báo tuyết', icon: '🐆', region: 'cave', x: 560, y: -7190, rx: 300, ry: 110, beat: 82000, gift: 12, reach: 95, treat: 'cá hoặc thịt' },
};
/** What somebody carries that this animal likes: { good } from the basket, { fish } from the bucket, or nothing. */
export function treatFor(id, { goods, bucket }) {
  const good = Object.keys(goods).find(item => goods[item] > 0 && (id === 'goat' ? ['carrot', 'sweetpotato'].includes(item) : item.startsWith('meat-')));
  if (good) return { good };
  const fish = id === 'leopard' ? bucket.findIndex(({ category }) => category === 'fish') : -1;
  return fish < 0 ? null : { fish };
}
export function highlanderAt(id, time) {
  const { x, y, rx, ry, beat } = highlanders[id], a = time / beat * Math.PI * 2;
  // They stop now and then to look around.
  const walk = a + Math.sin(a * 4) * .2, still = 1 + Math.cos(a * 4) * .8;
  const vx = -Math.sin(walk) * rx, vy = Math.cos(walk) * ry, long = Math.hypot(vx, vy) || 1;
  return { x: x + Math.cos(walk) * rx, y: y + Math.sin(walk) * ry, vx: vx / long, vy: vy / long, speed: still < .45 ? 0 : still };
}

/** Ways down that follow the clock. `at`: how far along, from 0 to 1. */
const run = [[930, -7930], [1010, -7850], [1075, -7740], [1010, -7600], [1130, -7470], [1270, -7330], [1330, -7180], [1270, -7030], [1330, -6900], [1400, -6760], [1340, -6640], [1290, -6500], [1390, -6350], [1420, -6200], [1340, -6060], [1420, -5930], [1370, -5800], [1240, -5690], [1090, -5600], [960, -5450]];
const sledLine = (() => {
  const points = [], pick = i => run[Math.max(0, Math.min(run.length - 1, i))];
  for (let i = 0; i < run.length - 1; i++) for (let k = 0; k < 10; k++) {
    const t = k / 10, [a, b, c, d] = [pick(i - 1), pick(i), pick(i + 1), pick(i + 2)];
    points.push([0, 1].map(n => .5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t ** 3)));
  }
  points.push(run.at(-1));
  const far = [0];
  for (let i = 1; i < points.length; i++) far.push(far[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  return { points, far, long: far.at(-1) };
})();
export const sledPath = sledLine.points;
const onRun = (x, y, room) => sledPath.some(([sx, sy], i) => i % 3 === 0 && Math.abs(sy - y) < room && Math.hypot(sx - x, sy - y) < room);
const glideTurn = .42, glideOver = { x: 540, y: -430 }, touchdown = { x: 440, y: 350 };
export const rides = {
  sled: { label: 'Trượt tuyết', icon: '🛷', lasts: 10500 },
  glide: { label: 'Dù lượn', icon: '🪂', lasts: 12500 },
};
/** Position of a rider: { x, y, vx, vy, high } where `high` is the height above the ground, or above the sea for a glider over the mountain (`free`). */
export function rideAt({ kind, at }, time) {
  const t = Math.max(0, Math.min(1, (time - at) / rides[kind].lasts));
  if (kind === 'sled') {
    // Slowly over the edge, then faster and faster, and a soft end.
    const go = (t < .85 ? t * t * .55 + t * .62 : .85 * .85 * .55 + .85 * .62 + (1 - ((1 - t) / .15) ** 2) * .0756), share = Math.min(1, go), far = share * sledLine.long;
    let i = 1;
    while (i < sledLine.far.length - 1 && sledLine.far[i] < far) i++;
    const [ax, ay] = sledLine.points[i - 1], [bx, by] = sledLine.points[i], k = Math.max(0, Math.min(1, (far - sledLine.far[i - 1]) / (sledLine.far[i] - sledLine.far[i - 1]))), long = Math.hypot(bx - ax, by - ay) || 1;
    return { x: ax + (bx - ax) * k, y: ay + (by - ay) * k, vx: (bx - ax) / long, vy: (by - ay) / long, high: 0, done: t >= 1 };
  }
  if (t < glideTurn) {
    const k = t / glideTurn, top = fold(launch.x, launch.y).h;
    return { x: launch.x + Math.sin(k * 3) * 160, y: launch.y + 1250 * k * (.35 + k * .65), vx: .5 * Math.cos(k * 3), vy: .87, high: top + Math.sin(Math.min(1, k * 5) * Math.PI / 2) * 1.1 - k * k * 2.2, free: true, done: false };
  }
  const k = (t - glideTurn) / (1 - glideTurn), ease = k * (1.25 - .25 * k), sway = Math.sin(k * Math.PI * 2) * 130;
  return { x: glideOver.x + (touchdown.x - glideOver.x) * ease + sway, y: glideOver.y + (touchdown.y - glideOver.y) * ease, vx: Math.cos(k * Math.PI * 2) * .5, vy: .87, high: 6.4 * (1 - k ** 2.4), done: t >= 1 };
}

/** Rocks and snowy firs: solid. They stay away from paths, walls and everything people use. */
export const crags = (() => {
  const loops = Object.keys(highlanders).flatMap(id => Array.from({ length: 40 }, (_, i) => highlanderAt(id, highlanders[id].beat * i / 40)));
  const next = seeded(8848), list = [], spots = [arrival, exit, stall, flag, scope, launch, sledge, grotto, pool, { x: 830, y: -5555 }];
  for (const [name, { from, to, left, right }] of Object.entries(terraces)) {
    for (let tries = 0, made = 0; made < { camp: 26, spring: 20, cave: 15, summit: 5 }[name] && tries < 700; tries++) {
      const x = Math.round(left + 30 + next() * (right - left - 60)), y = Math.round(from - 40 - next() * (from - to - 80)), size = .75 + next() * .65, turn = next() * 6.28, tree = name !== 'summit' && next() < .62, r = Math.round((tree ? 17 : 26) * size);
      if (spots.some(spot => Math.hypot(spot.x - x, spot.y - y) < r + (spot.rx ?? spot.r ?? 78) + 26) || [...tents, fire].some(spot => Math.hypot(spot.x - x, spot.y - y) < spot.r + r + 40)) continue;
      // The feet and heads of walls and trails stay open, and so does the sled run in the east.
      const open = slopes.some(({ from, to, wall, trail }) => (Math.abs(y - from) < 95 || Math.abs(y - to) < 95) && (x > wall[0] - 30 && x < wall[1] + 30 || trail.some(([tx]) => Math.abs(tx - x) < 95)));
      if (open || onRun(x, y, r + 46) || loops.some(spot => Math.hypot(spot.x - x, spot.y - y) < r + 40) || list.some(other => Math.hypot(other.x - x, other.y - y) < other.r + r + 42)) continue;
      list.push({ x, y, r, size, turn, tree, terrace: name });
      made++;
    }
  }
  return list;
})();
const solid = [...crags, ...tents, fire, { x: flag.x, y: flag.y - 46, r: 16 }, { x: scope.x, y: scope.y - 40, r: 14 },
  // The back of the grotto.
  ...Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1.06 + i / 6 * .88); return { x: grotto.x + Math.cos(a) * grotto.r, y: grotto.y + Math.sin(a) * grotto.r * .62, r: 24 }; })];

