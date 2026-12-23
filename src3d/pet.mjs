import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { wardrobe } from '../public/market.mjs';
import { backs, faces, hats } from './costumes.mjs';
import { coatPaint, fabric, shadows, toon } from './materials.mjs';

const materials = new Map();
const cached = (key, make) => {
  if (!materials.has(key)) materials.set(key, make());
  return materials.get(key);
};
const plain = () => cached('plain', () => toon({ vertexColors: true, rim: .2 }));
const faceMaterial = () => cached('face', () => new THREE.MeshBasicMaterial({ vertexColors: true }));

const shapes = new Map();
/** Merged, vertex-coloured geometry assembled from [geometry, colour] pieces. */
export function assemble(key, pieces) {
  if (shapes.has(key)) return shapes.get(key);
  const list = pieces().map(([source, color]) => {
    const g = source.index ? source.toNonIndexed() : source;
    const rgb = new THREE.Color(color).toArray();
    const colors = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) colors.set(rgb, i);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    g.deleteAttribute('uv');
    return g;
  });
  shapes.set(key, mergeGeometries(list));
  return shapes.get(key);
}
const ball = (r, x, y, z, sx = 1, sy = 1, sz = 1, detail = 14) => new THREE.SphereGeometry(r, detail, Math.ceil(detail * .7)).scale(sx, sy, sz).translate(x, y, z);

function neckwear(spec) {
  return assemble('scarf-' + spec.scarf + Boolean(spec.bell), () => {
    const ring = new THREE.TorusGeometry(.3, .062, 9, 26).rotateX(Math.PI / 2).scale(1, 1.05, .92).translate(0, .84, .02);
    if (spec.bell) return [[ring.scale(1, .8, 1).translate(0, .16, 0), spec.scarf], [ball(.085, 0, .77, .33), '#ffce45'], [ball(.02, 0, .745, .41), '#8a5a2b']];
    const tail = side => new THREE.ConeGeometry(.095, .2, 10).scale(1, 1, .5).rotateZ(side * .45).translate(side * .075, .7, .33);
    return [[ring, spec.scarf], [ball(.07, 0, .81, .32), spec.scarf], [tail(1), spec.scarf], [tail(-1), spec.scarf]];
  });
}

const gaits = {
  corgi: { rate: 13, bounce: .055, roll: .09, leg: .75 }, cat: { rate: 11.5, bounce: .04, roll: .05, leg: .7 },
  rabbit: { rate: 9.5, bounce: .2, roll: .02, leg: .55, hop: true }, panda: { rate: 10, bounce: .05, roll: .14, leg: .6 },
  duck: { rate: 13, bounce: .045, roll: .2, leg: .6 }, fox: { rate: 12, bounce: .055, roll: .05, leg: .8 },
  squirrel: { rate: 14.5, bounce: .07, roll: .05, leg: .75 },
};
const silhouettes = new Map();
/** The same sculpt with a draw range of its own, shared by every animal of a kind. */
function silhouette(animal, { index, attributes }) {
  if (!silhouettes.has(animal)) {
    const shape = new THREE.BufferGeometry().setIndex(index);
    for (const [name, data] of Object.entries(attributes)) shape.setAttribute(name, data);
    silhouettes.set(animal, shape);
  }
  return silhouettes.get(animal);
}
const TAU = Math.PI * 2;
const channels = ['hips', 'chest', 'head', 'armL', 'armR', 'legL', 'legR', 'earL', 'earR', 'tail1', 'tail2'];
const blank = () => Object.fromEntries(channels.map(name => [name, [0, 0, 0]]));

