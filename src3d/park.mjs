import * as THREE from 'three';
import { createFairground } from './fair.mjs';
import { attractions, height, trackPoint, track, width } from '../public/world.mjs';
import { bolts, carGap, coasterAt, coasterRails, coasterRun, lanes, mud, seatPlace } from '../public/park.mjs';
import { repeated, shadows, toon } from './materials.mjs';
import { build, drum, orb, slab, textPlate } from './scenery.mjs';
import { toX, toZ, unit } from './layout.mjs';

const candy = ['#ff8fae', '#ffd35e', '#7cc4d8', '#93cd7c', '#c79be0'];

/** A low picket fence around the ground of an attraction, open where people get in. */
function fence([left, top, right, bottom], gap) {
  const pieces = [];
  const run = (ax, ay, bx, by) => {
    const long = Math.hypot(bx - ax, by - ay), count = Math.max(1, Math.round(long / 46)), turn = Math.abs(by - ay) > 1 ? Math.PI / 2 : 0;
    for (let i = 0; i < count; i++) {
      const x = ax + (bx - ax) * (i + .5) / count, y = ay + (by - ay) * (i + .5) / count;
      if (gap && Math.abs(y - bottom) < 2 && Math.abs(x - gap.x) < gap.half) continue;
      const step = long / count / unit;
      for (const h of [.22, .46]) pieces.push([new THREE.BoxGeometry(step, .07, .05).rotateY(turn).translate(toX(x), h, toZ(y)), '#fff6e8']);
      pieces.push([new THREE.BoxGeometry(.12, .66, .08).rotateY(turn).translate(toX(x), .33, toZ(y)), candy[i % 5]], [orb(.075, toX(x), .7, toZ(y), 6), '#fff6e8']);
    }
  };
  run(left, top, right, top); run(left, bottom, right, bottom); run(left, top, left, bottom); run(right, top, right, bottom);
  return build(pieces);
}

export function board({ label, icon, x, y }, paint) {
  const group = new THREE.Group(), text = icon + ' ' + label;
  const post = new THREE.Mesh(build([[drum(.06, .08, 1.5, -.85, .75, 0, 8), '#b77d4f'], [drum(.06, .08, 1.5, .85, .75, 0, 8), '#b77d4f'], [slab(2.05, .56, .1, 0, 1.4, 0, .08), '#ff8fae'], ...candy.map((c, i) => [orb(.09, -.8 + i * .4, 1.74, 0, 8), c])]), paint);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.84, .4), textPlate(text, { width: 384, height: 84, font: 'bold 42px system-ui' }));
  face.position.set(0, 1.4, .06);
  post.castShadow = true;
  group.add(post, face);
  group.position.set(toX(x), 0, toZ(y));
  return group;
}

/** The bicycle track: a ribbon with kerbs and a chequered line. */
function raceway(paint) {
  const count = 120, ribbon = (inner, outer, y, colors) => {
    const position = [], color = [], index = [], tint = new THREE.Color();
    for (let i = 0; i <= count; i++) {
      const turn = i / count * Math.PI * 2, at = trackPoint(turn), next = trackPoint(turn + .01), long = Math.hypot(next.x - at.x, next.y - at.y), nx = (next.y - at.y) / long, ny = -(next.x - at.x) / long;
      for (const off of [inner, outer]) { position.push(toX(at.x + nx * off), y, toZ(at.y + ny * off)); tint.set(colors[i % colors.length]).toArray(color, color.length); }
      if (i < count) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(color, 3));
    g.setIndex(index); g.computeVertexNormals();
    return g;
  };
  const group = new THREE.Group(), flat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const { half } = track, add = geometry => { const mesh = new THREE.Mesh(geometry, flat); mesh.receiveShadow = true; group.add(mesh); };
  add(ribbon(-half, half, .012, ['#e9bd90', '#e6b888']));
  add(ribbon(half - 1, half + 8, .03, ['#ff7f7f', '#fff6ec'])); add(ribbon(-half - 8, -half + 1, .03, ['#ff7f7f', '#fff6ec']));
  const start = trackPoint(0), line = [];
  for (let i = 0; i < 14; i++) for (let k = 0; k < 2; k++) line.push([new THREE.BoxGeometry(.17, .012, .165).translate(toX(start.x) + k * .17, .024, toZ(start.y) + (i - 6.5) * .165), (i + k) % 2 ? '#3a3542' : '#ffffff']);
  group.add(new THREE.Mesh(build(line), paint));
  return group;
}

