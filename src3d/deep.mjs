import * as THREE from 'three';
import { boulders, chest, deepRegion, depth, jellies, jellyAt, ship, swimmerAt, swimmers, vents } from '../public/deep.mjs';
import { bounds, seeded, shoreline } from '../public/ground.mjs';
import { hull } from './beach.mjs';
import { fromX, toX, toZ, unit } from './layout.mjs';
import { clock, repeated, shadows, toon } from './materials.mjs';
import { build, drum, orb, seeThrough, slab } from './scenery.mjs';
import { streamed } from './wilds.mjs';

const both = make => [1, -1].flatMap(make);
const egg = (r, x, y, z, sx = 1, sy = 1, sz = 1, detail = 10) => new THREE.SphereGeometry(r, detail, Math.ceil(detail * .7)).scale(sx, sy, sz).translate(x, y, z);
const eyes = (x, y, z, r) => both(k => [[egg(r, k * x, y, z, .8, 1, .8, 7), '#2f2a38'], [egg(r * .38, k * (x + r * .3), y + r * .4, z + r * .6, 1, 1, 1, 5), '#ffffff']]);
const bend = (points, r, sides = 5) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point))), points.length * 3, r, sides);

/** How each depth looks: water colour, how far one sees, and the light that still gets there. */
const moods = {
  reef: { air: '#4fc3dc', near: 10, far: 31, sky: '#d2f6ff', ground: '#a9dcd6', glow: 1.7, sun: '#fdf6de', light: 1.6 },
  kelp: { air: '#2f8f92', near: 12, far: 30, sky: '#bdf0dd', ground: '#6fae8c', glow: 1.45, sun: '#d8ffd6', light: 1.35 },
  wreck: { air: '#1f4f7d', near: 11, far: 27, sky: '#9cc7f2', ground: '#4d6f96', glow: 1.35, sun: '#bfe0ff', light: .95 },
};

/** The sandy floor. It rises towards the beach and carries dancing light. */
function floor() {
  const left = bounds.left - 700, right = bounds.right + 700, top = 1450, bottom = 3150, wide = 120, long = 40;
  const g = new THREE.PlaneGeometry(1, 1, wide, long).rotateX(-Math.PI / 2), at = g.attributes.position, colors = new Float32Array(at.count * 3), next = seeded(91);
  const tones = [new THREE.Color('#efdfb4'), new THREE.Color('#a3b894'), new THREE.Color('#8296ad')], c = new THREE.Color();
  for (let i = 0; i < at.count; i++) {
    const x = left + (at.getX(i) + .5) * (right - left), y = top + (at.getZ(i) + .5) * (bottom - top), slope = Math.max(0, shoreline(x) + 45 - y) / unit, rim = Math.max(0, y - 2790) / unit;
    const bump = Math.sin(x / 83) * Math.cos(y / 61) * .09 + Math.sin(x / 31 + y / 47) * .035;
    at.setXYZ(i, toX(x), slope * 1.25 + rim * -.18 + bump, toZ(y + depth));
    const t = Math.min(1, Math.max(0, (x - 700) / 700)), deep = Math.min(1, Math.max(0, (x - 1900) / 700));
    c.copy(tones[0]).lerp(tones[1], t).lerp(tones[2], deep).multiplyScalar(.94 + next() * .1);
    c.toArray(colors, i * 3);
  }
  g.deleteAttribute('uv');
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.computeVertexNormals();
  const light = `vec2 q = p.xz * 1.15; float one = sin(q.x * 1.6 + uTime * .7 + sin(q.y * 1.4 + uTime * .5) * 1.5), two = sin(q.y * 1.8 - uTime * .6 + sin(q.x * 1.2 - uTime * .4) * 1.6);
    float web = pow(smoothstep(.6, 1., 1. - abs(one + two) * .62), 2.2); float ripple = sin(p.z * 5.2 + sin(p.x * .9) * 1.8 + sin(p.x * 2.3) * .4);
    diffuseColor.rgb *= 1. - smoothstep(.55, 1., ripple) * .06; diffuseColor.rgb += vec3(.24, .3, .3) * web * (1. - smoothstep(10., 62., p.x) * .82);`;
  const mesh = new THREE.Mesh(g, toon({ vertexColors: true, paint: light, rim: 0 }));
  mesh.receiveShadow = true; mesh.frustumCulled = false;
  return mesh;
}

