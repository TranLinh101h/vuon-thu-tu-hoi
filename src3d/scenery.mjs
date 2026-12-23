import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { gates, loveHouse, pond, tables, trees } from '../public/world.mjs';
import { market } from '../public/market.mjs';
import { clock, repeated, toon } from './materials.mjs';
import { lawn, openLawn, paintGround } from './ground.mjs';
import { random, stool, toX, toZ, unit } from './layout.mjs';

export const slab = (w, h, d, x = 0, y = 0, z = 0, r = .05, round = 2) => new RoundedBoxGeometry(w, h, d, round, Math.min(r, w / 2.01, h / 2.01, d / 2.01)).translate(x, y, z);
export const drum = (top, bottom, h, x = 0, y = 0, z = 0, sides = 20) => new THREE.CylinderGeometry(top, bottom, h, sides).translate(x, y, z);
export const orb = (r, x = 0, y = 0, z = 0, detail = 12) => new THREE.SphereGeometry(r, detail, Math.ceil(detail * .7)).translate(x, y, z);

/** Merges [geometry, colour] pieces into one vertex-coloured mesh. */
export function build(pieces) {
  return mergeGeometries(pieces.map(([source, color]) => {
    const g = source.index ? source.toNonIndexed() : source;
    const rgb = new THREE.Color(color).toArray(), colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) colors.set(rgb, i);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.deleteAttribute('uv');
    return g;
  }));
}

/** Leaves between the camera and the player dissolve in a dotted pattern. */
export const focus = { point: { value: new THREE.Vector4(0, 0, 0, 0) } };
export function seeThrough(material) {
  const compile = material.onBeforeCompile;
  material.onBeforeCompile = shader => {
    compile(shader);
    shader.uniforms.uFocus = focus.point;
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec4 uFocus;')
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
        if (uFocus.w > 0. && vViewPosition.z < uFocus.z - .5) {
          float away = length(vViewPosition.xy / vViewPosition.z + uFocus.xy) / uFocus.w;
          float keep = smoothstep(.55, 1., away) * .86 + .14;
          float order = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))));
          if (order >= keep) discard;
        }`);
  };
  const key = material.customProgramCacheKey;
  material.customProgramCacheKey = () => key() + '|see';
  return material;
}

export function scatter(geometry, material, spots) {
  const mesh = new THREE.InstancedMesh(geometry, repeated(material), spots.length);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
  spots.forEach(({ x, y = 0, z, turn = 0, size = 1, tall = size, color }, i) => {
    mesh.setMatrixAt(i, m.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, turn), new THREE.Vector3(size, tall, size)));
    if (color) mesh.setColorAt(i, new THREE.Color(color));
  });
  mesh.computeBoundingSphere();
  return mesh;
}

export function water(pond) {
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: clock }, transparent: true,
    vertexShader: 'varying vec2 vAt; void main(){ vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec2 vAt; uniform float uTime;
      float wave(vec2 p){ return sin(p.x*3.1+uTime*.9)+sin(p.y*4.3-uTime*.7)+sin((p.x+p.y)*2.6+uTime*.5)+sin(length(p-vec2(.4,-.3))*6.-uTime*1.2); }
      void main(){
        float r = length(vAt / vec2(${(pond.rx / unit).toFixed(3)}, ${(pond.ry / unit).toFixed(3)}));
        vec3 color = mix(vec3(.2,.6,.72), vec3(.45,.84,.82), smoothstep(.2, 1., r));
        float line = wave(vAt * 1.5);
        color += vec3(.2) * smoothstep(.12, .0, abs(line)) * .55;
        color += vec3(.5) * smoothstep(2.75, 3.3, wave(vAt * 2.3 + 4.));
        color = mix(color, vec3(.93,1.,.97), smoothstep(.93, .97, r + sin(atan(vAt.y, vAt.x) * 14. + uTime) * .008));
        gl_FragColor = vec4(color, .84);
        #include <colorspace_fragment>
      }`,
  });
  const disc = new THREE.CircleGeometry(1, 56).rotateX(-Math.PI / 2).scale(pond.rx / unit, 1, pond.ry / unit);
  const mesh = new THREE.Mesh(disc, material);
  mesh.position.set(toX(pond.x), .035, toZ(pond.y));
  return mesh;
}

