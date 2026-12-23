import * as THREE from 'three';
import { crags, exit, fire, flag, fold, gate, grotto, highlanderAt, highlanders, holds, isOpen, launch, laneHalf, ledge, levels, pool, scope, sheet, sledPath, sledge, slopes, stall, tents, terraces } from '../public/peak.mjs';
import { seeded } from '../public/ground.mjs';
import { stand, toX, toZ, unit } from './layout.mjs';
import { clock, repeated, shadows, toon } from './materials.mjs';
import { build, orb, seeThrough, slab, textPlate } from './scenery.mjs';

const both = make => [1, -1].flatMap(make);
const egg = (r, x, y, z, sx = 1, sy = 1, sz = 1, detail = 10) => new THREE.SphereGeometry(r, detail, Math.ceil(detail * .7)).scale(sx, sy, sz).translate(x, y, z);
const eyes = (x, y, z, r) => both(k => [[egg(r, k * x, y, z, .8, 1, .8, 7), '#2f2a38'], [egg(r * .38, k * (x + r * .3), y + r * .4, z + r * .6, 1, 1, 1, 5), '#ffffff']]);
const leg = (x, z, tall, r, color, hoof) => [[new THREE.CylinderGeometry(r, r * .8, tall, 7).translate(x, -tall / 2, z), color], [new THREE.CylinderGeometry(r * .95, r, tall * .24, 7).translate(x, -tall * .9, z), hoof]];

/** Light and air from the camp to the top. */
const moods = [
  { at: 0, air: '#bfe0ee', sky: '#fff9ef', ground: '#b9cf9c', sun: '#fff0d6', glow: 1.5, light: 1.85, near: 26, far: 62 },
  { at: 11, air: '#c6e0f2', sky: '#f6fbff', ground: '#bccbd0', sun: '#fff3e2', glow: 1.45, light: 1.8, near: 26, far: 64 },
  { at: 24, air: '#aed4f4', sky: '#ffffff', ground: '#c4d6ee', sun: '#fff6ea', glow: 1.4, light: 1.85, near: 28, far: 70 },
];
/** How wide the mountain is at a strip: it narrows towards the top and falls away beside the ground people walk on. */
const rims = levels.map(({ slope }, i) => slope ? null : [levels[i].left, levels[i].right]);
function rimAt(index, share) {
  const [left, right] = rims[index] ?? rims[index - 1];
  if (rims[index]) return [left, right];
  const [upLeft, upRight] = rims[index + 1];
  return [left + (upLeft - left) * share, right + (upRight - right) * share];
}

/** Slow waves over the ground, from -1 to 1: colours and heights change gently from place to place. */
const wave = (x, y) => Math.sin(x / 97 + Math.sin(y / 61) * 1.4) * .45 + Math.sin(y / 83 + x / 211) * .35 + Math.sin(x / 37 - y / 53) * .2;

/** Rock and snow in one faceted sheet. */
function terrain() {
  const left = -2000, right = 2900, wide = 150, rows = [], next = seeded(3131);
  // The camp also gets ground in front of it, the summit a slope behind it.
  for (let i = 0; i < 7; i++) rows.push({ y: terraces.camp.from + 700 - i * 100, strip: 0, share: 0 });
  levels.forEach((strip, index) => { const many = strip.slope ? 13 : 11; for (let i = 0; i < many; i++) rows.push({ y: strip.from + (strip.to - strip.from) * i / many, strip: index, share: i / many }); });
  for (let i = 0; i < 6; i++) rows.push({ y: terraces.summit.to - i * 110, strip: levels.length - 1, share: 1, over: i });
  const spots = [], tones = Object.fromEntries(Object.entries({ grass: '#93bf77', moss: '#86ad72', gravel: '#c9bd93', rock: '#ab9f97', dark: '#857b84', cold: '#a3a9bf', snow: '#f8fbff', shade: '#d8e5f5' }).map(([id, color]) => [id, new THREE.Color(color)]));
  for (const { y, strip, share, over = 0 } of rows) {
    const { slope, high, up, back, deep } = levels[strip], front = y > terraces.camp.from, [edgeLeft, edgeRight] = rimAt(strip, share);
    for (let i = 0; i <= wide; i++) {
      const x = left + (right - left) * i / wide, part = front ? 0 : share, h = high + up * part, z = (terraces.camp.from - 280) / unit - deep - back * part - (front ? (terraces.camp.from - y) / unit : 0) - over * 110 / unit;
      const beyond = Math.max(0, edgeLeft - 60 - x, x - edgeRight - 60) / unit, steady = slope ? x > slope.wall[0] - 40 && x < slope.wall[1] + 40 : beyond === 0;
      // The rock comes in layers. Where people climb it stays almost flat.
      const layer = slope ? Math.sin(h * 3.1 + x / 160) * .5 + (next() - .5) : 0, soft = slope && part > 0;
      let dy = slope ? (next() - .5) * (steady ? .1 : .3) : wave(x, y) * .05 + (next() - .5) * .03, dz = soft ? layer * (steady ? .1 : .42) : 0;
      // Low hills beside the camp, a long way down beside everything else.
      if (beyond) dy += strip < 1 ? Math.min(4, beyond * .42) + (next() - .3) * Math.min(.9, beyond * .2) : -Math.min(h + 1.5, beyond * .75 + beyond * beyond * .02) + (next() - .5) * Math.min(1.2, beyond * .4);
      if (over) dy -= over * over * .9;
      if (front && !beyond) dy -= Math.max(0, (y - terraces.camp.from - 60) / unit) * .12;
      spots.push({ x: toX(x) + (next() - .5) * (steady && !slope ? .3 : .45), y: h + dy - (slope && !steady ? .1 : .05), z: z + dz + (slope ? 0 : (next() - .5) * .25 * (part > 0 ? 1 : 0)), h, beyond, wave: wave(x, y), layer, chance: next() });
    }
  }
  const across = wide + 1, position = [], color = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), up = new THREE.Vector3(), tone = new THREE.Color();
  const paint = (one, two, three) => {
    a.copy(one); up.copy(b.copy(two)).sub(a); c.copy(three).sub(a); up.cross(c).normalize();
    const flat = Math.abs(up.y), h = (one.h + two.h + three.h) / 3, slow = (one.wave + two.wave + three.wave) / 3;
    if (flat > .84) {
      // Green in the camp, patches of snow around the spring, only snow above.
      const cold = Math.max(0, Math.min(1, h < 5 ? 0 : h < 12 ? .72 + slow * .9 : 1));
      tone.copy(tones.grass).lerp(tones.moss, one.beyond ? .8 : Math.max(0, slow) * .7).lerp(tones.gravel, Math.max(0, -slow) * (h < 5 ? .75 : .4)).lerp(tones.shade, cold);
      tone.lerp(tones.snow, cold * (.55 + slow * .45)).multiplyScalar(.985 + one.chance * .03);
    } else {
      tone.copy(tones.rock).lerp(tones.dark, Math.max(0, Math.min(1, .35 - one.layer * .5 + (one.chance - .5) * .3))).lerp(tones.cold, Math.min(1, h / 22));
      if (h > 5 && flat > .64) tone.lerp(tones.snow, Math.min(.55, (flat - .64) * 5));
    }
    for (const spot of [one, two, three]) { position.push(spot.x, spot.y, spot.z); color.push(tone.r, tone.g, tone.b); }
  };
  for (let row = 0; row < rows.length - 1; row++) for (let i = 0; i < wide; i++) {
    const at = row * across + i, one = spots[at], two = spots[at + 1], three = spots[at + across], four = spots[at + across + 1];
    if ((i + row) % 2) { paint(one, two, four); paint(one, four, three); } else { paint(one, two, three); paint(two, four, three); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, toon({ vertexColors: true, rim: 0 }));
  mesh.receiveShadow = true; mesh.frustumCulled = false;
  return mesh;
}