const originX = width / 2 / unit, originZ = height / 2 / unit;
const V = values => new THREE.Vector3(values[0] - originX, values[1], values[2] - originZ);
const basis = new THREE.Matrix4(), side = new THREE.Vector3(), front = new THREE.Vector3(), above = new THREE.Vector3();
/** Turns an object so that +z follows the rails and +y points away from them. */
function orient(object, { t, u }) {
  front.set(...t); above.set(...u); side.crossVectors(above, front).normalize(); above.crossVectors(front, side);
  object.quaternion.setFromRotationMatrix(basis.makeBasis(side, above, front));
}

function sweep(samples, step, sides, r, place, color) {
  const position = [], normal = [], index = [], ring = [], count = Math.floor(samples.length / step);
  for (let i = 0; i < count; i++) {
    const { p, t, u } = samples[i * step], s = [u[1] * t[2] - u[2] * t[1], u[2] * t[0] - u[0] * t[2], u[0] * t[1] - u[1] * t[0]], at = place(p, s, u);
    for (let k = 0; k < sides; k++) {
      const a = k / sides * Math.PI * 2, n = s.map((value, axis) => value * Math.cos(a) + u[axis] * Math.sin(a));
      position.push(at[0] + n[0] * r - originX, at[1] + n[1] * r, at[2] + n[2] * r - originZ); normal.push(...n);
      const next = (i + 1) % count;
      index.push(i * sides + k, i * sides + (k + 1) % sides, next * sides + k, i * sides + (k + 1) % sides, next * sides + (k + 1) % sides, next * sides + k);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3)); g.setIndex(index);
  return [g, color];
}
const rail = .27;
function rollerCoaster(paint) {
  const group = new THREE.Group(), { samples, length } = coasterRails(), per = samples.length / length;
  const shift = (p, s, u, across, up) => p.map((value, axis) => value + s[axis] * across + u[axis] * up);
  const pieces = [...[-rail, rail].map(x => sweep(samples, 3, 5, .05, (p, s, u) => shift(p, s, u, x, 0), '#ff6f91')), sweep(samples, 4, 5, .075, (p, s, u) => shift(p, s, u, 0, -.2), '#ffd35e')];
  const matrix = new THREE.Matrix4(), holder = new THREE.Object3D();
  for (let d = 0; d < length; d += .62) {
    const spot = samples[Math.floor(d * per) % samples.length];
    orient(holder, spot); holder.position.copy(V(spot.p)); holder.updateMatrix();
    pieces.push([new THREE.BoxGeometry(rail * 2 + .1, .045, .1).translate(0, -.05, 0).applyMatrix4(holder.matrix), '#fff6e8']);
  }
  const feet = [];
  for (let d = .8; d < length; d += 2.1) {
    const { p, u } = samples[Math.floor(d * per) % samples.length], tall = p[1] - .22;
    if (u[1] < .55 || tall < .5) continue;
    // A pillar must not stand on the rails below it.
    if (samples.some(({ p: q }) => q[1] < p[1] - .8 && Math.hypot(q[0] - p[0], q[2] - p[2]) < .5)) continue;
    feet.push([drum(.07, .1, tall, p[0] - originX, tall / 2, p[2] - originZ, 7), '#8fd8f5'], [drum(.2, .24, .1, p[0] - originX, .05, p[2] - originZ, 9), '#e9e2cf']);
  }
  const track3d = new THREE.Mesh(build(pieces), paint), pillars = new THREE.Mesh(build(feet), paint);
  track3d.castShadow = pillars.castShadow = true;
  // The station: a platform with a striped roof.
  const x = toX(2730), z = toZ(97), roof = [];
  for (let i = 0; i < 12; i++) roof.push([slab(.5, .07, 2, x - 2.75 + i * .5, 2.75, z - .5, .03, 1), i % 2 ? '#fff6e8' : '#ff8fae'], [orb(.25, x - 2.75 + i * .5, 2.72, z + .5, 8).scale(1, 1, 1), i % 2 ? '#fff6e8' : '#ff8fae']);
  const station = new THREE.Mesh(build([[slab(6.4, .62, .8, x, .31, z + .12, .06), '#f3d79b'], [slab(6.4, .1, .86, x, .64, z + .12, .04), '#fff1cf'], ...[-2.9, 0, 2.9].flatMap(dx => [[drum(.06, .07, 2.7, x + dx, 1.35, z + .3, 8), '#fff6e8'], [drum(.06, .07, 2.7, x + dx, 1.35, z - 1.35, 8), '#fff6e8']]), ...roof,
    ...[0, 1, 2].map(i => [slab(1.6, .2 * (3 - i), .3, x - .25, .1 * (3 - i), z + .68 + i * .28, .03), '#dba872'])]), paint);
  station.castShadow = station.receiveShadow = true;
  group.add(track3d, pillars, station);
  const shell = build([[slab(1.02, .3, 1.12, 0, .2, 0, .12), '#5fb3f0'], [slab(1.08, .1, 1.16, 0, .1, 0, .05), '#fff6e8'], [slab(.96, .52, .14, 0, .5, -.48, .06), '#4a90e2'], [slab(.9, .12, .42, 0, .36, -.1, .05), '#7a4b52'], ...[-.27, .27].map(dx => [drum(.09, .09, .1, dx, .1, .52, 10).rotateX(0), '#ffd35e']), [new THREE.TorusGeometry(.36, .03, 6, 14, Math.PI).translate(0, .42, .26), '#ffd35e']]);
  // The first car is a smiling cat.
  const nose = build([[orb(.44, 0, .34, .52, 14).scale(1, 1, 1), '#5fb3f0'], ...[-1, 1].flatMap(k => [[new THREE.ConeGeometry(.15, .3, 5).rotateZ(k * -.3).translate(k * .27, .76, .52), '#4a90e2'], [orb(.07, k * .17, .42, .92, 8), '#2f2a3a'], [orb(.025, k * .17 - .02, .45, .98, 6), '#ffffff'], [orb(.07, k * .29, .3, .85, 7).scale(1, .7, 1), '#ff9d94']]), [orb(.045, 0, .33, .96, 7), '#ff7a93']]);
  const cars = [0, 1, 2].map(i => {
    const car = new THREE.Group(), add = geometry => { const mesh = new THREE.Mesh(geometry, paint); mesh.castShadow = true; car.add(mesh); };
    add(shell); if (!i) add(nose);
    group.add(car);
    return car;
  });
  return { group, cars, matrix };
}

