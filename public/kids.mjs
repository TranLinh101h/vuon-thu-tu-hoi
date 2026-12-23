import { below } from './deep.mjs';
import { arrival, gate, inPool, isPeak, slopes, surfaceAt } from './peak.mjs';
import { straighten, walkRoute } from './route.mjs';
import { bedOf, canFish, canMove, effort, fields, inSea, loveHouse, nearestPond, pier, regions, seeded, shoreline, zoneOf } from './world.mjs';

/**
 * Children never grow up. They go out to play as soon as they are born and stay outside.
 * Where a child is follows from its birthday and the clock alone, so server and players agree without sending anything.
 */
export const mostKids = 10;
export const kidNames = ['Bắp', 'Kẹo', 'Mít', 'Na', 'Bơ', 'Mochi', 'Sữa', 'Cốm', 'Đậu', 'Bột', 'Mận', 'Chuối', 'Tép', 'Nấm', 'Bống', 'Khoai', 'Gạo', 'Xoài', 'Bim', 'Su', 'Kem', 'Thóc', 'Mây', 'Dừa', 'Ổi', 'Tôm', 'Sóc', 'Bánh Bao', 'Chè', 'Pudding'];
/** One outing. Then it is off to the next place. */
export const outing = 300000;
const runPace = 118, playPace = 62, bye = 3600;

const gap = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const hash = text => { let h = 2166136261; for (const letter of text) h = Math.imul(h ^ letter.codePointAt(0), 16777619) >>> 0; return h; };
const dive = { x: pier.x + 170, y: pier.bottom + 90 }, wade = { x: 330, y: shoreline(330) + 62 };

/** near and far: how wide they roam around the middle. acts: what they do when they stop. wear: what they put on there. */
export const haunts = {
  farm: { label: 'Nông trại', icon: '🌱', doing: 'trồng cây', acts: ['pour', 'dig', 'pour'], wear: { hat: 'straw' } },
  pond: { label: 'bờ hồ', icon: '🎣', doing: 'câu cá', at: { x: 345, y: 388 }, near: 20, far: 150, acts: ['fish'], ok: canFish, look: nearestPond, wear: { hat: 'cone' } },
  village: { label: 'Vườn nhà', icon: '🦋', doing: 'đuổi bướm', at: { x: 560, y: 330 }, near: 50, far: 170, acts: ['cheer', 'wave', 'reach'], wear: { hat: 'propeller' } },
  pine: { label: 'Rừng Thông', icon: '🌰', doing: 'nhặt quả thông', near: 60, far: 180, acts: ['dig', 'reach'], wear: { hat: 'explorer' } },
  bamboo: { label: 'Rừng Trúc', icon: '🎍', doing: 'tìm măng', near: 60, far: 180, acts: ['dig', 'cheer'], wear: { hat: 'cone' } },
  mushroom: { label: 'Rừng Nấm', icon: '🍄', doing: 'hái nấm', near: 60, far: 170, acts: ['dig', 'reach'], wear: { hat: 'glowcap' } },
  maple: { label: 'Rừng Phong', icon: '🍁', doing: 'tung lá phong', near: 60, far: 180, acts: ['cheer', 'dig'], wear: { hat: 'beret' } },
  savanna: { label: 'Đồng Voi', icon: '🐘', doing: 'chơi với voi', near: 80, far: 240, acts: ['wave', 'cheer', 'think'], wear: { hat: 'explorer' } },
  park: { label: 'Khu vui chơi', icon: '🎡', doing: 'xem vòng quay', near: 40, far: 150, acts: ['cheer', 'wave', 'think'], wear: { hat: 'party' } },
  beach: { label: 'Bãi biển', icon: '🏖️', doing: 'nghịch cát', at: { x: 860, y: 1560 }, near: 40, far: 150, acts: ['dig', 'cheer', 'dig'], ok: ({ x, y }) => !inSea({ x, y: y + 16 }), wear: { hat: 'straw' } },
  sea: { label: 'biển', icon: '🏊', doing: 'tắm biển', at: wade, near: 40, far: 170, acts: ['swim'], ok: ({ x, y }) => inSea({ x, y: y - 16 }), wear: { back: 'duckring' } },
  reef: { label: 'Rạn san hô', icon: '🤿', doing: 'lặn ngắm cá', near: 60, far: 260, acts: ['dive'], wear: { hat: 'divehelm', back: 'tank' } },
  summit: { label: 'Đỉnh núi', icon: '⛄', doing: 'nghịch tuyết', near: 50, far: 200, acts: ['dig', 'cheer', 'dig'], ok: point => surfaceAt(point) === 'flat', wear: { top: 'puffer' } },
};
export const hauntIds = Object.keys(haunts);
/** The number of places is a prime, so every step from one to the next visits all of them. */
const hauntAt = (kid, turn) => hauntIds[(kid.start + turn * (1 + hash(kid.id) % (hauntIds.length - 1))) % hauntIds.length];
/** A place in the plan of a child: every field of the farm is one of its own. */
const placeKey = (kid, turn) => { if (turn < 0) return 'home'; const id = hauntAt(kid, turn); return id === 'farm' ? 'farm' + (kid.field ?? 0) : id; };