/** A band along a line of points: `cut` gives the corners of its profile at one point as [x, y, z]. */
function band(points, cut) {
  const position = [], index = [], many = cut(points[0], 0).length;
  points.forEach((point, i) => { for (const corner of cut(point, i)) position.push(...corner); });
  for (let i = 0; i < points.length - 1; i++) for (let k = 0; k < many - 1; k++) { const a = i * many + k, b = a + many; index.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

/** Trails cut into the slopes, with posts and a rope on the open side, and the small ledges on the walls. */
function paths() {
  const pieces = [], half = laneHalf / unit;
  slopes.forEach(({ trail, ledges }, level) => {
    const earth = ['#d8c39a', '#d9d2c4', '#e9eef5'][level], side = ['#a58f6f', '#9c938c', '#a9b1c4'][level];
    trail.slice(1).forEach(([bx, by], n) => {
      const [ax, ay] = trail[n], steps = 13, line = Array.from({ length: steps + 1 }, (_, i) => { const t = i / steps, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, spot = fold(x, y); return { x: toX(x), h: spot.h, z: spot.z, wave: Math.sin(i * 2.1 + n) * .05 }; });
      // Seen from above the band has to run from west to east.
      if (ax > bx) line.reverse();
      pieces.push([band(line, ({ x, h, z, wave }) => [[x, h + .035, z + half + .12 + wave], [x, h + .035, z - half - .3]]), earth], [band(line, ({ x, h, z, wave }) => [[x, h - 1.15, z + half * .3], [x, h - .16, z + half + .05 + wave], [x, h + .035, z + half + .12 + wave]]), side]);
      for (let i = 1; i < steps; i += 2) { const { x, h, z } = line[i]; pieces.push([new THREE.CylinderGeometry(.035, .045, .5, 5).translate(x, h + .24, z + half + .02), '#8a6242']); if (i + 2 < steps) { const { x: x2, h: h2 } = line[i + 2]; const long = Math.hypot(x2 - x, h2 - h); pieces.push([new THREE.CylinderGeometry(.018, .018, long, 4).rotateZ(Math.PI / 2 + Math.atan2(h2 - h, x2 - x)).translate((x + x2) / 2, (h + h2) / 2 + .4, z + half + .02), '#e8d9b0']); } }
    });
    for (const [x, y] of ledges) {
      const { h, z } = fold(x, y), wide = ledge.wide / unit;
      pieces.push([slab(wide * 2, .34, 1.35, toX(x), h - .17, z + .02, .1), '#9a93a0'], [slab(wide * 2 - .16, .1, 1.2, toX(x), h, z + .02, .05), level ? '#f3f8ff' : '#b9cf9c']);
      for (const k of [-1, 0, 1]) pieces.push([new THREE.DodecahedronGeometry(.42).scale(1.3, .8, .9).translate(toX(x) + k * wide * .7, h - .5, z + .1), k ? '#8a8390' : '#948c96']);
    }
  });
  const mesh = new THREE.Mesh(build(pieces.map(([shape, color]) => [shape, color])), toon({ vertexColors: true, rim: .1 }));
  mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
  return mesh;
}

/** The icy run for sleds: a trough with raised edges. */
function sledRun() {
  const line = sledPath.filter((_, i) => i % 3 === 0 || i === sledPath.length - 1).map(([x, y]) => ({ x: toX(x), ...fold(x, y) }));
  const side = new THREE.Vector3(), way = new THREE.Vector3(), up = new THREE.Vector3(), flat = new THREE.Vector3(0, 1, 0);
  const cut = profile => (point, i) => {
    const a = line[Math.max(0, i - 1)], b = line[Math.min(line.length - 1, i + 1)];
    way.set(b.x - a.x, b.h - a.h, b.z - a.z).normalize(); side.crossVectors(flat, way).normalize(); up.crossVectors(way, side).normalize();
    return profile.map(([wide, tall]) => [point.x + side.x * wide + up.x * tall, point.h + side.y * wide + up.y * tall, point.z + side.z * wide + up.z * tall]);
  };
  const mesh = new THREE.Mesh(build([[band(line, cut([[.52, .16], [.3, .09], [-.3, .09], [-.52, .16]])), '#bfe6ff'], [band(line, cut([[.95, -.12], [.82, .34], [.62, .36], [.52, .16]])), '#ffffff'], [band(line, cut([[-.52, .16], [-.62, .36], [-.82, .34], [-.95, -.12]])), '#ffffff']]),
    toon({ vertexColors: true, rim: .3, side: THREE.DoubleSide }));
  mesh.receiveShadow = true; mesh.frustumCulled = false;
  return mesh;
}

/** Everything built by hand: the camp, the spring, the grotto and the summit. */
function buildings() {
  const pieces = [], add = (spot, list) => { const { x, h, z } = stand(spot); for (const [shape, color] of list) pieces.push([shape.translate(x, h, z), color]); };
  const wood = '#9b6b43', light = '#c98f5e';
  tents.forEach((tent, i) => {
    const [cloth, trim] = [['#f0704f', '#fff0d0'], ['#3f9bdc', '#ffe08a']][i], r = tent.r / unit;
    add(tent, [[new THREE.CylinderGeometry(r * 1.12, r * 1.12, 2.5, 3, 1).rotateX(Math.PI / 2).rotateZ(Math.PI).scale(1, 1.05, 1).translate(0, r * .55, -.1), cloth], [new THREE.ConeGeometry(.5, 1.15, 3, 1).rotateY(Math.PI / 6).scale(1, 1, .1).translate(0, .56, 1.17), '#5b3a3a'],
      [slab(.12, .12, 2.7, 0, r * 1.72, -.1, .04), trim], ...both(k => [[new THREE.CylinderGeometry(.05, .05, 1.9, 5).rotateZ(k * .62).translate(k * .6, .85, 1.2), trim]])]);
  });
  add(fire, [...Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283; return [egg(.15, Math.cos(a) * .5, .06, Math.sin(a) * .5, 1, .8, 1, 6), i % 2 ? '#9a93a0' : '#b5aeb8']; }), ...[0, 1, 2].map(i => [new THREE.CylinderGeometry(.06, .07, .7, 6).rotateZ(1.2).rotateY(i * 2.1).translate(0, .16, 0), wood]),
    ...[[-1.5, .5, .5], [1.45, .7, -.6]].map(([x, z, turn]) => [new THREE.CylinderGeometry(.2, .2, 1.3, 9).rotateZ(Math.PI / 2).rotateY(turn).translate(x, .2, z), light])]);
  // The stall with ropes, boots and a striped roof.
  const counter = { x: (stall.wall[0] + stall.wall[2]) / 2, y: (stall.wall[1] + stall.wall[3]) / 2 };
  add(counter, [[slab(3.1, .9, .7, 0, .45, .45, .06), light], [slab(3.3, .12, .9, 0, .95, .45, .04), '#fff1cf'], ...both(k => [[slab(.14, 2.5, .14, k * 1.5, 1.25, .75, .04), wood], [slab(.14, 2.7, .14, k * 1.5, 1.35, -.7, .04), wood]]), [slab(3.1, 1.6, .12, 0, 1.2, -.75, .04), '#b98350'],
    ...Array.from({ length: 6 }, (_, i) => [slab(.58, .1, 2, -1.45 + i * .58, 2.62, .1, .04).rotateX(.12), i % 2 ? '#fff6e2' : '#e4703a']),
    ...[-.9, 0, .9].map((x, i) => [new THREE.TorusGeometry(.24, .07, 6, 14).translate(x, 1.35, -.6), ['#ffce3a', '#ff7f9d', '#7fd6a8'][i]]), ...both(k => [[slab(.2, .3, .16, k * .16 - .6, 1.16, .5, .06), '#ff7a3a'], [slab(.2, .12, .34, k * .16 - .6, 1.07, .58, .05), '#4b3a33']]), [new THREE.TorusGeometry(.22, .06, 6, 14).rotateX(Math.PI / 2).translate(.55, 1.07, .5), '#ffce3a'], [new THREE.TorusGeometry(.2, .06, 6, 14).rotateX(Math.PI / 2).translate(.55, 1.17, .5), '#ffdb6b']]);
  // Way home.
  for (const k of [-1, 1]) add({ x: exit.x + k * 62, y: exit.y + 10 }, [[new THREE.CylinderGeometry(.12, .15, 1.9, 7).translate(0, .95, 0), wood], [orb(.17, 0, 1.95, 0, 8), '#ffce3a']]);
  // Stones around the spring.
  for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283, r = 1 + (i % 3) * .05; add({ x: pool.x + Math.cos(a) * pool.rx * r, y: pool.y + Math.sin(a) * pool.ry * r }, [[new THREE.DodecahedronGeometry(.3 + i % 4 * .05).scale(1.2, .7, 1).rotateY(i), i % 2 ? '#b3a9a6' : '#988f94'], ...(i % 3 ? [] : [[egg(.24, 0, .17, 0, 1.2, .5, 1, 7), '#ffffff']])]); }
  add(pool, [[new THREE.CircleGeometry(1, 30).rotateX(-Math.PI / 2).scale(pool.rx / unit, 1, pool.ry / unit).translate(0, .012, 0), '#6b8f97']]);
  // Summit: the pole, the telescope, the start of the run and of the gliders.
  add({ x: flag.x, y: flag.y - 46 }, [[new THREE.CylinderGeometry(.05, .07, 3.4, 7).translate(0, 1.7, 0), '#f3f6fb'], [orb(.11, 0, 3.45, 0, 8), '#ffce3a'], ...[0, 1, 2, 3, 4].map(i => [new THREE.DodecahedronGeometry(.34 - i * .02).scale(1.2, .8, 1).translate(Math.cos(i * 1.26) * .42, .12, Math.sin(i * 1.26) * .36), i % 2 ? '#a8adc0' : '#c3c8d8'])]);
  add({ x: scope.x, y: scope.y - 40 }, [...[0, 1, 2].map(i => [new THREE.CylinderGeometry(.035, .045, 1.2, 5).translate(0, -.55, 0).rotateZ(.32).rotateY(i * 2.09).translate(0, 1.15, 0), wood]), [new THREE.CylinderGeometry(.13, .17, 1.1, 10).rotateX(1.2).translate(0, 1.35, .05), '#e8b84f'], [new THREE.CylinderGeometry(.19, .19, .12, 10).rotateX(1.2).translate(0, 1.54, .55), '#a5533f']]);
  add({ x: sledge.x + 5, y: sledge.y - 6 }, both(k => [[new THREE.CylinderGeometry(.07, .09, 2, 6).translate(k * .85, 1, 0), '#e4574d'], [slab(.5, .3, .06, k * .62, 1.85, 0, .02), '#ffffff']]));
  add(launch, [[slab(2.6, .12, 1.8, 0, .04, .6, .05), light], ...[-1, 0, 1].map(k => [slab(.06, .02, 1.7, k * .7, .12, .6, .01), '#8a6242']), [new THREE.CylinderGeometry(.04, .05, 2.4, 6).translate(-1.6, 1.2, 0), '#f3f6fb'], [new THREE.ConeGeometry(.2, .9, 9, 1, true).rotateZ(Math.PI / 2 + .2).translate(-1.12, 2.25, 0), '#ff8438']]);
  const mesh = new THREE.Mesh(build(pieces), toon({ vertexColors: true, rim: .15, side: THREE.DoubleSide }));
  mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
  return mesh;
}
/** The grotto: crystals in a half circle that glow from within. */
function crystals() {
  const next = seeded(606), pieces = [], colors = ['#8fd8ff', '#b79aff', '#ff9ddb', '#9af0e0'], { x, h, z } = stand(grotto);
  for (let i = 0; i < 46; i++) {
    const a = Math.PI * (1.03 + next() * .94), far = .92 + next() * .36, size = .35 + next() * .75, tall = size * (1.7 + next() * 1.3), px = Math.cos(a) * grotto.r * far / unit, pz = Math.sin(a) * grotto.r * .62 * far / unit;
    pieces.push([build([[new THREE.CylinderGeometry(size * .26, size * .32, tall, 6).translate(0, tall / 2, 0), '#ffffff'], [new THREE.ConeGeometry(size * .26, size * .55, 6).translate(0, tall + size * .27, 0), '#ffffff']]).rotateZ((next() - .5) * .8).rotateX((next() - .5) * .5).translate(x + px, h - .1, z + pz), colors[Math.floor(next() * 4)]]);
  }
  const mesh = new THREE.Mesh(build(pieces), toon({ vertexColors: true, rim: 1.1, emissive: '#5a4a9c', emissiveIntensity: .55 }));
  mesh.castShadow = true;
  return mesh;
}

