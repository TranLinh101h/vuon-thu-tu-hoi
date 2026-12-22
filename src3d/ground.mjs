import * as THREE from 'three';
import { loveHouse, pond, tables, trees } from '../public/world.mjs';
import { market } from '../public/market.mjs';
import { fromX, fromZ, random, unit } from './layout.mjs';

export const lawn = { width: 40, depth: 30 };
const paths = [
  [[-160, 350], [30, 348], [76, 396], [90, 452], [174, 492], [300, 440], [410, 372], [560, 306], [720, 296], [872, 350], [1060, 338]],
  [[680, -140], [680, 28], [688, 110], [668, 180]], [[590, 700], [590, 532], [578, 420], [560, 306]],
  [[410, 372], [398, 300], [350, 244], [305, 226]], [[350, 244], [260, 222], [178, 216]],
  [[560, 306], [520, 250], [486, 200]], [[690, 296], [676, 262], [666, 246]], [[720, 296], [752, 320], [758, 330]],
];

function trace(ctx, points) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (let i = 1; i < points.length - 1; i++) {
    const [x, y] = points[i], [nx, ny] = points[i + 1];
    ctx.quadraticCurveTo(x, y, i === points.length - 2 ? nx : (x + nx) / 2, i === points.length - 2 ? ny : (y + ny) / 2);
  }
  if (points.length === 2) ctx.lineTo(...points[1]);
}

/** Paints the lawn once: grass, sand paths, pond rim, fallen petals and the resting shadows. */
export function paintGround(scale = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048 * scale; canvas.height = 1536 * scale;
  const ctx = canvas.getContext('2d');
  const k = canvas.width / (lawn.width * unit);
  ctx.scale(k, k);
  ctx.translate(-fromX(-lawn.width / 2), -fromZ(-lawn.depth / 2));
  const left = fromX(-lawn.width / 2), top = fromZ(-lawn.depth / 2), w = lawn.width * unit, h = lawn.depth * unit;
  const next = random(11);
  ctx.fillStyle = '#a5d46a'; ctx.fillRect(left, top, w, h);
  for (let i = 0; i < 520; i++) {
    const x = left + next() * w, y = top + next() * h, r = 24 + next() * 80;
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r);
    const color = next() > .5 ? '184,224,118' : '138,196,92';
    glow.addColorStop(0, 'rgba(' + color + ',.32)'); glow.addColorStop(1, 'rgba(' + color + ',0)');
    ctx.fillStyle = glow; ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.lineCap = ctx.lineJoin = 'round';
  for (let i = 0; i < 6200; i++) {
    const x = left + next() * w, y = top + next() * h, tall = 3 + next() * 4;
    ctx.strokeStyle = next() > .5 ? 'rgba(200,234,136,.5)' : 'rgba(108,170,72,.4)';
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x, y - tall * .6, x + (next() - .5) * 4, y - tall); ctx.stroke();
  }
  for (const [color, wide] of [['rgba(92,146,62,.35)', 66], ['#dcb877', 58], ['#f3d79b', 50], ['#f8e2ae', 36]]) {
    ctx.strokeStyle = color; ctx.lineWidth = wide;
    for (const path of paths) { trace(ctx, path); ctx.stroke(); }
  }
  const yards = [...Object.values(tables).map(({ x, y }) => [x, y, 88]), [loveHouse.x, loveHouse.doorY + 8, 34], [market.x, market.y + 10, 62]];
  for (const [x, y, r] of yards) for (const [grow, color] of [[5, 'rgba(92,146,62,.3)'], [1, '#dcb877'], [-4, '#f3d79b'], [-14, '#f8e2ae']]) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(x, y, r + grow, (r + grow) * .92, 0, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 0; i < 700; i++) {
    const path = paths[Math.floor(next() * paths.length)], at = Math.floor(next() * (path.length - 1)), t = next();
    const x = path[at][0] + (path[at + 1][0] - path[at][0]) * t + (next() - .5) * 34;
    const y = path[at][1] + (path[at + 1][1] - path[at][1]) * t + (next() - .5) * 34;
    ctx.fillStyle = next() > .5 ? 'rgba(206,168,104,.4)' : 'rgba(255,244,210,.6)';
    ctx.beginPath(); ctx.ellipse(x, y, 1.2 + next() * 2.2, 1 + next() * 1.4, next() * 3, 0, 7); ctx.fill();
  }
  for (const [grow, color] of [[24, 'rgba(92,146,62,.35)'], [19, '#dcc28a'], [12, '#efdca9'], [2, '#5cb3bd']]) {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(pond.x, pond.y, pond.rx + grow, pond.ry + grow, 0, 0, Math.PI * 2); ctx.fill();
  }
  // Resting shadows, thrown away from the sun.
  const shade = (x, y, rx, ry, strength = .3) => {
    ctx.save(); ctx.translate(x + rx * .28, y - ry * .3); ctx.scale(rx, ry);
    const soft = ctx.createRadialGradient(0, 0, .25, 0, 0, 1);
    soft.addColorStop(0, 'rgba(46,92,60,' + strength + ')'); soft.addColorStop(.62, 'rgba(46,92,60,' + strength * .8 + ')'); soft.addColorStop(1, 'rgba(46,92,60,0)');
    ctx.fillStyle = soft; ctx.fillRect(-1, -1, 2, 2); ctx.restore();
  };
  for (const [x, y] of trees) shade(x, y, 58, 48, .36);
  for (const table of Object.values(tables)) shade(table.x, table.y, 62, 56, .34);
  shade(loveHouse.x, loveHouse.y, 94, 74, .4); shade(market.x, market.y - 12, 70, 40, .36);
  for (let i = 0; i < 420; i++) {
    const [tx, ty] = trees[Math.floor(next() * trees.length)];
    const x = tx + (next() - .5) * 210, y = ty + (next() - .5) * 170;
    ctx.fillStyle = next() > .5 ? 'rgba(255,190,210,.85)' : 'rgba(255,224,233,.85)';
    ctx.beginPath(); ctx.ellipse(x, y, 2.6, 1.6, next() * 3, 0, 7); ctx.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/** True where scattered plants would not sit on paths, water or furniture. */
export function openLawn(x, y) {
  if (Math.hypot((x - pond.x) / (pond.rx + 26), (y - pond.y) / (pond.ry + 26)) < 1) return false;
  if (Object.values(tables).some(t => Math.hypot(t.x - x, t.y - y) < 94)) return false;
  if (Math.abs(x - loveHouse.x) < 72 && Math.abs(y - loveHouse.y) < 78) return false;
  if (Math.hypot(x - market.x, y - market.y) < 72) return false;
  return !paths.some(path => path.some((p, i) => {
    if (!i) return false;
    const a = path[i - 1], dx = p[0] - a[0], dy = p[1] - a[1];
    const t = Math.min(1, Math.max(0, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) < 38;
  }));
}
