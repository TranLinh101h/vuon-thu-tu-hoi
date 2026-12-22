import * as THREE from 'three';
import { attractions, trackPoint, track } from '../public/world.mjs';
import { toon } from './materials.mjs';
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

function board({ label, icon, x, y }, paint) {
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

/** Everything in the amusement park. */
export function createPark(library, scene) {
  const group = new THREE.Group(), paint = toon({ vertexColors: true });
  for (const { yard } of Object.values(attractions)) if (yard) { const mesh = new THREE.Mesh(fence(yard), paint); mesh.castShadow = true; group.add(mesh); }
  for (const spot of Object.values(attractions)) group.add(board({ ...spot, x: spot.x - 74, y: spot.y - 14 }, paint));
  group.add(raceway(paint));
  group.traverse(node => { node.matrixAutoUpdate = false; node.updateMatrix(); });
  scene.add(group);
  return { group, update(now, eye) { group.visible = eye.x > 26 && eye.z < 44; } };
}