/** One animated animal. The caller sets `position`, `heading` and passes the current act to update(). */
export class Pet {
  constructor(library, animal, { lite = false, seed = Math.random() * 100 } = {}) {
    const spec = library.pets[animal] ?? library.pets.corgi;
    this.library = library;
    this.animal = library.pets[animal] ? animal : 'corgi';
    this.spec = spec;
    this.seed = seed;
    this.root = new THREE.Group();
    this.body = new THREE.Group();
    this.root.add(this.body);
    this.bones = {};
    const list = [];
    for (const [name, info] of Object.entries(library.bones)) {
      const bone = new THREE.Bone();
      const parent = library.bones[info.parent];
      bone.position.fromArray(info.at.map((value, axis) => value - (parent?.at[axis] ?? 0)));
      (this.bones[info.parent] ?? this.body).add(bone);
      this.bones[name] = bone;
      list.push(bone);
    }
    this.root.updateMatrixWorld(true);
    this.skeleton = new THREE.Skeleton(list);
    this.coat = cached('coat-' + this.animal, () => toon({ paint: coatPaint(spec), rim: .3 }));
    this.skin = this.wear(this.animal + (lite ? '-lite' : ''), this.coat);
    this.shade();
    this.scarf = this.pin('chest', neckwear(spec), plain());
    this.faces = {};
    for (const mood of library.moods) {
      const face = this.pin('head', library.geometry[this.animal + '-' + mood], faceMaterial());
      face.visible = mood === 'calm';
      face.castShadow = false;
      this.faces[mood] = face;
    }
    this.hand = new THREE.Group();
    this.hand.position.set(.24, -.27, .1);
    this.bones.armR.add(this.hand);
    this.heading = 0;
    this.turn = undefined;
    this.pose = blank();
    this.lift = 0; this.squash = 1; this.phase = seed;
    this.spring = { ear: 0, earV: 0, tail: 0, tailV: 0, lastY: 0, lastTurn: 0 };
    this.outfit = {};
    this.outfitKey = '';
    this.garments = {};
    this.moving = [];
  }

  wear(name, material) {
    const mesh = new THREE.SkinnedMesh(this.library.geometry[name], material);
    mesh.bind(this.skeleton, new THREE.Matrix4());
    mesh.frustumCulled = false;
    this.body.add(mesh);
    return mesh;
  }

  /** The light sculpt throws the shadow. Nobody can tell, and it is a quarter of the work. */
  shade() {
    const mesh = this.wear(this.animal + '-lite', this.coat), shape = mesh.geometry = silhouette(this.animal, mesh.geometry);
    // It takes part in the shadow pass only.
    mesh.onBeforeShadow = () => shape.setDrawRange(0, Infinity);
    mesh.onBeforeRender = () => shape.setDrawRange(0, 0);
    mesh.castShadow = true;
    mesh.customDepthMaterial = shadows.boned;
    this.shadow = mesh;
  }

