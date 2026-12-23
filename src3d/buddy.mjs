import * as THREE from 'three';
import { buddies } from './costumes-new.mjs';
import { assemble, plain } from './pet.mjs';

/** The little companion of a player. It trails a step behind and never leaves the browser, so it costs no network at all. */
export class Buddy {
  constructor(id, scale) {
    const { pieces, gait, high = 0, glow } = buddies[id];
    Object.assign(this, { id, gait, high, x: undefined, z: 0, heading: 0, pace: 0, phase: Math.random() * 6 });
    this.root = new THREE.Mesh(assemble('buddy-' + id, pieces, { glow: glow ? 1.35 : 1 }), plain());
    this.root.castShadow = !high;
    this.root.rotation.order = 'YXZ';
    this.scale = scale * 1.25;
    this.root.scale.setScalar(this.scale);
  }

  /** x, z: the friend it belongs to, looking towards `heading`. floor: how high that friend stands. */
  follow(delta, now, x, z, heading, floor = 0) {
    const far = .72, side = heading + 2.45, tx = x + Math.sin(side) * far, tz = z + Math.cos(side) * far;
    if (this.x === undefined || Math.hypot(tx - this.x, tz - this.z) > 4) { this.x = tx; this.z = tz; }
    const gap = Math.hypot(tx - this.x, tz - this.z), step = gap > .06 ? gap * (1 - Math.exp(-delta * 4.2)) : 0;
    if (step) {
      const aim = Math.atan2(tx - this.x, tz - this.z);
      this.x += (tx - this.x) / gap * step; this.z += (tz - this.z) / gap * step;
      this.heading += Math.atan2(Math.sin(aim - this.heading), Math.cos(aim - this.heading)) * (1 - Math.exp(-delta * 9));
    } else this.heading += Math.atan2(Math.sin(heading - this.heading), Math.cos(heading - this.heading)) * (1 - Math.exp(-delta * 2));
    this.pace += (Math.min(1, step / Math.max(delta, .001) / 1.6) - this.pace) * Math.min(1, delta * 8);
    this.phase += delta * (4 + this.pace * 12);
    this.floor = this.floor === undefined ? floor : this.floor + (floor - this.floor) * (1 - Math.exp(-delta * 8));
    this.pose(now / 1000);
  }

  pose(t) {
    const { root, phase, pace, scale } = this, beat = Math.sin(phase);
    let lift = 0, turn = 0, lean = 0, tip = 0, squash = 1;
    switch (this.gait) {
      case 'scuttle': turn = Math.PI / 2 * Math.min(1, pace * 1.6); lean = beat * .1 * pace; lift = Math.abs(beat) * .03 * pace; squash = 1 + Math.sin(t * 3) * .03; break;
      case 'waddle': lean = beat * .2 * pace + Math.sin(t * 1.4) * .03; lift = Math.abs(beat) * .03 * pace; break;
      case 'fly': lift = Math.sin(t * 2.3) * .13; turn = Math.sin(t * 1.1) * .5 * (1 - pace); tip = pace * .25; lean = Math.sin(t * 17) * .05; break;
      case 'spin': lift = Math.abs(Math.sin(phase * .5)) * .16 * (.25 + pace); lean = Math.sin(t * 1.6) * .16; turn = pace > .3 ? Math.sin(phase * .5) * .7 : 0; break;
      default: lift = Math.max(0, beat) * .16 * pace; squash = 1 + beat * .08 * pace + Math.sin(t * 3.4) * .02;
    }
    root.position.set(this.x, this.floor + this.high * scale + lift, this.z);
    root.rotation.set(tip, this.heading + turn, lean);
    root.scale.set(scale / Math.sqrt(squash), scale * squash, scale / Math.sqrt(squash));
  }

  dispose() { this.root.removeFromParent(); }
}
