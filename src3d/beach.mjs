import * as THREE from 'three';
import { build, drum, orb, seeThrough, slab } from './scenery.mjs';
import { toon } from './materials.mjs';
import { toX, toZ, unit } from './layout.mjs';
import { court } from '../public/beach.mjs';
import { pier } from '../public/world.mjs';
import { board } from './park.mjs';

const rod = (from, to, r = .03, sides = 6) => {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to);
  return new THREE.CylinderGeometry(r, r, a.distanceTo(b), sides).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize())).translate(...a.lerp(b, .5));
};
/** An open hull: rings of points that get narrower towards both ends. +z is the bow. */
export function hull(wide, long, deep, grow = 0) {
  const rings = 14, sides = 9, position = [], index = [];
  for (let i = 0; i <= rings; i++) {
    const t = i / rings * 2 - 1, w = (wide + grow) * Math.pow(Math.max(0, 1 - Math.abs(t) ** 2.6), .62) + .015, rise = Math.max(0, Math.abs(t) - .35) ** 2 * .42, low = (deep + grow) * (1 - Math.abs(t) ** 4 * .75);
    for (let k = 0; k <= sides; k++) { const a = Math.PI + k / sides * Math.PI; position.push(Math.cos(a) * w, rise + deep + Math.sin(a) * low, t * (long + grow)); }
  }
  for (let i = 0; i < rings; i++) for (let k = 0; k < sides; k++) { const a = i * (sides + 1) + k, b = a + sides + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3)); g.setIndex(grow < 0 ? index.reverse() : index); g.computeVertexNormals();
  return g;
}
const rim = (wide, long, deep, r) => { const points = []; for (const s of [1, -1]) for (let i = 0; i < 20; i++) { const t = (i / 20 * 2 - 1) * s; points.push(new THREE.Vector3(s * (wide * Math.pow(Math.max(0, 1 - Math.abs(t) ** 2.6), .62) + .015), Math.max(0, Math.abs(t) - .35) ** 2 * .42 + deep, t * long)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, true), 60, r, 6, true); };
let boatShape, oarShape;
const shapes = () => {
  boatShape ??= build([[hull(.62, 1.35, .42), '#f2f7fa'], [hull(.62, 1.35, .42, -.05), '#c98f5e'], [rim(.62, 1.35, .42, .045), '#3f9fd0'], ...[-.62, .12, .72].map((z, i) => [slab(i === 2 ? .86 : 1.08, .06, .26, 0, .3, z, .025), '#e8b679']), [orb(.07, 0, .74, 1.3, 8), '#ff6f8f'], ...[-1, 1].map(k => [drum(.05, .05, .1, k * .62, .46, -.1, 8), '#8a8794'])]);
  oarShape ??= build([[rod([-.35, 0, 0], [1.25, 0, 0], .028), '#dba872'], [slab(.42, .025, .17, 1.35, 0, 0, .012), '#ff9d6b']]);
  return { boatShape, oarShape };
};
const paint = toon({ vertexColors: true, side: THREE.DoubleSide });

/** A rowing boat with its two oars. */
export function createBoat() {
  const { boatShape: body, oarShape: oar } = shapes(), root = new THREE.Group(), mesh = new THREE.Mesh(body, paint);
  mesh.castShadow = true;
  const oars = [1, -1].map(k => { const holder = new THREE.Group(), piece = new THREE.Mesh(oar, paint); if (k < 0) piece.rotation.y = Math.PI; holder.position.set(k * .6, .5, -.1); holder.add(piece); root.add(holder); return { holder, k }; });
  root.add(mesh);
  let stroke = 0;
  return {
    root, id: 'boat',
    roll(far) { stroke += far * 2.6; },
    get stroke() { return stroke; },
    row(now) { for (const { holder, k } of oars) { holder.rotation.y = k * Math.sin(stroke) * .55; holder.rotation.z = k * (-.36 + Math.cos(stroke) * .16) ; } root.rotation.z = Math.sin(now / 760) * .035; root.rotation.x = Math.sin(now / 990) * .025; },
    dispose() { root.removeFromParent(); },
  };
}
/** Seats of the two sailors: how far in front of the middle, and how high. */
export const boatSeats = { driver: { front: -.12, up: .02 }, passenger: { front: .62, up: .02 } };
export const afloat = -.02;