/** A straight walk with elbow room, on one kind of ground. */
function isClear(from, to, room = 13) {
  const long = gap(from, to), steps = Math.ceil(long / 9) || 1, nx = (to.y - from.y) / (long || 1) * room, ny = (from.x - to.x) / (long || 1) * room, ground = effort(from);
  for (let i = 0; i <= steps; i++) {
    const x = from.x + (to.x - from.x) * i / steps, y = from.y + (to.y - from.y) * i / steps;
    if (effort({ x, y }) !== ground || inPool({ x, y })) return false;
    for (const side of [-1, 0, 1]) if (!canMove(x + nx * side, y + ny * side)) return false;
  }
  return true;
}
/** The free spot closest to a wish. */
function settle({ x, y }, ok = () => true) {
  for (let r = 0; r < 260; r += 12) for (let i = 0; i < 12; i++) {
    const spot = { x: x + Math.cos(i / 6 * Math.PI) * r, y: y + Math.sin(i / 6 * Math.PI) * r };
    if (ok(spot) && isClear(spot, { x: spot.x + 1, y: spot.y }, 20)) return spot;
  }
  return { x, y };
}

const places = new Map();
/** { hub, spots }: a middle and a round of spots, each in plain sight of the middle and of the next one. */
export function placeOf(key) {
  if (places.has(key)) return places.get(key);
  let place;
  if (key === 'home') place = { hub: { x: loveHouse.x, y: loveHouse.doorY + 12 }, spots: [] };
  else if (key.startsWith('farm')) {
    const field = Number(key.slice(4)), { x, y } = fields[field];
    // They stand below the bed they look after.
    place = { hub: { x, y: y + 92 }, spots: [0, 1, 2, 5, 4, 3].map(bed => { const at = bedOf(field, bed); return { x: at.x, y: at.y + 30, bed, look: at }; }) };
  } else {
    const { at = regions[key], near, far, ok = () => true, look } = haunts[key], hub = settle(at, ok), next = seeded(hash(key)), spots = [];
    for (let i = 0; i < 9; i++) for (let tries = 0; tries < 32; tries++) {
      const a = (i + next()) / 9 * Math.PI * 2, r = near + next() * (far - near), spot = { x: hub.x + Math.cos(a) * r, y: hub.y + Math.sin(a) * r * .8 };
      if (!ok(spot) || !isClear(hub, spot) || spots.length && !isClear(spots.at(-1), spot)) continue;
      spots.push({ ...spot, look: look?.(spot) });
      break;
    }
    while (spots.length > 1 && !isClear(spots.at(-1), spots[0])) spots.pop();
    place = { hub, spots };
  }
  places.set(key, place);
  return place;
}