const corals = {
  branch: () => build(Array.from({ length: 7 }, (_, i) => { const a = i * 2.4, far = .1 + i % 3 * .1, tall = .5 + i % 4 * .16; return [[bend([[Math.cos(a) * .04, 0, Math.sin(a) * .04], [Math.cos(a) * far, tall * .5, Math.sin(a) * far], [Math.cos(a) * far * 2.1, tall, Math.sin(a) * far * 2.1]], .05), i % 2 ? '#ffffff' : '#e6e0ea'], [egg(.075, Math.cos(a) * far * 2.1, tall, Math.sin(a) * far * 2.1, 1, 1, 1, 6), '#ffffff']]; }).flat()),
  tubes: () => build([[0, 0, .62, .13], [.22, .06, .44, .11], [-.2, .1, .5, .12], [.05, -.22, .36, .1], [-.12, -.16, .7, .1], [.2, -.16, .3, .09]].flatMap(([x, z, tall, r]) => [[drum(r * 1.15, r * .8, tall, x, tall / 2, z, 9), '#f4eef8'], [new THREE.TorusGeometry(r * 1.02, r * .28, 5, 10).rotateX(Math.PI / 2).translate(x, tall, z), '#ffffff'], [new THREE.CircleGeometry(r, 9).rotateX(-Math.PI / 2).translate(x, tall + .005, z), '#6b5672']])),
  fan: () => build([[drum(.05, .07, .3, 0, .13, 0, 6), '#d8c8dc'], ...[-.95, -.55, -.18, .18, .55, .95].flatMap((a, i) => [[new THREE.CylinderGeometry(.022, .035, .8, 5).translate(0, .4, 0).rotateZ(a).translate(0, .22, 0), '#ffffff'], [egg(.2, 0, .74, 0, .72, 1.35, .12, 8).rotateZ(a).translate(0, .2, i % 2 * .03), i % 2 ? '#f3e8f6' : '#ffffff']])]),
  brain: () => build([[egg(.36, 0, .14, 0, 1.15, .78, 1, 12), '#ffffff'], ...Array.from({ length: 7 }, (_, i) => [new THREE.TorusGeometry(.35, .022, 4, 16, Math.PI).rotateY(i / 7 * Math.PI).scale(1.17, .8, 1.02).translate(0, .14, 0), '#d9cfe0'])]),
  plate: () => build([[drum(.06, .12, .34, 0, .16, 0, 8), '#e3d7e8'], [drum(.5, .16, .1, 0, .36, 0, 14), '#ffffff'], [drum(.34, .1, .08, .08, .56, .05, 12), '#f1e9f5'], [drum(.05, .08, .2, .05, .46, .03, 7), '#e3d7e8']]),
  grass: () => build(Array.from({ length: 7 }, (_, i) => { const a = i * 2.4, r = .05 + i * .025, tall = .4 + i % 3 * .16; return [new THREE.ConeGeometry(.035, tall, 4).translate(Math.cos(a) * r, tall / 2, Math.sin(a) * r), i % 2 ? '#ffffff' : '#dfe8d2']; })),
};
/** A tall ribbon plant with leaves on both sides. */
const kelpStalk = () => build([0, 1, 2].flatMap(n => {
  const x = Math.cos(n * 2.1) * .28, z = Math.sin(n * 2.1) * .28, tall = 3.4 + n * .75, pieces = [[new THREE.CylinderGeometry(.03, .05, tall, 5, 5).translate(x, tall / 2, z), '#5b8f3a']];
  for (let k = 0; k * .42 + .4 < tall; k++) pieces.push([new THREE.SphereGeometry(1, 5, 3).scale(.34, .05, .11).rotateZ(.5).translate(.3, 0, 0).rotateY(k * 2.3 + n).translate(x, .4 + k * .42, z), k % 2 ? '#86b547' : '#6da23f']);
  pieces.push([egg(.09, x, tall, z, 1, 1.4, 1, 6), '#c9cf6a']);
  return pieces;
}));

