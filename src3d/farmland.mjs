import * as THREE from 'three';
import { barn, bedOf, fields } from '../public/world.mjs';
import { bedState, bedsPerField, crops, nextCare } from '../public/farm.mjs';
import { findAt, findSpots } from '../public/wild.mjs';
import { repeated, shadows, toon } from './materials.mjs';
import { build, drum, orb, slab, textPlate } from './scenery.mjs';
import { toX, toZ } from './layout.mjs';

const leaf = (x, y, z, turn, long = .16, tilt = .7, color = '#6fb84d') => [new THREE.SphereGeometry(1, 7, 5).scale(long, .025, long * .38).translate(long * .8, 0, 0).rotateZ(tilt).rotateY(turn).translate(x, y, z), color];
const ring = (count, make) => Array.from({ length: count }, (_, i) => make(i / count * Math.PI * 2, i));

/** [plant, fruit, places in the bed]. */
const plants = {
  carrot: [() => ring(7, (a, i) => leaf(0, .04, 0, a, .15, 1 + (i % 2) * .3, i % 2 ? '#5fae4a' : '#7cc65c')), () => [[new THREE.ConeGeometry(.1, .26, 9).rotateX(Math.PI).translate(0, .04, 0), '#ff8f3a'], [orb(.1, 0, .15, 0, 9), '#ff9d4d']], [[-.42, -.24], [0, -.24], [.42, -.24], [-.42, .24], [0, .24], [.42, .24]]],
  berry: [() => [...ring(9, (a, i) => leaf(0, .08, 0, a, .17, .35 + (i % 3) * .25, i % 2 ? '#58a848' : '#78c25a'))], () => ring(5, a => [new THREE.ConeGeometry(.075, .15, 8).rotateX(Math.PI).translate(Math.cos(a) * .22, .12, Math.sin(a) * .22), '#f0455a']).concat(ring(5, a => [orb(.05, Math.cos(a) * .22, .2, Math.sin(a) * .22, 6).scale(1, 1, 1), '#7cc65c'])), [[-.34, -.2], [.34, -.2], [-.34, .24], [.34, .24]]],
  tomato: [() => [[drum(.02, .03, .8, 0, .4, 0, 6), '#b98350'], ...ring(12, (a, i) => leaf(0, .16 + i * .05, 0, a * 5, .19, .3, i % 2 ? '#58a848' : '#74bd57'))], () => ring(6, (a, i) => [orb(.095, Math.cos(a) * .17, .24 + (i % 3) * .19, Math.sin(a) * .17, 9), i % 3 ? '#f2503f' : '#ff7a4d']), [[-.38, -.12], [.05, .16], [.42, -.14]]],
  corn: [() => [[drum(.035, .05, 1.15, 0, .57, 0, 7), '#7cbb52'], ...ring(8, (a, i) => leaf(0, .15 + i * .11, 0, a * 3, .3, .55, i % 2 ? '#6db24d' : '#8bcc62')), [orb(.05, 0, 1.18, 0, 6), '#f3d98b']], () => [0, 2.6].flatMap((a, i) => [[new THREE.CapsuleGeometry(.075, .17, 4, 9).rotateZ(-.3).translate(.1, .55 + i * .2, 0).rotateY(a), '#ffd447'], [new THREE.CapsuleGeometry(.07, .08, 3, 7).rotateZ(-.3).translate(.085, .47 + i * .2, 0).rotateY(a), '#93cf68']]), [[-.42, -.12], [0, .12], [.42, -.1]]],
  sunflower: [() => [[drum(.03, .045, 1.15, 0, .57, 0, 7), '#6fae4a'], ...ring(5, (a, i) => leaf(0, .25 + i * .15, 0, a * 2, .24, .3))], () => [[new THREE.CylinderGeometry(.15, .13, .08, 14).rotateX(1.1).translate(0, 1.2, .06), '#7b4e2e'], ...ring(12, a => [new THREE.SphereGeometry(1, 6, 4).scale(.12, .05, .03).translate(.21, 0, 0).rotateZ(a).rotateX(-.45).translate(0, 1.2, .05), '#ffc928'])], [[-.4, -.1], [.02, .12], [.42, -.12]]],
  pumpkin: [() => [...ring(7, (a, i) => leaf(Math.cos(a) * .15, .1, Math.sin(a) * .15, a, .2, .3, i % 2 ? '#5c9f48' : '#78b95a')), [new THREE.TorusGeometry(.3, .02, 5, 18).rotateX(Math.PI / 2).translate(0, .05, 0), '#6fae4a']], () => [...ring(7, a => [new THREE.SphereGeometry(.17, 9, 7).scale(1, 1.05, 1).translate(Math.cos(a) * .13, .2, Math.sin(a) * .13), a > 3 ? '#f58a2e' : '#ff9b3d']), [drum(.025, .045, .14, 0, .43, 0, 6), '#6f8f45']], [[-.32, 0], [.34, .02]]],
  melon: [() => [...ring(8, (a, i) => leaf(Math.cos(a) * .2, .08, Math.sin(a) * .2, a, .19, .25, i % 2 ? '#4f9c4a' : '#6cb65a'))], () => [[new THREE.SphereGeometry(.27, 16, 12).scale(1.2, .95, 1).translate(0, .23, 0), '#4fa252'], ...ring(7, a => [new THREE.TorusGeometry(.262, .022, 5, 20, Math.PI).rotateY(a / 2).scale(1.2, .97, 1.02).translate(0, .23, 0), '#2f7a3d'])], [[-.32, 0], [.34, .02]]],
};
const emoji = {};
function badge(text) {
  if (emoji[text]) return emoji[text];
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fffdf6'; ctx.strokeStyle = '#8b6a4c'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(48, 46, 38, 0, 7); ctx.fill(); ctx.stroke();
  ctx.font = '46px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, 48, 50);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return emoji[text] = new THREE.SpriteMaterial({ map, depthTest: false, transparent: true });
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
const scarecrow = () => build([[drum(.045, .05, 1.5, 0, .75, 0, 7), '#a97a50'], [drum(.035, .035, 1.2, 0, 0, 0, 7).rotateZ(1.571).translate(0, 1.02, 0), '#a97a50'], [slab(.5, .56, .26, 0, .86, 0, .1), '#5f9fd0'], [slab(.44, .2, .22, 0, 1.05, 0, .08).translate(-.34, -.03, 0), '#5f9fd0'], [slab(.44, .2, .22, 0, 1.05, 0, .08).translate(.34, -.03, 0), '#5f9fd0'],
  [orb(.24, 0, 1.4, 0, 12), '#f4d9a0'], [drum(.42, .44, .04, 0, 1.55, 0, 16), '#dcae5c'], [drum(.16, .24, .24, 0, 1.68, 0, 12), '#e7bd6c'], [orb(.032, .09, 1.43, .22, 6), '#4a3a33'], [orb(.032, -.09, 1.43, .22, 6), '#4a3a33'], [new THREE.ConeGeometry(.035, .13, 6).rotateX(1.571).translate(0, 1.37, .28), '#ff9d4d'], [slab(.13, .13, .03, .12, .8, .14, .02), '#ffd35e']]);

/** Fields with everyone's crops, the barn, and things to pick up in the forests. */
export function createFarmland(library, scene) {
  const group = new THREE.Group(), paint = toon({ vertexColors: true }), swaying = toon({ vertexColors: true, sway: .04 });
  const soil = build([[slab(1.4, .16, 1.12, 0, .04, 0, .07, 1), '#ffffff'], ...[-.3, 0, .3].map(z => [slab(1.22, .07, .16, 0, .12, z, .035, 1), '#ffffff'])]);
  const frame = build([[slab(5.5, .05, 3.9, 0, .005, 0, .02), '#d9b878'], ...[-1, 1].flatMap(side => [[slab(5.6, .1, .1, 0, .06, side * 1.93, .04), '#b98350'], [slab(.1, .1, 3.9, side * 2.76, .06, 0, .04), '#b98350']])]);
  const beds = new THREE.InstancedMesh(soil, toon(), fields.length * bedsPerField), frames = new THREE.InstancedMesh(frame, repeated(paint), fields.length);
  beds.receiveShadow = frames.receiveShadow = true;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), color = new THREE.Color();
  const place = (mesh, i, x, y, z, turn, size) => mesh.setMatrixAt(i, m.compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, turn), new THREE.Vector3(size, size, size)));
  fields.forEach((field, index) => {
    place(frames, index, toX(field.x), 0, toZ(field.y), 0, 1);
    for (let bed = 0; bed < bedsPerField; bed++) { const spot = bedOf(index, bed); place(beds, index * bedsPerField + bed, toX(spot.x), 0, toZ(spot.y), 0, 1); beds.setColorAt(index * bedsPerField + bed, color.set('#b98a62')); }
  });
  beds.computeBoundingSphere(); frames.computeBoundingSphere();
  group.add(frames, beds);
  const kinds = {};
  for (const [id, [plant, fruit, places]] of Object.entries(plants)) {
    const limit = fields.length * bedsPerField * places.length;
    kinds[id] = { places, meshes: [new THREE.InstancedMesh(build(plant()), swaying, limit), new THREE.InstancedMesh(build(fruit()), swaying, limit)] };
    for (const mesh of kinds[id].meshes) { mesh.count = 0; mesh.frustumCulled = false; mesh.castShadow = true; mesh.customDepthMaterial = shadows.repeated; group.add(mesh); }
  }
  const sprout = new THREE.InstancedMesh(build([[drum(.02, .025, .14, 0, .07, 0, 5), '#8ccb62'], leaf(0, .13, 0, .3, .1, .4, '#93d468'), leaf(0, .13, 0, 3.4, .1, .4, '#93d468')]), swaying, 220);
  sprout.count = 0; sprout.frustumCulled = false;
  const post = build([[drum(.04, .05, .8, 0, .4, 0, 7), '#96633f'], [slab(1.36, .4, .07, 0, .86, 0, .05), '#dba872']]);
  const signs = fields.map(({ x, y }) => {
    const sign = new THREE.Group(), face = new THREE.Mesh(new THREE.PlaneGeometry(1.26, .32));
    face.position.set(0, .86, .04);
    sign.add(new THREE.Mesh(post, paint), face);
    sign.position.set(toX(x - 88), 0, toZ(y - 82));
    sign.visible = false; sign.face = face;
    group.add(sign);
    return sign;
  });
  const { group: house, mill } = farmhouse();
  group.add(sprout, house);
  for (const [x, y, turn] of [[590, 830, .3], [296, 838, -.2]]) { const doll = new THREE.Mesh(scarecrow(), paint); doll.position.set(toX(x), 0, toZ(y)); doll.rotation.y = turn; if (x === 590) doll.position.x += 1.6; doll.castShadow = true; group.add(doll); }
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
  const finds = findSpots.map(spot => {
    const mesh = new THREE.Mesh(treasure[spot.kind], shiny);
    mesh.position.set(toX(spot.x), 0, toZ(spot.y)); mesh.castShadow = true;
    group.add(mesh);
    return mesh;
  });
  const badges = new Map();
  scene.add(group);
  let last = 0;
  function plantAll(farm, time, identity) {
    let small = 0;
    const used = Object.fromEntries(Object.keys(kinds).map(id => [id, 0])), marks = new Set();
    for (let i = 0; i < fields.length * bedsPerField; i++) beds.setColorAt(i, color.set('#c79d70'));
    signs.forEach(sign => { sign.visible = false; });
    for (const { id: owner, field, beds: list } of farm.fields) {
      signs[field].visible = true;
      const own = owner === identity;
      list.forEach((bed, index) => {
        const spot = bedOf(field, index), x = toX(spot.x), z = toZ(spot.y), at = field * bedsPerField + index;
        if (!bed) { beds.setColorAt(at, color.set(own ? '#b98358' : '#c0946a')); return; }
        const state = bedState(bed, time), { places, meshes } = kinds[bed.crop];
        beds.setColorAt(at, color.set(bed.fed ? (state.dry ? '#8a5f45' : '#67442f') : state.dry ? '#b07b50' : '#83593e'));
        places.forEach(([dx, dz], n) => {
          const turn = at * 1.3 + n * 2.1;
          if (state.share < .16) { if (small < 220) place(sprout, small++, x + dx, .14, z + dz, turn, .7 + state.share * 4); return; }
          const size = .38 + .62 * Math.min(1, state.share * 1.08), slot = used[bed.crop]++;
          place(meshes[0], slot, x + dx, .13, z + dz, bed.crop === 'sunflower' ? 0 : turn, size);
          place(meshes[1], slot, x + dx, .13, z + dz, bed.crop === 'sunflower' ? 0 : turn, size * Math.min(1, Math.max(.001, (state.share - .55) / .42)));
        });
        const care = nextCare(bed, time, own), icon = { water: '💧', worm: '🐛', harvest: crops[bed.crop].icon }[care];
        if (!icon) return;
        marks.add(at);
        let sprite = badges.get(at);
        if (!sprite) { sprite = new THREE.Sprite(); sprite.renderOrder = 4; badges.set(at, sprite); group.add(sprite); }
        sprite.material = badge(icon);
        sprite.visible = true;
        sprite.position.set(x, 1.25, z);
      });
    }
    for (const [at, sprite] of badges) if (!marks.has(at)) sprite.visible = false;
    for (const [id, { meshes }] of Object.entries(kinds)) for (const mesh of meshes) { mesh.count = used[id]; mesh.instanceMatrix.needsUpdate = true; }
    sprout.count = small; sprout.instanceMatrix.needsUpdate = true;
    beds.instanceColor.needsUpdate = true;
  }
  return {
    refresh() { last = 0; },
    update(now, time, eye, farm, names, identity) {
      mill.rotation.z = now / 1400;
      const near = eye.z > 4 && eye.z < 34 && eye.x > -24 && eye.x < 24;
      if (near && now - last > 400) {
        last = now;
        plantAll(farm, time, identity);
        for (const { id, field } of farm.fields) {
          const text = id === identity ? '⭐ Vườn của bạn' : names.get(id) ?? '', { face } = signs[field];
          if (face.text === text) continue;
          face.text = text; face.material.map?.dispose(); face.material.dispose();
          face.material = textPlate(text, { width: 320, height: 80, font: 'bold 38px system-ui' });
        }
      }
      if (near) for (const [at, sprite] of badges) if (sprite.visible) { const beat = .52 + Math.sin(now / 260 + at) * .035; sprite.scale.set(beat, beat, 1); }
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
