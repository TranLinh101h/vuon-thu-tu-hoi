import * as THREE from 'three';
import { barn, bedOf, fields, orchard } from '../public/world.mjs';
import { bedState, crops, isTreeSpot, mostBeds, nextCare, openBed, spotsPerField } from '../public/farm.mjs';
import { findAt, findSpots } from '../public/wild.mjs';
import { clock, repeated, shadows, toon } from './materials.mjs';
import { build, drum, orb, seeThrough, slab, textPlate } from './scenery.mjs';
import { toX, toZ } from './layout.mjs';

const leaf = (x, y, z, turn, long = .16, tilt = .7, color = '#6fb84d') => [new THREE.SphereGeometry(1, 5, 3).scale(long, .03, long * .4).translate(long * .8, 0, 0).rotateZ(tilt).rotateY(turn).translate(x, y, z), color];
const ring = (count, make) => Array.from({ length: count }, (_, i) => make(i / count * Math.PI * 2, i));

const low = (r, x, y, z, sx = 1, sy = 1, sz = 1) => new THREE.SphereGeometry(r, 7, 5).scale(sx, sy, sz).translate(x, y, z);
/** Leaves on both sides of the wires of a trellis. */
const climbing = (color, pale) => () => Array.from({ length: 16 }, (_, i) => { const x = -.56 + i % 8 * .16, high = i < 8 ? .98 : .56; return leaf(x, high, .02, i * 2.1, .2, .5 - (i % 3) * .5, i % 2 ? color : pale); });
const crown = (color, pale) => () => [[drum(.09, .14, .95, 0, .47, 0, 7), '#94694c'], ...[[0, 1.62, 0, .52], [.4, 1.25, .1, .42], [-.4, 1.28, -.05, .43], [.05, 1.22, .38, .4], [-.05, 1.25, -.38, .4]].map(([x, y, z, r], i) => [new THREE.SphereGeometry(r, 9, 7).translate(x, y, z), i % 2 ? color : pale])];
const dangling = (color, tip, tall) => () => ring(9, (a, i) => { const far = .66 - (i % 3) * .06, y = 1.08 + (i % 3) * .32; return [low(.1, Math.sin(a) * far, y, Math.cos(a) * far, 1, tall, 1), i % 3 ? color : tip]; });
const single = [[0, 0]];