/** Ways between the land and the areas away from it. */
const doors = { deep: { inside: below(dive), outside: dive }, peak: { inside: arrival, outside: { x: gate.x, y: gate.y + 48 } } };
function legsBetween(from, to) {
  const a = zoneOf(from), b = zoneOf(to);
  if (a === b) return [[from, to]];
  return [...(a === 'land' ? [] : [[from, doors[a].inside]]), [a === 'land' ? from : doors[a].outside, b === 'land' ? to : doors[b].outside], ...(b === 'land' ? [] : [[doors[b].inside, to]])];
}
/** Up the trails of the mountain, one terrace after the other. */
function climb(to) {
  const stops = [];
  for (const { from, to: top, trail } of slopes) if (to.y < top) stops.push({ x: trail[0][0], y: from + 26 }, ...trail.map(([x, y]) => ({ x, y })), { x: trail.at(-1)[0], y: top - 26 });
  return stops;
}
/** A walk around everything in the way. Straightened piece by piece, which is quick on long ways too. */
function stroll(from, to) {
  const route = walkRoute(from, to, 30, 1.5) ?? [], points = [];
  for (let i = 0; i < route.length; i += 45) points.push(...straighten(points.at(-1) ?? from, route.slice(i, i + 45)));
  return [...points, to];
}
const legs = new Map(), routes = new Map();
/** Points from one spot to another in the same area. The way back is the same way. */
function legBetween(from, to) {
  const name = ({ x, y }) => Math.round(x) + ',' + Math.round(y), key = name(from) + '>' + name(to);
  if (legs.has(key)) return legs.get(key);
  const back = legs.get(name(to) + '>' + name(from)), points = [from];
  if (back) points.splice(0, 1, ...[...back].reverse());
  else {
    const stops = from === doors.peak.inside ? climb(to) : [], on = new Set(slopes.flatMap(({ trail }) => trail.slice(1).map(([x, y]) => x + ',' + y)));
    if (isPeak(from) && !stops.length && to === doors.peak.inside) return legBetween(to, from).toReversed();
    for (const stop of [...stops, to]) points.push(...(on.has(stop.x + ',' + stop.y) ? [stop] : stroll(points.at(-1), stop)));
  }
  legs.set(key, points);
  return points;
}
/** The way from one place to another: points with the distance walked so far. A step without distance leads through a door. */
export function wayBetween(fromKey, toKey) {
  const key = fromKey + '>' + toKey;
  if (routes.has(key)) return routes.get(key);
  const points = [];
  let far = 0;
  for (const [from, to] of legsBetween(placeOf(fromKey).hub, placeOf(toKey).hub)) legBetween(from, to).forEach((point, i) => {
    if (i) far += gap(points.at(-1), point);
    points.push({ x: point.x, y: point.y, far });
  });
  const way = { points, long: far };
  routes.set(key, way);
  return way;
}
/** How long they are on the way. A guess from the distance, so that nobody has to look for the route after they arrived. Trails wind up the mountain. */
const travelTime = (from, to) => Math.max(14000, Math.min(110000, legsBetween(from, to).reduce((sum, [a, b]) => sum + gap(a, b) * (isPeak(a) ? 3.2 : 1.35), 0) / runPace * 1000));