  /** Rigid attachment authored in body space. */
  pin(bone, geometry, material) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.fromArray(this.library.bones[bone].at).negate();
    mesh.castShadow = true;
    this.bones[bone].add(mesh);
    return mesh;
  }

  dress(outfit = {}) {
    const key = ['hat', 'eyes', 'top', 'pants', 'back'].map(slot => outfit[slot] ?? '').join();
    if (key === this.outfitKey) return;
    this.outfitKey = key;
    for (const mesh of Object.values(this.garments)) mesh.removeFromParent();
    this.garments = {};
    this.moving = [];
    for (const slot of ['top', 'pants']) {
      const id = outfit[slot];
      if (wardrobe[id]) this.garments[slot] = this.wear(this.animal + '-' + slot,
        cached('cloth-' + id, () => toon({ color: wardrobe[id].color, paint: fabric[id], rim: .18 })));
    }
    if (hats[outfit.hat]) this.garments.hat = this.attach('head', 'hat-' + outfit.hat, hats[outfit.hat]);
    if (backs[outfit.back]) this.garments.back = this.attach('chest', 'back-' + outfit.back, backs[outfit.back]);
    if (faces[outfit.eyes]) this.garments.eyes = this.pin('head', assemble('eyes-' + outfit.eyes, faces[outfit.eyes]), plain());
  }

  /** Hangs a costume piece with its moving parts on a bone. */
  attach(bone, key, { prop, pieces, at, turn = [0, 0, 0], size = 1, move, moving = [] }) {
    const group = new THREE.Group();
    group.position.fromArray(at).sub(new THREE.Vector3(...this.library.bones[bone].at));
    group.rotation.set(...turn);
    group.scale.setScalar(size);
    const add = (geometry, spot = [0, 0, 0]) => {
      const mesh = new THREE.Mesh(geometry, plain());
      mesh.position.fromArray(spot); mesh.castShadow = true;
      group.add(mesh);
      return mesh;
    };
    if (prop) add(this.library.geometry['prop-' + prop]);
    if (pieces) add(assemble(key, pieces));
    moving.forEach((part, index) => { const mesh = add(assemble(key + index, part.pieces), part.at); this.moving.push(t => part.move(mesh, t, this.pace)); });
    if (move) this.moving.push(t => move(group, t, this.pace));
    this.bones[bone].add(group);
    return group;
  }

  /** Swaps the sculpt of the body for the light one and back. */
  simplify(simple) {
    if (this.simple === simple) return;
    this.simple = simple;
    this.skin.geometry = this.library.geometry[this.animal + (simple ? '-lite' : '')];
  }

  hold(object) {
    if (this.held === object) return;
    if (this.held) this.held.removeFromParent();
    this.held = object;
    if (object) this.hand.add(object);
  }

  mood(name) {
    for (const [mood, face] of Object.entries(this.faces)) face.visible = mood === name;
  }

  fade(online) {
    if (this.faded === !online) return;
    this.faded = !online;
    for (const mesh of this.body.children) if (mesh.isSkinnedMesh && mesh !== this.shadow) {
      const source = mesh.userData.solid ??= mesh.material;
      mesh.material = online ? source : cached(source.uuid + '-faded', () => {
        const copy = toon({ color: '#ffffff' });
        copy.copy(source);
        copy.onBeforeCompile = source.onBeforeCompile;
        copy.customProgramCacheKey = source.customProgramCacheKey;
        copy.transparent = true;
        copy.opacity = .5;
        return copy;
      });
    }
  }

  /**
   * act: { kind, time (ms since it began), speed 0..1, mood }.
   * Poses are targets; easing towards them blends every transition.
   */
  update(delta, now, act = {}) {
    const target = blank();
    const out = { target, lift: 0, squash: 1, lean: 0, spin: 0, mood: act.mood, rate: 20 };
    const speed = act.speed ?? 0;
    this.pace = (this.pace ?? 0) + (speed - (this.pace ?? 0)) * Math.min(1, delta * 6);
    for (const move of this.moving) move(now / 1000 + this.seed);
    const gait = gaits[this.animal];
    this.phase = (this.phase + delta * gait.rate * (.45 + .55 * speed) * (speed > .02 ? 1 : 0)) % (TAU * 8);
    if (speed > .02) this.walk(out, gait, speed);
    else this.idle(out, now, act.kind ? 0 : 1);
    if (act.kind) acts[act.kind]?.(out, act.time ?? now, this, act);
    this.settle(out, delta, now);
  }

  walk({ target }, gait, speed) {
    const swing = Math.sin(this.phase);
    const out = arguments[0];
    const power = .35 + .65 * speed;
    if (gait.hop) {
      const air = Math.max(0, swing);
      out.lift = air * gait.bounce * power;
      out.squash = 1 + air * .07 - Math.max(0, -swing) * .09;
      target.legL[0] = target.legR[0] = (-swing * .6 + .1) * power;
      target.armL[0] = target.armR[0] = -.5 - swing * .35;
      target.hips[0] = .1 + swing * .06;
    } else {
      target.legL[0] = swing * gait.leg * power;
      target.legR[0] = -swing * gait.leg * power;
      target.armL[0] = -swing * .75 * power;
      target.armR[0] = swing * .75 * power;
      out.lift = Math.abs(Math.cos(this.phase)) * gait.bounce * power;
      out.squash = 1 + Math.abs(Math.cos(this.phase)) * .04 - .02;
      target.hips[2] = swing * gait.roll * power;
      target.hips[1] = swing * .12 * power;
      target.hips[0] = .09 * speed;
    }
    target.head[2] = -target.hips[2] * .8;
    target.head[0] = -.05 + Math.abs(swing) * .04;
    target.tail1[1] = swing * .35;
    out.rate = 26;
  }

  idle(out, now, quirk) {
    const { target } = out;
    const t = now / 1000 + this.seed;
    out.squash = 1 + Math.sin(t * 2.3) * .012;
    target.head[2] = Math.sin(t * .8) * .045;
    target.head[1] = Math.sin(t * .47) * .16;
    target.armL[2] = target.armR[2] = 0;
    target.tail1[1] = Math.sin(t * 2.1) * .25;
    target.tail2[2] = Math.sin(t * 2.1 + 1) * .16;
    if (!quirk) return;
    const cycle = t % 9, wave = Math.sin(Math.min(1, Math.max(0, (cycle - 5.4) / 2.4)) * Math.PI);
    if (cycle < 5.4 || cycle > 7.8) return;
    const on = Math.min(1, wave * 2.4), beat = Math.sin(t * 15);
    switch (this.animal) {
      case 'corgi': target.hips[1] = beat * .3 * on; target.head[1] = -beat * .2 * on; out.mood ??= 'happy'; break;
      case 'cat': target.armR = [-2.05 * on, 0, -.75 * on]; target.head = [.18 * on, -.2 * on, -.2 * on + beat * .03]; out.mood ??= 'sleepy'; break;
      case 'rabbit': target.earR[2] = beat * .16 * on; target.earL[2] = -Math.abs(beat) * .2 * on; target.head[0] = -.16 * on; target.head[1] = .35 * Math.sin(t * 2) * on; break;
      case 'panda': target.head[0] = .32 * on + Math.sin(t * 2.6) * .1; target.hips[2] = Math.sin(t * 1.5) * .06; out.mood ??= 'sleepy'; break;
      case 'duck': target.armR[2] = (.85 + beat * .55) * on; target.armL[2] = -target.armR[2]; out.lift = Math.abs(beat) * .035 * on; out.mood ??= 'happy'; break;
      case 'fox': target.tail1[1] = 1.25 * on; target.tail2[1] = .7 * on; target.head[1] = .5 * on; target.head[2] = .16 * on; out.mood ??= 'happy'; break;
      default: target.armR = [-1.75 * on + beat * .1, 0, -.95 * on]; target.armL = [-1.75 * on - beat * .1, 0, .95 * on]; target.head[0] = (.1 + beat * .05) * on; break;
    }
  }

  settle(out, delta, now) {
    const ease = 1 - Math.exp(-delta * out.rate);
    for (const name of channels) {
      const current = this.pose[name], next = out.target[name];
      for (let axis = 0; axis < 3; axis++) current[axis] += (next[axis] - current[axis]) * ease;
      this.bones[name].rotation.set(...current);
    }
    this.lift += (out.lift - this.lift) * ease;
    this.squash += (out.squash - this.squash) * ease;
    // Shortest turn towards the heading.
    this.turn ??= this.heading;
    const gap = Math.atan2(Math.sin(this.heading - this.turn), Math.cos(this.heading - this.turn));
    const turned = gap * (1 - Math.exp(-delta * 13));
    this.turn += turned;
    this.body.rotation.y = this.turn + out.spin;
    this.body.position.y = this.lift;
    const wide = 1 / Math.sqrt(Math.max(.4, this.squash));
    this.body.scale.set(wide, this.squash, wide);
    // Ears and tail lag behind the body.
    const s = this.spring, dt = Math.min(delta, .033);
    if (dt > 0) {
      const fall = (this.lift - s.lastY) / dt;
      s.lastY = this.lift;
      s.earV += (-s.ear * 190 - s.earV * 11 - fall * 26) * dt;
      s.ear += s.earV * dt;
      s.tailV += (-s.tail * 90 - s.tailV * 8 - turned / dt * 7) * dt;
      s.tail += s.tailV * dt;
    }
    const ear = Math.max(-.5, Math.min(.5, s.ear));
    this.bones.earL.rotation.x += ear; this.bones.earR.rotation.x += ear;
    this.bones.earL.rotation.z -= ear * .3; this.bones.earR.rotation.z += ear * .3;
    this.bones.tail1.rotation.y += Math.max(-.9, Math.min(.9, s.tail));
    this.bones.tail1.rotation.x -= ear * .6;
    const blinkAt = (now + this.seed * 977) % 4300;
    this.mood(out.mood ?? (blinkAt < 120 || (blinkAt > 260 && blinkAt < 350) ? 'sleepy' : 'calm'));
  }

  dispose() {
    this.hold(null);
    this.root.removeFromParent();
    this.skeleton.dispose();
  }
}