/** [plant, fruit, places in the bed, tall]. Only tall plants throw a shadow, the others would hide theirs. */
const plants = {
  carrot: [() => ring(7, (a, i) => leaf(0, .04, 0, a, .15, 1 + (i % 2) * .3, i % 2 ? '#5fae4a' : '#7cc65c')), () => [[new THREE.ConeGeometry(.1, .26, 7).rotateX(Math.PI).translate(0, .04, 0), '#ff8f3a'], [low(.1, 0, .15, 0), '#ff9d4d']], [[-.42, -.24], [0, -.24], [.42, -.24], [-.42, .24], [0, .24], [.42, .24]]],
  berry: [() => ring(9, (a, i) => leaf(0, .08, 0, a, .17, .35 + (i % 3) * .25, i % 2 ? '#58a848' : '#78c25a')), () => ring(5, a => [new THREE.ConeGeometry(.075, .15, 6).rotateX(Math.PI).translate(Math.cos(a) * .22, .12, Math.sin(a) * .22), '#f0455a']).concat(ring(5, a => [new THREE.OctahedronGeometry(.055).translate(Math.cos(a) * .22, .2, Math.sin(a) * .22), '#7cc65c'])), [[-.34, -.2], [.34, -.2], [-.34, .24], [.34, .24]]],
  tomato: [() => [[drum(.02, .03, .8, 0, .4, 0, 5), '#b98350'], ...ring(12, (a, i) => leaf(0, .16 + i * .05, 0, a * 5, .19, .3, i % 2 ? '#58a848' : '#74bd57'))], () => ring(6, (a, i) => [low(.095, Math.cos(a) * .17, .24 + (i % 3) * .19, Math.sin(a) * .17), i % 3 ? '#f2503f' : '#ff7a4d']), [[-.38, -.12], [.05, .16], [.42, -.14]], true],
  corn: [() => [[drum(.035, .05, 1.15, 0, .57, 0, 6), '#7cbb52'], ...ring(8, (a, i) => leaf(0, .15 + i * .11, 0, a * 3, .3, .55, i % 2 ? '#6db24d' : '#8bcc62')), [low(.05, 0, 1.18, 0), '#f3d98b']], () => [0, 2.6].flatMap((a, i) => [[low(.08, 0, 0, 0, 1, 2, 1).rotateZ(-.3).translate(.1, .55 + i * .2, 0).rotateY(a), '#ffd447'], [low(.075, 0, 0, 0, 1, 1.3, 1).rotateZ(-.3).translate(.085, .46 + i * .2, 0).rotateY(a), '#93cf68']]), [[-.42, -.12], [0, .12], [.42, -.1]], true],
  sunflower: [() => [[drum(.03, .045, 1.15, 0, .57, 0, 6), '#6fae4a'], ...ring(5, (a, i) => leaf(0, .25 + i * .15, 0, a * 2, .24, .3))], () => [[new THREE.CylinderGeometry(.15, .13, .08, 11).rotateX(1.1).translate(0, 1.2, .06), '#7b4e2e'], ...ring(12, a => [new THREE.OctahedronGeometry(1).scale(.13, .06, .03).translate(.21, 0, 0).rotateZ(a).rotateX(-.45).translate(0, 1.2, .05), '#ffc928'])], [[-.4, -.1], [.02, .12], [.42, -.12]], true],
  pumpkin: [() => [...ring(7, (a, i) => leaf(Math.cos(a) * .15, .1, Math.sin(a) * .15, a, .2, .3, i % 2 ? '#5c9f48' : '#78b95a')), [new THREE.TorusGeometry(.3, .02, 4, 12).rotateX(Math.PI / 2).translate(0, .05, 0), '#6fae4a']], () => [...ring(7, a => [low(.17, Math.cos(a) * .13, .2, Math.sin(a) * .13), a > 3 ? '#f58a2e' : '#ff9b3d']), [drum(.025, .045, .14, 0, .43, 0, 5), '#6f8f45']], [[-.32, 0], [.34, .02]]],
  melon: [() => ring(8, (a, i) => leaf(Math.cos(a) * .2, .08, Math.sin(a) * .2, a, .19, .25, i % 2 ? '#4f9c4a' : '#6cb65a')), () => [[new THREE.SphereGeometry(.27, 13, 9).scale(1.2, .95, 1).translate(0, .23, 0), '#4fa252'], ...ring(6, a => [new THREE.TorusGeometry(.262, .022, 3, 9, Math.PI).rotateY(a / 2).scale(1.2, .97, 1.02).translate(0, .23, 0), '#2f7a3d'])], [[-.32, 0], [.34, .02]]],
  sweetpotato: [() => ring(9, (a, i) => leaf(Math.cos(a) * .12, .07, Math.sin(a) * .12, a, .19, .2 + (i % 3) * .2, i % 3 ? '#6aa84f' : '#9a6aa8')), () => ring(3, (a, i) => [low(.095, 0, 0, 0, 1.75, 1, 1).rotateY(a + .4).translate(Math.cos(a) * .2, .07, Math.sin(a) * .2), i ? '#c5597c' : '#b0486f']), [[-.4, -.2], [.06, .2], [.42, -.18]]],
  chili: [() => [[drum(.02, .03, .42, 0, .21, 0, 5), '#7a9a48'], ...ring(11, (a, i) => leaf(0, .18 + (i % 4) * .09, 0, a * 3, .2, .35, i % 2 ? '#4f9f48' : '#70bb58'))], () => ring(7, (a, i) => [new THREE.ConeGeometry(.042, .2, 5).rotateX(Math.PI).rotateZ(.25).translate(Math.cos(a) * .2, .26 + (i % 3) * .1, Math.sin(a) * .2), i % 4 ? '#f03b32' : '#ff8a2e']), [[-.42, -.2], [.02, -.22], [.42, -.16], [-.22, .24], [.24, .24]]],
  pineapple: [() => ring(11, (a, i) => [new THREE.ConeGeometry(.045, .42, 4).translate(0, .21, 0).rotateZ(-.5 - (i % 3) * .28).rotateY(a * 2).translate(0, .04, 0), i % 2 ? '#5b9d6a' : '#7cb87a']), () => [[new THREE.SphereGeometry(.15, 8, 7).scale(1, 1.45, 1).translate(0, .4, 0), '#f2b23a'], ...ring(9, (a, i) => [new THREE.OctahedronGeometry(.035).translate(Math.cos(a * 2) * .145, .3 + (i % 3) * .1, Math.sin(a * 2) * .145), '#d98a24']), ...ring(6, (a, i) => [new THREE.ConeGeometry(.035, .26, 4).translate(0, .12, 0).rotateZ(-.2 - (i % 2) * .35).rotateY(a).translate(0, .59, 0), '#67ad5c'])], [[-.4, -.1], [.04, .14], [.44, -.12]]],
  dragonfruit: [() => [[drum(.05, .06, .85, 0, .42, 0, 6), '#a97a50'], ...ring(7, (a, i) => [new THREE.TorusGeometry(.26, .045, 4, 7, 2.5).rotateY(-a).translate(Math.cos(a) * .24, .72 + (i % 2) * .08, Math.sin(a) * .24), i % 2 ? '#4fa35c' : '#6cbb68'])], () => ring(5, (a, i) => [[low(.1, 0, 0, 0, 1, 1.25, 1), '#ff4f93'], ...[0, 2.1, 4.2].map(b => [new THREE.ConeGeometry(.028, .13, 4).rotateZ(-.7).rotateY(b).translate(Math.cos(b) * .09, .07, -Math.sin(b) * .09), '#b9e07a'])].map(([g, c]) => [g.translate(Math.cos(a) * .45, .5 + (i % 2) * .22, Math.sin(a) * .45), c])).flat(), [[-.34, 0], [.36, .02]], true],
  lavender: [() => ring(8, (a, i) => [new THREE.CylinderGeometry(.008, .014, .4 + (i % 3) * .06, 3, 1, true).translate(0, .2, 0).rotateZ(-.22).rotateY(a), i % 2 ? '#7fae6a' : '#94bf7c']), () => ring(8, (a, i) => [new THREE.OctahedronGeometry(1).scale(.035, .13, .035).translate(0, .46 + (i % 3) * .06, 0).rotateZ(-.22).rotateY(a), i % 3 ? '#9a7be0' : '#b79bf0']), [[-.44, -.24], [0, -.26], [.44, -.24], [-.44, .24], [0, .22], [.44, .24]]],
  grape: [climbing('#5fa548', '#86c25e'), () => [-.45, -.12, .2, .5].flatMap((x, n) => Array.from({ length: 7 }, (_, i) => [new THREE.IcosahedronGeometry(.055).translate(x + [0, -.06, .06, -.03, .04, 0, 0][i], .82 - [0, 0, 0, .08, .08, .15, .22][i] - (n % 2) * .3, .1 + (i % 2) * .04), i % 3 ? '#7a4fc0' : '#9a72dc'])), single, true],
  passion: [climbing('#4f9a55', '#79bd63'), () => [[-.48, .82], [-.2, .42], [.05, .86], [.3, .4], [.52, .78]].flatMap(([x, y], i) => [[low(.1, x, y, .11), i % 2 ? '#6f3d86' : '#8a4fa0'], [new THREE.OctahedronGeometry(.04).translate(x, y + .1, .11), '#a9cf6a']]), single, true],
  orange: [crown('#4f9f48', '#6cb65a'), dangling('#ff9a2e', '#ffb14d', 1), single, true],
  mango: [crown('#3f8f4c', '#5fae5a'), dangling('#ffb52e', '#ff8a4d', 1.35), single, true],
};
/** Pictures over the beds, all from one sheet and in one draw call. */
function badgeSheet(limit) {
  const icons = ['💧', '🐛', '🪵', '🌱', ...Object.values(crops).map(({ icon }) => icon)], side = Math.ceil(Math.sqrt(icons.length)), size = 96;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = side * size;
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = '#8b6a4c'; ctx.lineWidth = 5; ctx.font = '46px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  icons.forEach((icon, i) => {
    const x = i % side * size + 48, y = Math.floor(i / side) * size + 46;
    ctx.fillStyle = '#fffdf6'; ctx.beginPath(); ctx.arc(x, y, 38, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4b3a33'; ctx.fillText(icon, x, y + 4);
  });
  const map = new THREE.CanvasTexture(canvas), geometry = new THREE.PlaneGeometry(1, 1), cells = new THREE.InstancedBufferAttribute(new Float32Array(limit * 2), 2);
  map.colorSpace = THREE.SRGBColorSpace;
  geometry.setAttribute('aCell', cells);
  const mesh = new THREE.InstancedMesh(geometry, new THREE.ShaderMaterial({
    uniforms: { uMap: { value: map }, uSide: { value: side }, uTime: clock }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `attribute vec2 aCell; varying vec2 vAt; uniform float uSide, uTime;
      void main(){ vec3 spot = instanceMatrix[3].xyz; vAt = (vec2(aCell.x, uSide - 1. - aCell.y) + uv) / uSide;
        vec4 eye = modelViewMatrix * vec4(spot, 1.); eye.xy += position.xy * (.52 + sin(uTime * 3.8 + spot.x * 3.) * .035); gl_Position = projectionMatrix * eye; }`,
    fragmentShader: 'varying vec2 vAt; uniform sampler2D uMap; void main(){ gl_FragColor = texture2D(uMap, vAt); if (gl_FragColor.a < .02) discard; \n#include <colorspace_fragment>\n}',
  }), limit);
  mesh.frustumCulled = false; mesh.renderOrder = 4; mesh.count = 0;
  const m = new THREE.Matrix4();
  return {
    mesh,
    begin() { mesh.count = 0; },
    add(icon, x, y, z) { const i = icons.indexOf(icon), slot = mesh.count++; cells.setXY(slot, i % side, Math.floor(i / side)); mesh.setMatrixAt(slot, m.makeTranslation(x, y, z)); },
    end() { mesh.visible = mesh.count > 0; mesh.instanceMatrix.needsUpdate = cells.needsUpdate = true; },
  };
}

