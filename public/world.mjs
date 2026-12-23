import { canDive, deepRegion, isDeep } from './deep.mjs';
import { canHike, climbPace, gate as mountainGate, guide, isPeak, onWall, terraceAt } from './peak.mjs';
import { bounds, coast, radius, seeded, shoreline } from './ground.mjs';

export { bounds, coast, radius, seeded, shoreline };
export const width = 900;
export const height = 560;
/** The land before the park and the beach were added. Its trees keep their old places. */
const heartland = { left: -1100, right: 2000, top: -800, bottom: 1400 };
/** Openings in the village fence. `at` runs along the side. */
export const gates = { left: 348, right: 350, top: 680, bottom: 590 };
const gateHalf = 38, fence = 28;
export const childRadius = 9;
export const speed = 145;
export const animals = ['corgi', 'cat', 'rabbit', 'panda', 'duck', 'fox'];
export const roomCapacity = 6;
export const tables = {
  baucua: { label: 'Bầu cua', x: 157, y: 161, color: '#9f4a39', capacity: 6, botLimit: 0 },
  loto: { label: 'Lô tô', x: 485, y: 142, color: '#a95545', capacity: 6, botLimit: 5 },
  blackjack: { label: 'Xì dách', x: 665, y: 196, color: '#427865', capacity: 3, botLimit: 2 },
  tienlen: { label: 'Tiến lên', x: 762, y: 373, color: '#63548a', capacity: 6, botLimit: 5, humanLimit: 4 },
};
export const botAnimals = ['squirrel', 'duck', 'rabbit', 'cat', 'corgi'];
export const trees = [
  [74, 71], [155, 63], [260, 65], [354, 55], [560, 66], [802, 70],
  [836, 126], [836, 279], [822, 476], [724, 508], [457, 502],
  [345, 508], [104, 500], [58, 508], [60, 265], [71, 152],
];
export const pond = { x: 226, y: 322, rx: 101, ry: 73 };
export const lake = { x: -620, y: 420, rx: 190, ry: 118 };
export const ponds = [pond, lake];
export const loveHouse = { x: 305, y: 156, doorY: 218 };
export const houseDuration = 3000;
export const poopDuration = 1250;

export function nearHouse(point) {
  return Math.hypot(point.x - loveHouse.x, point.y - loveHouse.doorY) <= 58;
}
export const gardenActions = {
  poop: { label: 'Chọi cứt', icon: '💩', impact: '😵', color: '#925c3b' },
  flower: { label: 'Thả hoa', icon: '🌸', impact: '💖', color: '#eb89a8' },
  slipper: { label: 'Chọi dép lào', icon: '🩴', impact: '💫', color: '#f5bb56' },
};

export const closeActions = {
  hug: { label: 'Ôm', icon: '🤗', duration: 1800 },
  bonk: { label: 'Đánh', icon: '🪵', duration: 1560 },
};

export function inGestureRange(from, to) {
  return Math.hypot(from.x - to.x, from.y - to.y) <= 72;
}

const waterDistance = (water, point) => Math.hypot((point.x - water.x) / water.rx, (point.y - water.y) / water.ry);
export const nearestPond = point => waterDistance(pond, point) <= waterDistance(lake, point) ? pond : lake;
/** Where the float lands. */
export function castSpot(point) {
  if (!byTheSea(point)) { const water = nearestPond(point), far = water === lake ? .68 : .42; return { x: water.x + (point.x - water.x) * far, y: water.y + (point.y - water.y) * far }; }
  const { x, y } = point, far = Math.hypot(x - island.x, y - island.y) || 1;
  if (point.ride === 'boat') return { x: x + (point.facing || 1) * 78, y: y + 34, sea: true };
  if (onPier(point)) return y > pier.bottom - 60 ? { x, y: y + 95, sea: true } : { x: pier.x + (x < pier.x ? -115 : 115), y: y + 12, sea: true };
  return far <= island.r ? { x: island.x + (x - island.x) / far * (island.r + 65), y: island.y + (y - island.y) / far * (island.r + 65), sea: true } : { x, y: shoreline(x) + 68, sea: true };
}
export function pondDistance(point) {
  return Math.min(...ponds.map(water => waterDistance(water, point)));
}

