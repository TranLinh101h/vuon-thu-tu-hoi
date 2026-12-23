import * as THREE from 'three';
import { toon } from './materials.mjs';

const limits = { puff: 130, heart: 48, flake: 180 };
/** One pooled particle system: soft puffs, hearts and paper flakes. */
export function createEffects(library, scene) {
  const flake = new THREE.PlaneGeometry(.11, .07);
  const pools = {
    puff: new THREE.InstancedMesh(new THREE.SphereGeometry(.1, 9, 7), toon({ rim: .1 }), limits.puff),
    heart: new THREE.InstancedMesh(library.geometry['prop-heart'], new THREE.MeshBasicMaterial({ vertexColors: true }), limits.heart),
    flake: new THREE.InstancedMesh(flake, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), limits.flake),
  };
  const live = { puff: [], heart: [], flake: [] };
  for (const mesh of Object.values(pools)) {
    mesh.count = 0; mesh.frustumCulled = false;
    mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(mesh);
  }
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  function add(kind, x, y, z, { vx = 0, vy = 0, vz = 0, life = 1, size = 1, color = '#ffffff', gravity = 0, drag = 0, grow = 0 } = {}) {
    if (live[kind].length >= limits[kind]) live[kind].shift();
    live[kind].push({ x, y, z, vx, vy, vz, life, age: 0, size, color, gravity, drag, grow, spin: Math.random() * 6 });
  }
  const spread = v => (Math.random() - .5) * 2 * v;
  return {
    add,
    dust(x, z, floor = 0) { add('puff', x + spread(.06), floor + .06, z + spread(.06), { vx: spread(.25), vy: .35, vz: spread(.25), life: .42, size: .55, color: '#f7e8c4', grow: .8 }); },
    /** Warm mist that rises slowly. */
    steam(x, y, z) { add('puff', x, y, z, { vx: .12 + spread(.1), vy: .55, vz: spread(.1), life: 1.7, size: .55, color: '#ffffff', grow: 1.5 }); },
    burst(x, y, z, colors, count = 9) {
      for (let i = 0; i < count; i++) add('puff', x, y, z, { vx: spread(1.7), vy: .5 + Math.random() * 1.6, vz: spread(1.7), life: .5 + Math.random() * .35, size: .5 + Math.random() * .5, color: colors[i % colors.length], gravity: 3.4 });
    },
    hearts(x, y, z, count = 1) {
      for (let i = 0; i < count; i++) add('heart', x + spread(.45), y + Math.random() * .3, z + spread(.3), { vx: spread(.15), vy: .75 + Math.random() * .5, life: 1.15 + Math.random() * .5, size: .5 + Math.random() * .4 });
    },
    confetti(x, y, z, count = 3) {
      const colors = ['#ff7b8e', '#ffd24d', '#61c6a8', '#7fb1f2', '#c792ea'];
      for (let i = 0; i < count; i++) add('flake', x + spread(.7), y + Math.random() * .4, z + spread(.5), { vx: spread(.9), vy: 1.5 + Math.random() * 1.6, vz: spread(.9), life: 1.7, size: 1, color: colors[Math.floor(Math.random() * 5)], gravity: 2.6, drag: 1.4 });
    },
    petal(x, y, z) { add('flake', x, y, z, { vx: -.35 - Math.random() * .3, vy: -.42, vz: .15 + Math.random() * .2, life: 6, size: 1.1, color: Math.random() > .5 ? '#ffc4d5' : '#ffe3eb' }); },
    clear() { for (const list of Object.values(live)) list.length = 0; },
    update(delta) {
      for (const [kind, list] of Object.entries(live)) {
        const mesh = pools[kind];
        mesh.visible = list.length > 0;
        if (!mesh.visible) continue;
        for (let i = list.length - 1; i >= 0; i--) {
          const bit = list[i];
          bit.age += delta;
          if (bit.age >= bit.life || bit.y < -.05) { list.splice(i, 1); continue; }
          bit.vy -= bit.gravity * delta;
          const keep = Math.exp(-bit.drag * delta);
          bit.vx *= keep; bit.vz *= keep; if (bit.drag) bit.vy *= keep;
          bit.x += bit.vx * delta; bit.y += bit.vy * delta; bit.z += bit.vz * delta;
        }
        list.forEach((bit, i) => {
          const t = bit.age / bit.life;
          const size = bit.size * (1 + bit.grow * t) * Math.min(1, t * 9, (1 - t) * 3.2);
          if (kind === 'flake') e.set(bit.spin + bit.age * 3.1, bit.spin * 2 + bit.age * 2.3, bit.age);
          else if (kind === 'heart') e.set(-.5, Math.sin(bit.age * 3 + bit.spin) * .5, 0);
          else e.set(0, 0, 0);
          mesh.setMatrixAt(i, m.compose(p.set(bit.x, bit.y, bit.z), q.setFromEuler(e), s.setScalar(Math.max(.001, size))));
          if (kind !== 'heart') mesh.setColorAt(i, c.set(bit.color));
        });
        mesh.count = list.length;
        for (const data of [mesh.instanceMatrix, mesh.instanceColor]) if (data) { data.clearUpdateRanges(); data.addUpdateRange(0, list.length * data.itemSize); data.needsUpdate = true; }
      }
    },
  };
}
