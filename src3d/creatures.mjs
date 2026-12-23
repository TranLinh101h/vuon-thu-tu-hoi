import * as THREE from 'three';
import { beastNow } from '../public/hunt.mjs';
import { beasts, herd } from '../public/wild.mjs';
import { toon } from './materials.mjs';
import { seeThrough } from './scenery.mjs';
import { assemble } from './pet.mjs';
import { toX, toZ } from './layout.mjs';

/** neck: pivot of the head. legs: [half width, top, front, back]. eyes: [half gap, height, forward, size] from the neck. */
const rigs = {
  elephant: { neck: [0, 1.95, .62], legs: [.5, 1, .52, -.68], eyes: [.36, .36, .84, .1], blush: [.52, .06, .74] },
  giraffe: { neck: [0, 2.05, .5], legs: [.27, 1.36, .42, -.6], eyes: [.24, 1.82, .6, .085], blush: [.26, 1.62, .66] },
  deer: { neck: [0, 1.14, .42], legs: [.2, .7, .32, -.38], eyes: [.21, .57, .42, .07], blush: [.27, .43, .38] },
  bear: { neck: [0, 1.38, .62], legs: [.42, .7, .42, -.58], eyes: [.26, .3, .74, .075], blush: [.42, .1, .62] },
  buffalo: { neck: [0, 1.18, .72], legs: [.36, .6, .42, -.62], eyes: [.24, .2, .68, .075], blush: [.36, -.02, .56] },
  monkey: { neck: [0, .92, .04], legs: [.15, .36, .02, .02], eyes: [.12, .3, .37, .062], blush: [.24, .16, .34] },
  turtle: { neck: [0, .3, .5], legs: [.36, .18, .34, -.34], eyes: [.14, .31, .54, .055], blush: [.2, .2, .5] },
  hedgehog: { neck: [0, .3, .26], legs: [.2, .13, .2, -.2], eyes: [.115, .17, .3, .045], blush: [.18, .08, .26] },
  boar: { neck: [0, .78, .46], legs: [.24, .38, .3, -.4], eyes: [.18, .22, .53, .058], blush: [.29, .06, .46] },
};
const eyeball = (r, x, y, z) => new THREE.SphereGeometry(r, 12, 9).translate(x, y, z);

/** Wild animals. The paths come from wild.mjs, this file only makes them walk, look and react. */
export function createCreatures(library, scene) {
  const paint = seeThrough(toon({ vertexColors: true, rim: .3 }));
  const list = herd.map(({ id, kind }, index) => {
    const rig = rigs[kind], root = new THREE.Group(), geometry = piece => library.geometry['beast-' + kind + '-' + piece];
    const mesh = (piece, parent) => { const made = new THREE.Mesh(geometry(piece), paint); made.castShadow = true; parent.add(made); return made; };
    const body = mesh('body', root), head = mesh('head', root);
    head.position.set(...rig.neck);
    const [gap, tall, forward, size] = rig.eyes, [wide, low, front] = rig.blush;
    const face = new THREE.Mesh(assemble('eyes-' + kind, () => [1, -1].flatMap(s => [[eyeball(size, s * gap, tall, forward).scale(1, 1, 1), '#33262b'], [eyeball(size * .36, s * gap - size * .25, tall + size * .42, forward + size * .78), '#ffffff'],
      [new THREE.SphereGeometry(1, 10, 6).scale(size * 1.1, size * .65, size * .5).translate(s * wide, low, front), '#ff9d94']])), paint);
    head.add(face);
    const [side, top, ahead, behind] = rig.legs;
    const legs = (kind === 'monkey' ? [[1, ahead], [-1, ahead]] : [[1, ahead], [-1, ahead], [1, behind], [-1, behind]]).map(([s, z]) => { const leg = mesh('leg', root); leg.position.set(s * side, top, z); leg.castShadow = top > .3; return leg; });
    root.scale.setScalar({ elephant: 1.12, giraffe: 1.05, bear: 1.08, turtle: 1.1 }[kind] ?? 1);
    root.visible = false;
    scene.add(root);
    return { id, kind, index, root, body, head, legs, heading: index, phase: 0, happy: 0, look: 0 };
  });
  return {
    list,
    cheer(id, now) { const beast = list.find(entry => entry.id === id); if (beast) beast.happy = now + 2200; return beast; },
    update(delta, now, time, eye, own, contact, hunt, returned) {
      for (const beast of list) {
        const at = beastNow(beast.index, time, hunt.beasts[beast.id]), x = toX(at.x), z = toZ(at.y), { root, head, legs, kind } = beast;
        beast.x = at.x; beast.y = at.y;
        root.visible = !at.gone && Math.abs(x - eye.x) < 20 && Math.abs(z - eye.z) < 24;
        if (returned(beast.id, time) && root.visible) beast.born = now;
        if (!root.visible) continue;
        const { tall, big } = beasts[kind], walking = at.speed > 0, happy = now < beast.happy;
        const near = own && Math.hypot(own.x - at.x, own.y - at.y) < 170;
        const wanted = walking ? Math.atan2(at.vx, at.vy) : happy && own ? Math.atan2(own.x - at.x, own.y - at.y) : beast.heading;
        beast.heading += Math.atan2(Math.sin(wanted - beast.heading), Math.cos(wanted - beast.heading)) * (1 - Math.exp(-delta * (big ? 3.5 : 7)));
        beast.phase += delta * (walking ? at.speed / (big ? 9 : 6.5) : 0);
        const swing = Math.sin(beast.phase), t = now / 1000 + beast.index * 1.7;
        legs.forEach((leg, i) => { leg.rotation.x += ((walking ? swing * (i === 0 || i === 3 ? .5 : -.5) : 0) - leg.rotation.x) * Math.min(1, delta * 12); });
        const hop = happy ? Math.abs(Math.sin(now / 150)) * (big ? .12 : .3) : walking ? Math.abs(swing) * .04 : 0;
        root.position.set(x, hop, z);
        root.rotation.set(0, beast.heading, walking ? swing * .025 : 0);
        // Back from the forest: it pops out of a cloud.
        const age = (now - (beast.born ?? -9999)) / 420, whole = beast.size ??= root.scale.x;
        root.scale.setScalar(whole * (age < 1 ? Math.max(.05, age * (2 - age)) : 1));
        const breathe = 1 + Math.sin(t * 2) * .012;
        beast.body.scale.set(breathe, breathe, 1);
        // Close animals turn their head towards you.
        const turn = near && !walking ? Math.max(-.8, Math.min(.8, Math.atan2(Math.sin(Math.atan2(own.x - at.x, own.y - at.y) - beast.heading), Math.cos(Math.atan2(own.x - at.x, own.y - at.y) - beast.heading)))) : Math.sin(t * .6) * .25;
        beast.look += (turn - beast.look) * Math.min(1, delta * 4);
        const graze = !walking && !near && Math.sin(t * .35) > .55 && kind !== 'monkey' && kind !== 'giraffe' ? .45 : 0;
        head.rotation.y = beast.look;
        head.rotation.x += ((happy ? -.18 + Math.sin(now / 110) * .12 : graze + Math.sin(t * 1.3) * .03) - head.rotation.x) * Math.min(1, delta * 5);
        head.rotation.z = happy ? Math.sin(now / 130) * .1 : 0;
        contact.add(x, z, big ? 1.25 : tall > 1.2 ? .62 : .5);
      }
    },
  };
}