/** Dry feet close to the sea: on the sand, on the pier or in a boat. */
const byTheSea = point => point.y > 1600 && (point.ride === 'boat' || !inSea(point) && (onPier(point) ? point.y > shoreline(point.x) + 20 : point.y < shoreline(point.x) && shoreline(point.x) - point.y < 95 || Math.hypot(point.x - island.x, point.y - island.y) > island.r - 60 && Math.hypot(point.x - island.x, point.y - island.y) <= island.r));
export function canFish(point) {
  return waterDistance(pond, point) <= 1.57 || waterDistance(lake, point) <= 1.36 || byTheSea(point);
}

const segmentDistance = (x, y, [ax, ay], [bx, by]) => {
  const dx = bx - ax, dy = by - ay, t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.sqrt((x - ax - dx * t) ** 2 + (y - ay - dy * t) ** 2);
};
const bends = [
  [[680, 60], [680, -110], [570, -290], [520, -460]], [[570, -290], [900, -390], [1240, -380], [1450, -270]],
  [[840, 350], [1030, 330], [1250, 190], [1440, -70], [1450, -270]], [[1030, 330], [1190, 560], [1400, 780], [1520, 960]],
  [[590, 500], [590, 660], [590, 1180]], [[590, 1180], [240, 1195], [-190, 1090], [-560, 1040]], [[590, 1180], [980, 1130], [1300, 1040], [1520, 960]],
  [[60, 348], [-120, 350], [-330, 240], [-560, 20]], [[-330, 240], [-370, 470], [-480, 660], [-560, 860], [-560, 1040]],
  [[520, -460], [180, -400], [-220, -210], [-560, 20]],
  // To the mountain gate.
  [[520, -460], [505, -600], [540, -700]],
  // To the park and around it.
  [[1520, 960], [1760, 900], [1930, 640], [2080, 400], [2250, 290]], [[1450, -270], [1700, -230], [1900, 60], [2080, 240], [2250, 290]],
  [[2250, 290], [2420, 215], [2720, 195], [3000, 215], [3200, 330], [3250, 500], [3160, 610], [3060, 610]],
  [[2250, 290], [2300, 470], [2330, 640], [2520, 665], [2480, 800], [2480, 940], [2680, 962], [3000, 950], [3010, 760], [3060, 610]],
  // To the beach.
  [[590, 1180], [600, 1320], [620, 1480], [640, 1660]], [[1520, 960], [1560, 1240], [1450, 1480], [1320, 1580]],
  [[-560, 1040], [-470, 1300], [-300, 1500], [0, 1590]], [[2330, 640], [2150, 860], [2050, 1150], [2010, 1480]],
];
/** Rounds every corner twice, keeping both ends. */
const rounded = line => [0, 1].reduce(points => [points[0], ...points.slice(1).flatMap(([x, y], i) => {
  const [px, py] = points[i];
  return [[px * .75 + x * .25, py * .75 + y * .25], [px * .25 + x * .75, py * .25 + y * .75]];
}), points.at(-1)], line);
export const trails = bends.map(rounded);
const lanes = trails.map(line => ({ steps: line.slice(1).map((point, i) => [line[i], point]),
  left: Math.min(...line.map(([x]) => x)), right: Math.max(...line.map(([x]) => x)), top: Math.min(...line.map(([, y]) => y)), bottom: Math.max(...line.map(([, y]) => y)) }));
/** Distance to the nearest trail. Callers that only care about the first `limit` steps get their answer sooner. */
export function trailDistance(x, y, limit = Infinity) {
  let best = limit;
  for (const { steps, left, right, top, bottom } of lanes) {
    if (Math.max(left - x, x - right, top - y, y - bottom) >= best) continue;
    for (const [from, to] of steps) best = Math.min(best, segmentDistance(x, y, from, to));
  }
  return best;
}