/** Where plants and rocks stand. Everybody sees the same garden. */
function planting(detail) {
  const next = seeded(77001), rocks = [], sets = { branch: [], tubes: [], fan: [], brain: [], plate: [], grass: [], kelp: [] };
  const bright = ['#ff7f9d', '#ff9d5c', '#ffd25e', '#c58cf0', '#7fd6f5', '#ff6f8f', '#8fe0a8'], dim = ['#a98fc4', '#7fa8c9', '#8fb7a8'];
  const kinds = ['branch', 'tubes', 'fan', 'brain', 'plate'];
  for (const { x, y, r, size, turn } of boulders) {
    const region = deepRegion(x), many = region === 'reef' ? 6 : region === 'kelp' ? 3 : 2;
    rocks.push({ x, y, size: size * 1.06, turn, color: region === 'reef' ? '#e9d8ce' : region === 'kelp' ? '#b9c7ae' : '#8fa3bd' });
    for (let n = 0; n < many; n++) {
      const a = turn + n / many * 6.283 + next() * .5, far = n % 3 ? r * 1.02 : r * .42, kind = kinds[Math.floor(next() * kinds.length)], colors = region === 'wreck' ? dim : bright;
      sets[kind].push({ x: x + Math.cos(a) * far, y: y + Math.sin(a) * far, h: n % 3 ? 0 : size * .62, turn: next() * 6.283, size: .75 + next() * .75, color: colors[Math.floor(next() * colors.length)] });
    }
  }
  for (let n = 0; n < 620 * detail; n++) {
    const x = bounds.left + 40 + next() * (bounds.right - bounds.left - 80), y = depth + shoreline(x) + 20 + next() * (2760 - shoreline(x)), region = deepRegion(x), chance = next();
    if (Math.hypot(x - chest.x, y - chest.y) < 70 || vents.some(vent => Math.hypot(vent.x - x, vent.y - y) < 60) || Math.hypot(x - ship.x, (y - ship.y) * 2.2) < ship.long * .56) continue;
    if (region === 'kelp' && chance < .42) sets.kelp.push({ x, y, turn: next() * 6.283, size: .75 + next() * .5 });
    else if (region === 'reef' && chance < .26) sets[kinds[Math.floor(next() * kinds.length)]].push({ x, y, turn: next() * 6.283, size: .5 + next() * .55, color: bright[Math.floor(next() * bright.length)] });
    else if (chance < .75) sets.grass.push({ x, y, turn: next() * 6.283, size: .8 + next() * .9, color: region === 'reef' ? '#7fd08a' : region === 'kelp' ? '#7fae52' : '#5f8fa0' });
  }
  return { rocks, sets };
}

