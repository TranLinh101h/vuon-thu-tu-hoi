import * as THREE from 'three';
import { bikes } from '../public/bikes.mjs';
import { toon } from './materials.mjs';
import { build, drum, orb, slab } from './scenery.mjs';

const wheelRadius = .3, base = .52;
const rod = (from, to, r = .03, sides = 7) => {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to), g = new THREE.CylinderGeometry(r, r, a.distanceTo(b), sides);
  return g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())).translate(...a.lerp(b, .5));
};
const saddle = (z, y = .62) => [[orb(.13, 0, 0, 0, 10).scale(1, .45, 1.25).translate(0, y, z), '#6b4a35']];

const wheel = build([[new THREE.TorusGeometry(wheelRadius, .042, 7, 22).rotateY(Math.PI / 2), '#4b4550'], [new THREE.TorusGeometry(wheelRadius - .05, .014, 5, 20).rotateY(Math.PI / 2), '#f4efe2'],
  ...[0, 1, 2, 3].map(i => [new THREE.CylinderGeometry(.009, .009, wheelRadius * 1.9, 4).rotateX(i * Math.PI / 4), '#e8e4d8']), [orb(.05, 0, 0, 0, 7), '#c9c4b6']]);
const crank = build([[rod([-.1, 0, 0], [.1, 0, 0], .02), '#8a8794'], [rod([.1, 0, 0], [.1, .13, 0], .017), '#8a8794'], [rod([-.1, 0, 0], [-.1, -.13, 0], .017), '#8a8794'], [slab(.12, .03, .09, .15, .13, 0, .01), '#4b4550'], [slab(.12, .03, .09, -.15, -.13, 0, .01), '#4b4550']]);

const shapes = {};
function frame(id) {
  const { frame: color, trim } = bikes[id], long = id === 'tandem' ? .2 : 0, back = -base - long, front = base;
  const pieces = [[rod([0, .3, back], [0, .62, back + .3], .03), color], [rod([0, .3, 0], [0, .58, -.18], .034), color], [rod([0, .3, 0], [0, .72, front - .16], .036), color], [rod([0, .58, -.18], [0, .7, front - .17], .03), color], [rod([0, .3, back], [0, .3, 0], .026), color],
    ...[-.06, .06].map(x => [rod([x, .3, front], [x * .5, .84, front - .2], .022), '#d8d4c8']), [rod([-.27, .95, front - .3], [.27, .95, front - .3], .022), '#d8d4c8'], [rod([0, .82, front - .19], [0, .95, front - .3], .024), '#d8d4c8'],
    ...[-.27, .27].map(x => [orb(.04, x, .95, front - .32, 8), trim]), ...saddle(-.18),
    // The back seat is a cushioned rack.
    ...(long ? [...saddle(-.62, .6), [rod([-.2, .84, -.4], [.2, .84, -.4], .02), '#d8d4c8'], [rod([0, .6, -.3], [0, .84, -.4], .02), color]] : [[slab(.26, .06, .36, 0, .56, -.56, .03), trim], [rod([0, .3, back], [0, .55, -.62], .02), '#d8d4c8']]),
    ...[front, back].map(z => [new THREE.TorusGeometry(wheelRadius + .06, .022, 5, 14, Math.PI * .8).rotateZ(Math.PI * .1).rotateY(Math.PI / 2).translate(0, .3, z), trim]),
    [orb(.055, 0, .84, front - .1, 8), '#fff6c8']];
  if (id === 'basket') {
    pieces.push([drum(.2, .15, .2, 0, .84, front + .06, 12), '#d9a45f'], [drum(.21, .21, .03, 0, .94, front + .06, 12), '#b98048']);
    ['#ff9dbb', '#ffe07a', '#ffffff', '#c79be0', '#ff8f6b', '#8fd8f5'].forEach((c, i) => pieces.push([orb(.07, Math.cos(i * 1.05) * .11, .99 + (i % 2) * .03, front + .06 + Math.sin(i * 1.05) * .11, 7), c]));
  }
  if (long) pieces.push([orb(.06, 0, .5, .16, 8).scale(1, 1, .6), '#ff5d7a']);
  return shapes[id] ??= { body: build(pieces), back, front };
}

let paint;
/** A bicycle with turning wheels. Its origin is the ground between the wheels, it faces +z. */
export function createBike(id) {
  paint ??= toon({ vertexColors: true });
  const { body, back, front } = shapes[id] ?? frame(id), root = new THREE.Group();
  const add = geometry => { const mesh = new THREE.Mesh(geometry, paint); mesh.castShadow = true; root.add(mesh); return mesh; };
  add(body);
  const wheels = [front, back].map(z => { const mesh = add(wheel); mesh.position.set(0, wheelRadius, z); return mesh; });
  const pedals = add(crank);
  pedals.position.set(0, .3, 0);
  return { id, root, spin: 0,
    /** Rolls by the distance travelled in scene units. */
    roll(far) { this.spin += far / wheelRadius; for (const mesh of wheels) mesh.rotation.x = this.spin; pedals.rotation.x = this.spin * .45; },
    dispose() { root.removeFromParent(); } };
}
/** Where the two riders sit, along the bicycle and above the ground. */
export const saddles = { driver: { back: .2, up: .3 }, passenger: { back: .68, up: .28 } };