/** Six fields, one for every place in a room. Beds 0 to 8 lie in three rows, 9 and 10 are the owner's two trees in the orchard. */
export const fields = [[170, 730], [420, 730], [800, 730], [170, 950], [420, 950], [800, 950]].map(([x, y]) => ({ x, y }));
export const orchard = { x: 1004, y: 880, left: 920, right: 1088, top: 655, bottom: 1105 };
export const bedOf = (field, index) => index < 9 ? { x: fields[field].x + (index % 3 - 1) * 62, y: fields[field].y - 31 + Math.floor(index / 3) * 62 } :
  { x: orchard.x + (index - 9.5) * 100, y: orchard.y + (field - 2.5) * 76 };
export const barn = { x: 860, y: 1230 };

export const beachTop = 1430;
export const island = { x: 1240, y: 2110, r: 120 };
export const pier = { x: 640, half: 30, top: 1640, bottom: 1905 };
const onPier = ({ x, y }) => Math.abs(x - pier.x) < pier.half && y > pier.top && y < pier.bottom;
/** On the water. The sea floor below is a place of its own. */
export function inSea(point) {
  return point.y > coast.base - 40 && !isDeep(point) && point.y > shoreline(point.x) && !onPier(point) && Math.hypot(point.x - island.x, point.y - island.y) > island.r;
}
/** Boats float on open water and stop at the sand, the island and the pier. */
export function canSail(x, y) {
  return x > bounds.left + 30 && x < bounds.right - 30 && y < bounds.bottom - 30 && y > shoreline(x) + 20 &&
    Math.hypot(x - island.x, y - island.y) > island.r + 16 && !(Math.abs(x - pier.x) < pier.half + 20 && y < pier.bottom + 18);
}

/** Park attractions. (x, y) is the spot where people queue, `yard` the fenced ground nobody walks on. */
export const attractions = {
  coaster: { label: 'Tàu siêu tốc', icon: '🎢', x: 2720, y: 165, yard: [2340, -250, 3100, 110] },
  archery: { label: 'Bắn cung', icon: '🎯', x: 2520, y: 640, sign: [2340, 600], yard: [2400, 300, 2640, 585] },
  toss: { label: 'Ném vòng', icon: '⭕', x: 2190, y: 545, sign: [2078, 500], yard: [2130, 440, 2250, 490] },
  wheel: { label: 'Vòng quay', icon: '🎡', x: 3060, y: 575, yard: [2970, 450, 3150, 510] },
  karts: { label: 'Xe điện đụng', icon: '🚗', x: 2505, y: 800, yard: [2540, 690, 2940, 910] },
  race: { label: 'Đua xe đạp', icon: '🚴', x: 2680, y: 965 },
};
export const nearRide = (point, id) => Math.hypot(point.x - attractions[id].x, point.y - attractions[id].y) <= 95;
const yards = Object.values(attractions).flatMap(({ yard }) => yard ? [yard] : []);
/** Centre of the bicycle track. It wiggles, so `trackPoint` is the only place that knows its shape. */
export const track = { x: 2680, y: 1200, rx: 500, ry: 158, half: 46 };
export function trackPoint(turn) {
  const wide = 1 + Math.sin(turn * 3) * .045, tall = 1 + Math.cos(turn * 4) * .07;
  return { x: track.x + Math.sin(turn) * track.rx * wide, y: track.y - Math.cos(turn) * track.ry * tall };
}
const trackLine = Array.from({ length: 160 }, (_, i) => ({ turn: i / 160 * Math.PI * 2, ...trackPoint(i / 160 * Math.PI * 2) }));
/** Where a point is along the track: `turn` runs from 0 to 2π, `off` is the distance from the middle of the lane. */
export function onTrack({ x, y }) {
  let best = trackLine[0], off = Infinity;
  for (const spot of trackLine) { const gap = Math.hypot(spot.x - x, spot.y - y); if (gap < off) { off = gap; best = spot; } }
  return { turn: best.turn, off };
}
const inTrack = (x, y) => Math.hypot((x - track.x) / (track.rx + 90), (y - track.y) / (track.ry + 80)) < 1;

