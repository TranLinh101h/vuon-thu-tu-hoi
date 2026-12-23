import * as THREE from 'three';
import { findAt, findSpots } from '../public/wild.mjs';
import { stand } from './layout.mjs';
import { toon } from './materials.mjs';
import { build, drum, orb, slab } from './scenery.mjs';

/** What grows back all over the land, under water and on the mountain. */
export function createFinds(library, scene) {
  const treasure = {
    pinecone: library.geometry['prop-pinecone'], mushroom: library.geometry['prop-morel'],
    bamboo: build([[new THREE.ConeGeometry(.13, .4, 9).translate(0, .2, 0), '#b9d98a'], [new THREE.ConeGeometry(.14, .22, 9).translate(0, .11, 0), '#a5764c'], [new THREE.ConeGeometry(.1, .24, 8).translate(.15, .12, .04), '#c8e29a']]),
    feather: build([[new THREE.SphereGeometry(1, 9, 7).scale(.09, .3, .03).rotateZ(-.4).translate(.05, .32, 0), '#7fc3e8'], [new THREE.SphereGeometry(1, 9, 7).scale(.05, .2, .035).rotateZ(-.4).translate(.07, .37, .01), '#fff3c4'], [drum(.012, .012, .3, 0, 0, 0, 5).rotateZ(-.4).translate(-.06, .1, 0), '#fffaf0']]),
    leaf: build([...[-1.1, -.55, 0, .55, 1.1].map((a, i) => [new THREE.ConeGeometry(.09, .3 - Math.abs(i - 2) * .05, 4).scale(1, 1, .25).translate(0, .15, 0).rotateZ(a).translate(0, .16, 0), i % 2 ? '#f0683a' : '#e44c35']), [drum(.014, .014, .18, 0, .09, 0, 5), '#a4532f']]),
    shell: build([...[-2, -1, 0, 1, 2].map(i => [new THREE.SphereGeometry(1, 8, 6).scale(.055, .19 - Math.abs(i) * .018, .07).translate(0, .15, 0).rotateZ(i * -.36).translate(0, .03, 0), i % 2 ? '#ffb7a3' : '#ffe1d2']), [orb(.07, 0, .05, 0, 8), '#ff9d86']]),
    starfish: build([...[0, 1, 2, 3, 4].map(i => [new THREE.ConeGeometry(.075, .26, 7).scale(1, 1, .6).translate(0, .14, 0).rotateZ(i * 1.2566), i % 2 ? '#ff9a4d' : '#ff8438']), [orb(.095, 0, 0, 0, 9).scale(1, 1, .7), '#ffb066'], ...[0, 1, 2, 3, 4].map(i => [orb(.018, Math.sin(i * -1.2566) * .13, Math.cos(i * 1.2566) * .13, .045, 5), '#fff0d8'])].map(([g, c]) => [g.translate(0, .24, 0), c])),
    crystal: build([[new THREE.OctahedronGeometry(.17).scale(.75, 1.5, .75).translate(0, .26, 0), '#8fe3ff'], [new THREE.OctahedronGeometry(.1).scale(.8, 1.4, .8).rotateZ(-.4).translate(.16, .13, .03), '#c6a8ff'], [new THREE.OctahedronGeometry(.09).scale(.8, 1.3, .8).rotateZ(.5).translate(-.15, .11, .05), '#a8f0ff']]),
    coral: build([...[-.7, 0, .7].flatMap((a, i) => [[new THREE.CylinderGeometry(.03, .055, .34 + i % 2 * .1, 6).translate(0, .18, 0).rotateZ(a).translate(0, .02, 0), i % 2 ? '#ff7f9d' : '#ff9db5'], [orb(.055, -Math.sin(a) * (.36 + i % 2 * .1), .02 + Math.cos(a) * (.36 + i % 2 * .1), 0, 7), '#ffd0da']])]),
    pearl: build([...[0, 1].map(k => [new THREE.SphereGeometry(.24, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .5, .9).rotateX(k ? -.95 : Math.PI).translate(0, k ? .16 : .13, k ? -.08 : 0), k ? '#cdb4e6' : '#b79ad6']), [orb(.095, 0, .17, .05, 11), '#ffffff']]),
    mountainherb: build([...[0, 1, 2, 3, 4].map(i => { const a = i * 1.256; return [new THREE.SphereGeometry(1, 8, 5).scale(.06, .17, .03).translate(0, .16, 0).rotateZ(.55).rotateY(a), i % 2 ? '#6fbf5e' : '#8fd672']; }), [orb(.05, 0, .3, 0, 7), '#ffe27a']]),
    edelweiss: build([[new THREE.CylinderGeometry(.018, .025, .24, 5).translate(0, .12, 0), '#8fb58a'], ...Array.from({ length: 8 }, (_, i) => [new THREE.SphereGeometry(1, 7, 5).scale(.045, .035, .13).translate(0, 0, .13).rotateY(i * .785).translate(0, .26 + i % 2 * .02, 0), i % 2 ? '#ffffff' : '#eef3ff']), ...[0, 1, 2].map(i => [orb(.045, Math.cos(i * 2.1) * .045, .3, Math.sin(i * 2.1) * .045, 7), '#ffd84f'])]),
    quartz: build([[-.12, .3, -.3, '#c6a8ff'], [.02, .46, .05, '#e3d2ff'], [.15, .26, .42, '#a98cf0']].flatMap(([x, tall, lean, color]) => [[new THREE.CylinderGeometry(.06, .075, tall, 6).translate(0, tall / 2, 0).rotateZ(-lean).translate(x, 0, 0), color], [new THREE.ConeGeometry(.06, .12, 6).translate(0, tall + .06, 0).rotateZ(-lean).translate(x, 0, 0), '#f6efff']])),
    oldcoin: build([[drum(.17, .17, .05, 0, 0, 0, 16).rotateX(Math.PI / 2).translate(0, .2, 0), '#f0b93a'], [drum(.125, .125, .06, 0, 0, 0, 14).rotateX(Math.PI / 2).translate(0, .2, 0), '#ffd96a'], [slab(.07, .07, .066, 0, .2, 0, .008), '#b8842a']]),
  };
  const shiny = toon({ vertexColors: true, rim: .6 }), floors = findSpots.map(stand);
  const finds = findSpots.map((spot, index) => {
    const mesh = new THREE.Mesh(treasure[spot.kind], shiny);
    mesh.position.set(floors[index].x, floors[index].h, floors[index].z); mesh.castShadow = true;
    scene.add(mesh);
    return mesh;
  });
  return {
    update(now, time, eye, taken) {
      finds.forEach((mesh, index) => {
        const { x, z } = mesh.position;
        if (Math.abs(x - eye.x) > 17 || Math.abs(z - eye.z) > 20) { mesh.visible = false; return; }
        const { cycle, kind } = findAt(index, time);
        mesh.visible = taken[index] !== cycle;
        mesh.geometry = treasure[kind];
        mesh.position.y = floors[index].h + .06 + Math.abs(Math.sin(now / 420 + index)) * .09;
        mesh.rotation.y = now / 1300 + index;
        mesh.scale.setScalar(kind === 'crystal' ? 1.5 : 1.35);
      });
    },
  };
}
