import * as THREE from 'three';

const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1, detail = 14) => new THREE.SphereGeometry(r, detail, Math.ceil(detail * .7)).scale(sx, sy, sz).translate(x, y, z);
const tube = (top, bottom, h, x = 0, y = 0, z = 0, sides = 18) => new THREE.CylinderGeometry(top, bottom, h, sides).translate(x, y, z);
const cone = (r, h, x = 0, y = 0, z = 0, sides = 18) => new THREE.ConeGeometry(r, h, sides).translate(x, y, z);
const hoop = (r, thick, x = 0, y = 0, z = 0) => new THREE.TorusGeometry(r, thick, 8, 28).rotateX(Math.PI / 2).translate(x, y, z);
const around = (count, make) => Array.from({ length: count }, (_, i) => make(i / count * Math.PI * 2, i));
const flat = (points, depth = .03) => {
  const shape = new THREE.Shape();
  shape.moveTo(...points[0]);
  for (const point of points.slice(1)) if (point.length === 2) shape.lineTo(...point); else shape.quadraticCurveTo(...point);
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 2, curveSegments: 10 }).translate(0, 0, -depth / 2);
};
const heart = (size, x, y, z, turn = 0) => flat([[0, -.9], [-1.15, -.05, -.95, .52], [-.55, 1.02, 0, .42], [.55, 1.02, .95, .52], [1.15, -.05, 0, -.9]], .22).scale(size, size, size).rotateY(turn).translate(x, y, z);
const arms = (color, y = 1.32) => [1, -1].map(side => [new THREE.CapsuleGeometry(.017, .46, 3, 6).rotateX(Math.PI / 2).rotateY(side * -.42).translate(side * .54, y, .34), color]);

/**
 * Hats sit on the head: `at` and `turn` place them. `prop` names a sculpted model, `pieces` builds one.
 * `moving` parts are separate meshes with their own `at` and a function of time.
 */