const sand = '#edd49c', wet = '#dcbd80';
function castleStage(stage) {
  const tower = (x, z, h, r) => [[drum(r * .86, r, h, x, h / 2, z, 12), sand], [drum(r, r * .9, .07, x, h + .02, z, 12), wet], ...(stage > 3 ? [[new THREE.ConeGeometry(r * .95, .24, 12).translate(x, h + .17, z), '#f4e0b0']] : [])];
  const pieces = [[new THREE.SphereGeometry(1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(.62 + stage * .04, .12, .5 + stage * .03), wet], [slab(.62, .26, .5, 0, .2, 0, .06), sand]];
  if (stage > 1) pieces.push(...tower(-.3, .2, .5, .13), ...tower(.3, .2, .5, .13));
  if (stage > 2) pieces.push(...tower(-.3, -.2, .56, .13), ...tower(.3, -.2, .56, .13), [slab(.5, .16, .12, 0, .42, .2, .03), sand]);
  if (stage > 3) pieces.push(...tower(0, 0, .82, .2), [slab(.17, .24, .03, 0, .16, .265, .02), '#a98654']);
  if (stage > 4) pieces.push([drum(.012, .012, .42, 0, 1.22, 0, 5), '#fff6e8'], [slab(.24, .15, .02, .13, 1.35, 0, .005), '#ff5d4d'], ...[-.3, .3].map(x => [orb(.05, x, .84, .2, 7), '#ffb7a3']), [orb(.06, 0, .44, .3, 8).scale(1, 1, .6), '#ff9a4d']);
  return build(pieces);
}

/** What stands on the sand: the court, parasols, boats at the pier, sandcastles and the ball. */
export function createBeachScene(scene, effects) {
  const group = new THREE.Group(), x = value => toX(value), z = value => toZ(value), high = 1.75;
  const line = (ax, ay, bx, by) => [slab(Math.abs(bx - ax) / unit + .07, .02, Math.abs(by - ay) / unit + .07, x((ax + bx) / 2), .018, z((ay + by) / 2), .005), '#ffffff'];
  const top = z(court.top), bottom = z(court.bottom), net = x(court.net);
  const pieces = [line(court.left, court.top, court.right, court.top), line(court.left, court.bottom, court.right, court.bottom), line(court.left, court.top, court.left, court.bottom), line(court.right, court.top, court.right, court.bottom),
    ...[top - .25, bottom + .25].flatMap(at => [[drum(.06, .075, high, net, high / 2, at, 9), '#5fb3f0'], [orb(.09, net, high + .02, at, 8), '#ffd35e']]), [rod([net, high - .06, top - .25], [net, high - .06, bottom + .25], .028), '#ffffff'], [rod([net, high - .62, top - .25], [net, high - .62, bottom + .25], .018), '#ffffff']];
  for (let i = 1; i < 16; i++) { const at = top - .25 + (bottom - top + .5) * i / 16; pieces.push([rod([net, high - .62, at], [net, high - .06, at], .009, 4), '#ffffff']); }
  for (let i = 1; i < 4; i++) pieces.push([rod([net, high - .06 - i * .14, top - .25], [net, high - .06 - i * .14, bottom + .25], .009, 4), '#ffffff']);
  // Parasols with a towel, away from the trails.
  const shades = [[765, 1610, '#ff6f8f'], [900, 1540, '#5fb3f0'], [1060, 1540, '#ffd35e'], [90, 1590, '#6fd0a8'], [1660, 1560, '#ff9d5c']];
  for (const [px, py, color] of shades) {
    pieces.push([drum(.035, .04, 2, x(px), 1, z(py), 7), '#fff6e8'], [orb(.06, x(px), 2.06, z(py), 7), color], [slab(.74, .03, 1.5, x(px) + .72, .03, z(py) + .2, .01), color], [slab(.74, .034, .22, x(px) + .72, .034, z(py) + .55, .01), '#fff6e8'], [slab(.74, .034, .22, x(px) + .72, .034, z(py) - .1, .01), '#fff6e8']);
    for (let i = 0; i < 8; i++) pieces.push([new THREE.SphereGeometry(1.15, 5, 5, i * Math.PI / 4, Math.PI / 4, 0, Math.PI * .36).scale(1, .62, 1).translate(x(px), 1.42, z(py)), i % 2 ? '#fff6e8' : color]);
  }
  const props = new THREE.Mesh(build(pieces), seeThrough(toon({ vertexColors: true, side: THREE.DoubleSide })));
  props.castShadow = props.receiveShadow = true;
  const moored = [-1, 1].map(k => { const boat = createBoat(); boat.root.position.set(x(pier.x + k * 58), afloat, z(pier.bottom - 70 + k * 12)); boat.root.rotation.y = k * .2; return boat; });
  group.add(props, board({ label: 'Thuyền', icon: '🚣', x: pier.x - 62, y: pier.top - 24 }, toon({ vertexColors: true })), ...moored.map(({ root }) => root));
  scene.add(group);
  const stages = [], castles = new Map();
  const ball = new THREE.Mesh(build([[orb(.2, 0, 0, 0, 16), '#ffffff'], ...[0, 1, 2].map(i => [new THREE.TorusGeometry(.198, .013, 5, 24).rotateY(i * 1.05), i ? '#5fb3f0' : '#ffb52e'])]), paint);
  ball.castShadow = true;
  const mark = new THREE.Mesh(new THREE.RingGeometry(.42, .52, 26).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ff5d4d', transparent: true, opacity: .75, depthWrite: false }));
  scene.add(ball, mark);
  return {
    update(now, eye, beach, contact) {
      const near = eye.z > 18;
      group.visible = near;
      for (const boat of moored) if (near) boat.row(now);
      const alive = new Set();
      if (near) for (const { id, x: px, y: py, stage } of beach.castles) {
        alive.add(id);
        let castle = castles.get(id);
        if (!castle) { castle = { mesh: new THREE.Mesh(undefined, paint), stage: 0 }; castle.mesh.position.set(x(px), 0, z(py)); castle.mesh.castShadow = castle.mesh.receiveShadow = true; scene.add(castle.mesh); castles.set(id, castle); }
        if (castle.stage !== stage) { castle.stage = stage; castle.at = now; castle.mesh.geometry = stages[stage] ??= castleStage(stage); if (stage === 5) effects.confetti(x(px), 1.2, z(py), 14); }
        const age = Math.min(1, (now - castle.at) / 300);
        castle.mesh.scale.set(1.15, 1.15 * (.6 + .4 * age + Math.sin(age * Math.PI) * .15), 1.15);
      }
      for (const [id, { mesh }] of castles) if (!alive.has(id)) { mesh.removeFromParent(); castles.delete(id); }
      const at = beach.now;
      ball.visible = mark.visible = Boolean(near && at);
      if (!ball.visible) return;
      ball.position.set(x(at.x), .2 + (at.resting ? 0 : .85) + at.high * .9, z(at.y));
      ball.rotation.set(now / 260 * !at.resting, 0, now / 340 * !at.resting);
      contact.add(x(at.x), z(at.y), .24);
      const { to, rally } = beach.ball;
      mark.visible = !at.resting;
      mark.position.set(x(to.x), .03, z(to.y)); mark.scale.setScalar(1 + at.high * .16);
      this.rally = rally > 1 ? { x: ball.position.x, y: ball.position.y + .42, z: ball.position.z, text: '🏐 ' + rally } : null;
    },
    rally: null,
  };
}