const smooth = t => { const v = Math.min(1, Math.max(0, t)); return v * v * (3 - 2 * v); };

/** Body language. Each act edits the target pose; `time` is milliseconds since it started. */
const acts = {
  wave({ target }, time) {
    target.armR = [-.55, 0, 1.45 + Math.sin(time / 75) * .4];
    target.head[2] = -.14;
    arguments[0].mood ??= 'happy';
  },
  sit(out, time) {
    const { target } = out;
    target.legL[0] = target.legR[0] = -1.35;
    target.legL[2] = -.12; target.legR[2] = .12;
    target.armL[0] = target.armR[0] = -.7 + Math.sin(time / 700) * .04;
    out.lift = -.14;
  },
  /** Feet follow the pedals. `turn` is the angle of the crank. */
  ride(out, time, pet, act) {
    const { target } = out, turn = act.turn ?? 0;
    target.legL = [-1.05 + Math.sin(turn) * .42, 0, -.06]; target.legR = [-1.05 - Math.sin(turn) * .42, 0, .06];
    target.armL = [-1.32, 0, .12]; target.armR = [-1.32, 0, -.12];
    target.hips[0] = .16; target.hips[2] = Math.sin(turn) * .03; target.head[0] = -.12; out.lift = 0; out.rate = 30;
    if (act.quick) out.mood ??= 'happy';
  },
  /** Hands up on the way down. */
  whee(out, time, pet, act) {
    const { target } = out, fast = act.quick ? 1 : 0;
    target.legL[0] = target.legR[0] = -1.35;
    target.armL = [-.9 - fast * 1.9, 0, -.25 * fast]; target.armR = [-.9 - fast * 1.9, 0, .25 * fast];
    if (act.driving) { target.armL = [-1.2, 0, .25]; target.armR = [-1.2, 0, -.25]; }
    target.head[2] = Math.sin(time / 90) * .06 * fast; out.mood ??= fast ? 'happy' : undefined; out.lift = -.1;
  },
  /** Bow in the left paw. `pull` is how far the string is drawn. */
  aim(out, time, pet, act) {
    const { target } = out, pull = act.pull ?? .4;
    target.armL = [-1.55, 0, -.1]; target.armR = [-1.5, 0, -.35 - pull * .3]; target.hips[1] = -.35; target.head[1] = .3; target.legL[2] = -.12; target.legR[2] = .12;
    out.rate = 24;
  },
  row(out, time, pet, act) {
    const { target } = out, pull = Math.sin(act.stroke);
    target.armL = [-1.25 + pull * .45, 0, .1]; target.armR = [-1.25 + pull * .45, 0, -.1];
    target.legL = [-1.45, 0, -.16]; target.legR = [-1.45, 0, .16]; target.hips[0] = pull * .16; target.head[0] = -pull * .1;
    out.rate = 18;
  },
  perch(out, time) {
    const { target } = out;
    target.legL = [-1.3, 0, -.3]; target.legR = [-1.3, 0, .3]; target.armL = [-1.35, 0, .3]; target.armR = [-1.35, 0, -.3];
    target.head[2] = Math.sin(time / 420) * .08; out.lift = Math.abs(Math.sin(time / 210)) * .02; out.mood ??= 'happy';
  },
  swim(out, time, pet, act) {
    const { target } = out, stroke = time / (act.quick ? 190 : 420);
    target.armL = [-1.5 + Math.sin(stroke) * .7, 0, -.7 - Math.cos(stroke) * .4]; target.armR = [-1.5 + Math.sin(stroke) * .7, 0, .7 + Math.cos(stroke) * .4];
    target.legL[0] = Math.sin(stroke * 2) * .5; target.legR[0] = -Math.sin(stroke * 2) * .5;
    target.hips[0] = act.quick ? .5 : .08; target.head[0] = act.quick ? -.5 : -.06; out.lift = Math.sin(time / 480) * .05; out.rate = 14;
  },
  fish(out, time) {
    const { target } = out;
    const cast = Math.min(1, time / 520);
    const swing = cast < 1 ? Math.sin(cast * Math.PI) * 1.3 : 0;
    target.armR = [-1.25 - swing + Math.sin(time / 420) * .05, 0, -.32];
    target.armL = [-1.2 - swing + Math.sin(time / 420) * .05, 0, .5];
    target.head[0] = .1; target.hips[0] = -.06 - swing * .1;
  },
  dig(out, time) {
    const dip = Math.sin(Math.min(1, time / 900) * Math.PI);
    out.target.hips[0] = .5 * dip; out.target.armL = [-1.5 + Math.sin(time / 70) * .3, 0, .2]; out.target.armR = [-1.5 - Math.sin(time / 70) * .3, 0, -.2];
    out.target.head[0] = -.1 * dip; out.squash = 1 - .1 * dip; out.mood = 'happy';
  },
  pour(out, time) {
    const tip = Math.sin(Math.min(1, time / 900) * Math.PI);
    out.target.armR = [-1.5 + tip * .2, 0, .1]; out.target.armL[2] = -.3; out.target.hips[0] = .16 * tip; out.mood = 'happy';
  },
  carry({ target }) {
    target.armR = [-1.15, 0, .1];
  },
  haul({ target }) {
    target.armR[2] = .15; target.hips[2] += -.07;
  },
  hug(out, time) {
    const { target } = out;
    target.armR = [-1.45, 0, -.35]; target.armL = [-1.45, 0, .35];
    target.head[2] = .2; out.mood ??= 'love';
    out.squash = 1 + Math.sin(time / 170) * .035;
  },
  bonk(out, time, pet, act) {
    const s = act.depth ?? 0;
    out.target.armR = [-2.75 + s * 1.7, 0, .1]; out.target.armL = [-1.1, 0, .2];
    out.target.hips[0] = -.12 + s * .3; out.mood ??= 'happy'; out.rate = 34;
  },
  bonked(out, time, pet, act) {
    const s = act.depth ?? 0;
    out.squash = 1 - s * .24; out.target.armL[2] = -.9 * s; out.target.armR[2] = .9 * s;
    out.target.head[0] = .3 * s; out.mood = 'dizzy'; out.rate = 34;
  },
  toss(out, time) {
    const t = time / 420;
    const wind = Math.sin(Math.min(1, t) * Math.PI);
    out.target.armR = [-2.7 + Math.min(1, t) * 2.1, 0, .3]; out.target.hips[1] = .35 - Math.min(1, t) * .6;
    out.lift = wind * .06; out.rate = 30;
  },
  splat(out, time) {
    const s = Math.max(0, 1 - time / 900);
    out.target.head[2] = Math.sin(time / 55) * .26 * s; out.target.armL[2] = -.8 * s; out.target.armR[2] = .8 * s;
    out.squash = 1 - s * .12; out.mood = 'dizzy'; out.rate = 30;
  },
  smitten(out, time) {
    const s = Math.max(0, 1 - time / 1250);
    out.lift = Math.abs(Math.sin(time / 130)) * .24 * s; out.target.armL = [-.4 * s, 0, -1.4 * s]; out.target.armR = [-.4 * s, 0, 1.4 * s];
    out.mood = 'love';
  },
  squat(out, time) {
    const s = smooth(time / 180) * (1 - smooth((time - 1060) / 180));
    out.target.legL = [-1 * s, 0, -.4 * s]; out.target.legR = [-1 * s, 0, .4 * s];
    out.target.hips[0] = .3 * s; out.target.armL[0] = out.target.armR[0] = -.9 * s;
    out.target.head[2] = Math.sin(time / 38) * .06 * s; out.lift = -.13 * s; out.squash = 1 - .1 * s; out.mood = time < 1000 ? 'sleepy' : 'happy';
  },
  cheer(out, time, pet) {
    const hop = Math.abs(Math.sin(time / 190));
    out.lift = hop * .42; out.squash = 1 + hop * .08 - (hop < .2 ? .12 : 0);
    out.target.armL = [-.4, 0, -1.4 - Math.sin(time / 90) * .3]; out.target.armR = [-.4, 0, 1.4 + Math.sin(time / 90) * .3];
    out.target.legL[2] = -.25 * hop; out.target.legR[2] = .25 * hop;
    out.spin = smooth((time % 2280) / 900) * TAU; out.mood = 'happy'; out.rate = 30;
  },
  hold(out, time) {
    out.target.armL = [-1.25, 0, .35]; out.target.armR = [-1.25, 0, -.35];
    out.target.head[0] = .12 + Math.sin(time / 900) * .04;
  },
  write(out, time) {
    out.target.armL = [-1.1, 0, .3]; out.target.armR = [-1.2 + Math.sin(time / 60) * .12, 0, -.3 + Math.sin(time / 80) * .12];
    out.target.head[0] = .28;
  },
  deal(out, time) {
    out.target.armL = [-1.2, 0, .3]; out.target.armR = [-1.3, 0, -.2 + Math.sin(time / 62) * .55]; out.rate = 30;
  },
  slam(out, time) {
    const t = Math.min(1, time / 650);
    const up = Math.sin(Math.min(1, t / .55) * Math.PI);
    out.target.armR = [t < .4 ? -2.9 : -1.1, 0, -.1]; out.lift = up * .3; out.squash = t > .5 && t < .72 ? .86 : 1;
    out.target.hips[0] = t > .4 ? .22 : -.1; out.mood = 'happy'; out.rate = 30;
  },
  draw(out, time) {
    const s = Math.sin(Math.min(1, time / 650) * Math.PI);
    out.target.armR = [-.9 - s * .7, 0, -.2]; out.target.hips[0] = s * .2;
  },
  shake(out, time) {
    out.target.armL = [-1.7, 0, .5]; out.target.armR = [-1.7, 0, -.5];
    out.target.armL[0] += Math.sin(time / 48) * .35; out.target.armR[0] += Math.sin(time / 48) * .35;
    out.target.hips[2] = Math.sin(time / 96) * .1; out.mood = 'happy'; out.rate = 34;
  },
  think({ target }, time) {
    target.armR = [-2.05, 0, -.7]; target.head[2] = .13 + Math.sin(time / 600) * .04; target.head[0] = .06;
  },
};
