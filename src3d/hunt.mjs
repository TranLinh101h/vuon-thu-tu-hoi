import * as THREE from 'three';
import { build, drum, orb, slab } from './scenery.mjs';
import { repeated, shadows, toon } from './materials.mjs';
import { toX, toZ, unit } from './layout.mjs';
import { hut } from '../public/world.mjs';
import { arrowTime } from '../public/hunt.mjs';
import { beasts } from '../public/wild.mjs';
import { arrowShape, board } from './park.mjs';
import { Pet } from './pet.mjs';

function cabin(paint) {
  const [left, top, right, bottom] = hut.wall, wide = (right - left) / unit, deep = (bottom - top) / unit, x = toX((left + right) / 2), z = toZ((top + bottom) / 2), log = i => i % 2 ? '#b77d4f' : '#a56c41', pieces = [];
  for (let i = 0; i < 7; i++) {
    const y = .14 + i * .27, open = i > 2;
    pieces.push([drum(.135, .135, wide + .3, 0, 0, 0, 8).rotateZ(Math.PI / 2).translate(x, y, z - deep / 2), log(i)]);
    for (const k of [-1, 1]) pieces.push([drum(.135, .135, deep + .3, 0, 0, 0, 8).rotateX(Math.PI / 2).translate(x + k * wide / 2, y + .02, z), log(i + 1)]);
    if (!open) pieces.push([drum(.135, .135, wide + .3, 0, 0, 0, 8).rotateZ(Math.PI / 2).translate(x, y, z + deep / 2), log(i)]);
  }
  pieces.push([slab(wide + .4, .1, .5, x, .86, z + deep / 2 + .06, .04), '#e3b374'], [slab(wide, .06, deep, x, .05, z, .02), '#7d5a3c']);
  for (const k of [-1, 1]) for (let i = 0; i < (k > 0 ? 3 : 5); i++) pieces.push([new THREE.BoxGeometry(wide + .9, .07, .42).rotateX(k * .62).translate(x, 2.72 - i * .235, z + k * (.16 + i * .31)), i % 2 ? '#4f8f5b' : '#5fa56a']);
  pieces.push([drum(.09, .09, wide + 1, 0, 0, 0, 8).rotateZ(Math.PI / 2).translate(x, 2.86, z), '#3f7449']);
  // Arrows in a barrel and a straw target next to the counter.
  pieces.push([drum(.24, .2, .5, x - wide / 2 - .45, .25, z + deep / 2 + .15, 12), '#b98048'], [drum(.25, .25, .05, x - wide / 2 - .45, .42, z + deep / 2 + .15, 12), '#7a4d32'],
    ...[-.1, 0, .1].map((dx, i) => [drum(.015, .015, .5, x - wide / 2 - .45 + dx, .62, z + deep / 2 + .15 + (i % 2) * .08, 5), '#e8c79a']), ...[-.1, 0, .1].map((dx, i) => [orb(.045, x - wide / 2 - .45 + dx, .88, z + deep / 2 + .15 + (i % 2) * .08, 6), ['#ff5d4d', '#ffd35e', '#5fb3f0'][i]]),
    ...['#fff6e8', '#ff5d4d', '#fff6e8', '#ff5d4d'].map((c, i) => [new THREE.CylinderGeometry(.42 - i * .1, .42 - i * .1, .06, 20).rotateX(Math.PI / 2 - .2).translate(x + wide / 2 + .62, .5 - i * .001, z + deep / 2 + .1 + i * .012), c]));
  const mesh = new THREE.Mesh(build(pieces), paint);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}
const drumstick = () => build([[orb(.2, 0, .24, 0, 12).scale(1.1, 1, .9), '#d9775a'], [orb(.13, -.12, .32, .05, 9), '#e58f70'], [drum(.045, .045, .3, 0, 0, 0, 7).rotateZ(-1.1).translate(.27, .38, 0), '#fff6e4'], [orb(.065, .41, .47, .03, 7), '#fff6e4'], [orb(.065, .43, .4, -.03, 7), '#fff6e4']]);