function wreckShip() {
  const wood = ['#7d6552', '#6b5648', '#8a725c'], pieces = [[hull(1.9, 6.6, 1.9), '#6f5a4a'], [hull(1.9, 6.6, 1.9, -.12), '#4d4038']];
  for (let i = 0; i < 9; i++) if (i !== 5) pieces.push([slab(3.3 - Math.abs(i - 4) ** 2 * .1, .08, .92, 0, 1.55 + (i % 3) * .03, (i - 4) * 1.02, .02), wood[i % 3]]);
  pieces.push([new THREE.CylinderGeometry(.13, .19, 3.6, 8).rotateX(.22).rotateZ(-.18).translate(.2, 3.1, 1.2), '#8a6b4f'], [new THREE.CylinderGeometry(.07, .09, 2.8, 7).rotateZ(1.42).translate(.32, 4, 1.45), '#8a6b4f'],
    [new THREE.CylinderGeometry(.11, .15, 2.6, 7).rotateX(1.35).translate(.9, 1.8, -3.2), '#7d6048']);
  // The cabin at the stern, its windows and a torn sail.
  pieces.push([slab(2.5, 1.3, 1.7, 0, 2.2, -4.6, .08), '#8a6e55'], [slab(2.8, .16, 2, 0, 2.9, -4.6, .06), '#a5533f'], ...both(k => [[slab(.5, .5, .06, k * .65, 2.3, -3.73, .04), '#2b3a4c'], [slab(.6, .08, .08, k * .65, 2.05, -3.72, .02), '#c9a56b']]));
  pieces.push([new THREE.PlaneGeometry(1.5, 1.7, 3, 3).rotateY(.4).translate(.55, 3.1, 1.5), '#d7dccb'], [orb(.3, 0, 1.5, 6.55, 9), '#c9a56b'], ...[-2.6, -.6, 1.4, 3.2].flatMap(z => both(k => [[orb(.13, k * 1.72 * (1 - Math.abs(z) * .045), 1.35, z, 7), '#3b3230']])));
  for (const [x, y, z, r] of [[1.4, 1.75, 2.8, .3], [-1.2, 1.7, -1.6, .26], [-.6, 3, -4.2, .22]]) pieces.push([egg(r, x, y, z, 1.3, .5, 1, 8), '#6f9f6a']);
  const list = pieces.map(([shape, color]) => { if (!shape.attributes.normal) shape.computeVertexNormals(); return [shape, color]; });
  const mesh = new THREE.Mesh(build(list), seeThrough(toon({ vertexColors: true, side: THREE.DoubleSide })));
  mesh.position.set(toX(ship.x), -.55, toZ(ship.y)); mesh.rotation.set(0, Math.PI / 2 + ship.turn, 0); mesh.rotateZ(.2);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
function treasureChest() {
  const material = toon({ vertexColors: true, rim: .4 }), root = new THREE.Group();
  const box = new THREE.Mesh(build([[slab(1.1, .5, .7, 0, .27, 0, .05), '#a8693c'], ...both(k => [[slab(.1, .54, .74, k * .4, .27, 0, .02), '#e8b84f']]), [slab(1, .06, .6, 0, .52, 0, .02), '#ffd45e'], ...[[-.3, .1], [.05, -.1], [.3, .12], [-.1, .16], [.2, -.16]].map(([x, z]) => [drum(.09, .09, .03, x, .56, z, 9), '#fff0a0'])]), material);
  const lid = new THREE.Mesh(build([[new THREE.CylinderGeometry(.36, .36, 1.12, 12, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).scale(1, .8, 1).translate(0, 0, .35), '#b97845'], ...both(k => [[new THREE.TorusGeometry(.36, .045, 5, 12, Math.PI).rotateY(Math.PI / 2).scale(1, .82, 1).translate(k * .4, 0, .35), '#e8b84f']]), [slab(.2, .22, .08, 0, -.02, .72, .03), '#ffd45e']]), material);
  lid.position.set(0, .53, -.35); box.castShadow = lid.castShadow = true;
  root.add(box, lid);
  root.position.set(toX(chest.x), 0, toZ(chest.y)); root.rotation.y = .3; root.scale.setScalar(1.15);
  return { root, lid };
}

/** The big animals: a body and the parts that beat. `pose` moves the parts. */
const animals = {
  seaturtle: { size: .95, body: () => [[egg(.62, 0, .1, 0, 1, .5, 1.18, 14), '#5f9f5a'], [egg(.6, 0, -.02, 0, .96, .34, 1.12, 12), '#f0dfa2'], ...[[0, .36, 0, .24], [.3, .27, .3, .17], [-.3, .27, .3, .17], [.32, .27, -.26, .17], [-.32, .27, -.26, .17], [0, .3, .5, .15], [0, .3, -.48, .15]].map(([x, y, z, r]) => [egg(r, x, y, z, 1, .32, 1, 7), '#8cc870']),
    [egg(.27, 0, .1, .92, .95, .9, 1.1, 10), '#a9d98c'], ...eyes(.17, .16, 1.08, .065), ...both(k => [[egg(.2, k * .5, -.02, -.62, .8, .2, 1.2, 8).rotateY(k * .5), '#a9d98c'], [egg(.045, k * .2, .04, 1.12, 1, .6, .6, 6), '#ffb3b0']])],
    parts: both(k => [{ at: [k * .5, .02, .42], pieces: [[egg(.42, k * .4, 0, -.12, 1.15, .16, .5, 9).rotateY(k * .35), '#a9d98c']], move: (part, t) => { part.rotation.z = k * (Math.sin(t * 2) * .5 + .1); part.rotation.y = k * Math.cos(t * 2) * .25; } }]) },
  octopus: { size: 1.05, body: () => [[egg(.52, 0, .82, -.06, 1, 1.12, .98, 14), '#d98adf'], [egg(.4, 0, .4, 0, 1.1, .6, 1, 12), '#c876d2'], ...[[.26, 1.2, .2], [-.3, 1.08, .24], [.1, 1.32, -.1]].map(([x, y, z]) => [egg(.08, x, y, z, 1, .8, 1, 6), '#efb4f0']), ...both(k => [[egg(.12, k * .2, .72, .42, 1, 1.15, .6, 9), '#ffffff'], [egg(.065, k * .2, .72, .5, 1, 1.1, .6, 7), '#2f2a38'], [egg(.06, k * .32, .56, .42, 1, .6, .5, 6), '#ff9db5']]), [new THREE.TorusGeometry(.05, .014, 4, 8, Math.PI).rotateZ(Math.PI).translate(0, .57, .46), '#7a3f86']],
    parts: [0, 1].map(set => ({ at: [0, .3, 0], pieces: Array.from({ length: 4 }, (_, i) => { const a = (i * 2 + set) / 8 * 6.283 + .2, c = Math.cos(a), s = Math.sin(a); return [bend([[c * .2, .05, s * .2], [c * .55, .02, s * .55], [c * .85, -.24, s * .85], [c * 1.12, -.2, s * 1.12], [c * 1.22, -.02, s * 1.22]], .085, 6), set ? '#d98adf' : '#c876d2']; }), move: (part, t) => { part.rotation.y = Math.sin(t * 1.3 + set * 2) * .16; part.scale.y = 1 + Math.sin(t * 2 + set * 3) * .3; } })) },
  dolphin: { size: 1, body: () => [[egg(.42, 0, 0, .1, .92, .95, 2.1, 14), '#7fb4d8'], [egg(.38, 0, -.09, .18, .9, .8, 1.95, 12), '#eef8ff'], [egg(.3, 0, .06, .78, 1, .95, 1.05, 10), '#7fb4d8'], [egg(.13, 0, -.04, 1.18, .8, .6, 1.5, 8), '#a5cde8'], ...eyes(.24, .06, .92, .05), ...both(k => [[egg(.05, k * .24, -.04, .96, 1, .6, .7, 6), '#ffb3c0'], [egg(.2, k * .42, -.18, .32, 1.3, .16, .6, 7).rotateZ(k * -.5), '#6ba3c9']]), [new THREE.ConeGeometry(.2, .42, 5).scale(.3, 1, 1).rotateX(-.5).translate(0, .5, -.05), '#6ba3c9']],
    parts: [{ at: [0, 0, -.62], pieces: [[new THREE.CylinderGeometry(.07, .26, .72, 9).rotateX(-Math.PI / 2).translate(0, 0, -.28), '#7fb4d8'], ...both(k => [[egg(.26, k * .22, 0, -.68, 1.1, .16, .6, 7).rotateY(k * -.35), '#6ba3c9']])], move: (part, t) => { part.rotation.x = Math.sin(t * 7) * .32; } }] },
  ray: { size: 1.15, body: () => [[egg(.4, 0, 0, 0, 1, .32, 1.35, 12), '#7f8fc9'], [egg(.36, 0, -.05, .02, 1, .26, 1.25, 10), '#f3efff'], ...eyes(.2, .12, .36, .06), [new THREE.CylinderGeometry(.012, .04, 1.4, 5).rotateX(Math.PI / 2).translate(0, .02, -1.15), '#6a78b4'], ...[[.1, .11, -.1], [-.12, .11, -.2], [0, .13, .08]].map(([x, y, z]) => [egg(.05, x, y, z, 1, .4, 1, 6), '#b8c4f2'])],
    parts: both(k => [{ at: [k * .24, 0, 0], pieces: [[new THREE.ConeGeometry(.52, 1, 3).scale(1, 1, .14).rotateX(Math.PI / 2).rotateY(k * Math.PI / 2).rotateX(0).translate(k * .42, 0, 0), '#7f8fc9'], [egg(.3, k * .3, -.03, 0, 1.4, .14, 1.2, 8), '#8f9fd8']], move: (part, t) => { part.rotation.z = k * Math.sin(t * 2.4) * .5; } }]) },
  whale: { size: 3, body: () => [[egg(.78, 0, 0, .2, 1, .92, 2.1, 18), '#4f7fb8'], [egg(.74, 0, -.12, .34, .97, .78, 2, 16), '#dcecf7'], ...Array.from({ length: 5 }, (_, i) => [new THREE.TorusGeometry(.7, .012, 4, 12, 1.5).rotateZ(3.93).rotateY(0).scale(1, .84, 1).translate(0, -.1, 1.25 - i * .24), '#a9c4dc']), ...eyes(.6, .02, 1.16, .07), ...both(k => [[egg(.09, k * .62, -.12, 1.2, .5, .6, 1, 6), '#ffb3c0'], [egg(.4, k * .85, -.4, .42, 1.3, .14, .5, 8).rotateZ(k * -.35), '#44709f']]), [new THREE.ConeGeometry(.14, .3, 5).scale(.4, 1, 1.2).rotateX(-.6).translate(0, .72, -.8), '#44709f']],
    parts: [{ at: [0, 0, -1.2], pieces: [[new THREE.CylinderGeometry(.12, .5, 1.2, 10).rotateX(-Math.PI / 2).translate(0, 0, -.45), '#4f7fb8'], ...both(k => [[egg(.46, k * .42, .02, -1.16, 1.15, .13, .55, 8).rotateY(k * -.4), '#44709f']])], move: (part, t) => { part.rotation.x = Math.sin(t * 1.5) * .24; } }] },
};

const palette = ['#ff9f43', '#ffd84f', '#5fb8f5', '#ff7f9d', '#b98cf0', '#6fe0b8'];
/** Schools of small fish: where each one circles, how many swim in it and their colour. */
const schools = (() => {
  const next = seeded(9090);
  return Array.from({ length: 22 }, (_, i) => ({ x: bounds.left + 150 + i * 195 + next() * 60, y: depth + 1980 + next() * 620, wide: 110 + next() * 130, high: 1 + next() * 1.6, beat: 17000 + next() * 15000, many: 8 + Math.floor(next() * 7), color: palette[i % palette.length], turn: next() * 6.28 }));
})();

/** The world under water. It is built on the first dive, or before that while nothing else happens. */
export function createDeep(scene, { detail = 1 } = {}) {
  const group = new THREE.Group(), plain = toon({ vertexColors: true }), swaying = seeThrough(toon({ vertexColors: true, sway: .1, rim: .3 }));
  group.visible = false;
  const { rocks, sets } = planting(detail), rock = build([[egg(.92, 0, .12, 0, 1, .72, .95, 11), '#ffffff'], [egg(.5, .5, .06, .3, 1, .7, 1, 8), '#e8e2e0'], [egg(.42, -.5, .08, -.26, 1, .9, 1, 8), '#f2eeec']]);
  const layers = [
    streamed([[rock, plain, true]], rocks, 26, { tall: .9, wide: 1 }),
    ...Object.entries(corals).map(([kind, make]) => streamed([[make(), kind === 'grass' ? toon({ vertexColors: true, sway: .22 }) : plain, kind === 'branch' || kind === 'fan']], sets[kind], kind === 'grass' ? 110 : 44, { tall: 1.1, wide: .6 })),
    streamed([[kelpStalk(), swaying, false]], sets.kelp, 46, { tall: 4.6, wide: .8 }),
  ];
  for (const { meshes } of layers) group.add(...meshes);
  const wreck = wreckShip(), { root: box, lid } = treasureChest();
  group.add(floor(), wreck, box);

  const pool = (geometry, material, count, shadow) => {
    const mesh = new THREE.InstancedMesh(geometry, repeated(material), count);
    mesh.customDepthMaterial = shadows.repeated; mesh.frustumCulled = false; mesh.count = 0; mesh.castShadow = Boolean(shadow);
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    group.add(mesh);
    return mesh;
  };
  const fish = pool(build([[egg(.13, 0, 0, .02, .62, .95, 1.35, 7), '#ffffff'], [new THREE.ConeGeometry(.1, .15, 4).scale(.3, 1, 1).rotateX(Math.PI / 2).translate(0, 0, -.2), '#e8e8e8'], [new THREE.ConeGeometry(.06, .1, 4).scale(.3, 1, 1).translate(0, .14, 0), '#e8e8e8'], ...both(k => [[egg(.026, k * .066, .03, .12, .6, 1, 1, 5), '#2f2a38']])]), plain, 150);
  const jelly = pool(build([[new THREE.SphereGeometry(.34, 14, 7, 0, 6.283, 0, 1.75).scale(1, .85, 1), '#ffc2e6'], [new THREE.SphereGeometry(.24, 10, 5, 0, 6.283, 0, 1.6).scale(1, .8, 1).translate(0, .02, 0), '#ff8fce'], ...both(k => [[egg(.04, k * .12, .08, .31, 1, 1.1, .6, 6), '#5b3a5c']]), ...Array.from({ length: 6 }, (_, i) => { const a = i / 6 * 6.283; return [bend([[Math.cos(a) * .2, 0, Math.sin(a) * .2], [Math.cos(a) * .24, -.25, Math.sin(a) * .2], [Math.cos(a) * .15, -.5, Math.sin(a) * .22], [Math.cos(a) * .22, -.75, Math.sin(a) * .16]], .02, 4), '#ffd9ef']; })]),
    toon({ vertexColors: true, transparent: true, opacity: .82, rim: .7, sway: 0 }), jellies.length);
  const bubble = pool(new THREE.SphereGeometry(.1, 8, 6), toon({ color: '#eefcff', transparent: true, opacity: .62, rim: 1.2, depthWrite: false }), 110);
  const mouth = pool(build(Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283; return [egg(.2 + i % 3 * .05, Math.cos(a) * .55, .04, Math.sin(a) * .5, 1, .7, 1, 7), i % 2 ? '#8fa6b0' : '#a9bcc2']; })), plain, vents.length);
  vents.forEach(({ x, y }, i) => mouth.setMatrixAt(i, new THREE.Matrix4().setPosition(toX(x), 0, toZ(y))));
  mouth.count = vents.length;

  const beasts = Object.fromEntries(Object.entries(animals).map(([id, { body, parts, size }]) => {
    const root = new THREE.Group(), trunk = new THREE.Mesh(build(body()), plain);
    const moving = parts.map(({ at, pieces, move }) => { const mesh = new THREE.Mesh(build(pieces), plain); mesh.position.fromArray(at); mesh.castShadow = true; root.add(mesh); return t => move(mesh, t); });
    trunk.castShadow = true; root.add(trunk); root.scale.setScalar(size); root.visible = false;
    group.add(root);
    return [id, { root, moving, turn: 0 }];
  }));

  // Rays of light and drifting specks travel with the camera.
  const beams = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: '#dffcff', transparent: true, opacity: .075, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  const planes = Array.from({ length: 7 }, (_, i) => new THREE.PlaneGeometry(.7 + i % 3 * .55, 13).rotateZ(-.32).translate(-10 + i * 3.4, 4.5, -5 + i % 3 * 3.2));
  beams.geometry = build(planes.map(plane => [plane, '#ffffff']));
  beams.frustumCulled = false; beams.renderOrder = 3;
  const speck = new THREE.BufferGeometry(), box3 = [30, 9, 22], next = seeded(5), many = Math.round(150 * detail);
  speck.setAttribute('position', new THREE.BufferAttribute(Float32Array.from({ length: many * 3 }, (_, i) => next() * box3[i % 3]), 3));
  const specks = new THREE.Points(speck, new THREE.ShaderMaterial({ uniforms: { uTime: clock, uEye: { value: new THREE.Vector3() } }, transparent: true, depthWrite: false,
    vertexShader: `uniform float uTime; uniform vec3 uEye; varying float vGlow; const vec3 room = vec3(${box3.map(value => value.toFixed(1)).join(',')});
      void main(){ vec3 at = mod(position + vec3(uTime * .12, uTime * .07 + sin(uTime * .5 + position.x) * .1, 0.) - uEye, room) - room * vec3(.5, 0., .6) + uEye; at.y = mod(position.y + uTime * .07, room.y); vec4 eye = viewMatrix * vec4(at, 1.); vGlow = fract(position.x * 7.3) * .5 + .25; gl_PointSize = (1.2 + fract(position.z * 3.1) * 2.4) * 22. / -eye.z; gl_Position = projectionMatrix * eye; }`,
    fragmentShader: 'varying float vGlow; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(1., 1., .94, vGlow * smoothstep(.5, .1, d)); }' }));
  specks.frustumCulled = false; specks.renderOrder = 3;
  group.add(beams, specks);
  scene.add(group);

  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ'), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  const put = (mesh, index, x, y, z, turn, size, pitch = 0, tall = size) => mesh.setMatrixAt(index, m.compose(p.set(x, y, z), q.setFromEuler(e.set(pitch, turn, 0)), s.set(size, tall, size)));
  const last = { x: 1e9, z: 1e9 }, frustum = new THREE.Frustum(), lens = new THREE.Matrix4(), rising = [], now3 = { air: new THREE.Color(moods.reef.air), sky: new THREE.Color(moods.reef.sky), ground: new THREE.Color(moods.reef.ground), sun: new THREE.Color(moods.reef.sun), glow: 1.7, light: 1.7, near: 13, far: 34 };
  let opened = -1e9, fresh = true;
  return {
    group,
    /** Colours of light and water, blended while the diver moves on. */
    mood: now3,
    open(now) { opened = now; },
    /** Bubbles from somebody's nose, or from anything else. */
    breathe(x, y, z, count = 1) { for (let i = 0; i < count && rising.length < 70; i++) rising.push({ x: x + (Math.random() - .5) * .2, y, z: z + (Math.random() - .5) * .2, size: .4 + Math.random() * .7, sway: Math.random() * 6 }); },
    leave() { fresh = true; rising.length = 0; },
    update(delta, now, time, eye, camera, sight, still) {
      const region = deepRegion(fromX(eye.x)), mood = moods[region], ease = fresh ? 1 : 1 - Math.exp(-delta * 1.3);
      for (const id of ['air', 'sky', 'ground', 'sun']) now3[id].lerp(c.set(mood[id]), ease);
      for (const id of ['glow', 'light', 'near', 'far']) now3[id] += (mood[id] - now3[id]) * ease;
      const jump = fresh;
      fresh = false;
      if (jump || Math.hypot(eye.x - last.x, eye.z - last.z) > 1.2 || Math.abs(sight.wide - last.wide) > .8) {
        const view = { x: eye.x, z: eye.z, ...sight, slack: 1.7, frustum: frustum.setFromProjectionMatrix(lens.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)) };
        // The camera is still somewhere else right after a jump.
        if (jump) view.frustum = { intersectsSphere: () => true };
        Object.assign(last, { x: jump ? 1e9 : view.x, z: view.z, wide: view.wide });
        for (const layer of layers) layer.refill(view);
      }
      const near = (x, z, room = 0) => Math.abs(x - eye.x) < sight.wide + room && z > eye.z - sight.deep - room && z < eye.z + sight.near + room;
      wreck.visible = near(wreck.position.x, wreck.position.z, 8);
      box.visible = near(box.position.x, box.position.z, 1);
      const lift = Math.min(1, (now - opened) / 500) * (1 - Math.min(1, Math.max(0, (now - opened - 5000) / 800)));
      lid.rotation.x = -lift * 1.7 - (now - opened > 6000 ? Math.max(0, Math.sin(now / 900)) * .04 : 0);
      if (lift > .2 && box.visible && Math.random() < delta * 26) this.breathe(box.position.x, .9, box.position.z);

      let count = 0;
      for (const school of schools) {
        const a = time / school.beat * 6.283 + school.turn, cx = toX(school.x + Math.cos(a) * school.wide), cz = toZ(school.y + Math.sin(a * 2) * school.wide * .4);
        if (!near(cx, cz, 2)) continue;
        const heading = Math.atan2(-Math.sin(a) * school.wide, Math.cos(a * 2) * school.wide * .8);
        c.set(school.color);
        for (let i = 0; i < school.many && count < 150; i++) {
          const angle = i * 2.4, r = .28 + Math.sqrt(i) * .3, wag = Math.sin(now / 90 + i * 1.7) * .22;
          let x = cx + Math.cos(angle) * r * 1.2 + Math.sin(now / 1300 + i) * .14, z = cz + Math.sin(angle) * r;
          // They make room for whoever swims through.
          const dx = x - eye.x, dz = z - eye.z, gap = Math.hypot(dx, dz);
          if (gap < 1.3) { x += dx / (gap || 1) * (1.3 - gap); z += dz / (gap || 1) * (1.3 - gap); }
          put(fish, count, x, school.high + Math.sin(angle * 1.7) * .4 + Math.sin(now / 700 + i) * .06, z, heading + wag, 1 + i % 3 * .16);
          fish.setColorAt(count++, c);
        }
      }
      fish.count = count; fish.visible = count > 0;
      let drifting = 0;
      jellies.forEach((_, i) => {
        const at = jellyAt(i, time), x = toX(at.x), z = toZ(at.y);
        if (!near(x, z, 1)) return;
        const beat = Math.sin(now / 420 + i * 1.3);
        put(jelly, drifting++, x, 1.15 + Math.sin(now / 900 + i) * .14, z, Math.sin(now / 1700 + i) * .5, 1.05 - beat * .09, 0, 1.05 + beat * .14);
      });
      jelly.count = drifting; jelly.visible = drifting > 0;

      if (!still) for (const { x, y } of vents) if (near(toX(x), toZ(y), 1) && Math.random() < delta * 16) this.breathe(toX(x) + (Math.random() - .5) * .7, .1, toZ(y) + (Math.random() - .5) * .6);
      for (let i = rising.length - 1; i >= 0; i--) {
        const bit = rising[i];
        bit.y += delta * (1.1 + bit.size * .7);
        if (bit.y > 6.5) { rising.splice(i, 1); continue; }
      }
      rising.forEach((bit, i) => put(bubble, i, bit.x + Math.sin(now / 260 + bit.sway) * .07, bit.y, bit.z, 0, bit.size * Math.min(1, (6.5 - bit.y) * 1.2)));
      bubble.count = rising.length; bubble.visible = rising.length > 0;
      for (const mesh of [fish, jelly, bubble]) if (mesh.visible) { mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; }

      for (const [id, beast] of Object.entries(beasts)) {
        const at = swimmerAt(id, time), { root } = beast, room = id === 'whale' ? 9 : 2;
        root.visible = Boolean(at) && near(toX(at.x), toZ(at.y), room);
        if (!root.visible) continue;
        const aim = Math.atan2(at.vx, at.vy);
        beast.turn += Math.atan2(Math.sin(aim - beast.turn), Math.cos(aim - beast.turn)) * Math.min(1, delta * 3);
        root.position.set(toX(at.x), at.high, toZ(at.y));
        root.rotation.y = id === 'octopus' ? Math.sin(now / 2600) * .6 : beast.turn;
        for (const move of beast.moving) move(now / 1000);
        beast.x = at.x; beast.y = at.y; beast.high = at.high;
      }
      beams.visible = now3.light > 1.1;
      beams.position.set(Math.round(eye.x / 3.4) * 3.4 + Math.sin(now / 5200) * .8, 0, eye.z);
      beams.material.opacity = (.05 + Math.sin(now / 1900) * .018) * Math.min(1, (now3.light - .95) * 1.6);
      specks.material.uniforms.uEye.value.set(eye.x, 0, eye.z);
    },
    /** Animals in the picture, for labels. */
    get beasts() { return Object.entries(beasts).filter(([, { root }]) => root.visible).map(([id, { root, x, y }]) => ({ id, x, y, high: root.position.y, ...swimmers[id] })); },
    cheer(id) { return beasts[id]?.root.visible ? beasts[id].root.position : null; },
  };
}
