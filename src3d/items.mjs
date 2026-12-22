import * as THREE from 'three';
import { build, drum, orb, slab } from './scenery.mjs';
import { toon } from './materials.mjs';

const kinds = { '🩴': 'slipper', '🥾': 'boot', '🪥': 'plunger', '🪣': 'bucket', '💩': 'poop' };
// The fish model is orange with a pale belly; other kinds map dark and light parts to their own colours.
const scales = { '🐟': ['.24,.52,.78', '.86,.96,1.'], '🎏': ['.86,.13,.12', '1.,.9,.84'], '🐠': ['1.,.5,.08', '1.,.93,.5'] };
let shared;

/** Props the animals throw, hold and wear out. Geometry and materials are shared by every scene. */
export function itemKit(library) {
  if (shared) return shared;
  const paint = toon({ vertexColors: true });
  const tinted = new Map();
  const rod = new THREE.Mesh(build([[drum(.016, .028, 1.25, 0, .62, 0, 7), '#b87f4c'], [drum(.036, .036, .2, 0, .06, 0, 8), '#6b4a35'], [orb(.045, .05, .22, 0, 8), '#e2e2ea']]), paint);
  const club = new THREE.Mesh(build([[drum(.075, .04, .8, 0, .4, 0, 9), '#b98350'], [orb(.076, 0, .8, 0, 9), '#cb9762']]), paint);
  const can = new THREE.Mesh(build([[drum(.15, .17, .26, 0, .1, 0, 14), '#6fc0e0'], [drum(.16, .16, .03, 0, .23, 0, 14), '#a5e0f2'], [drum(.022, .035, .34, 0, 0, 0, 7).rotateX(.95).translate(0, .14, .27), '#5aa9cb'], [drum(.07, .04, .05, 0, 0, 0, 10).rotateX(.95).translate(0, .25, .42), '#a5e0f2'], [new THREE.TorusGeometry(.12, .02, 6, 16, Math.PI).rotateY(Math.PI / 2).translate(0, .24, 0), '#ffd35e']]), paint);
  const basket = new THREE.Mesh(build([[drum(.19, .14, .2, 0, .1, 0, 12), '#d9a45f'], [drum(.2, .2, .035, 0, .2, 0, 12), '#b98048'], [new THREE.TorusGeometry(.17, .02, 6, 16, Math.PI).translate(0, .2, 0), '#b98048'], [orb(.08, .07, .24, .03, 8), '#f2503f'], [orb(.075, -.07, .24, .05, 8), '#ff9b3d'], [orb(.07, 0, .25, -.07, 8), '#8fcb61']]), paint);
  const blossom = new THREE.Mesh(build([...[0, 1, 2, 3, 4].map(i => [new THREE.SphereGeometry(.09, 9, 7).scale(1, .5, 1).translate(Math.cos(i * 1.257) * .1, 0, Math.sin(i * 1.257) * .1), '#ff9dbb']), [orb(.065, 0, .03, 0, 9), '#ffd75e']]), paint);
  const pen = new THREE.Mesh(build([[drum(.022, .022, .24, 0, .14, 0, 7), '#f0a83e'], [new THREE.ConeGeometry(.022, .06, 7).rotateX(Math.PI).translate(0, -.01, 0), '#4b3a33']]), paint);
  const ticket = new THREE.Mesh(build([[slab(.34, .02, .22, 0, 0, 0, .008), '#fff6de'], ...[-.1, 0, .1].map(x => [slab(.07, .012, .15, x, .012, 0, .004), '#e88b72'])]), paint);
  const bow = new THREE.Mesh(build([[new THREE.TorusGeometry(.5, .028, 6, 20, 2.3).rotateZ(-1.15), '#a8623a'], [new THREE.TorusGeometry(.5, .04, 6, 5, .4).rotateZ(-.2), '#5b3a2a'], [drum(.006, .006, .92, .2, 0, 0, 4), '#fffaf0'], ...[-1, 1].map(k => [orb(.04, .2, k * .455, 0, 7), '#ffd35e'])]), paint);
  shared = {
    paint, rod, bow, club, can, blossom, pen, ticket,
    make(icon) {
      if (icon === '🧺') return basket.clone();
      if (icon === '🌸' || icon === 'flower') return blossom.clone();
      const name = { slipper: 'slipper', poop: 'poop' }[icon] ?? kinds[icon];
      if (name) return new THREE.Mesh(library.geometry['prop-' + name], paint);
      const kind = scales[icon] ? icon : '🐠';
      if (!tinted.has(kind)) {
        const [dark, light] = scales[kind];
        tinted.set(kind, toon({ vertexColors: true, paint: `float pale = dot(diffuseColor.rgb, vec3(.2, .4, .4)); diffuseColor.rgb = mix(vec3(${dark}), vec3(${light}), smoothstep(.36, .66, pale));` }));
      }
      return new THREE.Mesh(library.geometry['prop-fish'], tinted.get(kind));
    },
  };
  return shared;
}

/** Hand grips: how each kind of object sits in a paw while its act is playing. */
export const grips = {
  carry: mesh => { mesh.rotation.set(1.15, .3, 0); mesh.position.set(.02, .04, .2); mesh.scale.setScalar(1.45); return mesh; },
  haul: mesh => { mesh.rotation.set(0, 0, -.2); mesh.position.set(.06, -.34, 0); mesh.scale.setScalar(1.35); return mesh; },
  rod: mesh => { mesh.rotation.set(2.18, 0, 0); mesh.position.set(-.06, 0, 0); return mesh; },
  can: mesh => { mesh.rotation.set(1.3, 0, 0); mesh.position.set(-.05, -.02, .12); mesh.scale.setScalar(1.35); return mesh; },
  club: mesh => { mesh.rotation.set(2.5, 0, 0); return mesh; },
  // Held upright with the string towards the chest.
  bow: mesh => { mesh.setRotationFromMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(-1, 0, 0))); mesh.position.set(0, .6, .02); mesh.scale.setScalar(1.3); return mesh; },
  pen: mesh => { mesh.rotation.set(.9, 0, .4); mesh.position.set(-.05, -.02, .08); return mesh; },
};