const plans = new WeakMap();
/** What a child does during one outing, step by step: { at, lasts, from, to, act, look, spot, way }. */
function planOf(kid, turn) {
  const known = plans.get(kid);
  if (known?.turn === turn && known.field === kid.field) return known;
  const fromKey = placeKey(kid, turn - 1), toKey = placeKey(kid, turn), haunt = haunts[hauntAt(kid, turn)], { hub, spots } = placeOf(toKey), start = placeOf(fromKey).hub;
  const steps = [], next = seeded(hash(kid.id) % 1e6 + turn * 7919), nudge = { x: (next() - .5) * 18, y: (next() - .5) * 12 };
  let at = 0, here = start;
  const stay = (lasts, act, more) => { steps.push({ at, lasts, from: here, to: here, act, ...more }); at += lasts; };
  const walk = to => { const lasts = gap(here, to) / playPace * 1000; if (lasts) steps.push({ at, lasts, from: here, to }); at += lasts; here = to; };
  // A wave to mum and dad, then off they go.
  if (!turn) stay(bye, 'wave');
  steps.push({ at, lasts: travelTime(start, hub), from: here, to: hub, way: [fromKey, toKey] });
  at += steps.at(-1).lasts; here = hub;
  if (spots.length) for (let i = Math.floor(next() * spots.length), turnTo = next() < .5 ? 1 : spots.length - 1; ; i = (i + turnTo) % spots.length) {
    const spot = { x: spots[i].x + nudge.x, y: spots[i].y + nudge.y }, rest = 4500 + next() * 6500;
    if (at + (gap(here, spot) + gap(spot, hub)) / playPace * 1000 + rest > outing) break;
    walk(spot);
    stay(rest, haunt.acts[Math.floor(next() * haunt.acts.length)], { look: spots[i].look, bed: spots[i].bed });
  }
  walk(hub);
  stay(Math.max(0, outing - at), 'wave');
  const plan = { turn, field: kid.field, haunt, place: toKey, steps, last: 0 };
  plans.set(kid, plan);
  return plan;
}

/** What friends can do with a child they meet. lasts: how long the child is busy with it, busy: how long the grown-up is. hit: when paw or foot meets it. */
export const plays = {
  hug: { label: 'Ôm hôn', icon: '🤗', lasts: 2900, busy: 2700 },
  spank: { label: 'Đánh mông', icon: '✋', lasts: 2500, busy: 1250, hits: [330, 760] },
  kick: { label: 'Đá', icon: '🦶', lasts: 4600, busy: 850, hits: [280] },
};
export const kidReach = 74, kickFar = 250;
const flight = { from: 280, to: 1500, up: 2500 };
/** Where a kicked child comes to rest: away from the foot, but never through anything. It turns aside when something stands in the way. */
export function kickEnd(from, dx, dy) {
  const ground = effort(from), straight = Math.atan2(dy, dx);
  let end = { x: from.x, y: from.y }, best = 0;
  for (const turn of [0, .4, -.4, .8, -.8, 1.2, -1.2]) {
    let far = 0;
    const at = far => ({ x: from.x + Math.cos(straight + turn) * far, y: from.y + Math.sin(straight + turn) * far });
    while (far < kickFar) { const next = at(far + 10); if (!canMove(next.x, next.y) || effort(next) !== ground || isPeak(from) && surfaceAt(next) !== 'flat') break; far += 10; }
    if (far > best + 40) { best = far; end = at(far); }
    if (best >= kickFar * .7) break;
  }
  return end;
}