export function textPlate(text, { width = 256, height = 72, ink = '#6b4226', back = '#fff1cf', font = 'bold 40px system-ui' } = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = back; ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = ink; ctx.font = font; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2 + 2, width - 12);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map });
}

export function tableTop(kind) {
  const color = tables[kind].color;
  const cloth = new THREE.Color(color), light = '#' + cloth.clone().lerp(new THREE.Color('#ffffff'), .3).getHexString();
  const pieces = [[drum(.98, 1, .1, 0, .6, 0, 36), '#c98f5b'], [drum(.88, .88, .03, 0, .66, 0, 36), color], [drum(.68, .68, .012, 0, .68, 0, 36), light], [drum(.64, .64, .014, 0, .681, 0, 36), color],
    [drum(.12, .17, .56, 0, .3, 0), '#a87148'], [drum(.44, .5, .09, 0, .05, 0), '#a87148']];
  const y = .69;
  if (kind === 'baucua') pieces.push([drum(.3, .3, .03, 0, y + .01, 0), '#fff4dc'], [new THREE.SphereGeometry(.24, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).translate(0, y + .02, 0), '#d8604c'], [orb(.05, 0, y + .28, 0), '#f3c45b']);
  if (kind === 'loto') {
    pieces.push([slab(.42, .02, .28, -.4, y + .01, .22, .01), '#fff8e6'], [slab(.42, .02, .28, .36, y + .01, .3, .01), '#ffe4c9'], [drum(.17, .12, .2, 0, y + .1, -.15), '#e7b765']);
    ['#f28b7d', '#7cc4d8', '#ffd35e', '#93cd7c', '#c79be0'].forEach((c, i) => pieces.push([orb(.065, Math.cos(i * 1.26) * .085, y + .22, -.15 + Math.sin(i * 1.26) * .085, 10), c]));
  }
  if (kind === 'blackjack' || kind === 'tienlen') {
    pieces.push([slab(.2, .09, .28, -.3, y + .05, -.05, .02), '#f8f3e6'], [slab(.205, .012, .285, -.3, y + .1, -.05, .006), '#d9574e']);
    for (let i = 0; i < 4; i++) pieces.push([slab(.2, .01, .28).rotateY((i - 1.5) * -.3).translate(.05 + i * .16, y + .012 + i * .008, .06 + Math.abs(i - 1.5) * .05), i % 2 ? '#fffdf5' : '#fff5dd']);
  }
  return build(pieces);
}

export const seatShape = color => build([[drum(.25, .22, .08, 0, .26, 0), '#b77d50'], [new THREE.SphereGeometry(.24, 16, 8).scale(1, .28, 1).translate(0, .31, 0), color],
  ...[0, 1, 2].map(i => [drum(.035, .045, .26, Math.cos(i * 2.1) * .15, .13, Math.sin(i * 2.1) * .15, 7), '#95613f'])]);

function roof(w, h, d, x, y, z) {
  const shape = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, h)]);
  return new THREE.ExtrudeGeometry(shape, { depth: d - .16, bevelEnabled: true, bevelSize: .08, bevelThickness: .08, bevelSegments: 3, curveSegments: 2 }).translate(x, y, z - (d - .16) / 2);
}