export const hats = {
  beret: { prop: 'beret', at: [.03, 1.76, .02], turn: [-.06, 0, -.12] },
  cone: { prop: 'pothat', at: [0, 1.76, .04], turn: [-.08, 0, 0] },
  duckling: { prop: 'duckling', at: [0, 1.79, .04], size: 1.15, turn: [-.06, 0, 0], move: (mesh, t) => { mesh.rotation.z = Math.sin(t * 3.1) * .07; mesh.scale.y = 1.15 + Math.abs(Math.sin(t * 6.2)) * .06; } },
  poopy: { prop: 'poop', at: [0, 1.76, .04], size: 1.75, turn: [-.08, 0, .06] },
  toilet: { prop: 'plunger', at: [.02, 1.74, .03], size: 1.5, turn: [-.08, 0, .1], move: (mesh, t) => { mesh.rotation.z = .1 + Math.sin(t * 5) * .05; } },
  frog: { prop: 'froghat', at: [0, 1.66, .02], size: .95, turn: [-.1, 0, 0], pieces: () => [1, -1].flatMap(side => [[ball(.075, side * .24, .37, .19, 1, 1, .6), '#ffffff'], [ball(.045, side * .235, .37, .235, 1, 1, .5, 9), '#33303a']]).concat([[new THREE.TorusGeometry(.16, .018, 6, 16, Math.PI).rotateZ(Math.PI).translate(0, .2, .45), '#3f7d2c']]) },
  crown: { at: [0, 1.74, .03], turn: [-.08, 0, .08], pieces: () => [[tube(.32, .29, .17, 0, .07, 0, 24), '#ffc93c'], [hoop(.3, .035, 0, 0, 0), '#ffe07a'], ...around(6, a => [cone(.085, .22, Math.sin(a) * .28, .24, Math.cos(a) * .28, 8), '#ffc93c']), ...around(6, (a, i) => [ball(.042, Math.sin(a) * .28, .36, Math.cos(a) * .28, 1, 1, 1, 8), i % 2 ? '#ff5d7a' : '#59c3f0']), ...around(6, (a, i) => [ball(.04, Math.sin(a + .52) * .32, .06, Math.cos(a + .52) * .32, 1, 1, 1, 8), i % 2 ? '#7be08a' : '#ff6b6b'])] },
  wizard: { at: [0, 1.72, .02], turn: [-.12, 0, .04], pieces: () => [[tube(.56, .58, .045, 0, 0, 0, 28), '#5a4bb0'], [cone(.36, .5, 0, .25, 0, 20), '#6c5bd0'], [cone(.2, .38, 0, 0, 0, 16).rotateZ(-.35).translate(.07, .6, 0), '#7a69e0'], [hoop(.34, .04, 0, .05, 0), '#ffd35e'], ...[[.15, .22, .24], [-.18, .3, .16], [.02, .42, .2]].map(([x, y, z]) => [new THREE.OctahedronGeometry(.05).translate(x, y, z), '#ffe27a']), [ball(.05, .15, .79, 0, 1, 1, 1, 8), '#ffd35e']] },
  party: { at: [0, 1.74, .03], turn: [-.08, 0, -.14], pieces: () => [[cone(.25, .56, 0, .26, 0, 22), '#ff7fa8'], ...[.1, .24, .38].map((y, i) => [hoop(.23 - i * .062, .024, 0, y, 0), ['#ffe27a', '#7fd6f5', '#a6e07a'][i]]), ...around(7, (a, i) => [ball(.055, Math.cos(a) * .05, .57 + (i % 3) * .035, Math.sin(a) * .05, 1, 1, 1, 7), ['#ffe27a', '#ffffff', '#7fd6f5'][i % 3]])] },
  chef: { at: [0, 1.72, .02], turn: [-.1, 0, -.05], pieces: () => [[tube(.3, .29, .24, 0, .1, 0, 22), '#ffffff'], ...around(6, a => [ball(.2, Math.sin(a) * .2, .32, Math.cos(a) * .2), '#fdfbf5']), [ball(.23, 0, .42, 0), '#ffffff'], [hoop(.297, .02, 0, 0, 0), '#e2ded2']] },
  propeller: { at: [0, 1.7, .02], turn: [-.1, 0, 0], pieces: () => [...around(6, (a, i) => [new THREE.SphereGeometry(.4, 6, 9, a, Math.PI / 3, 0, Math.PI / 2).scale(1, .62, 1), ['#ff6b5e', '#ffd54a', '#5fb3f0'][i % 3]]), [new THREE.CylinderGeometry(.24, .24, .035, 18, 1, false, -1.571, 3.1416).scale(1, 1, 1.05).translate(0, .02, .32), '#5fb3f0'], [tube(.02, .02, .15, 0, .3, 0, 7), '#8a8794']],
    moving: [{ at: [0, .38, 0], pieces: () => [[ball(.045, 0, 0, 0, 1, 1, 1, 8), '#ff6b5e'], [ball(.17, .17, 0, 0, 1, .1, .32), '#ffd54a'], [ball(.17, -.17, 0, 0, 1, .1, .32), '#7be08a']], move: (mesh, t, pace) => { mesh.rotation.y = t * 7 + pace * 0; } }] },
  blossom: { at: [0, 1.7, .03], turn: [-.12, 0, 0], pieces: () => {
    const list = [[hoop(.36, .035), '#78ad57']];
    for (let n = 0; n < 9; n++) {
      const angle = n / 9 * Math.PI * 2, x = Math.sin(angle) * .36, z = Math.cos(angle) * .36;
      for (let leaf = 0; leaf < 5; leaf++) {
        const a = leaf / 5 * Math.PI * 2;
        list.push([ball(.05, x + Math.cos(a) * .055 * Math.cos(angle), .04 + Math.sin(a) * .055, z - Math.cos(a) * .055 * Math.sin(angle), 1, 1, 1, 7), n % 3 ? (n % 3 === 1 ? '#fff4da' : '#ffb1c7') : '#ffd75e']);
      }
      list.push([ball(.036, x * 1.12, .04, z * 1.12, 1, 1, 1, 7), n % 3 ? '#f5b93e' : '#e58b3a']);
    }
    return list;
  } },
};