/** The places to explore. Each forest has a clearing (x, y, r) where its big animals live. */
export const regions = {
  village: { label: 'Vườn nhà', icon: '🏡', x: 450, y: 280, color: '#a5d46a' },
  farm: { label: 'Nông trại', icon: '🌾', x: 480, y: 850, color: '#c3d86c' },
  pine: { label: 'Rừng Thông', icon: '🌲', x: 520, y: -470, r: 205, color: '#7dbb6d', tree: 'pine' },
  bamboo: { label: 'Rừng Trúc', icon: '🎋', x: 1450, y: -270, r: 205, color: '#a9d38a', tree: 'bamboo' },
  savanna: { label: 'Đồng Voi', icon: '🐘', x: 1520, y: 960, r: 270, color: '#e3cd7c', tree: 'acacia' },
  mushroom: { label: 'Rừng Nấm', icon: '🍄', x: -560, y: 1040, r: 190, color: '#8fc3a0', tree: 'shroom' },
  maple: { label: 'Rừng Phong', icon: '🍁', x: -560, y: 20, r: 200, color: '#dfb56c', tree: 'maple' },
  park: { label: 'Khu vui chơi', icon: '🎡', x: 2250, y: 290, color: '#b9dd8c', tree: 'leafy' },
  beach: { label: 'Bãi biển', icon: '🏖️', x: 640, y: 1560, color: '#f3e0ae', tree: 'palm' },
  // Zones of their own, far away from the land. `way` tells how to get there.
  reef: { label: 'Rạn san hô', icon: '🪸', x: 260, y: 8180, color: '#5fc8d8', zone: 'deep', way: 'Lặn ở Bãi biển' },
  kelp: { label: 'Rừng tảo bẹ', icon: '🌿', x: 1590, y: 8260, color: '#3f9f8f', zone: 'deep', way: 'Lặn ở Bãi biển' },
  wreck: { label: 'Xác tàu đắm', icon: '⚓', x: 2740, y: 8260, color: '#33658f', zone: 'deep', way: 'Lặn xa về phía đông' },
  camp: { label: 'Trại chân núi', icon: '🏕️', x: 450, y: -5420, color: '#9fc58a', zone: 'peak', way: 'Cổng núi sau Rừng Thông' },
  spring: { label: 'Suối nước nóng', icon: '♨️', x: 560, y: -6520, color: '#c9dcd2', zone: 'peak', way: 'Leo từ Trại chân núi' },
  cave: { label: 'Hang pha lê', icon: '💠', x: 880, y: -7180, color: '#d5e2f3', zone: 'peak', way: 'Tầng ba của ngọn núi' },
  summit: { label: 'Đỉnh núi', icon: '🏔️', x: 530, y: -7960, color: '#f2f8ff', zone: 'peak', way: 'Trên cùng ngọn núi' },
};
/** Areas away from the land: people only see and reach others in the same one. */
export const zoneOf = point => isDeep(point) ? 'deep' : isPeak(point) ? 'peak' : 'land';
export function regionAt({ x, y }) {
  if (isDeep({ y })) return deepRegion(x);
  if (isPeak({ y })) return terraceAt(y);
  if (x > -40 && x < width + 40 && y > -40 && y < height + 40) return 'village';
  if (y > beachTop) return 'beach';
  if (x > 2040) return 'park';
  if (x < 0) return y > 700 ? 'mushroom' : 'maple';
  if (x > 1000) return y > 480 ? 'savanna' : 'bamboo';
  if (y < 300) return 'pine';
  return 'farm';
}

/** The mountain gate. Its two posts are solid. */
const posts = [mountainGate.x - 66, mountainGate.x + 66];
const hitsGate = (x, y) => posts.some(post => Math.hypot(x - post, y - mountainGate.y) < 15 + radius);