function cottage(library) {
  const group = new THREE.Group();
  const tiles = [];
  for (let row = 0; row < 5; row++) for (const side of [-1, 1]) for (let i = 0; i < 6; i++) {
    const t = (row + .5) / 5;
    tiles.push([slab(.38, .07, .34, 0, 0, 0, .035, 1).rotateZ(-side * .72).translate(side * (1.42 - t * 1.32), 1.32 + t * 1.18, -.86 + (i + .5) * .32 + (row % 2) * .06), (row + i) % 3 ? '#f07f97' : '#f79bae']);
  }
  const walls = new THREE.Mesh(build([
    [slab(2.3, 1.5, 1.6, 0, .75, 0, .12), '#fff0dc'], [slab(2.42, .24, 1.72, 0, .12, 0, .08), '#d9b591'],
    [roof(2.5, 1.12, 1.62, 0, 1.36, 0), '#fbe3cc'], ...tiles, [slab(.16, .12, 2.02, 0, 2.55, 0, .05), '#d9637c'],
    [slab(.36, .8, .36, .7, 2.2, -.3, .06), '#e8b48b'], [slab(.46, .1, .46, .7, 2.6, -.3, .04), '#c98a63'],
    [slab(.74, 1.04, .12, 0, .5, .8, .06), '#ffffff'], [slab(.58, .94, .12, 0, .47, .84, .05), '#c56a56'], [orb(.045, .19, .46, .92, 8), '#ffd76a'],
    ...[-.76, .76].flatMap(x => [[slab(.5, .5, .1, x, .82, .79, .06), '#ffffff'], [slab(.6, .13, .2, x, .5, .86, .04), '#b97b53'],
      ...[-.18, 0, .18].flatMap((dx, i) => [[orb(.085, x + dx, .61, .9, 8), i % 2 ? '#ffd35e' : '#ff9ab5'], [orb(.07, x + dx + .08, .57, .93, 7), '#7fbf5c']])]),
    [slab(.9, .06, .5, 0, .03, 1.08, .03), '#e6c79c'],
  ]), toon({ vertexColors: true }));
  const glass = new THREE.MeshBasicMaterial({ color: '#9fd8e0' });
  const windows = new THREE.Mesh(build([-.76, .76].map(x => [slab(.38, .38, .06, x, .82, .83, .03), '#ffffff'])), glass);
  const sash = new THREE.Mesh(build([-.76, .76].flatMap(x => [[slab(.04, .38, .06, x, .82, .85, .01), '#ffffff'], [slab(.38, .04, .06, x, .82, .85, .01), '#ffffff']])), toon({ vertexColors: true }));
  const heart = new THREE.Mesh(library.geometry['prop-heart'], toon({ vertexColors: true, rim: .4 }));
  heart.scale.setScalar(1.35); heart.position.set(0, 1.5, .92);
  group.add(walls, windows, sash, heart);
  group.position.set(toX(loveHouse.x), 0, toZ(loveHouse.y) - .05);
  group.scale.setScalar(1.12);
  return { group, glass, heart };
}

function stall(library) {
  const group = new THREE.Group();
  const cloth = [];
  for (let i = 0; i < 8; i++) {
    const x = -1.05 + i * .3, color = i % 2 ? '#fff6e2' : '#ef7a63';
    cloth.push([slab(.3, .06, 1.15, x, 0, 0, .02).rotateX(.28).translate(0, 2.3, .06), color], [orb(.15, x, 2.11, .62, 10), color]);
  }
  const fish = library.geometry['prop-fish'];
  const stand = new THREE.Mesh(build([[slab(2.2, .72, .62, 0, .36, .3, .06), '#b77d4f'], [slab(2.36, .1, .78, 0, .76, .3, .04), '#dba86f'],
    ...[-.8, -.27, .27, .8].map(x => [slab(.46, .5, .05, x, .37, .62, .03), '#c98f5e']),
    ...[-1.08, 1.08].flatMap(x => [[drum(.05, .055, 2.32, x, 1.16, .55, 9), '#96633f'], [drum(.05, .055, 2.5, x, 1.25, -.4, 9), '#96633f']]), ...cloth,
    ...[-.7, .7].map(x => [slab(.7, .16, .46, x, .87, .32, .04), '#8ec9dd']), ...[-.7, .7].map(x => [slab(.6, .05, .36, x, .95, .32, .02), '#eefaff'])]), toon({ vertexColors: true }));
  group.add(stand);
  const fishMaterial = toon({ vertexColors: true });
  [[-.86, .15], [-.62, .4], [.56, .2], [.82, .42]].forEach(([x, z], i) => {
    const mesh = new THREE.Mesh(fish, fishMaterial);
    mesh.position.set(x, .98, z); mesh.rotation.set(0, 1.2 + i, Math.PI / 2 - .2); mesh.scale.setScalar(.8);
    group.add(mesh);
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.15, .32), textPlate('QUẦY HÀNG'));
  sign.position.set(0, .42, .655);
  group.add(sign);
  group.position.set(toX(market.x), 0, toZ(market.y) - .55);
  return group;
}