const lens = (side, top, bottom, depth = .05) => new THREE.CylinderGeometry(top, bottom, depth, 22).rotateX(Math.PI / 2).scale(1, .88, 1).rotateY(side * .34).translate(side * .24, 1.27, .615);
export const faces = {
  shades: () => [[lens(1, .165, .145), '#2d2b38'], [lens(-1, .165, .145), '#2d2b38'], ...arms('#2d2b38'), [new THREE.CapsuleGeometry(.02, .12, 3, 6).rotateZ(Math.PI / 2).translate(0, 1.31, .655), '#2d2b38'], ...[1, -1].map(side => [ball(.045, side * .24 - .05, 1.32, .648, 1, .5, .2, 8), '#8a86a8'])],
  googly: () => [...[1, -1].flatMap(side => [[new THREE.TorusGeometry(.15, .034, 9, 24).rotateY(side * .3).translate(side * .24, 1.28, .61), '#6cb84e'], [ball(.14, side * .24, 1.28, .56, 1, 1, .62), '#ffffff'], [ball(.065, side * .2, 1.25, .645, 1, 1, .4), '#33303a'], [ball(.02, side * .2 - .02, 1.275, .67, 1, 1, .5, 7), '#ffffff']]), ...arms('#6cb84e'), [new THREE.CapsuleGeometry(.024, .1, 3, 6).rotateZ(Math.PI / 2).translate(0, 1.3, .65), '#6cb84e']],
  lovely: () => [...[1, -1].flatMap(side => [[heart(.175, side * .25, 1.28, .62, side * .32), '#ff4d7a'], [ball(.035, side * .25 - .07, 1.34, .665, 1, .7, .3, 7), '#ffd0dc']]), ...arms('#ff8fae'), [new THREE.CapsuleGeometry(.02, .1, 3, 6).rotateZ(Math.PI / 2).translate(0, 1.31, .66), '#ff8fae']],
  clown: () => [[ball(.12, 0, 1.165, .69), '#ff3b3b'], [ball(.03, -.045, 1.215, .79, 1, .8, .5, 7), '#ffd0d0'], ...[1, -1].flatMap(side => around(5, (a, i) => [ball(.13, side * (.56 + Math.cos(a) * .1), 1.44 + Math.sin(a) * .13, -.02 + (i % 2) * .08), ['#ff9d2e', '#ffc13d', '#ff7f3a'][i % 3]]))],
  mustache: () => [...[1, -1].flatMap(side => [[ball(.1, side * .085, 1.035, .7, 1.2, .62, .5), '#5b3a26'], [ball(.075, side * .2, 1.04, .665, 1.25, .5, .5).rotateZ(0), '#5b3a26'], [ball(.045, side * .29, 1.085, .625, 1, .9, .7, 9), '#6d472f'], [ball(.03, side * .325, 1.13, .6, 1, 1, .8, 8), '#6d472f']])],
  pirate: () => [[new THREE.CylinderGeometry(.165, .15, .045, 22).rotateX(Math.PI / 2).rotateY(.34).translate(.24, 1.27, .625), '#2b2a33'], [ball(.05, .245, 1.28, .655, 1, 1, .3, 9), '#f3f0e6'], [new THREE.TorusGeometry(.575, .022, 6, 40).rotateX(Math.PI / 2).rotateZ(-.24).scale(1.08, 1, 1.02).translate(0, 1.42, .02), '#2b2a33']],
  diver: () => [[new THREE.TorusGeometry(.2, .05, 10, 30).scale(1.75, .98, 1).translate(0, 1.27, .61), '#ff9f2e'], [new THREE.CylinderGeometry(.19, .19, .03, 26).rotateX(Math.PI / 2).scale(1.75, .95, 1).translate(0, 1.27, .6), '#9fe3f7'], [ball(.05, -.2, 1.35, .62, 1.6, .5, .2, 8), '#ffffff'], [tube(.04, .04, .75, .52, 1.5, .3, 9), '#ff9f2e'], [ball(.05, .52, 1.88, .3, 1, 1, 1, 9), '#ff6b3a'], [new THREE.CapsuleGeometry(.038, .26, 4, 8).rotateZ(1.2).translate(.42, 1.09, .42), '#ff9f2e'], ...arms('#3b3a46', 1.3)],
};