const targetTall = 1.35, targetSize = .85;
function archeryRange(paint) {
  const group = new THREE.Group();
  const colors = ['#ffffff', '#ffffff', '#3a3542', '#3a3542', '#5fb3f0', '#5fb3f0', '#ff5d4d', '#ff5d4d', '#ffd35e', '#ffd35e'];
  const target = build([...colors.map((color, i) => [new THREE.CylinderGeometry(targetSize * (1 - i / 10), targetSize * (1 - i / 10), .05, 30).rotateX(Math.PI / 2).translate(0, targetTall, -.03 + i * .006), color]), [new THREE.CylinderGeometry(targetSize + .06, targetSize + .06, .12, 30).rotateX(Math.PI / 2).translate(0, targetTall, -.09), '#e3c07f'],
    ...[-1, 1].map(k => [drum(.05, .06, 1.75, 0, 0, 0, 7).rotateZ(k * .2).translate(k * .46, .82, -.2), '#a97a4e']), [drum(.05, .06, 1.5, 0, 0, 0, 7).rotateX(.4).translate(0, .7, -.5), '#a97a4e']]);
  const targets = new THREE.InstancedMesh(target, repeated(paint), lanes.length), place = new THREE.Matrix4();
  lanes.forEach(({ x, targetY }, i) => targets.setMatrixAt(i, place.setPosition(toX(x), 0, toZ(targetY))));
  targets.computeBoundingSphere(); targets.castShadow = true; targets.customDepthMaterial = shadows.repeated;
  const [left, top, right, bottom] = attractions.archery.yard, middle = (left + right) / 2;
  const stand = new THREE.Mesh(build([...Array.from({ length: 5 }, (_, i) => [slab(1.25, 1.1, .7, toX(left + 24 + i * 48), .55, toZ(top + 12), .2, 1), i % 2 ? '#e8c36a' : '#f0cf7d']), ...Array.from({ length: 4 }, (_, i) => [slab(1.25, .8, .6, toX(left + 48 + i * 48), 1.45, toZ(top + 10), .2, 1), '#e3bb5f']),
    [slab((right - left) / unit, .1, .3, toX(middle), .86, toZ(bottom + 6), .04), '#dba872'], ...[left + 8, middle, right - 8].map(x => [drum(.06, .07, .84, toX(x), .42, toZ(bottom + 6), 8), '#96633f']),
    ...lanes.map(({ x }, i) => [new THREE.CircleGeometry(.36, 20).rotateX(-Math.PI / 2).translate(toX(x), .014, toZ(622)), candy[i % 5]])]), paint);
  stand.castShadow = stand.receiveShadow = true;
  // A ribbon that shows the wind.
  const pole = new THREE.Mesh(build([[drum(.035, .045, 2.6, 0, 1.3, 0, 7), '#fff6e8'], [orb(.07, 0, 2.62, 0, 7), '#ff5d4d']]), paint), ribbon = new THREE.Mesh(new THREE.ConeGeometry(.17, .9, 10, 1, true).rotateZ(Math.PI / 2).translate(-.45, 0, 0), new THREE.MeshLambertMaterial({ color: '#ff8f3a', side: THREE.DoubleSide }));
  pole.position.set(toX(left - 6), 0, toZ(470)); ribbon.position.set(toX(left - 6), 2.4, toZ(470));
  group.add(targets, stand, pole, ribbon);
  return { group, ribbon };
}