/** The village lawn melts into the land around it. */
function fadeOut(material) {
  material.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPlace;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPlace = position.xz;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vPlace;')
      .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.a = 1. - smoothstep(.6, 2.4, length(max(abs(vPlace) - vec2(11.2, 6.9), 0.)));');
  };
  return material;
}

/** Everything that never moves, plus handles for the few parts that react. */
export function createScenery(library, { detail = 1 } = {}) {
  const group = new THREE.Group();
  const next = random(5);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(lawn.width, lawn.depth).rotateX(-Math.PI / 2),
    fadeOut(new THREE.MeshLambertMaterial({ map: paintGround(detail < 1 ? .5 : 1), transparent: true })));
  ground.renderOrder = -1;
  ground.receiveShadow = true;
  group.add(ground);

  const coloured = toon({ vertexColors: true });
  const leaves = seeThrough(toon({ vertexColors: true, sway: .022, rim: .34 }));
  const bark = seeThrough(toon({ vertexColors: true }));
  // Phones get the lighter sculpts for trees and bushes.
  const geometry = detail < 1 ? new Proxy(library.geometry, { get: (all, name) => all[name + '-far'] ?? all[name] }) : library.geometry;
  const wood = trees.map(([x, y], i) => ({ x: toX(x), z: toZ(y), turn: next() * 6, size: (y > 380 ? .62 : .78) + next() * .12, pink: i % 3 !== 1 }));
  group.add(scatter(geometry['prop-trunk'], bark, wood), scatter(geometry['prop-sakura'], leaves, wood.filter(t => t.pink)), scatter(geometry['prop-leafy'], leaves, wood.filter(t => !t.pink)));
  const apples = wood.filter(t => !t.pink).flatMap(t => Array.from({ length: 7 }, () => {
    const a = next() * 6.28, h = next();
    return { x: t.x + Math.cos(a) * t.size * (1.05 - h * .3), y: t.size * (1.5 + h), z: t.z + Math.sin(a) * t.size * (1.05 - h * .3), size: .1 };
  }));
  group.add(scatter(orb(1, 0, 0, 0, 9), seeThrough(toon({ color: '#ec5b4d' })), apples));

  const bushes = [], rocks = [];
  for (let i = 0; i < 34; i++) {
    const side = i % 2 ? 1 : -1;
    bushes.push(i < 22 ? { x: -11.6 + i * 1.12, z: -7.35 - next() * .5, turn: next() * 6, size: .8 + next() * .5 } : { x: side * (11.9 + next() * .5), z: -6 + (i - 22) * 1.05, turn: next() * 6, size: .8 + next() * .5 });
  }
  for (let i = 0; i < 30; i++) {
    const a = i / 30 * Math.PI * 2;
    rocks.push({ x: toX(pond.x + Math.cos(a) * (pond.rx + 7)), z: toZ(pond.y + Math.sin(a) * (pond.ry + 7)), turn: next() * 6, size: .38 + next() * .3 });
  }
  const clear = ({ x, z }) => Math.hypot(x - toX(gates.top), z + 7) > 2 && Math.hypot(x - 11.5, z - toZ(gates.right)) > 2 && Math.hypot(x + 11.5, z - toZ(gates.left)) > 2;
  group.add(scatter(geometry['prop-bush'], leaves, bushes.filter(clear)), scatter(geometry['prop-rock'], coloured, rocks));

  const beam = (w, h, d, x, y) => new THREE.BoxGeometry(w, h, d).translate(x, y, 0);
  const rail = build([[drum(.06, .075, .72, 0, .34, 0, 8), '#d9a46c'], [orb(.09, 0, .72, 0, 7), '#e8bd87'], [beam(1.1, .09, .06, .55, .5), '#e3b27b'], [beam(1.1, .09, .06, .55, .26), '#e3b27b']]);
  const posts = [], span = 1.1;
  // Fence runs stop at both sides of every gate.
  const run = (from, to, at, turn) => {
    const count = Math.max(1, Math.round((to - from) / span));
    for (let i = 0; i < count; i++) { const along = from + (to - from) * i / count; posts.push(turn ? { x: at, z: along + span, turn } : { x: along, z: at }); }
  };
  const open = 1.05;
  for (const [side, at] of [['top', -6.3], ['bottom', 6.3]]) { const x = toX(gates[side]); run(-10.55, x - open, at, 0); run(x + open, 10.55, at, 0); }
  for (const [side, at] of [['left', -10.55], ['right', 10.55]]) { const z = toZ(gates[side]); run(-6.3, z - open, at, Math.PI / 2); run(z + open, 6.3, at, Math.PI / 2); }
  group.add(scatter(rail, coloured, posts));

  const blade = mergeGeometries([-.05, 0, .05].map((x, i) => new THREE.ConeGeometry(.022, .17 + i % 2 * .07, 3).translate(x, .09, (i % 2) * .03)));
  const petal = Array.from({ length: 5 }, (_, i) => [new THREE.SphereGeometry(.052, 5, 2).scale(1, .45, 1).translate(Math.cos(i * 1.257) * .06, .2, Math.sin(i * 1.257) * .06), '#ffffff']);
  const bloom = build([...petal, [orb(.036, 0, .215, 0, 4), '#ffc845'], [drum(.01, .012, .2, 0, .1, 0, 4), '#6fae4e']]);
  const tufts = [], blooms = [];
  while (tufts.length < 620 * detail) {
    const x = next() * 960 - 30, y = next() * 600 - 20;
    if (openLawn(x, y)) tufts.push({ x: toX(x), z: toZ(y), turn: next() * 6, size: .8 + next() * .7, color: next() > .5 ? '#86c955' : '#a5dc67' });
  }
  while (blooms.length < 150 * detail) {
    const x = 30 + next() * 840, y = 30 + next() * 500;
    if (!openLawn(x, y)) continue;
    const color = ['#ffffff', '#ffd0de', '#fff0a6', '#e9d3ff'][Math.floor(next() * 4)];
    for (let i = 0; i < 3; i++) blooms.push({ x: toX(x + next() * 26), z: toZ(y + next() * 20), turn: next() * 6, size: .8 + next() * .5, color });
  }
  group.add(scatter(blade, toon({ sway: .35, rim: .1 }), tufts), scatter(bloom, toon({ vertexColors: true, sway: .16, rim: .1 }), blooms));

  const lake = water(pond);
  group.add(lake);
  const lily = build([[new THREE.CylinderGeometry(.26, .24, .025, 18, 1, false, .3, 5.7), '#79bf62'], [orb(.09, .05, .06, 0, 8).scale(1, .8, 1), '#ffb4cb'], [orb(.045, .05, .1, 0, 7), '#ffe07a']]);
  group.add(scatter(lily, coloured, [[-62, -24, 1], [-44, -38, .8], [58, 30, 1.1], [34, 44, .8], [70, -12, .7]].map(([x, y, size], i) => ({ x: toX(pond.x + x), y: .05, z: toZ(pond.y + y), size, turn: i * 2 }))));
  const reed = build([...[0, 1, 2].map(i => [drum(.012, .018, .7 + i * .12, (i - 1) * .1, .35, (i % 2) * .08, 5), '#6fa650']), ...[0, 1, 2].map(i => [new THREE.CapsuleGeometry(.04, .13, 3, 7).translate((i - 1) * .1, .72 + i * .1, (i % 2) * .08), '#9b6a45'])]);
  group.add(scatter(reed, toon({ vertexColors: true, sway: .05 }), [[-104, -20], [-96, 22], [-60, -64], [92, -34], [20, -74]].map(([x, y], i) => ({ x: toX(pond.x + x), z: toZ(pond.y + y), turn: i, size: 1 }))));
  const koi = [0, 1, 2].map(i => {
    const mesh = new THREE.Mesh(geometry['prop-fish'], coloured);
    mesh.scale.setScalar(1.05 - i * .15);
    group.add(mesh);
    return mesh;
  });

  const seats = [];
  for (const [kind, table] of Object.entries(tables)) {
    const mesh = new THREE.Mesh(tableTop(kind), coloured);
    mesh.position.set(toX(table.x), 0, toZ(table.y));
    group.add(mesh);
    for (let i = 0; i < table.capacity; i++) {
      const spot = stool(table, i, table.capacity);
      seats.push({ x: toX(spot.x), z: toZ(spot.y), color: table.color });
    }
  }
  group.add(scatter(seatShape('#fff1dc'), coloured, seats.map(({ color, ...seat }) => seat)));

  const house = cottage(library);
  group.add(house.group, stall(library));
  const bench = new THREE.Mesh(build([[slab(1.5, .08, .22, 0, .42, .14, .03), '#d19a63'], [slab(1.5, .08, .22, 0, .42, -.12, .03), '#dba872'], [slab(1.5, .16, .07, 0, .72, -.26, .03), '#d19a63'], [slab(1.5, .16, .07, 0, .95, -.3, .03), '#dba872'],
    ...[-.62, .62].flatMap(x => [[slab(.09, .42, .46, x, .21, 0, .03), '#96633f'], [slab(.09, .66, .08, x, .72, -.31, .03), '#96633f']])]), coloured);
  bench.position.set(toX(415), 0, toZ(80));
  const lamp = new THREE.Mesh(build([[drum(.045, .06, 1.9, 0, .95, 0, 9), '#5c5a63'], [drum(.15, .18, .1, 0, .05, 0, 12), '#5c5a63'], [drum(.2, .05, .12, 0, 2.3, 0, 8), '#5c5a63'], [drum(.1, .05, .1, 0, 1.95, 0, 8), '#5c5a63']]), coloured);
  lamp.position.set(toX(448), 0, toZ(78));
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(.14, 12, 9).translate(0, 2.12, 0), new THREE.MeshBasicMaterial({ color: '#ffe9a3' }));
  bulb.position.copy(lamp.position);
  group.add(bench, lamp, bulb);

  group.traverse(node => { if (node.isMesh) { node.matrixAutoUpdate = koi.includes(node) || node === house.heart; node.updateMatrix(); } });

  return {
    group,
    update(now, garden) {
      koi.forEach((fish, i) => {
        const a = now / (4200 + i * 900) + i * 2.1, r = .42 + i * .16;
        fish.position.set(toX(pond.x) + Math.cos(a) * pond.rx / unit * r, -.1, toZ(pond.y) + Math.sin(a) * pond.ry / unit * r);
        fish.rotation.y = -a + Math.sin(now / 160 + i) * .12;
      });
      const beat = garden.houseActive ? 1.35 + Math.abs(Math.sin(now / 170)) * .35 : 1.35 + Math.sin(now / 900) * .04;
      house.heart.scale.setScalar(beat);
      house.glass.color.set(garden.houseActive || garden.visitors.length ? '#ffd978' : '#9fd8e0');
    },
  };
}