const fir = () => build([[new THREE.CylinderGeometry(.1, .15, .5, 6).translate(0, .25, 0), '#7a5638'], ...[[.78, 1, .85], [.62, .9, 1.4], [.42, .8, 1.95]].flatMap(([r, tall, y], i) => [[new THREE.ConeGeometry(r, tall, 8).translate(0, y, 0), ['#3f7f62', '#478a6a', '#529674'][i]], [new THREE.ConeGeometry(r * .72, tall * .6, 8).translate(0, y + tall * .24, 0), '#f4faff']])]);
const boulder = () => build([[new THREE.IcosahedronGeometry(.68, 0).scale(1.1, .95, 1).translate(0, .3, 0), '#a39ca6'], [new THREE.IcosahedronGeometry(.42, 0).scale(1, .8, 1).translate(.5, .14, .3), '#b5aeb8'], [egg(.5, -.02, .72, -.05, 1.1, .4, 1, 8), '#fbfdff']]);

const coat = { goat: ['#f6f1e6', '#d9cfc0', '#6b5a50'], leopard: ['#eef0f5', '#ffffff', '#6f7488'] };
const animals = {
  goat: { size: .8, tall: 1.5, body: () => { const [fur, dark, horn] = coat.goat; return [[egg(.44, 0, .86, 0, .95, .92, 1.45, 14), fur], [egg(.3, 0, 1.12, .52, .82, 1.1, .85, 10), fur], [egg(.27, 0, 1.42, .72, .9, .92, 1.1, 12), fur], [egg(.15, 0, 1.33, .97, .95, .8, .9, 9), '#ffe1d2'], [egg(.035, 0, 1.39, 1.11, 1.2, .8, .8, 6), '#6b4a4a'], ...eyes(.15, 1.48, .91, .055),
    [new THREE.ConeGeometry(.09, .3, 6).rotateX(Math.PI - .2).translate(0, 1.12, .95), dark], ...both(k => [[new THREE.TorusGeometry(.24, .06, 6, 9, 2.3).rotateY(Math.PI / 2 + k * .3).rotateX(-.5).translate(k * .12, 1.6, .5), horn], [egg(.1, k * .28, 1.46, .66, 1.5, .5, .7, 7), dark], [egg(.06, k * .17, 1.37, .9, 1, .6, .4, 6), '#ffb7a8']]), [egg(.12, 0, 1.08, -.66, .8, 1.2, .8, 7), dark], [egg(.34, 0, .66, .1, .9, .5, 1.3, 9), dark]]; },
    legs: [[.24, .4], [-.24, .4], [.24, -.4], [-.24, -.4]], leg: [.6, .1, '#f6f1e6', '#6b5a50'], hip: .62 },
  leopard: { size: .84, tall: 1.35, body: () => { const [fur, white, spot] = coat.leopard; return [[egg(.4, 0, .72, 0, .95, .9, 1.6, 14), fur], [egg(.3, 0, .6, .1, .9, .7, 1.35, 10), white], [egg(.4, 0, 1.08, .74, 1, .88, .9, 14), fur], [egg(.17, 0, .98, 1.06, 1.15, .75, .7, 9), white], [egg(.05, 0, 1.05, 1.17, 1.2, .8, .7, 6), '#ff9db5'], ...eyes(.17, 1.14, 1.03, .065),
    ...both(k => [[egg(.13, k * .27, 1.42, .66, 1, 1, .6, 8), fur], [egg(.08, k * .27, 1.41, .71, 1, 1, .5, 7), '#ffb7c5'], [egg(.055, k * .23, 1.02, 1.03, 1, .6, .4, 6), '#ffb7c5'], ...[[.3, .9, .35], [.36, .7, .05], [.33, .92, -.2], [.3, .72, -.42], [.2, 1.05, .1], [.16, 1.05, -.35], [.3, 1.25, .5]].map(([x, y, z], i) => [new THREE.TorusGeometry(.065 - i % 2 * .012, .022, 5, 8).rotateY(k * 1.25).translate(k * x, y, z), spot])])]; },
    legs: [[.22, .42], [-.22, .42], [.22, -.42], [-.22, -.42]], leg: [.5, .125, '#eef0f5', '#ffffff'], hip: .52, tail: true },
};