export const arrowShape = () => build([[drum(.013, .013, .74, 0, 0, 0, 5).rotateX(Math.PI / 2), '#c98f5e'], [new THREE.ConeGeometry(.032, .1, 6).rotateX(Math.PI / 2).translate(0, 0, .41), '#8a8794'], ...[0, 1, 2].map(i => [new THREE.BoxGeometry(.006, .09, .16).translate(0, .045, -.32).rotateZ(i * 2.094), i ? '#fff6e8' : '#ff5d4d'])]);

/** Everything in the amusement park. */
export function createPark(library, scene, effects) {
  const group = new THREE.Group(), paint = toon({ vertexColors: true });
  for (const { yard } of Object.values(attractions)) if (yard) { const mesh = new THREE.Mesh(fence(yard), paint); mesh.castShadow = true; group.add(mesh); }
  for (const spot of Object.values(attractions)) group.add(board({ ...spot, x: (spot.sign?.[0] ?? spot.x - 74), y: (spot.sign?.[1] ?? spot.y - 14) }, paint));
  const coaster = rollerCoaster(paint), range = archeryRange(paint);
  const fair = createFairground(paint, effects);
  group.add(raceway(paint), coaster.group, range.group, fair.group);

  const puddle = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 22).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: '#7a5335' }), mud.length), shine = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 14).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#a97650' }), mud.length), place = new THREE.Matrix4();
  mud.forEach(({ x, y, r }, i) => { puddle.setMatrixAt(i, place.makeScale(r / unit * 1.1, 1, r / unit * .86).setPosition(toX(x), .02, toZ(y))); shine.setMatrixAt(i, place.makeScale(r / unit * .5, 1, r / unit * .26).setPosition(toX(x) - .1, .026, toZ(y) - .12)); });
  puddle.computeBoundingSphere(); shine.computeBoundingSphere();
  const boltShape = new THREE.ExtrudeGeometry(new THREE.Shape([[.08, .46], [-.24, -.04], [-.04, -.04], [-.1, -.46], [.25, .1], [.04, .1]].map(([x, y]) => new THREE.Vector2(x, y))), { depth: .1, bevelEnabled: true, bevelSize: .02, bevelThickness: .02, bevelSegments: 1 }).translate(0, 0, -.05), glow = new THREE.MeshBasicMaterial({ color: '#ffd52e' });
  const flashes = bolts.map(({ x, y }) => { const mesh = new THREE.Mesh(boltShape, glow); mesh.position.set(toX(x), .7, toZ(y)); mesh.moves = true; group.add(mesh); return mesh; });
  group.add(puddle, shine);

  const arrow = arrowShape(), stuck = new THREE.InstancedMesh(arrow, repeated(paint), 48);
  stuck.count = 0; stuck.frustumCulled = false;
  group.add(stuck);
  const moving = new Set([...fair.moving, ...coaster.cars, range.ribbon, ...flashes]);
  group.traverse(node => { if (!moving.has(node) && !moving.has(node.parent)) { node.matrixAutoUpdate = false; node.updateMatrix(); } });
  scene.add(group);

  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1), spot = new THREE.Vector3(), way = new THREE.Vector3(), ahead = new THREE.Vector3(0, 0, 1);
  let fun = null, train = 0;
  const targetAt = (lane, x, y) => spot.set(toX(lanes[lane].x) + x * targetSize, targetTall + y * targetSize, toZ(lanes[lane].targetY) + .04);
  const carAt = index => coasterAt(train + 1.6 - index * carGap);

  return {
    group, orient, speed: 0,
    get cars() { return fair.cars; },
    /** Point of the target or of the table under the sight. */
    aimPoint: ({ kind, lane }, aim) => kind === 'toss' ? fair.aimPoint(aim) : targetAt(lane, aim.x, aim.y).clone(),
    /** Where a player inside an attraction sits: { position, rails } or nothing. */
    seat(player) {
      if (player.fun?.kind !== 'coaster' || player.fun.seat === undefined) return fair.seat(player);
      const { car, side: across } = seatPlace(player.fun.seat), rails = carAt(car), { p, t, u } = rails, s = [u[1] * t[2] - u[2] * t[1], u[2] * t[0] - u[0] * t[2], u[0] * t[1] - u[1] * t[0]];
      return { rails, position: V(p.map((value, axis) => value + s[axis] * across * .25 + u[axis] * .22 - t[axis] * .12)) };
    },
    /** Moves the camera for the attractions. Returns { eye, look, up, fov, reach } or nothing. */
    shot(player, seatView, aspect, now) {
      if (!player?.fun) return null;
      if (['wheel', 'karts', 'toss'].includes(player.fun.kind)) return fair.shot(player, seatView, aspect, now);
      if (player.fun.kind === 'archery') {
        const x = toX(player.x), z = toZ(player.y);
        return { eye: new THREE.Vector3(x + .66, 1.95, z + 2.5), look: new THREE.Vector3(toX(lanes[player.fun.lane].x) + .12, 1.15, toZ(lanes[player.fun.lane].targetY)), fov: 25 };
      }
      const seat = this.seat(player);
      if (!seat) return null;
      const { t, u } = seat.rails, along = way.set(...t), over = new THREE.Vector3(...u);
      if (seatView) return { eye: seat.position.clone().addScaledVector(over, 1.08).addScaledVector(along, .16), look: seat.position.clone().addScaledVector(along, 6).addScaledVector(over, .5), up: over, fov: 62, reach: 26, quick: true };
      return { eye: seat.position.clone().add(new THREE.Vector3(0, 4.4, 10.5)), look: seat.position.clone(), fov: 34, reach: 20 };
    },
    update(now, eye, next, time) {
      fun = next?.state;
      group.visible = eye.x > 24 && eye.z < 44;
      if (!group.visible || !fun) return;
      fair.update(now, next, time);
      train = fun.coaster.phase === 'run' ? coasterRun(time - fun.coaster.startedAt) : 0;
      this.speed = fun.coaster.phase === 'run' ? (coasterRun(time - fun.coaster.startedAt + 200) - train) * 5 : 0;
      coaster.cars.forEach((car, i) => { const rails = carAt(i); car.position.copy(V(rails.p)).addScaledVector(above.set(...rails.u), .02); orient(car, rails); });
      const wind = next.own?.wind ?? Math.sin(now / 5000) * .5;
      range.ribbon.rotation.set(0, wind < 0 ? 0 : Math.PI, 0); range.ribbon.scale.set(.35 + Math.abs(wind) * .8, 1, 1); range.ribbon.rotation.y += Math.sin(now / 130) * .12;
      flashes.forEach((mesh, i) => { mesh.visible = time >= fun.race.taken[i]; mesh.rotation.y = now / 420 + i; mesh.position.y = .7 + Math.sin(now / 260 + i) * .08; });
      let used = 0;
      for (const { lane, hits } of Object.values(fun.archery)) hits.forEach(({ x, y }, i) => {
        if (used >= 40 || next.flights.some(flight => flight.lane === lane && flight.index === i)) return;
        const at = targetAt(lane, x, y);
        if (Math.hypot(x, y) > 1.05) { at.z -= 1.1; at.y = Math.min(at.y, .5); }
        stuck.setMatrixAt(used++, m.compose(at.add(way.set(0, 0, .24)), q.setFromUnitVectors(ahead, way.set(.05 * (i - 2), -.12, -1).normalize()), one));
      });
      for (const { lane, hit, started } of next.flights) {
        const t = Math.min(1, (now - started) / 380), to = targetAt(lane, hit.x, hit.y).clone(), from = way.set(toX(lanes[lane].x), 1.05, toZ(lanes[lane].y) - .5).clone();
        const at = from.clone().lerp(to, t); at.y += Math.sin(t * Math.PI) * .35;
        stuck.setMatrixAt(used++, m.compose(at, q.setFromUnitVectors(ahead, to.sub(from).normalize()), one));
      }
      stuck.count = used; stuck.instanceMatrix.needsUpdate = true;
    },
  };
}