/** The hunter's hut at the mouth of the pine forest: x and y are the spot in front of its counter. */
export const hut = { label: 'Chòi thợ săn', icon: '🏹', x: 790, y: -72, wall: [728, -176, 852, -100] };
export const nearHut = point => Math.hypot(point.x - hut.x, point.y - hut.y) <= 82;
const inHut = (x, y, room) => x > hut.wall[0] - room && x < hut.wall[2] + room && y > hut.wall[1] - room && y < hut.wall[3] + room;

/** Forest trees: a jittered grid that leaves trails, clearings, water, fields and the village free. */
export const woods = (() => {
  const next = seeded(77), list = [];
  for (let gy = heartland.top + 40; gy < heartland.bottom - 20; gy += 86) for (let gx = heartland.left + 40; gx < heartland.right - 20; gx += 90) {
    const x = Math.round(gx + (next() - .5) * 52), y = Math.round(gy + (next() - .5) * 50), chance = next(), size = .85 + next() * .4, turn = next() * 6.28;
    const kind = regionAt({ x, y }), { tree } = regions[kind];
    if (x > -70 && x < width + 70 && y > -70 && y < height + 70) continue;
    if (kind === 'farm' && (y < 1150 || chance > .4) || chance > (kind === 'savanna' ? .42 : .8)) continue;
    if (trailDistance(x, y) < 52 || Math.hypot(x - mountainGate.x, y - mountainGate.y) < 115 || waterDistance(lake, { x, y }) < 1.3 || Math.abs(x - barn.x) < 190 && y > barn.y - 110 || inHut(x, y, 50)) continue;
    if (x > orchard.left - 20 && x < orchard.right + 20 && y > orchard.top - 20 && y < orchard.bottom + 20) continue;
    if (Object.values(regions).some(region => region.r && Math.hypot(x - region.x, y - region.y) < region.r + 20)) continue;
    list.push({ x, y, size, turn, kind: tree ?? 'leafy' });
  }
  const more = seeded(78);
  for (let gy = bounds.top + 40; gy < beachTop - 20; gy += 88) for (let gx = heartland.right + 20; gx < bounds.right - 20; gx += 92) {
    const x = Math.round(gx + (more() - .5) * 50), y = Math.round(gy + (more() - .5) * 46), chance = more(), size = .8 + more() * .35, turn = more() * 6.28;
    // Dense along the edges of the park, a few shade trees inside it.
    const edge = y < -330 || x > 3270 || x < 2110;
    if (chance > (edge ? .7 : .3) || trailDistance(x, y, 60) < 52 || inTrack(x, y) || y > beachTop - 40) continue;
    if (yards.some(([left, top, right, bottom]) => x > left - 46 && x < right + 46 && y > top - 46 && y < bottom + 70)) continue;
    list.push({ x, y, size, turn, kind: 'leafy' });
  }
  for (let gx = bounds.left + 60; gx < bounds.right - 60; gx += 135) {
    const x = Math.round(gx + (more() - .5) * 90), y = Math.round(1475 + more() * 150), size = .85 + more() * .35, turn = more() * 6.28;
    if (more() > .72 || trailDistance(x, y, 60) < 52 || Math.abs(x - 330) < 190) continue;
    list.push({ x, y, size, turn, kind: 'palm' });
  }
  return list;
})();
const cell = 80, thicket = new Map(), woodRadius = 13;
for (const tree of woods) {
  const key = Math.floor(tree.x / cell) + ',' + Math.floor(tree.y / cell);
  if (!thicket.has(key)) thicket.set(key, []);
  thicket.get(key).push(tree);
}
function hitsWood(x, y) {
  const reach = woodRadius + radius, cx = Math.floor(x / cell), cy = Math.floor(y / cell);
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) {
    for (const tree of thicket.get(cx + i + ',' + (cy + j)) ?? []) if (Math.hypot(x - tree.x, y - tree.y) < reach) return true;
  }
  return false;
}
const inGate = (along, at) => Math.abs(along - at) < gateHalf - radius / 2;
function hitsFence(x, y) {
  const left = fence, right = width - fence, top = fence, bottom = height - fence;
  if (x < left - radius || x > right + radius || y < top - radius || y > bottom + radius) return false;
  if (Math.abs(x - left) < radius) return !inGate(y, gates.left);
  if (Math.abs(x - right) < radius) return !inGate(y, gates.right);
  if (Math.abs(y - top) < radius) return !inGate(x, gates.top);
  if (Math.abs(y - bottom) < radius) return !inGate(x, gates.bottom);
  return false;
}

