import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { barn, bounds, fields, gates, height, lake, regionAt, regions, seeded, trailDistance, width, woods } from '../public/world.mjs';
import { toon } from './materials.mjs';
import { build, drum, orb, seeThrough, slab, textPlate, water } from './scenery.mjs';
import { fromX, fromZ, toX, toZ, unit } from './layout.mjs';

const margin = 1000;
const area = { left: bounds.left - margin, top: bounds.top - margin, width: bounds.right - bounds.left + margin * 2, height: bounds.bottom - bounds.top + margin * 2 };
const farmYard = (x, y) => fields.some(field => Math.abs(x - field.x) < 122 && Math.abs(y - field.y) < 92) || Math.abs(x - barn.x) < 100 && Math.abs(y - barn.y) < 84;
const inLake = (x, y, grow = 1.16) => Math.hypot((x - lake.x) / lake.rx, (y - lake.y) / lake.ry) < grow;
const inVillage = (x, y) => x > -14 && x < width + 14 && y > -14 && y < height + 14;

/** Low-detail map of the land: rgb is the grass colour, alpha the distance to the nearest trail. */
function landMap(detail) {
  const cell = detail < 1 ? 16 : 12, w = Math.ceil(area.width / cell), h = Math.ceil(area.height / cell);
  const data = new Uint8Array(w * h * 4), colors = Object.fromEntries(Object.entries(regions).map(([id, { color }]) => [id, new THREE.Color(color).convertLinearToSRGB().toArray()]));
  const next = seeded(9), around = [[0, 0], [90, 20], [-80, 50], [20, -90], [-40, -70], [60, 80]];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = area.left + (i + .5) * cell, y = area.top + (j + .5) * cell, sum = [0, 0, 0], at = (j * w + i) * 4;
    const bendX = Math.sin(y / 130) * 46, bendY = Math.sin(x / 150) * 46;
    for (const [dx, dy] of around) colors[regionAt({ x: x + dx + bendX, y: y + dy + bendY })].forEach((value, axis) => { sum[axis] += value / around.length; });
    const shade = (.97 + next() * .05) * 255;
    for (let axis = 0; axis < 3; axis++) data[at + axis] = Math.min(255, sum[axis] * shade);
    data[at + 3] = Math.min(255, trailDistance(x, y) * 2);
  }
  const map = new THREE.DataTexture(data, w, h);
  map.magFilter = map.minFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  return map;
}