const wing = (side, points, color, edge) => [[flat(points.map(point => point.map((value, i) => i % 2 ? value : value * side))), color], ...edge];
/** Things worn on the back, placed behind the chest. */
export const backs = {
  angel: { at: [0, .74, -.36], moving: [1, -1].map(side => ({ at: [side * .06, 0, 0], pieces: () => [0, 1, 2].flatMap(row => around(4, (_, i) => [ball(.1 + (3 - row) * .018, side * (.12 + i * .13), .16 + i * .07 - row * .13 - i * row * .035, -.01 * row, 1.5, .62, .35, 9), row ? '#f4f7ff' : '#ffffff'])), move: (mesh, t) => { mesh.rotation.y = side * (.35 + Math.sin(t * 3.4) * .28); } })) },
  butterfly: { at: [0, .72, -.36], moving: [1, -1].map(side => ({ at: [side * .04, 0, 0], pieces: () => [...wing(side, [[0, 0], [.1, .62, .55, .62], [.86, .5, .62, .12], [.4, -.02, 0, 0]], '#ff9ad0', []), ...wing(side, [[0, 0], [.42, -.02, .52, -.24], [.46, -.52, .22, -.42], [.05, -.3, 0, 0]], '#8fd3ff', []), [ball(.1, side * .5, .4, 0, 1, 1, .4, 10), '#fff0a6'], [ball(.055, side * .66, .27, 0, 1, 1, .6, 8), '#ffffff'], [ball(.07, side * .33, -.22, 0, 1, 1, .5, 9), '#fff0a6']], move: (mesh, t) => { mesh.rotation.y = side * (.2 + Math.abs(Math.sin(t * 4.2)) * .8); } })) },
  shell: { at: [0, .6, -.34], pieces: () => [[ball(.42, 0, 0, 0, 1, 1.08, .58, 20), '#5fa24f'], [new THREE.TorusGeometry(.41, .05, 9, 30).scale(1, 1.08, 1).translate(0, 0, .03), '#ecd08a'], ...[[0, .02, .13], [.21, .17, .09], [-.21, .17, .09], [.21, -.15, .09], [-.21, -.15, .09], [0, .3, .08], [0, -.27, .08]].map(([x, y, r]) => [ball(r, x, y, -.2 + (x * x + y * y) * .7, 1, 1, .4, 7), '#86c96f'])] },
  hero: { at: [0, .84, -.27], pieces: () => [[tube(.05, .05, .04, 0, 0, 0, 6), '#e8433f']], moving: [{ at: [0, .02, 0], pieces: () => [[flat([[-.27, 0], [-.36, -.4, -.5, -.72], [-.25, -.8, 0, -.72], [.25, -.8, .5, -.72], [.36, -.4, .27, 0], [0, .05, -.27, 0]], .025), '#e8433f'], [heart(.1, 0, -.36, -.03), '#ffd94a']], move: (mesh, t, pace) => { mesh.rotation.x = .16 + pace * .75 + Math.sin(t * 5) * (.04 + pace * .1); } }] },
  rocket: { at: [0, .64, -.42], pieces: () => [1, -1].flatMap(side => [[tube(.12, .12, .4, side * .15, 0, 0, 16), '#eef1f6'], [cone(.12, .18, side * .15, .29, 0, 16), '#ff5d4d'], [tube(.07, .1, .09, side * .15, -.24, 0, 12), '#7d8495'], [hoop(.122, .018, side * .15, .08, 0), '#5fb3f0'], [ball(.04, side * .15, 0, -.11, 1, 1, .5, 8), '#5fb3f0']]).concat([[new THREE.BoxGeometry(.16, .2, .12), '#aeb6c6']]),
    moving: [1, -1].map(side => ({ at: [side * .15, -.3, 0], pieces: () => [[cone(.07, .26, 0, -.1, 0, 10).rotateX(0).scale(1, -1, 1).translate(0, -.2, 0), '#ffb52e'], [cone(.04, .15, 0, -.06, 0, 9).scale(1, -1, 1).translate(0, -.14, 0), '#fff0a0']], move: (mesh, t, pace) => { mesh.scale.set(1, .35 + pace * .9 + Math.sin(t * 40 + side) * .12, 1); } })) },
  balloons: { at: [0, .8, -.32], moving: [[-.28, 1.15, '#ff6b7f', 0], [.02, 1.42, '#ffd54a', 1.3], [.3, 1.1, '#6cc3f5', 2.6], [.16, .98, '#9be07a', 3.6]].map(([x, y, color, beat]) => ({ at: [0, 0, 0], pieces: () => [[ball(.19, x, y, -.12, 1, 1.18, 1, 14), color], [cone(.04, .05, x, y - .24, -.12, 7), color], [ball(.045, x - .07, y + .09, .02, 1, 1.3, .5, 7), '#ffffff'], [tube(.007, .007, Math.hypot(x, y - .25), 0, Math.hypot(x, y - .25) / 2, 0, 4).rotateZ(-Math.atan2(x, y - .25)).translate(0, 0, -.06), '#ffffff']], move: (mesh, t, pace) => { mesh.rotation.z = Math.sin(t * 1.4 + beat) * .07; mesh.rotation.x = -pace * .3 + Math.cos(t * 1.1 + beat) * .05; } })) },
};
