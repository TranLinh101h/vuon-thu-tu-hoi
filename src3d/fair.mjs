import * as THREE from 'three';
import { build, drum, orb, slab } from './scenery.mjs';
import { shadows } from './materials.mjs';
import { toX, toZ, unit } from './layout.mjs';
import { attractions } from '../public/world.mjs';
import { arena, bottles, cabinAt, cabinOf, cabins, tossSpots, wheel, wheelTurn } from '../public/park.mjs';

const candy = ['#ff8fae', '#ffd35e', '#7fd0e8', '#9fdb84', '#c9a3ea', '#ff9d6b'];
const rod = (from, to, r = .05, sides = 6) => {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
  return new THREE.CylinderGeometry(r, r, a.distanceTo(b), sides).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())).translate(...a.lerp(b, .5));
};
const upright = { t: [0, 0, 1], u: [0, 1, 0] };

function ferrisWheel(paint) {
  const { r, hub } = wheel, group = new THREE.Group(), spin = new THREE.Group(), x = toX(wheel.x), z = toZ(wheel.y);
  group.position.set(x, 0, z);
  const legs = [];
  for (const side of [-1, 1]) { for (const k of [-1, 1]) legs.push([rod([k * 2.6, 0, side * .95], [0, hub, side * .7], .12, 8), '#fff6e8'], [drum(.32, .38, .16, k * 2.6, .08, side * .95, 10), '#e9e2cf']); legs.push([rod([-1.35, hub * .48, side * .83], [1.35, hub * .48, side * .83], .06), '#ff8fae']); }
  legs.push([slab(3.4, .24, 1.1, 0, .12, .95, .06), '#f3d79b'], [slab(1.2, .12, .4, 0, .06, 1.7, .03), '#dba872']);
  const stand = new THREE.Mesh(build(legs), paint);
  const pieces = [[drum(.3, .3, 1.7, 0, 0, 0, 16).rotateX(Math.PI / 2), '#ffd35e'], [orb(.34, 0, 0, .86, 12), '#ff6f91']];
  for (const side of [-.55, .55]) {
    pieces.push([new THREE.TorusGeometry(r, .075, 6, 56).translate(0, 0, side), '#ff6f91'], [new THREE.TorusGeometry(r * .62, .05, 5, 40).translate(0, 0, side), '#7fd0e8']);
    for (let i = 0; i < cabins; i++) { const a = i / cabins * Math.PI * 2; pieces.push([rod([0, 0, side], [Math.sin(a) * r, -Math.cos(a) * r, side], .045), '#fff6e8'], [orb(.1, Math.sin(a + .39) * r, -Math.cos(a + .39) * r, side * 1.12, 7), candy[i % 6]]); }
  }
  for (let i = 0; i < cabins; i++) { const a = i / cabins * Math.PI * 2; pieces.push([rod([Math.sin(a) * r, -Math.cos(a) * r, -.6], [Math.sin(a) * r, -Math.cos(a) * r, .6], .05), '#8a8794']); }
  spin.add(new THREE.Mesh(build(pieces), paint)); spin.position.y = hub;
  const cars = Array.from({ length: cabins }, (_, i) => {
    const color = candy[i % 6], car = new THREE.Mesh(build([[new THREE.CylinderGeometry(.62, .5, .5, 14).translate(0, -.98, 0), color], [new THREE.TorusGeometry(.62, .05, 6, 22).rotateX(Math.PI / 2).translate(0, -.73, 0), '#fff6e8'], [drum(.55, .55, .04, 0, -.74, 0, 14), '#7a4b52'], ...[0, 1, 2, 3].map(k => [drum(.03, .03, .85, Math.cos(k * 1.571 + .785) * .55, -.32, Math.sin(k * 1.571 + .785) * .55, 5), '#fff6e8']), [new THREE.ConeGeometry(.8, .42, 14).translate(0, .28, 0), color], [orb(.09, 0, .52, 0, 7), '#ffd35e']]), paint);
    group.add(car);
    return car;
  });
  group.add(stand, spin);
  group.traverse(node => { node.castShadow = node.isMesh; });
  return { group, spin, cars, x, z };
}

function kart(paint, color) {
  const mesh = new THREE.Mesh(build([[slab(.86, .2, 1.1, 0, .22, 0, .1), color], [new THREE.CapsuleGeometry(.1, .62, 4, 8).rotateZ(Math.PI / 2).translate(0, .16, .56), '#4b4550'], [new THREE.CapsuleGeometry(.1, .62, 4, 8).rotateZ(Math.PI / 2).translate(0, .16, -.56), '#4b4550'], ...[-1, 1].map(k => [new THREE.CapsuleGeometry(.1, .95, 4, 8).rotateX(Math.PI / 2).translate(k * .46, .16, 0), '#4b4550']),
    [slab(.7, .34, .16, 0, .46, -.42, .07), '#fff6e8'], [slab(.62, .2, .34, 0, .38, .38, .08), color], ...[-1, 1].map(k => [orb(.085, k * .25, .38, .56, 8), '#fff2a8']), [new THREE.TorusGeometry(.14, .028, 5, 14).rotateX(-.9).translate(0, .6, .2), '#4b4550'], [drum(.018, .018, 1.55, 0, 1.1, -.5, 5), '#c9c4b6'], [orb(.07, 0, 1.9, -.5, 7), '#ffd35e']]), paint);
  mesh.castShadow = true;
  return mesh;
}