/** The mountain. Like the sea floor it is only built when somebody goes there, or in a quiet moment before. */
export function createPeak(scene, { detail = 1 } = {}) {
  const group = new THREE.Group(), plain = toon({ vertexColors: true });
  group.visible = false;
  const glow = crystals();
  group.add(terrain(), paths(), sledRun(), buildings(), glow);
  const pool3 = (geometry, material, count, shadow) => {
    const mesh = new THREE.InstancedMesh(geometry, repeated(material), count);
    mesh.customDepthMaterial = shadows.repeated; mesh.frustumCulled = false; mesh.castShadow = Boolean(shadow); mesh.receiveShadow = false;
    group.add(mesh);
    return mesh;
  };
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ'), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  const put = (mesh, index, x, y, z, turn, size, pitch = 0, tall = size) => mesh.setMatrixAt(index, m.compose(p.set(x, y, z), q.setFromEuler(e.set(pitch, turn, 0)), s.set(size, tall, size)));

  // Trees: the solid ones plus a forest around the camp.
  const next = seeded(4242), trees = crags.filter(({ tree }) => tree).map(spot => ({ ...stand(spot), size: spot.size, turn: spot.turn }));
  for (let i = 0; i < 110 * detail; i++) {
    const west = next() < .5, x = west ? terraces.camp.left - 40 - next() * 900 : terraces.camp.right + 60 + next() * 900, y = terraces.camp.from + 260 - next() * 860, beyond = Math.max(0, terraces.camp.left - 60 - x, x - terraces.camp.right - 60) / unit;
    trees.push({ x: toX(x), h: Math.min(4, beyond * .42) - .1, z: toZ(y), size: .9 + next() * .7, turn: next() * 6 });
  }
  const forest = pool3(fir(), seeThrough(toon({ vertexColors: true })), trees.length, true), stones = crags.filter(({ tree }) => !tree), rocks = pool3(boulder(), plain, stones.length, true);
  trees.forEach(({ x, h, z, size, turn }, i) => put(forest, i, x, h, z, turn, size));
  stones.forEach((spot, i) => { const { x, h, z } = stand(spot); put(rocks, i, x, h, z, spot.turn, spot.size); });
  // Small things on the ground: tufts and flowers below, drifts of snow above.
  const tufts = [], drifts = [];
  for (const [name, { from, to, left, right }] of Object.entries(terraces)) for (let i = 0; i < ({ camp: 210, spring: 110, cave: 40, summit: 26 }[name]) * detail; i++) {
    const x = left + 20 + next() * (right - left - 40), y = from - 14 - next() * (from - to - 28), spot = { x: toX(x), ...sheet(y), turn: next() * 6, size: .7 + next() * .8 };
    if (!isOpen(x, y)) continue;
    if (name === 'camp' || name === 'spring' && next() < .45) tufts.push({ ...spot, color: ['#7fb866', '#8cc473', '#ffe08a', '#f5a9c8', '#9fc6f5'][next() < .7 ? Math.floor(next() * 2) : 2 + Math.floor(next() * 3)] });
    else drifts.push(spot);
  }
  const grass = pool3(build([0, 1, 2, 3, 4].map(i => [new THREE.ConeGeometry(.045, .3 + i % 3 * .1, 4).translate(0, .15, 0).rotateZ((i - 2) * .28).rotateY(i * 1.3).translate(Math.cos(i * 1.3) * .08, 0, Math.sin(i * 1.3) * .08), '#ffffff'])), toon({ vertexColors: true, sway: .12 }), tufts.length);
  tufts.forEach(({ x, h, z, turn, size, color }, i) => { put(grass, i, x, h - .03, z, turn, size); grass.setColorAt(i, c.set(color)); });
  const mounds = pool3(build([[egg(.5, 0, 0, 0, 1.5, .34, 1, 14), '#eef4fd'], [egg(.34, .5, -.02, .2, 1.2, .4, 1, 11), '#e6eefa']]), plain, drifts.length);
  drifts.forEach(({ x, h, z, turn, size }, i) => put(mounds, i, x, h - .04, z, turn, size));
  mounds.receiveShadow = true;
  const grips = pool3(new THREE.DodecahedronGeometry(.2).scale(1.25, .8, .75), toon({ rim: .3 }), holds.flat().length, true), tints = ['#ff8a5c', '#ffd25e', '#7fd6a8', '#7fb8f5', '#f59ac5'];
  let count = 0;
  holds.forEach((list, index) => { const { up, back } = slopes[index], lean = Math.atan2(back, up); for (const hold of list) { const { h, z } = fold(hold.x, hold.y); put(grips, count, toX(hold.x), h + .06, z + .09, 0, hold.size * 1.15, -lean); grips.setColorAt(count++, c.set(tints[(count * 7 + index) % tints.length])); } });

  // Warm water with rings, fire, snow, the flag, ropes.
  const bath = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2).scale(pool.rx / unit, 1, pool.ry / unit), toon({ color: '#6fd6d8', transparent: true, opacity: .8, rim: 0, paint: 'float ring = sin(length(p.xz * vec2(1., 1.7)) * 5. - uTime * 1.6) + sin(p.x * 3.1 + uTime * .9); diffuseColor.rgb += vec3(.32) * smoothstep(1.25, 1.75, ring);' }));
  const water = stand(pool);
  bath.position.set(water.x, water.h + .14, water.z);
  const flame = new THREE.Mesh(build([[new THREE.ConeGeometry(.26, .8, 7).translate(0, .4, 0), '#ff8a2c'], [new THREE.ConeGeometry(.16, .55, 7).translate(.02, .3, .1), '#ffe06a'], [new THREE.ConeGeometry(.14, .5, 6).rotateZ(.25).translate(-.16, .28, 0), '#ffb03a']]), new THREE.MeshBasicMaterial({ vertexColors: true })), hearth = stand(fire);
  flame.position.set(hearth.x, hearth.h + .14, hearth.z);
  const cloth = new THREE.PlaneGeometry(1.9, .95, 12, 3).translate(.95, 0, 0), rest = cloth.attributes.position.array.slice(), mast = stand({ x: flag.x, y: flag.y - 46 });
  let banner = new THREE.Mesh(cloth, textPlate('Đỉnh núi', { back: '#e4574d', ink: '#ffffff', height: 128 })), written = '';
  banner.material.side = THREE.DoubleSide; banner.position.set(mast.x + .06, mast.h + 2.85, mast.z); banner.castShadow = true;
  const flakes = new THREE.BufferGeometry(), room = [30, 14, 26], many = Math.round(260 * detail), dice = seeded(17);
  flakes.setAttribute('position', new THREE.BufferAttribute(Float32Array.from({ length: many * 3 }, (_, i) => dice() * room[i % 3]), 3));
  const snow = new THREE.Points(flakes, new THREE.ShaderMaterial({ uniforms: { uTime: clock, uEye: { value: new THREE.Vector3() }, uShow: { value: 0 } }, transparent: true, depthWrite: false,
    vertexShader: `uniform float uTime; uniform vec3 uEye; const vec3 room = vec3(${room.map(value => value.toFixed(1)).join(',')});
      void main(){ vec3 at = mod(position + vec3(uTime * .55 + sin(uTime * .7 + position.y) * .4, -uTime * 1.15, uTime * .2) - uEye, room) - room * vec3(.5, .2, .55) + uEye; vec4 eye = viewMatrix * vec4(at, 1.); gl_Position = projectionMatrix * eye; gl_PointSize = 62. / -eye.z * (.7 + fract(position.x) * .7); }`,
    fragmentShader: 'uniform float uShow; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(1., 1., 1., uShow * smoothstep(.5, .15, d)); }' }));
  snow.frustumCulled = false; snow.renderOrder = 3;
  group.add(bath, flame, banner, snow);
  const lines = new Map(), hemp = toon({ color: '#ffd25e', rim: .3 });
  /** A rope from the upper edge of a wall down to its foot. */
  function rope({ slope, x }) {
    const { from, to } = slopes[slope], points = Array.from({ length: 15 }, (_, i) => { const spot = sheet(to - 22 + (from - to + 16) * i / 14); return new THREE.Vector3(toX(x) + Math.sin(i * 1.4) * .05, spot.h + .16, spot.z + .2); });
    const mesh = new THREE.Mesh(build([[new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 42, .055, 5), '#ffffff'], ...[2, 4, 6, 8, 10, 12].map(i => [orb(.1, points[i].x, points[i].y, points[i].z, 7), '#ffffff']), [new THREE.CylinderGeometry(.06, .09, .6, 6).translate(points[0].x, points[0].y + .1, points[0].z - .1), '#e4574d']]), hemp);
    mesh.castShadow = true; mesh.frustumCulled = false;
    group.add(mesh);
    return mesh;
  }
  const beasts = Object.fromEntries(Object.entries(animals).map(([id, { size, body, legs, leg: [tall, r, fur, hoof], hip, tail }]) => {
    const root = new THREE.Group(), trunk = new THREE.Mesh(build(body()), plain), parts = legs.map(([x, z]) => { const mesh = new THREE.Mesh(build(leg(0, 0, tall, r, fur, hoof)), plain); mesh.position.set(x, hip, z); mesh.castShadow = true; root.add(mesh); return mesh; });
    if (tail) { const mesh = new THREE.Mesh(build(Array.from({ length: 7 }, (_, i) => [egg(.13 + i * .008, 0, Math.sin(i * .5) * .16, -i * .16, 1, 1, 1.1, 8), i % 2 ? '#c9cedb' : '#eef0f5'])), plain); mesh.position.set(0, .82, -.58); root.add(mesh); parts.tail = mesh; }
    trunk.castShadow = true; root.add(trunk); root.scale.setScalar(size); root.visible = false;
    group.add(root);
    return [id, { root, parts, turn: 0, step: 0 }];
  }));
  scene.add(group);

  const mood = { air: new THREE.Color(), sky: new THREE.Color(), ground: new THREE.Color(), sun: new THREE.Color(), glow: 1.5, light: 1.8, near: 26, far: 62 };
  /** Light at a height. */
  function shine(h) {
    const i = h < moods[1].at ? 0 : 1, a = moods[i], b = moods[i + 1], t = Math.max(0, Math.min(1, (h - a.at) / (b.at - a.at)));
    for (const id of ['air', 'sky', 'ground', 'sun']) mood[id].set(a[id]).lerp(c.set(b[id]), t);
    for (const id of ['glow', 'light', 'near', 'far']) mood[id] = a[id] + (b[id] - a[id]) * t;
  }
  shine(0);
  return {
    group, mood, shine,
    leave() {},
    update(delta, now, time, eye, { ropes, flag: owner }, still, contact, effects) {
      shine(eye.y);
      const near = (spot, room = 0) => Math.abs(spot.x - eye.x) < 13 + room && Math.abs(spot.z - eye.z) < 16 + room;
      if (written !== (owner?.name ?? '')) {
        written = owner?.name ?? '';
        const old = banner.material;
        banner.material = textPlate(written || 'Đỉnh núi', { back: '#e4574d', ink: '#ffffff', height: 128 });
        banner.material.side = THREE.DoubleSide; old.map.dispose(); old.dispose();
      }
      banner.visible = near(mast, 6);
      if (banner.visible) {
        const at = cloth.attributes.position;
        for (let i = 0; i < at.count; i++) { const x = rest[i * 3]; at.setXYZ(i, x, rest[i * 3 + 1] + Math.sin(now / 420 + x) * .03 * x, Math.sin(now / 190 + x * 2.6) * .13 * Math.min(1, x)); }
        at.needsUpdate = true;
      }
      flame.visible = near(hearth, 2);
      flame.scale.set(1 + Math.sin(now / 90) * .08, 1 + Math.sin(now / 130) * .16 + Math.sin(now / 47) * .07, 1); flame.rotation.y = now / 700;
      if (!still && near(water, 1) && Math.random() < delta * 7) { const a = Math.random() * 6.283, r = Math.random(); effects.steam(water.x + Math.cos(a) * r * 2.8, water.h + .3, water.z + Math.sin(a) * r * 1.5); }
      glow.material.emissiveIntensity = .5 + Math.sin(now / 900) * .16;
      snow.visible = !still && eye.y > 5;
      snow.material.uniforms.uShow.value = Math.min(.9, (eye.y - 5) / 6);
      snow.material.uniforms.uEye.value.set(eye.x, eye.y, eye.z);
      for (const { id, slope, x } of ropes) { const key = id + slope + x; if (!lines.has(key)) lines.set(key, rope({ slope, x })); }
      for (const [key, mesh] of lines) if (!ropes.some(({ id, slope, x }) => id + slope + x === key)) { mesh.removeFromParent(); mesh.geometry.dispose(); lines.delete(key); }
      for (const [id, beast] of Object.entries(beasts)) {
        const at = highlanderAt(id, time), spot = stand(at), { root, parts } = beast;
        root.visible = near(spot, 2);
        if (!root.visible) continue;
        beast.step += delta * at.speed * 7;
        const aim = at.speed ? Math.atan2(at.vx, at.vy) : beast.turn, swing = at.speed ? Math.sin(beast.step) * .55 : 0;
        beast.turn += Math.atan2(Math.sin(aim - beast.turn), Math.cos(aim - beast.turn)) * Math.min(1, delta * 4);
        root.position.set(spot.x, spot.h + Math.abs(Math.sin(beast.step)) * (at.speed ? .05 : 0), spot.z); root.rotation.y = beast.turn;
        parts.forEach((part, i) => { part.rotation.x = i === 0 || i === 3 ? swing : -swing; });
        if (parts.tail) { parts.tail.rotation.y = Math.sin(now / 600) * .5; parts.tail.rotation.x = -.3 + Math.sin(now / 900) * .15; }
        Object.assign(beast, { x: at.x, y: at.y });
        contact.add(spot.x, spot.z, .5, spot.h + .03);
      }
    },
    /** Animals in the picture, for labels. */
    get beasts() { return Object.entries(beasts).filter(([, { root }]) => root.visible).map(([id, { root, x, y }]) => ({ id, x, y, spot: root.position, tall: animals[id].tall, ...highlanders[id] })); },
    cheer(id) { return beasts[id]?.root.visible ? beasts[id].root.position : null; },
  };
}