export function canMove(x, y) {
  if (isDeep({ y })) return canDive(x, y);
  if (isPeak({ y })) return canHike(x, y);
  if (x < bounds.left + radius || x > bounds.right - radius || y < bounds.top + radius || y > bounds.bottom - radius) return false;
  if (hitsFence(x, y)) return false;
  if (x > heartland.right) for (const [left, top, right, bottom] of yards) if (x > left - radius && x < right + radius && y > top - radius && y < bottom + radius) return false;
  for (const water of ponds) if (((x - water.x) / (water.rx + radius)) ** 2 + ((y - water.y) / (water.ry + radius)) ** 2 < 1) return false;
  if (x < 0 || x > width || y < 0 || y > height) return !hitsWood(x, y) && !hitsGate(x, y) && !(Math.abs(x - barn.x) < 66 + radius && Math.abs(y - barn.y) < 46 + radius) && !inHut(x, y, radius);
  if (Math.abs(x - loveHouse.x) < 55 + radius && y > loveHouse.y - 55 - radius && y < loveHouse.y + 36 + radius) return false;
  if (trees.some(([tx, ty]) => Math.hypot(x - tx, y - ty) < 24 + radius)) return false;
  return !Object.values(tables).some(table => Math.hypot(x - table.x, y - table.y) < 43 + radius);
}

export function openPosition(preferred, actors) {
  const available = (x, y) => canMove(x, y) &&
    actors.every(actor => (preferred.id && actor.id === preferred.id) ||
      Math.hypot(x - actor.x, y - actor.y) >= (preferred.radius ?? radius) + (actor.radius ?? radius));
  if (available(preferred.x, preferred.y)) return { x: preferred.x, y: preferred.y };
  for (let distance = 12; distance <= 960; distance += 12) {
    const samples = Math.max(8, Math.ceil(distance * Math.PI / 9));
    for (let index = 0; index < samples; index++) {
      const angle = index * Math.PI * 2 / samples;
      const x = preferred.x + Math.cos(angle) * distance;
      const y = preferred.y + Math.sin(angle) * distance;
      if (available(x, y)) return { x, y };
    }
  }
  throw new Error('No free position in the garden.');
}

/** How fast each way of getting about is, compared with walking. */
export const paces = { swim: .62, bike: 1.8, boat: 1.45, dive: .8 };
/** ride: nothing on foot, 'boat', or anything else for a bicycle. A bicycle is put away in the water. */
export const paceAt = (point, ride) => isDeep(point) ? paces.dive : isPeak(point) ? onWall(point) ? climbPace : 1 : ride === 'boat' ? paces.boat : inSea(point) ? paces.swim : ride ? paces.bike : 1;

/** How much longer a step takes than on foot, for choosing a route. Walls are only climbed by someone who wants to. */
export const effort = point => inSea(point) ? 1 / paces.swim : isPeak(point) && onWall(point) ? 14 : 1;

/** Shifts a point as far as the ground allows, sliding along whatever is in the way. */
export function slide(point, dx, dy, ride) {
  const free = ride === 'boat' ? canSail : canMove, nextX = point.x + dx, nextY = point.y + dy;
  const resultX = free(nextX, point.y) ? nextX : point.x;
  return { x: resultX, y: free(resultX, nextY) ? nextY : point.y };
}

export function move(point, x, y, seconds, ride, boost = 1) {
  const far = speed * seconds * paceAt(point, ride) * boost / Math.max(1, Math.hypot(x, y)), way = isPeak(point) ? guide(point, x, y) : { x, y };
  return slide(point, way.x * far, way.y * far, ride);
}

export function nearby(point, table) {
  return Math.hypot(point.x - table.x, point.y - table.y) <= 108;
}
