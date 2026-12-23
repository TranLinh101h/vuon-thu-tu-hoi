import { boulders, chest, depth, jellies, ship, vents } from './deep.mjs';
import { shoreline } from './ground.mjs';
import { crags, exit, flag, gate, grotto, holds, launch, pool, scope, sledPath, sledge, slopes, stall, tents, terraces } from './peak.mjs';
import { attractions, hut, barn, bounds, fields, gates, height, inSea, island, lake, loveHouse, pier, pond, regionAt, regions, tables, track, trackPoint, trails, trees, width, woods, zoneOf } from './world.mjs';
import { market } from './market.mjs';

const treeColors = { pine: '#3f8a58', bamboo: '#7ab84e', maple: '#e4703a', shroom: '#e4574d', acacia: '#9ab14e', leafy: '#6fae4b', palm: '#58b26a' };
let land, sea, hill;

/** An empty picture of a part of the world, ready to be painted in its coordinates. */
function blank({ left, top, right, bottom }) {
  const scale = .42, picture = document.createElement('canvas');
  picture.width = Math.round((right - left) * scale); picture.height = Math.round((bottom - top) * scale);
  const ctx = picture.getContext('2d');
  ctx.scale(scale, scale); ctx.translate(-left, -top);
  return ctx;
}

/** The painted map of the whole land, one picture for the small map, the large map and the 2D view. */
export function landPicture() {
  if (land) return land;
  const ctx = blank(areas.land.box);
  land = ctx.canvas;
  const tile = 14;
  for (let y = bounds.top; y < bounds.bottom; y += tile) for (let x = bounds.left; x < bounds.right; x += tile) {
    ctx.fillStyle = regions[regionAt({ x: x + Math.sin(y / 130) * 46, y: y + Math.sin(x / 150) * 46 })].color;
    ctx.fillRect(x - 1, y - 1, tile + 2, tile + 2);
  }
  for (let y = 1680; y < bounds.bottom; y += tile) for (let x = bounds.left; x < bounds.right; x += tile) if (inSea({ x, y })) { ctx.fillStyle = inSea({ x, y: y - 60 }) ? '#4fb6d6' : '#86d5e0'; ctx.fillRect(x - 1, y - 1, tile + 2, tile + 2); }
  ctx.fillStyle = '#f6e3b0'; ctx.beginPath(); ctx.arc(island.x, island.y, island.r, 0, 7); ctx.fill();
  ctx.fillStyle = '#b98350'; ctx.fillRect(pier.x - pier.half, pier.top, pier.half * 2, pier.bottom - pier.top);
  ctx.fillStyle = '#ffffff30';
  for (const { x, y, r } of Object.values(regions)) if (r) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  ctx.lineCap = ctx.lineJoin = 'round';
  const lanes = [...trails, [[60, 348], [90, 440], [174, 480], [410, 372], [560, 306], [720, 296], [840, 350]], [[680, 60], [680, 180]], [[590, 500], [560, 306]]];
  for (const [color, wide] of [['#b8904f', 58], ['#f6dfaa', 42]]) for (const lane of lanes) {
    ctx.strokeStyle = color; ctx.lineWidth = wide; ctx.beginPath();
    lane.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  }
  for (const [color, wide] of [['#c98f5e', track.half * 2 + 14], ['#e7b98a', track.half * 2], ['#fff6e2', 3]]) {
    ctx.strokeStyle = color; ctx.lineWidth = wide; ctx.beginPath();
    for (let i = 0; i <= 90; i++) { const { x, y } = trackPoint(i / 90 * Math.PI * 2); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
    ctx.stroke();
  }
  for (const { yard: box } of Object.values(attractions)) if (box) { ctx.fillStyle = '#f7c6d4'; ctx.strokeStyle = '#d9637c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(box[0], box[1], box[2] - box[0], box[3] - box[1], 24); ctx.fill(); ctx.stroke(); }
  for (const water of [pond, lake]) { ctx.beginPath(); ctx.ellipse(water.x, water.y, water.rx, water.ry, 0, 0, 7); ctx.fillStyle = '#5cbdd3'; ctx.fill(); ctx.strokeStyle = '#efdca9'; ctx.lineWidth = 12; ctx.stroke(); }
  for (const { x, y } of fields) { ctx.fillStyle = '#b98350'; ctx.fillRect(x - 110, y - 78, 220, 218); ctx.fillStyle = '#8a5f41'; for (let i = 0; i < 9; i++) ctx.fillRect(x - 90 + i % 3 * 62, y - 56 + Math.floor(i / 3) * 62, 54, 46); }
  const dot = (x, y, color, r) => { ctx.fillStyle = '#2f553a55'; ctx.beginPath(); ctx.arc(x + 5, y + 7, r, 0, 7); ctx.fill(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.fillStyle = '#ffffff38'; ctx.beginPath(); ctx.arc(x - r * .25, y - r * .3, r * .5, 0, 7); ctx.fill(); };
  for (const { x, y, kind, size } of woods) dot(x, y, treeColors[kind], 27 * size);
  trees.forEach(([x, y], i) => dot(x, y, i % 3 === 1 ? '#7bbd55' : '#ffa3c0', 23));
  ctx.strokeStyle = '#a8713f'; ctx.lineWidth = 9;
  const half = 38, side = (ax, ay, bx, by) => { ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke(); };
  side(28, 28, gates.top - half, 28); side(gates.top + half, 28, width - 28, 28); side(28, height - 28, gates.bottom - half, height - 28); side(gates.bottom + half, height - 28, width - 28, height - 28);
  side(28, 28, 28, gates.left - half); side(28, gates.left + half, 28, height - 28); side(width - 28, 28, width - 28, gates.right - half); side(width - 28, gates.right + half, width - 28, height - 28);
  for (const { x, y, color } of Object.values(tables)) { ctx.fillStyle = '#fff1cf'; ctx.beginPath(); ctx.arc(x, y, 42, 0, 7); ctx.fill(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, 31, 0, 7); ctx.fill(); }
  ctx.fillStyle = '#8a5f41'; ctx.fillRect(hut.wall[0], hut.wall[1], hut.wall[2] - hut.wall[0], hut.wall[3] - hut.wall[1]);
  ctx.fillStyle = '#d9594c'; ctx.fillRect(barn.x - 60, barn.y - 42, 120, 84);
  return land;
}

/** The sea floor from above. */
function seaPicture() {
  if (sea) return sea;
  const { box } = areas.deep, ctx = blank(box), tile = 14;
  sea = ctx.canvas;
  for (let y = box.top; y < box.bottom; y += tile) for (let x = box.left; x < box.right; x += tile) {
    const dry = y - depth < shoreline(x) + 40;
    ctx.fillStyle = dry ? '#e8d39c' : regions[regionAt({ x: x + Math.sin(y / 90) * 60, y })].color;
    ctx.fillRect(x - 1, y - 1, tile + 2, tile + 2);
  }
  const dot = (x, y, r, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
  for (const { x, y, r } of boulders) { dot(x, y, r * 1.1, '#d8c7a8'); dot(x - 8, y - 8, r * .5, x < 960 ? '#ff8f8a' : '#8fc46a'); }
  for (const { x, y } of vents) { dot(x, y, 34, '#ffffff60'); for (const [dx, dy] of [[0, 0], [13, -14], [-12, -9]]) dot(x + dx, y + dy, 9, '#ffffff'); }
  for (const { x, y } of jellies) dot(x, y, 15, '#f6a8d8');
  ctx.save(); ctx.translate(ship.x, ship.y); ctx.rotate(-ship.turn); ctx.fillStyle = '#6b4a35'; ctx.beginPath(); ctx.ellipse(0, 0, ship.long / 2, ship.wide / 2, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#8d6547'; ctx.fillRect(-ship.long * .3, -ship.wide * .3, ship.long * .6, ship.wide * .6); ctx.restore();
  return sea;
}

/** The mountain from above: terraces, walls with their holds, trails and the sled run. */
function hillPicture() {
  if (hill) return hill;
  const { box } = areas.peak, ctx = blank(box);
  hill = ctx.canvas;
  ctx.fillStyle = '#8d8793'; ctx.fillRect(box.left, box.top, box.right - box.left, box.bottom - box.top);
  Object.values(terraces).forEach(({ from, to, left, right }, i) => {
    ctx.fillStyle = ['#a5cf86', '#d3e3d6', '#e3ecf8', '#ffffff'][i];
    ctx.beginPath(); ctx.roundRect(left - 20, to, right - left + 40, from - to, 40); ctx.fill();
  });
  const line = (points, color, wide) => { ctx.strokeStyle = color; ctx.lineWidth = wide; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  const dot = (x, y, r, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
  slopes.forEach(({ from, to, wall, trail, ledges }, i) => {
    ctx.fillStyle = '#756c78'; ctx.fillRect(wall[0], to, wall[1] - wall[0], from - to);
    ctx.fillStyle = '#d9d3dd'; for (const [x, y] of ledges) ctx.fillRect(x - 74, y - 13, 148, 26);
    for (const { x, y } of holds[i]) dot(x, y, 10, '#ffb45e');
    line(trail, '#8a6b45', 58); line(trail, '#f0d9a6', 42);
  });
  line(sledPath, '#ffffff', 74); line(sledPath, '#a9dcf7', 44);
  ctx.fillStyle = '#5fcfd3'; ctx.strokeStyle = '#8f8790'; ctx.lineWidth = 14; ctx.beginPath(); ctx.ellipse(pool.x, pool.y, pool.rx, pool.ry, 0, 0, 7); ctx.fill(); ctx.stroke();
  for (const { x, y, r, tree } of crags) dot(x, y, r * 1.2, tree ? '#4b8f6d' : '#9a93a0');
  for (const { x, y, r } of tents) dot(x, y, r * .8, '#f0704f');
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i / 8 * .9); dot(grotto.x + Math.cos(a) * grotto.r, grotto.y + Math.sin(a) * grotto.r * .62, 26, ['#b79aff', '#8fd8ff', '#ff9ddb'][i % 3]); }
  return hill;
}

export const landmarks = [
  ...Object.entries(regions).filter(([id, { zone }]) => id !== 'village' && !zone).map(([id, { label, icon, x, y }]) => ({ id, label, icon, x, y, reach: 70 })),
  { id: 'market', label: 'Quầy hàng', icon: '🏪', x: market.x, y: market.y, reach: 70 },
  { id: 'house', label: 'Nhà tình yêu', icon: '💕', x: loveHouse.x, y: loveHouse.doorY, reach: 50 },
  { id: 'hut', label: hut.label, icon: hut.icon, x: hut.x, y: hut.y, reach: 60 },
  { id: 'gate', label: 'Cổng núi', icon: '🏔️', x: gate.x, y: gate.y + 40, reach: 45 },
  { id: 'dive', label: 'Điểm lặn', icon: '🤿', x: pier.x + 170, y: pier.bottom + 90, reach: 60 },
  { id: 'lake', label: 'Hồ lớn', icon: '🎣', x: lake.x + lake.rx + 40, y: lake.y, reach: 50 },
];

/** Attractions show as a round picture only, there are too many of them for names. */
const spots = Object.values(attractions).map(({ icon, x, y }) => ({ icon, x, y, near: true }));

/** Every part of the world has its own map. */
const areas = {
  land: { box: bounds, back: '#7fae6c', picture: landPicture, marks: landmarks, spots },
  deep: { box: { left: bounds.left, right: bounds.right, top: depth + 1640, bottom: depth + 2760 }, back: '#3f8fb0', picture: seaPicture, spots: [],
    marks: [...Object.entries(regions).filter(([, { zone }]) => zone === 'deep').map(([id, { label, icon, x, y }]) => ({ id, label, icon, x, y, reach: 90 })), { id: 'chest', label: 'Rương kho báu', icon: '🎁', x: chest.x, y: chest.y, reach: 80 }] },
  peak: { box: { left: -760, right: 1660, top: -8260, bottom: -5190 }, back: '#8d8793', picture: hillPicture, spots: [],
    marks: [...Object.entries(regions).filter(([, { zone }]) => zone === 'peak').map(([id, { label, icon, x, y }]) => ({ id, label, icon, x, y, reach: 70 })), { id: 'stall', label: 'Quầy đồ leo', icon: '🥾', x: stall.x, y: stall.y, reach: 60 }, { id: 'exit', label: 'Lối về vườn', icon: '🏡', x: exit.x, y: exit.y - 20, reach: 50 },
      { id: 'flag', label: 'Cột cờ', icon: '🚩', x: flag.x, y: flag.y, reach: 50 }, { id: 'scope', label: 'Ống nhòm', icon: '🔭', x: scope.x, y: scope.y, reach: 50 }, { id: 'launch', label: 'Dù lượn', icon: '🪂', x: launch.x, y: launch.y, reach: 50 }, { id: 'sledge', label: 'Máng trượt', icon: '🛷', x: sledge.x, y: sledge.y, reach: 50 }] },
};
/** The places on the map of the zone around this point. */
export const placesAt = point => areas[zoneOf(point)].marks;

/** The arrow of the player. */
function person(ctx, x, y, size, heading) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(heading);
  ctx.beginPath(); ctx.moveTo(0, -size * 1.5); ctx.lineTo(size, size); ctx.lineTo(0, size * .45); ctx.lineTo(-size, size); ctx.closePath();
  ctx.fillStyle = '#ff5d4d'; ctx.strokeStyle = '#fff'; ctx.lineWidth = size * .42; ctx.lineJoin = 'round'; ctx.stroke(); ctx.fill();
  ctx.restore();
}
/** A friend: the face in a blue ring. The beak points where the friend walks. Without a heading there is none. */
function buddy(ctx, x, y, size, icon, heading) {
  if (heading !== null) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(heading);
    ctx.beginPath(); ctx.moveTo(0, -size * 1.2); ctx.lineTo(size * .5, -size * .36); ctx.lineTo(-size * .5, -size * .36); ctx.closePath();
    ctx.fillStyle = '#1f6fe0'; ctx.strokeStyle = '#fff'; ctx.lineWidth = size * .16; ctx.lineJoin = 'round'; ctx.stroke(); ctx.fill();
    ctx.restore();
  }
  const picture = sticker(icon, size, size * .13, '#e4f1ff', '#1f6fe0');
  ctx.drawImage(picture, x - picture.width / 2, y - picture.height / 2);
}

const stickers = new Map();
/** A round picture with an icon. Emoji are slow to draw, so each one is painted once and copied after that. */
function sticker(icon, size, line, back = '#fffbe9', rim = '#8b6a4c') {
  const key = icon + size + rim;
  if (stickers.has(key)) return stickers.get(key);
  const picture = document.createElement('canvas'), side = picture.width = picture.height = Math.ceil(size * 1.6), ctx = picture.getContext('2d'), middle = side / 2;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = back; ctx.strokeStyle = rim; ctx.lineWidth = line;
  ctx.beginPath(); ctx.arc(middle, middle, size * .6, 0, 7); ctx.fill(); ctx.stroke();
  ctx.font = Math.round(size * .74) + 'px system-ui'; ctx.fillStyle = '#4b3a33'; ctx.fillText(icon, middle, middle + size * .05);
  stickers.set(key, picture);
  return picture;
}

/**
 * Small map: the land around the player with north up. Places outside it stay on the rim as pointers.
 * state: { x, y, heading, friends, kids, field, path }
 */
export function drawMini(canvas, state) {
  const ctx = canvas.getContext('2d'), { width: w, height: h } = canvas, k = w / 1250, zone = zoneOf(state), { box, back, marks: places, spots } = areas[zone], picture = areas[zone].picture();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = back; ctx.fillRect(0, 0, w, h);
  const px = x => w / 2 + (x - state.x) * k, py = y => h / 2 + (y - state.y) * k;
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(picture, px(box.left), py(box.top), (box.right - box.left) * k, (box.bottom - box.top) * k);
  if (state.path?.length) {
    ctx.strokeStyle = '#ff5d4d'; ctx.lineWidth = w / 60; ctx.setLineDash([w / 34, w / 34]); ctx.beginPath(); ctx.moveTo(w / 2, h / 2);
    for (const point of state.path) ctx.lineTo(px(point.x), py(point.y));
    ctx.stroke(); ctx.setLineDash([]);
  }
  const size = w / 11, edge = size * .72;
  const marks = [...places.filter(({ id }) => id !== 'farm'), ...spots, ...(state.kids ?? []), ...(state.field ? [{ icon: '🌾', ...state.field }] : [])];
  if (zone === 'land' && (Math.abs(state.x - regions.village.x) > 560 || Math.abs(state.y - regions.village.y) > 400)) marks.push({ icon: '🏡', ...regions.village });
  for (const mark of marks) {
    const x = px(mark.x), y = py(mark.y), cx = Math.max(edge, Math.min(w - edge, x)), cy = Math.max(edge, Math.min(h - edge, y)), out = Math.hypot(cx - x, cy - y) > 1;
    if (out && (mark.near || ['market', 'house', 'hut', 'dive', 'stall', 'flag', 'scope', 'sledge'].includes(mark.id))) continue;
    ctx.globalAlpha = out ? .88 : 1;
    const picture = sticker(mark.icon, size, w / 160);
    ctx.drawImage(picture, cx - picture.width / 2, cy - picture.height / 2);
  }
  ctx.globalAlpha = 1;
  // A friend outside the small map waits on the rim, in the direction to go.
  for (const { x, y, icon, heading } of state.friends) {
    const dx = px(x) - w / 2, dy = py(y) - h / 2, big = w / 8.5, room = big * 1.2, fits = Math.min(1, (w / 2 - room) / Math.abs(dx), (h / 2 - room) / Math.abs(dy));
    buddy(ctx, w / 2 + dx * fits, h / 2 + dy * fits, big, icon, fits < 1 ? Math.atan2(dx, -dy) : heading);
  }
  person(ctx, w / 2, h / 2, w / 26, state.heading);
}

/** Large map of everything. Returns a function that turns a point of the canvas into a place on the land. */
// The mountain is tall and narrow: only icons fit, and the buttons next to it carry the names.
export function drawWhole(canvas, state) {
  const zone = zoneOf(state), { box, marks, spots, picture } = areas[zone], wide = box.right - box.left, tall = Math.round(canvas.width * (box.bottom - box.top) / wide);
  if (canvas.height !== tall) canvas.height = tall;
  const ctx = canvas.getContext('2d'), { width: w, height: h } = canvas, k = w / wide;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(picture(), 0, 0, w, h);
  const px = x => (x - box.left) * k, py = y => (y - box.top) * k;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (state.path?.length) {
    ctx.strokeStyle = '#ff5d4d'; ctx.lineWidth = w / 170; ctx.setLineDash([w / 90, w / 90]); ctx.beginPath(); ctx.moveTo(px(state.x), py(state.y));
    for (const point of state.path) ctx.lineTo(px(point.x), py(point.y));
    ctx.stroke(); ctx.setLineDash([]);
  }
  const plate = (text, x, y, size, back, ink) => {
    ctx.font = '700 ' + Math.round(size) + 'px system-ui';
    const wide = ctx.measureText(text).width + size * 1.1, left = Math.max(4, Math.min(w - wide - 4, x - wide / 2));
    ctx.fillStyle = back; ctx.beginPath(); ctx.roundRect(left, y - size * .85, wide, size * 1.7, size * .8); ctx.fill();
    ctx.fillStyle = ink; ctx.fillText(text, left + wide / 2, y + size * .06);
  };
  for (const { x, y, icon } of spots) plate(icon, px(x), py(y), w / 58, '#fffbe9ee', '#54412f');
  for (const { x, y, icon, label } of zone === 'land' ? [...marks, { ...regions.village, y: 60 }] : marks) plate(zone === 'peak' ? icon : icon + ' ' + label, px(x), py(y), w / (zone === 'peak' ? 30 : 52), '#fffbe9ee', '#54412f');
  for (const { x, y, icon } of state.kids ?? []) plate(icon, px(x), py(y), w / (zone === 'peak' ? 34 : 56), '#ffd9e8ee', '#54412f');
  if (state.field) plate('⭐ Vườn của bạn', px(state.field.x), py(state.field.y), w / 62, '#ffd75eee', '#5b4317');
  for (const { x, y, name, icon, heading } of state.friends) {
    const big = w / (zone === 'peak' ? 17 : 30);
    buddy(ctx, px(x), py(y), big, icon, heading);
    plate(name, px(x), py(y) - big * (heading !== null && Math.cos(heading) > .3 ? 1.75 : 1.2), big * .5, '#1f6fe0ee', '#ffffff');
  }
  person(ctx, px(state.x), py(state.y), w / (zone === 'peak' ? 44 : 80), state.heading);
  return (x, y) => ({ x: x / k + box.left, y: y / k + box.top });
}