function farmhouse() {
  const group = new THREE.Group(), cloth = toon({ vertexColors: true });
  const gable = (w, h, d) => { const shape = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(w * .34, h * .62), new THREE.Vector2(0, h), new THREE.Vector2(-w * .34, h * .62)]); return new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false }).translate(0, 0, -d / 2); };
  group.add(new THREE.Mesh(build([[slab(2.7, 1.5, 1.9, 0, .75, 0, .08), '#d9594c'], [gable(2.7, 1.25, 1.88).translate(0, 1.46, 0), '#d9594c'], [slab(2.8, .16, 2, 0, .08, 0, .05), '#b98a64'],
    ...[-1, 1].flatMap(side => [[slab(.78, .1, 2.2, 0, 0, 0, .04).rotateZ(side * -1.03).translate(side * 1.17, 1.86, 0), '#7c5a56'], [slab(1.14, .1, 2.2, 0, 0, 0, .04).rotateZ(side * -.47).translate(side * .47, 2.5, 0), '#8f6a64']]),
    [slab(1.02, 1.12, .08, 0, .58, .95, .03), '#fff6e8'], [slab(.86, .98, .08, 0, .54, .97, .03), '#b9463d'], [slab(.07, 1.24, .06, 0, .54, 1.01, .02).rotateZ(0), '#fff6e8'], [slab(.5, .46, .08, 0, 1.92, .95, .03), '#fff6e8'], [slab(.36, .32, .08, 0, 1.92, .97, .03), '#6b4a3f'],
    ...[-1.3, 1.3].map(x => [slab(.1, 1.5, .1, x, .75, .93, .03), '#fff6e8']),
    [drum(.56, .6, 2.6, 2.05, 1.3, -.2, 18), '#e9eef0'], [new THREE.SphereGeometry(.58, 18, 9, 0, 6.3, 0, 1.6).translate(2.05, 2.6, -.2), '#7fb1cf'], ...[.6, 1.3, 2].map(y => [new THREE.TorusGeometry(.6, .03, 5, 24).rotateX(1.571).translate(2.05, y, -.2), '#c5d2d8']),
    ...[[-1.95, .3, .55], [-2.35, .3, .1], [-2.1, .82, .3]].map(([x, y, z]) => [new THREE.CylinderGeometry(.3, .3, .56, 14).rotateZ(1.57).translate(x, y, z), '#f0cc6a']),
  ]), cloth));
  const mill = new THREE.Mesh(build([...ring(4, a => [slab(.26, 1.1, .05, 0, .62, 0, .03).rotateZ(a), a % 3 > 1.5 ? '#fff6e8' : '#ffd6c4']), [orb(.13, 0, 0, .03, 9), '#b98350']]), cloth);
  mill.position.set(2.05, 2.75, .5);
  group.add(mill);
  group.position.set(toX(barn.x), 0, toZ(barn.y));
  return { group, mill };
}
const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const scarecrow = () => build([[drum(.045, .05, 1.5, 0, .75, 0, 6), '#a97a50'], [drum(.035, .035, 1.2, 0, 0, 0, 6).rotateZ(1.571).translate(0, 1.02, 0), '#a97a50'], [slab(.5, .56, .26, 0, .86, 0, .1, 1), '#5f9fd0'], ...[-.34, .34].map(x => [slab(.44, .2, .22, x, 1.02, 0, .08, 1), '#5f9fd0']),
  [orb(.24, 0, 1.4, 0, 10), '#f4d9a0'], [drum(.42, .44, .04, 0, 1.55, 0, 13), '#dcae5c'], [drum(.16, .24, .24, 0, 1.68, 0, 10), '#e7bd6c'], ...[.09, -.09].map(x => [orb(.032, x, 1.43, .22, 5), '#4a3a33']), [new THREE.ConeGeometry(.035, .13, 5).rotateX(1.571).translate(0, 1.37, .28), '#ff9d4d'], [box(.13, .13, .03, .12, .8, .14), '#ffd35e']]);