/** play: { kind, at, by, x, y, dx, dy (from the grown-up to the child), tx, ty (where a kick ends) } */
function playing({ kind, at, by, x, y, dx, dy, tx = x, ty = y }, time) {
  const t = time - at, base = { x, y, vx: 0, vy: 0, speed: 0, high: 0, since: t, play: kind, by, look: { x: x - dx, y: y - dy } };
  if (kind === 'hug') {
    // Up into the arms, a kiss, and down again.
    const near = Math.max(0, Math.min(1, t / 420, (plays.hug.lasts - t) / 420)), k = near * near * (3 - 2 * near), away = Math.hypot(dx, dy) || 1, close = Math.max(0, away - 21) / away;
    return { ...base, x: x - dx * close * k, y: y - dy * close * k, high: .34 * k, act: 'cuddled' };
  }
  if (kind === 'spank') return { ...base, look: { x: x + dx, y: y + dy }, act: 'spanked' };
  if (t < flight.from) return { ...base, act: 'think' };
  if (t < flight.to) {
    const k = (t - flight.from) / (flight.to - flight.from), go = 1 - (1 - k) ** 1.7, hop = k < .62 ? Math.sin(k / .62 * Math.PI) * 1.25 : Math.sin((k - .62) / .38 * Math.PI) * .38;
    return { ...base, x: x + (tx - x) * go, y: y + (ty - y) * go, vx: tx - x, vy: ty - y, high: hop, act: 'tumble', roll: go * Math.PI * 6 };
  }
  if (t < flight.up) return { ...base, x: tx, y: ty, look: { x: tx, y: ty + 10 }, act: 'dizzy', since: t - flight.to };
  // Laughing, back to where it was.
  const k = Math.min(1, (t - flight.up) / (plays.kick.lasts - flight.up - 200));
  return { ...base, x: tx + (x - tx) * k, y: ty + (y - ty) * k, vx: x - tx, vy: y - ty, speed: gap(base, { x: tx, y: ty }) > 4 && k < 1 ? 1 : 0, act: undefined, look: undefined, mood: 'happy' };
}
export const isBusy = ({ play }, time) => Boolean(play) && time < play.at + plays[play.kind].lasts;

/**
 * Everything about a child right now: x, y, vx, vy, speed (0 to 1), high, act, since (ms), look (a point), haunt, away (still on its way).
 * kid: { id, start, born, field, late, play }. late: time spent with grown-ups, which moves the rest of the plan.
 */
export function kidAt(kid, time) {
  const { play } = kid;
  if (play && time >= play.at && isBusy(kid, time)) return { haunt: haunts[hauntAt(kid, Math.floor(Math.max(0, play.at - kid.born) / outing))], ...playing(play, time) };
  const own = Math.max(0, time - kid.born - (kid.late ?? 0) + (play && time < play.at ? plays[play.kind].lasts : 0)), turn = Math.floor(own / outing), plan = planOf(kid, turn), t = own - turn * outing, { steps, haunt, place } = plan;
  let i = steps[plan.last]?.at <= t ? plan.last : 0;
  while (i < steps.length - 1 && steps[i + 1].at <= t) i++;
  plan.last = i;
  const { at, lasts, from, to, act, look, way, bed } = steps[i], since = t - at, base = { haunt, place, high: 0, since, away: i < (turn ? 1 : 2) };
  if (way) {
    const { points, long } = wayBetween(...way), far = Math.min(long, since * Math.max(runPace, long / (lasts - 1500) * 1000) / 1000);
    let n = 1;
    while (n < points.length - 1 && points[n].far < far) n++;
    const a = points[n - 1], b = points[n], step = b.far - a.far, k = step ? Math.max(0, Math.min(1, (far - a.far) / step)) : 1;
    return { ...base, x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, vx: step ? (b.x - a.x) / step : 0, vy: step ? (b.y - a.y) / step : 0, speed: far < long ? 1 : 0, act: far < long ? undefined : 'cheer' };
  }
  const long = gap(from, to), k = lasts ? Math.min(1, since / lasts) : 1;
  return { ...base, x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k, vx: long ? (to.x - from.x) / long : 0, vy: long ? (to.y - from.y) / long : 0, speed: long ? .5 : 0, act, look, bed };
}

/** Where fewest children play right now, so that a new one goes somewhere else. */
export function freshStart(kids, time, chance = Math.random) {
  const busy = Object.fromEntries(hauntIds.map(id => [id, 0]));
  for (const kid of kids) busy[hauntAt(kid, Math.floor(Math.max(0, time - kid.born - (kid.late ?? 0)) / outing))]++;
  const least = Math.min(...Object.values(busy)), free = hauntIds.filter(id => busy[id] === least);
  return hauntIds.indexOf(free[Math.floor(chance() * free.length)]);
}