/** The gate on the land behind the pine forest, with the mountain rising in the distance. */
export function createGate(land) {
  const pieces = [], at = [toX(gate.x), 0, toZ(gate.y)], snow = '#f7fbff', next = seeded(99);
  for (const k of [-1, 1]) pieces.push([slab(.62, 2.7, .62, k * 1.65, 1.35, 0, .12), '#a39ca6'], [slab(.82, .3, .82, k * 1.65, 2.75, 0, .1), '#b5aeb8'], [egg(.44, k * 1.65, 2.95, 0, 1, .5, 1, 9), snow], [new THREE.DodecahedronGeometry(.5).translate(k * 2.25, .2, .25), '#948c96']);
  pieces.push([slab(4.3, .42, .5, 0, 3.12, 0, .1), '#9b6b43'], [slab(4, .14, .56, 0, 3.38, 0, .06), snow]);
  // Three ridges far behind the last trees.
  for (const [x, z, r, tall] of [[-9, -17, 9, 9], [1, -21, 12, 14], [11, -18, 9, 8.5]]) {
    const cone = new THREE.ConeGeometry(r, tall, 9, 4), p = cone.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) < tall / 2 - .1) p.setXYZ(i, p.getX(i) * (.86 + next() * .28), p.getY(i), p.getZ(i) * (.86 + next() * .28));
    pieces.push([cone.translate(x, tall / 2 - 1, z), '#9aa3b5'], [new THREE.ConeGeometry(r * .46, tall * .46, 9).translate(x, tall * .77 - .95, z + .05), snow]);
  }
  const mesh = new THREE.Mesh(build(pieces), toon({ vertexColors: true, rim: .12 }));
  mesh.position.set(...at); mesh.castShadow = true;
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, .5), textPlate('Núi Tuyết', { width: 320, height: 64, back: '#fff1cf' }));
  sign.position.set(at[0], 3.12, at[2] + .27);
  land.add(mesh, sign);
  return { mesh, sign };
}
/** What somebody rides on the way down: a sled or a glider. */
export function createCraft(kind) {
  const root = new THREE.Group(), material = toon({ vertexColors: true, side: THREE.DoubleSide, rim: .3 });
  root.add(new THREE.Mesh(kind === 'sled'
    ? build([[slab(.72, .09, 1.35, 0, .24, 0, .04), '#e4703a'], ...both(k => [[slab(.07, .07, 1.5, k * .3, .05, 0, .03), '#8a5a3a'], [slab(.07, .24, .07, k * .3, .15, .4, .02), '#8a5a3a'], [slab(.07, .24, .07, k * .3, .15, -.4, .02), '#8a5a3a'], [new THREE.TorusGeometry(.17, .035, 5, 8, 2.2).rotateY(Math.PI / 2).translate(k * .3, .22, .74), '#8a5a3a']]), [slab(.6, .06, .5, 0, .31, -.3, .03), '#ffd25e']])
    : build([...Array.from({ length: 9 }, (_, i) => { const a = (i - 4) * .2; return [new THREE.PlaneGeometry(.62, 1.35, 2, 3).rotateX(-Math.PI / 2 + .1).translate(0, 0, 0).rotateZ(-a * .9).translate(Math.sin(a) * 2.9, Math.cos(a) * 1.7 + 1, -.1), ['#ff6f61', '#fff6e2', '#ffd25e'][i % 3]]; }),
      ...both(k => [-.4, .4].flatMap(z => [1.05, 2.1].map(x => { const top = new THREE.Vector3(k * x, 2.62 - x * x * .13, z), from = new THREE.Vector3(k * .22, .95, 0), long = top.distanceTo(from); return [new THREE.CylinderGeometry(.012, .012, long, 3).translate(0, long / 2, 0).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.clone().sub(from).normalize())).translate(from.x, from.y, from.z), '#ffffff']; })))]), material));
  root.children[0].castShadow = true;
  return { id: kind, root, dispose() { root.removeFromParent(); root.children[0].geometry.dispose(); material.dispose(); } };
}