/** Fields with everyone's crops, the barn, and things to pick up in the forests. */
export function createFarmland(library, scene) {
  const group = new THREE.Group(), paint = toon({ vertexColors: true }), swaying = toon({ vertexColors: true, sway: .04 }), airy = seeThrough(toon({ vertexColors: true, sway: .02, key: 'airy' }));
  const soil = build([[slab(1.4, .16, 1.12, 0, .04, 0, .07, 1), '#ffffff'], ...[-.3, 0, .3].map(z => [new THREE.CylinderGeometry(.05, .1, 1.2, 5, 1, true).rotateZ(Math.PI / 2).scale(1, .8, 1).translate(0, .11, z), '#ffffff'])]);
  const frame = build([[slab(5.5, .05, 5.45, 0, .005, .775, .02), '#d9b878'], ...[-1.93, 3.48].map(z => [slab(5.6, .1, .1, 0, .06, z, .04), '#b98350']), ...[-1, 1].map(side => [slab(.1, .1, 5.45, side * 2.76, .06, .775, .04), '#b98350'])]);
  const all = fields.length * spotsPerField, frames = new THREE.InstancedMesh(frame, repeated(paint), fields.length);
  const beds = new THREE.InstancedMesh(soil, toon(), fields.length * mostBeds), rings = new THREE.InstancedMesh(build([[drum(.62, .68, .12, 0, .05, 0, 18), '#ffffff'], [new THREE.TorusGeometry(.64, .06, 5, 18).rotateX(Math.PI / 2).translate(0, .1, 0), '#d8c7a4']]), beds.material, fields.length * 2);
  beds.receiveShadow = frames.receiveShadow = rings.receiveShadow = true;
  beds.frustumCulled = rings.frustumCulled = false;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), color = new THREE.Color(), at3 = new THREE.Vector3(), size3 = new THREE.Vector3();
  const place = (mesh, i, x, y, z, turn, size) => mesh.setMatrixAt(i, m.compose(at3.set(x, y, z), q.setFromAxisAngle(up, turn), size3.setScalar(size)));
  fields.forEach((field, index) => place(frames, index, toX(field.x), 0, toZ(field.y), 0, 1));
  for (const mesh of [beds, rings]) for (let i = 0; i < mesh.instanceMatrix.count; i++) mesh.setColorAt(i, color);
  frames.computeBoundingSphere();
  group.add(frames, beds, rings);
  const crop = (geometry, limit, shadow, material = swaying) => {
    const mesh = new THREE.InstancedMesh(geometry, material, limit);
    mesh.count = 0; mesh.frustumCulled = false; mesh.castShadow = Boolean(shadow); mesh.customDepthMaterial = shadows.repeated;
    group.add(mesh);
    return mesh;
  };
  const kinds = {};
  for (const [id, [plant, fruit, places, tall]] of Object.entries(plants)) {
    const limit = (crops[id].place === 'tree' ? 2 : mostBeds) * fields.length * places.length;
    const material = crops[id].place === 'tree' ? airy : swaying;
    kinds[id] = { places, meshes: [crop(build(plant()), limit, tall, material), crop(build(fruit()), limit, false, material)] };
  }
  const trellis = crop(build([...[-.62, .62].map(x => [drum(.035, .045, 1.15, x, .57, 0, 6), '#a97a50']), ...[1.06, .62].map(y => [new THREE.CylinderGeometry(.02, .02, 1.3, 5, 1, true).rotateZ(Math.PI / 2).translate(0, y, 0), '#c89a66'])]), fields.length * mostBeds, true);
  const tap = crop(build([[drum(.03, .04, .34, 0, .17, 0, 6), '#8fa3b5'], [drum(.09, .05, .06, 0, .36, 0, 8), '#5fb3f0'], [low(.045, 0, .42, 0), '#ff9d4d']]), fields.length * mostBeds);
  const sprout = new THREE.InstancedMesh(build([[drum(.02, .025, .14, 0, .07, 0, 5), '#8ccb62'], leaf(0, .13, 0, .3, .1, .4, '#93d468'), leaf(0, .13, 0, 3.4, .1, .4, '#93d468')]), swaying, 220);
  sprout.count = 0; sprout.frustumCulled = false;
  const post = build([[drum(.04, .05, .8, 0, .4, 0, 7), '#96633f'], [slab(1.36, .4, .07, 0, .86, 0, .05), '#dba872']]);
  const signAt = (x, y, size) => {
    const sign = new THREE.Group(), face = new THREE.Mesh(new THREE.PlaneGeometry(1.26, .32));
    face.position.set(0, .86, .04);
    sign.add(new THREE.Mesh(post, paint), face);
    sign.position.set(toX(x), 0, toZ(y)); sign.scale.setScalar(size);
    sign.visible = false; sign.face = face;
    group.add(sign);
    return sign;
  };
  const signs = fields.map(({ x, y }) => signAt(x - 88, y - 82, 1)), grove = signAt(orchard.x, orchard.top - 14, 1.25);
  const guard = crop(scarecrow(), fields.length, true), sheet = badgeSheet(all);
  guard.geometry.scale(.9, .9, .9);
  group.add(sheet.mesh);
  const { group: house, mill } = farmhouse();
  group.add(sprout, house);
  house.traverse(node => { if (node.isMesh) node.castShadow = true; });

  const treasure = {
    pinecone: library.geometry['prop-pinecone'], mushroom: library.geometry['prop-morel'],
    bamboo: build([[new THREE.ConeGeometry(.13, .4, 9).translate(0, .2, 0), '#b9d98a'], [new THREE.ConeGeometry(.14, .22, 9).translate(0, .11, 0), '#a5764c'], [new THREE.ConeGeometry(.1, .24, 8).translate(.15, .12, .04), '#c8e29a']]),
    feather: build([[new THREE.SphereGeometry(1, 9, 7).scale(.09, .3, .03).rotateZ(-.4).translate(.05, .32, 0), '#7fc3e8'], [new THREE.SphereGeometry(1, 9, 7).scale(.05, .2, .035).rotateZ(-.4).translate(.07, .37, .01), '#fff3c4'], [drum(.012, .012, .3, 0, 0, 0, 5).rotateZ(-.4).translate(-.06, .1, 0), '#fffaf0']]),
    leaf: build([...[-1.1, -.55, 0, .55, 1.1].map((a, i) => [new THREE.ConeGeometry(.09, .3 - Math.abs(i - 2) * .05, 4).scale(1, 1, .25).translate(0, .15, 0).rotateZ(a).translate(0, .16, 0), i % 2 ? '#f0683a' : '#e44c35']), [drum(.014, .014, .18, 0, .09, 0, 5), '#a4532f']]),
    shell: build([...[-2, -1, 0, 1, 2].map(i => [new THREE.SphereGeometry(1, 8, 6).scale(.055, .19 - Math.abs(i) * .018, .07).translate(0, .15, 0).rotateZ(i * -.36).translate(0, .03, 0), i % 2 ? '#ffb7a3' : '#ffe1d2']), [orb(.07, 0, .05, 0, 8), '#ff9d86']]),
    starfish: build([...[0, 1, 2, 3, 4].map(i => [new THREE.ConeGeometry(.075, .26, 7).scale(1, 1, .6).translate(0, .14, 0).rotateZ(i * 1.2566), i % 2 ? '#ff9a4d' : '#ff8438']), [orb(.095, 0, 0, 0, 9).scale(1, 1, .7), '#ffb066'], ...[0, 1, 2, 3, 4].map(i => [orb(.018, Math.sin(i * -1.2566) * .13, Math.cos(i * 1.2566) * .13, .045, 5), '#fff0d8'])].map(([g, c]) => [g.translate(0, .24, 0), c])),
    crystal: build([[new THREE.OctahedronGeometry(.17).scale(.75, 1.5, .75).translate(0, .26, 0), '#8fe3ff'], [new THREE.OctahedronGeometry(.1).scale(.8, 1.4, .8).rotateZ(-.4).translate(.16, .13, .03), '#c6a8ff'], [new THREE.OctahedronGeometry(.09).scale(.8, 1.3, .8).rotateZ(.5).translate(-.15, .11, .05), '#a8f0ff']]),
  };
  const shiny = toon({ vertexColors: true, rim: .6 });
  // Finds lie all over the land, so they stay out of the group that is hidden away from the farm.
  const finds = findSpots.map(spot => {
    const mesh = new THREE.Mesh(treasure[spot.kind], shiny);
    mesh.position.set(toX(spot.x), 0, toZ(spot.y)); mesh.castShadow = true;
    scene.add(mesh);
    return mesh;
  });
  scene.add(group);
  let last = 0;
  /** Beds the camera can see, with some room for the way walked until the next look. */
  const seen = (x, z, eye) => Math.abs(x - eye.x) < Math.max(7 + Math.max(0, eye.z - z) * .4, eye.reach ?? 0) && z - eye.z < 5.5 && eye.z - z < Math.max(13.5, eye.reach ?? 0);
  function plantAll(farm, time, identity, eye) {
    let small = 0, count = 0, trunks = 0, frame = 0, taps = 0, guards = 0;
    const used = Object.fromEntries(Object.keys(kinds).map(id => [id, 0]));
    signs.forEach(sign => { sign.visible = false; });
    sheet.begin();
    const owners = new Map(farm.fields.map(entry => [entry.field, entry]));
    for (let field = 0; field < fields.length; field++) {
      const { id: owner, beds: list = [], open, sprinklers = [], scarecrow: guarded } = owners.get(field) ?? {}, own = owner === identity && owner !== undefined;
      signs[field].visible = owner !== undefined && seen(toX(fields[field].x), toZ(fields[field].y), eye);
      if (guarded) place(guard, guards++, toX(fields[field].x + 96), 0, toZ(fields[field].y - 84), -.25, .8);
      for (let index = 0; index < spotsPerField; index++) {
        const spot = bedOf(field, index), x = toX(spot.x), z = toZ(spot.y), tree = isTreeSpot(index);
        if (!seen(x, z, eye) || !openBed(open, index) && !(own && index === open)) continue;
        const bed = list[index], state = bedState(bed, time), mesh = tree ? rings : beds, at = tree ? trunks++ : count++, locked = !openBed(open, index);
        place(mesh, at, x, locked ? -.06 : 0, z, 0, 1);
        mesh.setColorAt(at, color.set(tree && own ? '#f0b04c' : locked ? '#cbb98a' : !bed ? own ? '#b98358' : '#c0946a' : bed.fed ? state.dry ? '#8a5f45' : '#67442f' : state.dry ? '#b07b50' : '#83593e'));
        if (locked) { sheet.add('🪵', x, .75, z); continue; }
        if (!tree && sprinklers.includes(index)) place(tap, taps++, x + .62, .1, z - .46, 0, 1);
        if (!bed) { if (tree && own) sheet.add('🌱', x, .8, z); continue; }
        const { place: sort } = crops[bed.crop], { places, meshes } = kinds[bed.crop], grown = bed.times > 0;
        if (sort === 'vine') place(trellis, frame++, x, .1, z, 0, 1);
        places.forEach(([dx, dz], n) => {
          const turn = (field * spotsPerField + index) * 1.3 + n * 2.1, facing = ['sunflower', 'grape', 'passion'].includes(bed.crop) ? 0 : turn;
          if (state.share < .16 && !grown) { if (small < 220) place(sprout, small++, x + dx, .14, z + dz, turn, (.7 + state.share * 4) * (tree ? 2 : 1)); return; }
          const size = (grown ? 1 : .38 + .62 * Math.min(1, state.share * 1.08)) * (tree ? .76 : 1), slot = used[bed.crop]++, giant = bed.big && state.ripe && !n ? 1.9 : 1;
          place(meshes[0], slot, x + dx, .13, z + dz, facing, size);
          place(meshes[1], slot, x + dx, .13, z + dz, facing, size * giant * Math.min(1, Math.max(.001, (state.share - .55) / .42)));
        });
        const care = nextCare(bed, time, own), icon = { water: '💧', worm: '🐛', harvest: crops[bed.crop].icon }[care];
        if (icon) sheet.add(icon, x, tree ? 1.95 : 1.25, z);
      }
    }
    sheet.end();
    for (const [id, { meshes }] of Object.entries(kinds)) for (const mesh of meshes) refresh(mesh, used[id]);
    for (const [mesh, many] of [[sprout, small], [beds, count], [rings, trunks], [trellis, frame], [tap, taps], [guard, guards]]) refresh(mesh, many);
    beds.instanceColor.needsUpdate = rings.instanceColor.needsUpdate = true;
  }
  function refresh(mesh, count) { mesh.count = count; mesh.visible = count > 0; mesh.instanceMatrix.needsUpdate = true; }
  return {
    refresh() { last = 0; },
    update(now, time, eye, farm, names, identity) {
      const near = group.visible = eye.z > 0 && eye.z < 38 && eye.x > -28 && eye.x < 32 || eye.reach > 40;
      mill.rotation.z = now / 1400;
      if (near && now - last > 400) {
        last = now;
        plantAll(farm, time, identity, eye);
        grove.visible = seen(grove.position.x, grove.position.z, eye);
        if (!grove.face.text) { grove.face.text = '🍊 Vườn cây'; grove.face.material = textPlate(grove.face.text, { width: 320, height: 80, font: 'bold 38px system-ui' }); }
        for (const { id, field } of farm.fields) {
          const text = id === identity ? '⭐ Vườn của bạn' : names.get(id) ?? '', { face } = signs[field];
          if (face.text === text) continue;
          face.text = text; face.material.map?.dispose(); face.material.dispose();
          face.material = textPlate(text, { width: 320, height: 80, font: 'bold 38px system-ui' });
        }
      }
      finds.forEach((mesh, index) => {
        const { x, z } = mesh.position;
        if (Math.abs(x - eye.x) > 17 || Math.abs(z - eye.z) > 20) { mesh.visible = false; return; }
        const { cycle, kind } = findAt(index, time);
        mesh.visible = farm.taken[index] !== cycle;
        mesh.geometry = treasure[kind];
        mesh.position.y = .06 + Math.abs(Math.sin(now / 420 + index)) * .09;
        mesh.rotation.y = now / 1300 + index;
        mesh.scale.setScalar(kind === 'crystal' ? 1.5 : 1.35);
      });
    },
  };
}