const table = { x: attractions.toss.x, y: 465, top: .78 };
function ringStall(paint) {
  const x = toX(table.x), z = toZ(table.y), pieces = [[slab(3.1, .1, 1.7, x, table.top - .05, z, .04), '#fff1cf'], [slab(3, .7, 1.55, x, .35, z, .06), '#ff8fae'], ...Array.from({ length: 6 }, (_, i) => [slab(.25, .7, 1.57, x - 1.25 + i * .5, .35, z, .03), '#fff6e8'])];
  bottles.forEach((spot, i) => { const bx = x + spot.x, bz = z - spot.y, color = ['#6fc7a4', '#7fb8ea', '#f0a55e'][i % 3]; pieces.push([drum(.095, .105, .22, bx, table.top + .11, bz, 10), color], [drum(.036, .09, .1, bx, table.top + .27, bz, 10), color], [drum(.036, .036, .12, bx, table.top + .37, bz, 8), color], [drum(.044, .044, .04, bx, table.top + .42, bz, 8), '#fff6e8']); });
  for (const k of [-1, 1]) pieces.push([drum(.06, .07, 2.9, x + k * 1.65, 1.45, z - .95, 8), '#fff6e8']);
  pieces.push([slab(3.2, .08, .4, x, 1.72, z - .95, .03), '#e3b374']);
  for (let i = 0; i < 7; i++) pieces.push([slab(.5, .07, .9, x - 1.5 + i * .5, 2.9, z - .75, .03, 1).translate(0, 0, 0), i % 2 ? '#fff6e8' : '#ff6f91'], [orb(.25, x - 1.5 + i * .5, 2.86, z - .32, 8), i % 2 ? '#fff6e8' : '#ff6f91']);
  // The plush animals that can be won sit on the shelf.
  ['#c98f5e', '#f5f5f5', '#ffd9e4', '#ffb3c4', '#b9bcc6', '#f3b24f'].forEach((color, i) => { const px = x - 1.25 + i * .5, y = 1.76, pz = z - .93; pieces.push([orb(.15, px, y + .13, pz, 10), color], [orb(.14, px, y + .36, pz + .02, 10), color], ...[-1, 1].flatMap(k => [[orb(.055, px + k * .1, y + .48, pz, 7), color], [orb(.02, px + k * .05, y + .39, pz + .145, 5), '#33303a']]), [orb(.045, px, y + .33, pz + .14, 7), '#fff6e8']); });
  const mesh = new THREE.Mesh(build(pieces), paint);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

/** The wheel, the bumper cars and the ring toss. */
export function createFairground(paint, effects) {
  const group = new THREE.Group(), ferris = ferrisWheel(paint), stall = ringStall(paint), karts = candy.map(color => kart(paint, color));
  const wide = (arena.right - arena.left) / unit, deep = (arena.bottom - arena.top) / unit, mid = { x: toX((arena.left + arena.right) / 2), z: toZ((arena.top + arena.bottom) / 2) };
  const tiles = [[slab(wide + .5, .05, deep + .5, mid.x, .01, mid.z, .02), '#5d6a86']];
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) if ((i + k) % 2) tiles.push([slab(wide / 9, .052, deep / 4, mid.x + (i - 4) * wide / 9, .012, mid.z + (k - 1.5) * deep / 4, .01), '#6b7a99']);
  const floor = new THREE.Mesh(build(tiles), paint);
  floor.receiveShadow = true;
  const rings = new THREE.InstancedMesh(new THREE.TorusGeometry(.135, .026, 7, 20).rotateX(Math.PI / 2), paint.clone(), 40), tint = new THREE.Color();
  rings.material.vertexColors = false;
  for (let i = 0; i < 40; i++) rings.setColorAt(i, tint.set(['#ff5d7a', '#ffb52e', '#4fb0ea'][i % 3]));
  rings.count = 0; rings.frustumCulled = false; rings.castShadow = true; rings.customDepthMaterial = shadows.repeated;
  group.add(ferris.group, stall, floor, rings, ...karts);
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = new THREE.Vector3(1, 1, 1), p = new THREE.Vector3(), seen = new WeakSet();
  let turn = 0, cars = [];
  const onTable = ({ x, y }, high) => p.set(toX(table.x) + x, high, toZ(table.y) - y);
  return {
    group, karts, moving: [ferris.spin, ...ferris.cars, ...karts, rings], get cars() { return cars; },
    aimPoint: aim => onTable(aim, table.top + .36).clone(),
    seat(player, index) {
      if (player.fun?.kind === 'wheel' && player.fun.seat !== undefined) { const { x, h } = cabinAt(cabinOf(player.fun.seat), turn); return { rails: upright, position: new THREE.Vector3(ferris.x + x + (player.fun.seat % 2 ? .24 : -.24), h - .72, ferris.z) }; }
      const car = player.fun?.kind === 'karts' && cars.find(({ id }) => id === player.id);
      if (!car) return null;
      return { rails: { t: [Math.sin(car.a), 0, Math.cos(car.a)], u: [0, 1, 0] }, position: new THREE.Vector3(toX(car.x) - Math.sin(car.a) * .12, .3, toZ(car.y) - Math.cos(car.a) * .12), hits: car.hits };
    },
    shot(player, inside, aspect, now) {
      const { kind } = player.fun, back = Math.max(1, 1.75 / aspect);
      if (kind === 'wheel') {
        const { position } = this.seat(player);
        if (!inside) return { eye: new THREE.Vector3(ferris.x, 7, ferris.z + 21 * back), look: new THREE.Vector3(ferris.x, 6.2, ferris.z), fov: 38, reach: 26, far: true };
        // Slowly looks around over the whole land.
        const a = -2.05 + Math.sin(now / 9000) * .75;
        return { eye: position.clone().add(new THREE.Vector3(0, .95, .3)), look: position.clone().add(new THREE.Vector3(Math.sin(a) * 20, -3.4 - position.y * .28, Math.cos(a) * -20 + 8)), fov: 52, reach: 66, far: true };
      }
      if (kind === 'karts') return { eye: new THREE.Vector3(mid.x, 10.4 * back, mid.z + 8.6 * back), look: new THREE.Vector3(mid.x, 0, mid.z + .35), fov: 34, reach: 17 };
      if (kind === 'toss') return { eye: new THREE.Vector3(toX(table.x) + .1, 3.35, toZ(table.y) + 3.7 * Math.max(1, 1.2 / aspect)), look: new THREE.Vector3(toX(table.x), .98, toZ(table.y) - .12), fov: 32 };
    },
    update(now, next, time) {
      const { state, fair } = next;
      turn = state.wheel.phase === 'run' ? wheelTurn(time - state.wheel.startedAt) : 0;
      ferris.spin.rotation.z = turn;
      ferris.cars.forEach((car, i) => { const { x, h } = cabinAt(i, turn); car.position.set(x, h, 0); car.rotation.z = Math.sin(now / 900 + i) * .035; });
      ({ cars } = fair);
      karts.forEach((mesh, i) => {
        const car = cars.find(({ spot }) => spot === i), rest = !car;
        // Empty cars are parked along the edge.
        mesh.position.set(rest ? mid.x - 2.6 + i * 1.04 : toX(car.x), .02, rest ? mid.z - deep / 2 + .75 : toZ(car.y));
        mesh.rotation.y = rest ? 0 : car.a;
        mesh.visible = !rest || !cars.length;
      });
      for (const bump of fair.bumps) if (!seen.has(bump)) { seen.add(bump); effects.burst(toX(bump.x), .5, toZ(bump.y), ['#ffe27a', '#ffffff', '#ff9d6b'], 8); }
      let used = 0;
      for (const [id, { thrown }] of Object.entries(state.toss)) thrown.forEach((spot, i) => {
        if (used >= 36 || fair.rings.some(ring => ring.id === id && ring.index === i)) return;
        const off = spot.bottle < 0 && (Math.abs(spot.x) > 1.5 || Math.abs(spot.y) > .8);
        rings.setMatrixAt(used++, m.compose(onTable(spot, spot.bottle >= 0 ? table.top + .25 : off ? .04 : table.top + .03), q.setFromEuler(e.set(spot.bottle >= 0 ? .12 : .02, 0, .06)), one));
      });
      for (const { spot, hit, started, caught } of fair.rings) {
        const t = Math.min(1, (now - started) / 520), from = tossSpots[spot], to = onTable(hit, table.top + (caught ? .3 : .04)).clone(), at = p.set(toX(from.x), .85, toZ(from.y) - .4).lerp(to, t);
        at.y += Math.sin(t * Math.PI) * .85;
        rings.setMatrixAt(used++, m.compose(at, q.setFromEuler(e.set(Math.sin(t * 9) * .25 * (1 - t), t * 9, 0)), one));
      }
      rings.count = used; rings.instanceMatrix.needsUpdate = true;
    },
  };
}