/** The hut, the arrows in the air, the aim on the ground and the meat of the hunt. */
export function createHunting(library, scene, items, effects) {
  const paint = toon({ vertexColors: true }), group = new THREE.Group(), home = cabin(paint), sign = board({ label: hut.label, icon: hut.icon, x: hut.wall[0] - 62, y: hut.y - 8 }, paint);
  const keeper = new Pet(library, 'fox', { seed: 5, lite: true });
  keeper.root.scale.setScalar(.66); keeper.root.position.set(toX((hut.wall[0] + hut.wall[2]) / 2) + .55, .5, toZ(hut.wall[3]) - .5);
  group.add(home, sign, keeper.root);
  const pool = (geometry, material, count) => { const mesh = new THREE.InstancedMesh(geometry, repeated(material), count); mesh.customDepthMaterial = shadows.repeated; mesh.count = 0; mesh.frustumCulled = false; mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(mesh); return mesh; };
  const arrows = pool(arrowShape(), paint, 16), meat = pool(drumstick(), paint, 24), dots = pool(new THREE.CircleGeometry(.075, 12).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ff5d4d', transparent: true, opacity: .85, depthTest: false }), 22);
  const rings = pool(new THREE.RingGeometry(.3, .38, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ffd35e', transparent: true, opacity: .8, depthWrite: false }), 24);
  dots.renderOrder = 6;
  meat.castShadow = arrows.castShadow = true;
  scene.add(group);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), p = new THREE.Vector3(), s = new THREE.Vector3(1, 1, 1), up = new THREE.Vector3(0, 1, 0), ahead = new THREE.Vector3(0, 0, 1), way = new THREE.Vector3();
  const landed = new Set(), back = new Map();
  return {
    update(delta, now, time, eye, hunt, own) {
      group.visible = Math.hypot(eye.x - toX(hut.x), eye.z - toZ(hut.y)) < 24;
      if (group.visible) keeper.update(delta, now, own && Math.hypot(own.x - hut.x, own.y - hut.y) < 130 ? { kind: 'wave', time: now } : {});
      let count = 0;
      for (const { from, way: w, far, time: start, beast, x, y, down, safe } of hunt.flights) {
        const t = (time - start) / arrowTime(far), key = start + ':' + from.x;
        if (t >= 1 && !landed.has(key)) {
          landed.add(key);
          const px = toX(x ?? from.x + w.x * far), pz = toZ(y ?? from.y + w.y * far);
          if (!beast) effects.dust(px, pz);
          else if (safe) effects.hearts(px, 1.4, pz, 4);
          else effects.burst(px, .9, pz, ['#ffffff', '#fff6d5', '#ffe27a'], down ? 6 : 9);
          if (down) puff(px, pz, 1.4);
        }
        if (t < 0 || t >= 1) continue;
        way.set(w.x, .12 - t * .24, w.y).normalize();
        arrows.setMatrixAt(count++, m.compose(p.set(toX(from.x + w.x * far * t), .78 + Math.sin(t * Math.PI) * .12, toZ(from.y + w.y * far * t)), q.setFromUnitVectors(ahead, way), s));
        if (count >= 16) break;
      }
      arrows.count = count; arrows.instanceMatrix.needsUpdate = true;
      if (landed.size > 60) landed.clear();
      // Animals that come back step out of a little cloud.
      for (const [id, { back: at }] of Object.entries(hunt.beasts)) if (at > time) back.set(id, at);
      count = 0; let ringed = 0;
      for (const { x, y, born, until, owner, free, kind } of hunt.meat) {
        if (time < born || count >= 24) continue;
        const px = toX(x), pz = toZ(y), age = Math.min(1, (time - born) / 350), size = age * (until - time < 8000 && Math.sin(now / 90) > .3 ? .6 : 1) * (beasts[kind].big ? 1.35 : .95);
        if (Math.abs(px - eye.x) > 20 || Math.abs(pz - eye.z) > 22) continue;
        meat.setMatrixAt(count++, m.compose(p.set(px, .12 + Math.abs(Math.sin(now / 380 + x)) * .12 + Math.sin(age * Math.PI) * .7, pz), q.setFromAxisAngle(up, now / 900 + x), s.setScalar(Math.max(.01, size))));
        if (owner === hunt.own || time >= free) rings.setMatrixAt(ringed++, m.compose(p.set(px, .03, pz), q.identity(), s.setScalar(1 + Math.sin(now / 220) * .08)));
      }
      s.setScalar(1);
      meat.count = count; meat.instanceMatrix.needsUpdate = true;
      rings.count = ringed; rings.instanceMatrix.needsUpdate = true;
      count = 0;
      if (hunt.aim && own) for (let far = 34 + now / 9 % 20; far < hunt.aim.far && count < 22; far += 20) dots.setMatrixAt(count++, m.compose(p.set(toX(own.x + hunt.aim.x * far), .05, toZ(own.y + hunt.aim.y * far)), q.identity(), s.setScalar(1.25 - far / 800)));
      s.setScalar(1);
      dots.count = count; dots.instanceMatrix.needsUpdate = true;
    },
    /** True once when an animal has just come back. */
    returned(id, time) { if (!(time >= back.get(id))) return false; back.delete(id); return true; },
    puff,
  };
  function puff(x, z, size = 1) {
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, v = .5 + Math.random() * .7; effects.add('puff', x + Math.cos(a) * .25, .3 + Math.random() * .8, z + Math.sin(a) * .25, { vx: Math.cos(a) * v, vy: .35 + Math.random() * .5, vz: Math.sin(a) * v, life: .7 + Math.random() * .5, size: (1.6 + Math.random() * 1.2) * size, color: i % 3 ? '#ffffff' : '#eef3f7', grow: .9, drag: 1.6 }); }
  }
}