function land(detail) {
  const material = new THREE.MeshLambertMaterial({ color: '#ffffff' }), map = { value: landMap(detail) };
  const clearings = Object.values(regions).filter(({ r }) => r).map(({ x, y, r }) => `clear = max(clear, 1. - smoothstep(${(r * .5).toFixed(1)}, ${(r + 24).toFixed(1)}, distance(at, vec2(${x.toFixed(1)}, ${y.toFixed(1)})) + wobble * 16.));`).join('\n');
  material.onBeforeCompile = shader => {
    shader.uniforms.uLand = map;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPlace;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPlace = position.xz;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vPlace; uniform sampler2D uLand;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float grain(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
      vec3 paint(vec3 c) { return pow(c, vec3(2.2)); }`).replace('#include <color_fragment>', `
      vec2 at = vPlace * ${unit}. + vec2(${width / 2}., ${height / 2}.);
      vec4 land = texture2D(uLand, (at - vec2(${area.left}., ${area.top}.)) / vec2(${area.width}., ${area.height}.));
      float soft = grain(vPlace * .55), fine = grain(vPlace * 5.5), wobble = grain(vPlace * 1.7) * 2. - 1.;
      vec3 grass = land.rgb * (.9 + soft * .17 + fine * .045);
      float clear = 0.;
      ${clearings}
      grass = mix(grass, grass * 1.05 + vec3(.05, .05, .015), clear * .8);
      float away = land.a * 127.5 + wobble * 3.;
      vec3 sand = mix(vec3(.973, .886, .682), vec3(.953, .843, .608), smoothstep(14., 21., away)) * (.97 + fine * .06);
      grass = mix(grass * mix(.86, 1., smoothstep(27., 38., away)), vec3(.863, .722, .467), 1. - smoothstep(26., 29., away));
      vec3 color = mix(grass, sand, 1. - smoothstep(23., 26., away));
      float shore = length((at - vec2(${lake.x}., ${lake.y}.)) / vec2(${lake.rx}., ${lake.ry}.)) + wobble * .012;
      color = mix(color, vec3(.937, .863, .663), 1. - smoothstep(1.1, 1.14, shore));
      color = mix(color, vec3(.36, .7, .74), 1. - smoothstep(1., 1.02, shore));
      diffuseColor.rgb = paint(color);`);
  };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(area.width / unit, area.height / unit).rotateX(-Math.PI / 2).translate(toX(area.left + area.width / 2), 0, toZ(area.top + area.height / 2)), material);
  mesh.position.y = -.02;
  mesh.receiveShadow = true;
  return mesh;
}

/** Trees past the edge of the land. Nobody walks there, so they exist only on screen. */
function frontier() {
  const next = seeded(31), list = [];
  for (let y = bounds.top - 560; y < bounds.bottom + 380; y += 84) for (let x = bounds.left - 620; x < bounds.right + 620; x += 92) {
    if (x > bounds.left + 10 && x < bounds.right - 10 && y > bounds.top + 10 && y < bounds.bottom - 10) continue;
    const spot = { x: x + (next() - .5) * 60, y: y + (next() - .5) * 54, size: 1 + next() * .5, turn: next() * 6.28 };
    list.push({ ...spot, kind: regions[regionAt(spot)].tree ?? 'leafy' });
  }
  return list;
}

const cane = () => build([[0, 0, 2.9, .09], [.34, .2, 3.5, .1], [-.3, .24, 3.2, .085], [.1, -.34, 2.6, .08], [-.2, -.22, 3.7, .09]].flatMap(([x, z, tall, r], n) => {
  const lean = (n - 2) * .035, pieces = [];
  for (let y = 0; y < tall; y += .55) pieces.push([new THREE.CylinderGeometry(r * .93, r, .53, 7, 1, y + .55 < tall).translate(x + lean * y, y + .27, z), n % 2 ? '#8cc65a' : '#7ab84e'], [new THREE.CylinderGeometry(r * 1.12, r * 1.12, .05, 7, 1, true).translate(x + lean * y, y + .53, z), '#c5e08a']);
  for (let k = 0; k < 7; k++) {
    const a = k * 2.4 + n, y = tall * (.52 + k * .075), far = .24 + (k % 3) * .07;
    pieces.push([new THREE.SphereGeometry(1, 5, 3).scale(.32, .04, .1).rotateZ(-.35).rotateY(-a).translate(x + lean * y + Math.cos(a) * far, y, z + Math.sin(a) * far), k % 2 ? '#6fb34b' : '#9bd062']);
  }
  return pieces;
}));

/** Draws only what is near the camera out of long lists of spots, with a fixed number of draw calls. */
function streamed(parts, spots, limit) {
  const meshes = parts.map(([geometry, material, shadow]) => {
    const mesh = new THREE.InstancedMesh(geometry, material, limit);
    mesh.frustumCulled = false; mesh.count = 0; mesh.castShadow = Boolean(shadow); mesh.receiveShadow = false;
    return mesh;
  });
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  return {
    meshes,
    refill(view) {
      let used = 0;
      for (const spot of typeof spots === 'function' ? spots(view) : spots) {
        const x = toX(spot.x), z = toZ(spot.y);
        if (Math.abs(x - view.x) > view.wide || z < view.z - view.deep || z > view.z + view.near || used >= limit) continue;
        m.compose(p.set(x, 0, z), q.setFromAxisAngle(up, spot.turn ?? 0), s.setScalar(spot.size ?? 1));
        for (const mesh of meshes) { mesh.setMatrixAt(used, m); if (spot.color) mesh.setColorAt(used, c.set(spot.color)); }
        used++;
      }
      for (const mesh of meshes) { mesh.count = used; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; }
    },
  };
}

const growth = {
  farm: { tuft: ['#a9cf57', '#c2dd6d'], bloom: ['#fff3a6', '#ffffff', '#ffcf7a'], many: 1 },
  pine: { tuft: ['#5fa45c', '#7dbc68'], bloom: ['#cfe3ff', '#ffffff', '#b9c8ff'], many: 1.1 },
  bamboo: { tuft: ['#8fc867', '#a8d97b'], bloom: ['#ffe3f0', '#ffffff', '#fff0a6'], many: 1 },
  savanna: { tuft: ['#d8b957', '#ecd07a'], bloom: ['#ffb25c', '#fff0a6', '#ff8f6b'], many: 1.6 },
  mushroom: { tuft: ['#6fae8c', '#8cc7a4'], bloom: ['#d9b3ff', '#b3e6ff', '#ffc4ee'], many: 1 },
  maple: { tuft: ['#cf9b4c', '#b9b45c'], bloom: ['#ff9b5c', '#ffd27a', '#e9664c'], many: 1.2 },
};
/** Grass and flowers grow from the cell number, so they need no storage however large the land is. */
function meadow(kind, detail, share, size) {
  const step = 44;
  return function* (view) {
    const x0 = Math.floor(fromX(view.x - view.wide) / step), x1 = Math.ceil(fromX(view.x + view.wide) / step);
    const y0 = Math.floor(fromZ(view.z - view.deep) / step), y1 = Math.ceil(fromZ(view.z + view.near) / step);
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
      const next = seeded(i * 73856093 ^ j * 19349663 ^ share * 1000);
      const x = (i + next()) * step, y = (j + next()) * step, region = regionAt({ x, y });
      const set = growth[region];
      if (!set || inVillage(x, y) || next() > share * set.many * detail || trailDistance(x, y) < 31 || inLake(x, y) || farmYard(x, y)) continue;
      const colors = set[kind], color = colors[Math.floor(next() * colors.length)];
      for (let n = kind === 'bloom' ? 3 : 2; n; n--) yield { x: x + (next() - .5) * 30, y: y + (next() - .5) * 26, turn: next() * 6, size: size * (.8 + next() * .6), color };
    }
  };
}

const sky = { village: '#cdebd9', farm: '#dcefcd', pine: '#b9dccb', bamboo: '#d5edc4', savanna: '#f6e4b4', mushroom: '#bcd6dc', maple: '#f3d7b4' };
const drift = { pine: ['#d9f0dc', '#ffffff'], bamboo: ['#a9d97b', '#c8e89a'], savanna: ['#fff0b8', '#f7d98a'], mushroom: ['#c8fff0', '#e3c8ff', '#fff6b0'], maple: ['#f29a3f', '#e2663a', '#f9c45c'], farm: ['#fff3c0', '#ffffff'] };

function gate({ x, y, turn, text }) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(build([...[-1.12, 1.12].flatMap(side => [[drum(.13, .16, 2.3, side, 1.15, 0, 10), '#b77d4f'], [orb(.2, side, 2.36, 0, 10), '#e8b679'], [drum(.2, .24, .16, side, .08, 0, 10), '#96633f']]),
    [slab(2.7, .16, .2, 0, 2.02, 0, .06), '#c98f5e'], [slab(1.9, .5, .12, 0, 1.68, .02, .08), '#dba872'],
    ...Array.from({ length: 15 }, (_, i) => [orb(.12 + (i % 3) * .03, -1.15 + i * .165, 2.2 + Math.sin(i / 14 * Math.PI) * .22, (i % 2) * .08 - .04, 8), i % 4 === 1 ? '#ffb3cb' : i % 4 === 3 ? '#ffe07a' : '#7dbf58'])]), toon({ vertexColors: true })));
  const plate = textPlate(text, { width: 384, height: 88, font: 'bold 46px system-ui' });
  for (const side of [0, Math.PI]) {
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.76, .4), plate);
    sign.position.set(0, 1.68, side ? -.05 : .09); sign.rotation.y = side;
    group.add(sign);
  }
  group.position.set(toX(x), 0, toZ(y)); group.rotation.y = turn;
  return group;
}

/** Everything outside the village fence. */
export function createWilds(library, scene, effects, { detail = 1 } = {}) {
  const group = new THREE.Group(), { geometry } = library;
  const bark = seeThrough(toon({ vertexColors: true })), solid = seeThrough(toon({ vertexColors: true })), plain = toon({ vertexColors: true });
  const leaves = seeThrough(toon({ vertexColors: true, sway: .02, rim: .3 })), reedy = seeThrough(toon({ vertexColors: true, sway: .035, rim: .2 }));
  const trees = [...woods, ...frontier()], of = kind => trees.filter(tree => tree.kind === kind);
  const stem = drum(.16, .24, .9, 0, .4, 0, 9);
  const blade = mergeGeometries([-.06, 0, .06].map((x, i) => new THREE.ConeGeometry(.026, .2 + i % 2 * .1, 3).translate(x, .1, (i % 2) * .03)));
  const bloom = build([...Array.from({ length: 5 }, (_, i) => [new THREE.SphereGeometry(.056, 6, 3).scale(1, .45, 1).translate(Math.cos(i * 1.257) * .065, .22, Math.sin(i * 1.257) * .065), '#ffffff']), [orb(.038, 0, .235, 0, 5), '#ffc845'], [drum(.01, .012, .22, 0, .11, 0, 4), '#6fae4e']]);
  const stone = [], bush = [], cap = [], next = seeded(23);
  for (const { x, y, r } of Object.values(regions)) if (r) for (let n = 0; n < 16; n++) {
    const a = next() * 6.28, far = r + 8 + next() * 46, spot = { x: x + Math.cos(a) * far, y: y + Math.sin(a) * far * .96, turn: next() * 6, size: .5 + next() * .6 };
    if (trailDistance(spot.x, spot.y) > 46) (n % 3 ? bush : stone).push(spot);
  }
  for (let n = 0; n < 34; n++) { const a = n / 34 * 6.283; stone.push({ x: lake.x + Math.cos(a) * (lake.rx + 14), y: lake.y + Math.sin(a) * (lake.ry + 12), turn: next() * 6, size: .5 + next() * .45 }); }
  for (const tree of of('shroom')) for (let n = 0; n < 3; n++) { const a = next() * 6.28; cap.push({ x: tree.x + Math.cos(a) * 40, y: tree.y + Math.sin(a) * 36, turn: a, size: .9 + next() * 1.3 }); }
  const layers = [
    streamed([[stem, toonBark(), true], [geometry['prop-pine'], leaves, true]], of('pine'), 150),
    streamed([[cane(), reedy, true]], of('bamboo'), 120),
    streamed([[geometry['prop-trunk'], bark, true], [geometry['prop-maple'], leaves, true]], of('maple'), 150),
    streamed([[geometry['prop-shroom'], solid, true]], of('shroom'), 120),
    streamed([[geometry['prop-acacia'], leaves, true]], of('acacia'), 90),
    streamed([[geometry['prop-trunk'], bark, true], [geometry['prop-leafy'], leaves, true]], of('leafy'), 90),
    streamed([[geometry['prop-rock'], plain, true]], stone, 70),
    streamed([[geometry['prop-bush'], toon({ vertexColors: true, sway: .02 }), true]], bush, 60),
    streamed([[geometry['prop-morel'], plain, false]], cap, 90),
    streamed([[blade, toon({ sway: .3, rim: .1 }), false]], meadow('tuft', detail, .5, 1.05), 1100),
    streamed([[bloom, toon({ vertexColors: true, sway: .16, rim: .1 }), false]], meadow('bloom', detail, .13, 1), 420),
  ];
  function toonBark() { return seeThrough(toon({ color: '#94694c' })); }
  for (const { meshes } of layers) group.add(...meshes);
  group.add(land(detail), water(lake));
  const rail = [
    { x: gates.top, y: 28, turn: 0, text: '🌲 Rừng Thông' }, { x: gates.bottom, y: 532, turn: 0, text: '🌾 Nông trại' },
    { x: 28, y: gates.left, turn: Math.PI / 2, text: '🍁 Rừng Phong' }, { x: 872, y: gates.right, turn: Math.PI / 2, text: '🎋 Rừng Trúc' },
  ];
  for (const entry of rail) group.add(gate(entry));

  const fishes = [0, 1, 2, 3].map(i => {
    const mesh = new THREE.Mesh(geometry['prop-fish'], plain);
    mesh.scale.setScalar(1.5 - i * .2); group.add(mesh);
    return mesh;
  });
  scene.add(group);
  const last = { x: 1e9, z: 1e9, tall: 0 }, air = new THREE.Color(sky.village), goal = new THREE.Color();
  return {
    group,
    update(delta, now, eye, still) {
      const view = { x: eye.x, z: eye.z, wide: eye.distance * .42 * Math.max(1, eye.aspect) + 4.2, deep: eye.distance * .72 + 3.5, near: eye.distance * .3 + 5 };
      if (Math.hypot(view.x - last.x, view.z - last.z) > 1.6 || Math.abs(view.wide - last.wide) > .8) {
        Object.assign(last, view);
        for (const layer of layers) layer.refill(view);
      }
      const region = regionAt({ x: fromX(eye.x), y: fromZ(eye.z) });
      air.lerp(goal.set(sky[region]), 1 - Math.exp(-delta * 1.4));
      scene.fog.color.copy(air); scene.background.copy(air);
      if (!still && drift[region] && Math.random() < delta * (region === 'maple' ? 9 : 5)) {
        const colors = drift[region], color = colors[Math.floor(Math.random() * colors.length)], x = eye.x + (Math.random() - .4) * 16, z = eye.z + (Math.random() - .6) * 10;
        if (region === 'mushroom') effects.add('puff', x, .3 + Math.random() * 1.6, z, { vx: (Math.random() - .5) * .3, vy: .16, vz: 0, life: 4, size: .5, color });
        else effects.add('flake', x, 5, z, { vx: -.5, vy: -.5, vz: .15, life: 7, size: 1.7, color });
      }
      if (Math.abs(eye.x - toX(lake.x)) < 20) fishes.forEach((fish, i) => {
        const a = now / (5200 + i * 1100) + i * 1.7, r = .3 + i * .15;
        fish.position.set(toX(lake.x) + Math.cos(a) * lake.rx / unit * r, -.12, toZ(lake.y) + Math.sin(a) * lake.ry / unit * r);
        fish.rotation.y = -a;
      });
    },
  };
}
