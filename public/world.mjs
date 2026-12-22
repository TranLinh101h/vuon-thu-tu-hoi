export const width = 900;
export const height = 560;
/** The whole land. The village garden keeps its own 900 × 560 square in the middle. */
export const bounds = { left: -1100, right: 2000, top: -800, bottom: 1400 };
/** Openings in the village fence. `at` runs along the side. */
export const gates = { left: 348, right: 350, top: 680, bottom: 590 };
const gateHalf = 38, fence = 28;
export const radius = 14;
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
export function pondDistance(point) {
  return Math.min(...ponds.map(water => waterDistance(water, point)));
}

export function canFish(point) {
  return waterDistance(pond, point) <= 1.57 || waterDistance(lake, point) <= 1.36;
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
];
/** Rounds every corner twice, keeping both ends. */
const rounded = line => [0, 1].reduce(points => [points[0], ...points.slice(1).flatMap(([x, y], i) => {
  const [px, py] = points[i];
  return [[px * .75 + x * .25, py * .75 + y * .25], [px * .25 + x * .75, py * .25 + y * .75]];
}), points.at(-1)], line);
export const trails = bends.map(rounded);
const paces = trails.flatMap(line => line.slice(1).map((point, i) => [line[i], point]));
export function trailDistance(x, y) {
  let best = Infinity;
  for (const [from, to] of paces) best = Math.min(best, segmentDistance(x, y, from, to));
  return best;
}

/** Six fields, one for every place in a room, with six beds each. */
export const fields = [[170, 730], [420, 730], [800, 730], [170, 950], [420, 950], [800, 950]].map(([x, y]) => ({ x, y }));
export const bedOf = (field, index) => ({ x: fields[field].x + (index % 3 - 1) * 62, y: fields[field].y + (index < 3 ? -31 : 31) });
export const barn = { x: 860, y: 1230 };

/** The places to explore. Each forest has a clearing (x, y, r) where its big animals live. */
export const regions = {
  village: { label: 'Vườn nhà', icon: '🏡', x: 450, y: 280, color: '#a5d46a' },
  farm: { label: 'Nông trại', icon: '🌾', x: 480, y: 850, color: '#c3d86c' },
  pine: { label: 'Rừng Thông', icon: '🌲', x: 520, y: -470, r: 205, color: '#7dbb6d', tree: 'pine' },
  bamboo: { label: 'Rừng Trúc', icon: '🎋', x: 1450, y: -270, r: 205, color: '#a9d38a', tree: 'bamboo' },
  savanna: { label: 'Đồng Voi', icon: '🐘', x: 1520, y: 960, r: 270, color: '#e3cd7c', tree: 'acacia' },
  mushroom: { label: 'Rừng Nấm', icon: '🍄', x: -560, y: 1040, r: 190, color: '#8fc3a0', tree: 'shroom' },
  maple: { label: 'Rừng Phong', icon: '🍁', x: -560, y: 20, r: 200, color: '#dfb56c', tree: 'maple' },
};
export function regionAt({ x, y }) {
  if (x > -40 && x < width + 40 && y > -40 && y < height + 40) return 'village';
  if (x < 0) return y > 700 ? 'mushroom' : 'maple';
  if (x > 1000) return y > 480 ? 'savanna' : 'bamboo';
  if (y < 300) return 'pine';
  return 'farm';
}

/** Repeatable random numbers, equal on the server and in every browser. */
export function seeded(seed) {
  return () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
/** Forest trees: a jittered grid that leaves trails, clearings, water, fields and the village free. */
export const woods = (() => {
  const next = seeded(77), list = [];
  for (let gy = bounds.top + 40; gy < bounds.bottom - 20; gy += 86) for (let gx = bounds.left + 40; gx < bounds.right - 20; gx += 90) {
    const x = Math.round(gx + (next() - .5) * 52), y = Math.round(gy + (next() - .5) * 50), chance = next(), size = .85 + next() * .4, turn = next() * 6.28;
    const kind = regionAt({ x, y }), { tree } = regions[kind];
    if (x > -70 && x < width + 70 && y > -70 && y < height + 70) continue;
    if (kind === 'farm' && (y < 1150 || chance > .4) || chance > (kind === 'savanna' ? .42 : .8)) continue;
    if (trailDistance(x, y) < 52 || waterDistance(lake, { x, y }) < 1.3 || Math.abs(x - barn.x) < 190 && y > barn.y - 110) continue;
    if (Object.values(regions).some(region => region.r && Math.hypot(x - region.x, y - region.y) < region.r + 20)) continue;
    list.push({ x, y, size, turn, kind: tree ?? 'leafy' });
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
  if (x < bounds.left + radius || x > bounds.right - radius || y < bounds.top + radius || y > bounds.bottom - radius) return false;
  if (hitsFence(x, y)) return false;
  for (const water of ponds) if (((x - water.x) / (water.rx + radius)) ** 2 + ((y - water.y) / (water.ry + radius)) ** 2 < 1) return false;
  if (x < 0 || x > width || y < 0 || y > height) return !hitsWood(x, y) && !(Math.abs(x - barn.x) < 66 + radius && Math.abs(y - barn.y) < 46 + radius);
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

export function move(point, x, y, seconds) {
  const length = Math.max(1, Math.hypot(x, y));
  const nextX = point.x + x / length * speed * seconds;
  const nextY = point.y + y / length * speed * seconds;
  const resultX = canMove(nextX, point.y) ? nextX : point.x;
  return { x: resultX, y: canMove(resultX, nextY) ? nextY : point.y };
}

export function nearby(point, table) {
  return Math.hypot(point.x - table.x, point.y - table.y) <= 108;
}
