import * as THREE from 'three';
import { botAnimals, closeActions, gardenActions, loveHouse, inSea, castSpot, poopDuration, tables, zoneOf } from '../public/world.mjs';
import { market, wardrobe } from '../public/market.mjs';
import { plays } from '../public/kids.mjs';
import { loadLibrary } from './library.mjs';
import { clock } from './materials.mjs';
import { Buddy } from './buddy.mjs';
import { buddies } from './costumes-new.mjs';
import { Pet } from './pet.mjs';
import { createScenery, focus } from './scenery.mjs';
import { createWilds } from './wilds.mjs';
import { createFarmland } from './farmland.mjs';
import { createCreatures } from './creatures.mjs';
import { beasts } from '../public/wild.mjs';
import { createEffects } from './effects.mjs';
import { createTable } from './table.mjs';
import { grips, itemKit } from './items.mjs';
import { createLabels } from './labels.mjs';
import { createBike, saddles } from './bikes.mjs';
import { afloat, boatSeats, createBeachScene, createBoat } from './beach.mjs';
import { above, chest, isDeep } from '../public/deep.mjs';
import { createDeep } from './deep.mjs';
import { exit, flag, gate, gripLeft, inPool, isPeak, launch, onWall, rideAt, scope, sledge, slopes, stall, surfaceAt, unfold } from '../public/peak.mjs';
import { createCraft, createGate, createPeak } from './peak.mjs';
import { createFinds } from './finds.mjs';
import { createHunting } from './hunt.mjs';
import { createPark } from './park.mjs';
import { createPacer } from './pacer.mjs';
import { childScale, fromX, fromZ, petScale, stand, stool, toX, toZ, unit } from './layout.mjs';

/**
 * pixels: most that are drawn per frame, in millions, so that large and very sharp screens stay fluent too.
 * every: shadows are drawn again after this many frames. simple: who gets the light sculpt, 1 = the others, 2 = everyone.
 */
const quality = [{ ratio: 2, shadow: 1536, pixels: 3.2, every: 1, simple: 0 }, { ratio: 1.5, shadow: 1024, pixels: 1.9, every: 2, simple: 1 }, { ratio: 1.15, shadow: 1024, pixels: 1.2, every: 2, simple: 1 },
  { ratio: 1, shadow: 512, pixels: .8, every: 3, simple: 2 }, { ratio: .8, shadow: 0, pixels: .55, every: 1, simple: 2 }, { ratio: .65, shadow: 0, pixels: .38, every: 1, simple: 2 }];
/** The level this device ended on, so that the next visit does not start with lag. */
const remembered = {
  get() { try { const value = localStorage.getItem('vuon/quality'); return value === null ? NaN : Number(value); } catch { return NaN; } },
  set(level) { try { localStorage.setItem('vuon/quality', String(level)); } catch { /* Private windows may refuse. */ } },
};
const pitch = .69;

export function supported() {
  try { return Boolean(document.createElement('canvas').getContext('webgl2')); } catch { return false; }
}

const daylight = { sky: '#fffaf4', ground: '#bcd99a', glow: 1.55, sun: '#fff3df', light: 1.9 };
function lights(scene) {
  const sky = new THREE.HemisphereLight(daylight.sky, daylight.ground, daylight.glow), sun = new THREE.DirectionalLight(daylight.sun, daylight.light);
  scene.add(sky, sun, sun.target);
  sun.userData.sky = sky;
  return sun;
}

/** The 3D garden. app.mjs keeps all game state and hands one frame of it to render(). */
export async function createView({ canvas, overlay, stage, still }) {
  const library = await loadLibrary();
  const modest = matchMedia('(pointer: coarse)').matches, known = remembered.get();
  let level = quality[known] ? known : modest ? 1 : 0;
  const pacer = createPacer({ last: quality.length - 1, start: level });
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: level < 4, alpha: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.info.autoReset = false;
  const items = itemKit(library);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#bfe6f5');
  scene.fog = new THREE.Fog('#cdebd9', 24, 46);
  const sun = lights(scene);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 9, bottom: -9, near: 2, far: 34 });
  sun.shadow.bias = -.0006; sun.shadow.normalBias = .03; sun.shadow.radius = 5; sun.shadow.intensity = .55;
  const camera = new THREE.PerspectiveCamera(30, 1.6, .5, 120);
  // Everything on dry land hangs in one group, so that a diver does not pay for it.
  const land = new THREE.Group();
  scene.add(land);
  const scenery = createScenery(library, { detail: modest ? .6 : 1 });
  land.add(scenery.group);
  const effects = createEffects(library, scene);
  const wilds = createWilds(library, land, effects, { detail: modest ? .6 : 1 });
  const farmland = createFarmland(library, land);
  const creatures = createCreatures(library, land);
  const park = createPark(library, land, effects);
  const hunting = createHunting(library, land, items, effects);
  const beach = createBeachScene(land, effects);
  const finds = createFinds(library, scene);
  const labels = createLabels(overlay);
  /** Built on the first visit, or before that in a quiet moment. */
  let deep, peak, zone = 'land';
  const peakWorld = () => peak ??= createPeak(scene, { detail: modest ? .6 : 1 });
  createGate(land);
  const deepWorld = () => deep ??= createDeep(scene, { detail: modest ? .6 : 1 });
  const vendor = new Pet(library, 'panda', { seed: 3, lite: true });
  vendor.root.scale.setScalar(petScale); vendor.root.position.set(toX(market.x), .4, toZ(market.y) - .72);
  vendor.dress({ hat: 'cone' });
  land.add(vendor.root);

  const contact = contactShadows(scene, 72);
  const table = createTable({ library, items, contactShadows, lights });
  const portraits = createPortraits(library);

  let view = { width: 900, height: 560 }, home = canvas.parentElement, inTable = false;
  let lost = false, count = 0;
  const eye = { x: 0, y: 0, z: 0, distance: 17, ready: false };
  const actors = new Map(), kids = new Map(), piles = new Map(), shots = new Map(), lines = new Map(), rides = new Map(), pals = new Map(), crafts = new Map(), falls = new Map();
  const point = new THREE.Vector3(), ray = new THREE.Raycaster(), floor = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const lens = new THREE.Frustum(), looking = new THREE.Matrix4(), village = new THREE.Box3(new THREE.Vector3(-16, -1, -12), new THREE.Vector3(16, 6, 12));
  let drawn = [], offspring = [], clubs = 0, sight = reachOf(eye);

  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); lost = true; });
  canvas.addEventListener('webglcontextrestored', () => { lost = false; });

  function applyQuality() {
    const { ratio, shadow, pixels } = quality[level];
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, ratio, Math.sqrt(pixels * 1e6 / (view.width * view.height))));
    renderer.setSize(view.width, view.height, false);
    sun.castShadow = shadow > 0;
    if (shadow && sun.shadow.mapSize.x !== shadow) {
      sun.shadow.mapSize.set(shadow, shadow);
      sun.shadow.map?.dispose(); sun.shadow.map = null;
    }
  }
  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height) return;
    view = { width: box.width, height: box.height };
    camera.aspect = view.width / view.height;
    camera.updateProjectionMatrix();
    table.resize(view.width / view.height);
    applyQuality();
  }
  /** Lighter pictures while frames keep arriving late, better ones when there is room. */
  function watch(delta) {
    if (document.hidden || pacer.step(delta) === undefined) return;
    ({ level } = pacer);
    remembered.set(level);
    applyQuality();
  }

  /** A single canvas moves between the garden and the table, so textures stay on the GPU. */
  function setTable(open) {
    if (open === inTable) return;
    inTable = open;
    if (open) stage.prepend(canvas); else home.prepend(canvas);
    canvas.classList.toggle('at-table', open);
    labels.clear();
    resize();
  }

  function actor(map, key, animal, options, scale) {
    let pet = map.get(key);
    if (pet && pet.animal !== animal) { pet.dispose(); map.delete(key); pet = null; }
    if (!pet) {
      pet = new Pet(library, animal, options);
      pet.root.scale.setScalar(scale);
      scene.add(pet.root);
      map.set(key, pet);
    }
    return pet;
  }
  function sweep(map, alive) {
    for (const [key, pet] of map) if (!alive.has(key)) { pet.dispose(); map.delete(key); }
  }

  const gaze = new THREE.Vector3(), tilt = new THREE.Vector3(0, 1, 0), level3 = new THREE.Vector3(0, 1, 0);
  function follow(delta, focusOn, close, quick = 1) {
    if (eye.filming) { Object.assign(eye, { filming: false, ready: false, reach: undefined, tilt: 0 }); camera.fov = 30; camera.updateProjectionMatrix(); }
    const roomy = view.height > 520;
    const base = focusOn ? (roomy ? 15 : 11.2) : 20;
    const distance = close ? base * .7 : base;
    const x = focusOn ? focusOn.x : Math.sin(clock.value * .07) * 1.4, z = focusOn ? focusOn.z - .3 : -.4, y = focusOn?.y ?? 0;
    const jump = !eye.ready || still.matches || Math.hypot(x - eye.x, z - eye.z) > 9;
    const rise = jump ? 1 : 1 - Math.exp(-delta * 4.5 * quick);
    eye.y += (y - eye.y) * rise;
    const ease = jump ? 1 : 1 - Math.exp(-delta * 5.5 * quick);
    eye.x += (x - eye.x) * ease; eye.z += (z - eye.z) * ease;
    eye.distance += (distance - eye.distance) * (eye.ready ? 1 - Math.exp(-delta * 3) : 1);
    eye.ready = true; eye.aspect = camera.aspect;
    camera.position.set(eye.x, eye.y + .5 + Math.sin(pitch) * eye.distance, eye.z + Math.cos(pitch) * eye.distance);
    camera.lookAt(eye.x, eye.y + .5, eye.z);
    camera.updateMatrixWorld();
    shade();
  }

  /** A camera placed by an attraction: on the train, behind an archer, high on the wheel. */
  function film(delta, shot) {
    const ease = eye.filming ? 1 - Math.exp(-delta * (shot.quick ? 26 : 9)) : 1;
    eye.filming = true; eye.y = 0;
    camera.position.lerp(shot.eye, ease);
    gaze.lerp(shot.look, ease); tilt.lerp(shot.up ?? level3, ease).normalize();
    camera.up.copy(tilt); camera.lookAt(gaze); camera.up.set(0, 1, 0);
    Object.assign(scene.fog, shot.far ? { near: 48, far: 118 } : { near: 24, far: 46 });
    if (camera.fov !== shot.fov) { camera.fov = shot.fov; camera.updateProjectionMatrix(); }
    camera.updateMatrixWorld();
    const middle = shot.reach ? shot.eye : shot.look;
    Object.assign(eye, { x: middle.x, z: middle.z, reach: shot.reach, tilt: Math.atan2(gaze.x - camera.position.x, gaze.z - camera.position.z) + camera.position.y * .1 });
    if (!shot.reach) { eye.x = shot.eye.x; eye.z = shot.eye.z - 5; }
    shade();
  }
  function shade() {
    const snap = 22 / 1024, sx = Math.round(eye.x / snap) * snap, sz = Math.round(eye.z / snap) * snap, sy = Math.round(eye.y / snap) * snap;
    sun.target.position.set(sx, sy, sz);
    sun.position.set(sx - 6, sy + 13, sz + 6.5);
    sun.target.updateMatrixWorld();
  }

  function project(x, y, z) {
    point.set(x, y, z).project(camera);
    const left = (point.x + 1) / 2 * view.width, top = (1 - point.y) / 2 * view.height;
    return { x: left, y: top, seen: point.z < 1, inside: point.z < 1 && left > -140 && left < view.width + 140 && top > -20 && top < view.height + 90 };
  }

  function actFor(player, frame) {
    const { now } = frame;
    const gesture = player.gesture;
    if (gesture) return gesture;
    if (isDeep(player) && frame.works.has(player.id) && now - frame.works.get(player.id).started < 500) return { kind: 'dive', time: now, reach: true };
    const squat = now - frame.poops.get(player.id);
    if (squat < poopDuration) return { kind: 'squat', time: squat };
    const impact = frame.impacts.get(player.id);
    if (impact && now - impact.started < 1320) return { kind: impact.action === 'flower' ? 'smitten' : 'splat', time: now - impact.started };
    const work = frame.works.get(player.id);
    if (work && now - work.started < 900) return { kind: { water: 'pour', pet: 'wave', feed: 'toss' }[work.kind] ?? 'dig', time: now - work.started, heading: Math.atan2(work.x - player.x, work.y - player.y) };
    for (const shot of frame.projectiles) if (shot.id === player.id && now - shot.started < 460 && now >= shot.started) return { kind: 'toss', time: now - shot.started };
    if (player.fishing) return { kind: 'fish', time: now - player.fishingSince };
    if (player.seat) return { kind: 'sit', time: now };
    if (player.fun?.kind === 'coaster') return { kind: 'whee', time: now, quick: frame.fun?.state?.coaster.phase === 'run' && park.speed > 3.4 };
    if (player.fun?.kind === 'wheel') return { kind: 'whee', time: now };
    if (player.fun?.kind === 'karts') return { kind: 'whee', time: now, driving: true };
    if (player.fun?.kind === 'toss') return { kind: player.id === frame.identity && frame.fun?.pull === 1 ? 'aim' : 'free', time: now, heading: Math.PI };
    if (player.fun?.kind === 'archery') return { kind: 'aim', time: now, pull: player.id === frame.identity ? frame.fun?.pull : .5, heading: Math.PI };
    if (player.trip) return { kind: player.trip.kind === 'sled' ? 'sled' : 'hang', time: now };
    if (player.behind) return { kind: 'perch', time: now };
    if (player.ride === 'boat') return { kind: 'row', time: now, stroke: rides.get(player.id)?.stroke ?? 0 };
    if (player.ride && !inSea(player)) return { kind: 'ride', time: now, turn: (rides.get(player.id)?.spin ?? 0) * .45, quick: player.speed > .6 };
    if (isPeak(player)) {
      if (onWall(player) && surfaceAt(player) !== 'ledge') return { kind: 'climb', time: now, quick: player.speed > .04, tired: player.grip && gripLeft(player.grip, frame.time) < .3, heading: Math.PI };
      if (inPool(player)) return { kind: 'swim', time: now };
    }
    const mine = player.id === frame.identity && frame.hunt.aim;
    if (player.bow && (mine || !player.speed)) return { kind: 'aim', time: now, pull: mine ? 1 : .1, still: true, heading: mine ? Math.atan2(mine.x, mine.y) : undefined };
    if (isDeep(player)) return { kind: 'dive', time: now, quick: player.speed > .1, stung: player.stung > frame.time };
    if (inSea(player)) return { kind: 'swim', time: now, quick: player.speed > .1 };
    const said = frame.reactions.get(player.id);
    if (said?.expires > now && !player.speed) {
      if (said.value === '👋') return { kind: 'wave', time: now };
      if (said.value === '🎉') return { kind: 'cheer', time: 2400 - (said.expires - now) };
      return { mood: { '❤️': 'love', '😂': 'happy', '😯': 'wow' }[said.value] ?? 'happy' };
    }
    if (player.carrying) return { kind: '🪣🧺'.includes(player.carrying) ? 'haul' : 'carry', time: now };
    return {};
  }

  function equip(pet, act, player) {
    const want = act.kind === 'fish' ? 'rod' : act.kind === 'bonk' ? 'club' : act.kind === 'pour' ? 'can' : act.kind === 'aim' && player.fun?.kind !== 'toss' || player.bow ? 'bow' : act.kind === 'carry' || act.kind === 'haul' ? player.carrying : '';
    if (pet.gear === want) return;
    pet.gear = want;
    pet.hold(!want ? null : want === 'rod' ? grips.rod(items.rod.clone()) : want === 'club' ? grips.club(items.club.clone()) : want === 'can' ? grips.can(items.can.clone()) : want === 'bow' ? grips.bow(items.bow.clone()) :
      grips[act.kind](items.make(want)));
  }

  const lineMaterial = new THREE.LineBasicMaterial({ color: '#fdfdf0', transparent: true, opacity: .85 });
  const floatShape = new THREE.SphereGeometry(.075, 10, 8), floatPaint = new THREE.MeshLambertMaterial({ color: '#f0604f' });
  function fishingLine(pet, player, now) {
    let line = lines.get(player.id);
    if (!line) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(14 * 3), 3));
      line = { rope: new THREE.Line(g, lineMaterial), bob: new THREE.Mesh(floatShape, floatPaint) };
      line.rope.frustumCulled = false;
      scene.add(line.rope, line.bob);
      lines.set(player.id, line);
    }
    const cast = Math.min(1, Math.max(0, (now - player.fishingSince - 260) / 420));
    pet.root.updateWorldMatrix(false, true);
    const tip = pet.held.localToWorld(new THREE.Vector3(0, 1.24, 0));
    const spot = castSpot(player), bx = toX(spot.x), bz = toZ(spot.y);
    const nibble = Math.sin(now / 260) * .02 + (Math.sin(now / 900) > .8 ? Math.sin(now / 45) * .03 : 0);
    const end = new THREE.Vector3(tip.x + (bx - tip.x) * cast, tip.y + (.06 + nibble - tip.y) * cast + Math.sin(cast * Math.PI) * .5, tip.z + (bz - tip.z) * cast);
    const at = line.rope.geometry.attributes.position;
    for (let i = 0; i < 14; i++) {
      const t = i / 13;
      at.setXYZ(i, tip.x + (end.x - tip.x) * t, tip.y + (end.y - tip.y) * t - Math.sin(t * Math.PI) * .22 * cast, tip.z + (end.z - tip.z) * t);
    }
    at.needsUpdate = true;
    line.bob.position.copy(end);
  }

  /** The companion of a player walks along, except where there is no room for it. */
  function accompany(player, pet, delta, now, x, z, floor) {
    const id = player.outfit?.friend;
    let pal = pals.get(player.id);
    if (pal && pal.id !== id) { pal.dispose(); pals.delete(player.id); pal = undefined; }
    if (!Object.hasOwn(buddies, id ?? '')) return;
    if (!pal) { pal = new Buddy(id, petScale); scene.add(pal.root); pals.set(player.id, pal); }
    pal.root.visible = !player.behind && !player.ride && !player.seat;
    pal.follow(delta, now, x, z, pet.turn ?? pet.heading, floor);
    if (pal.root.visible) contact.add(pal.x, pal.z, .2, floor + .02);
  }

  /** Puts the bicycle under its rider and turns the wheels by the distance covered. */
  function pedal(pet, player, x, z) {
    let bike = rides.get(player.id);
    if (bike?.id !== player.ride) {
      bike?.dispose();
      bike = createBike(player.ride);
      bike.root.scale.setScalar(.92);
      scene.add(bike.root);
      rides.set(player.id, bike);
      bike.at = { x, z };
    }
    const far = Math.hypot(x - bike.at.x, z - bike.at.z), lean = Math.max(-.22, Math.min(.22, Math.sin(pet.heading - pet.turn) * .5));
    bike.at = { x, z };
    if (far < 3) bike.roll(far);
    bike.root.position.set(x, 0, z);
    bike.root.rotation.set(0, pet.turn, -lean, 'YXZ');
    pet.root.position.set(x - Math.sin(pet.turn) * saddles.driver.back, saddles.driver.up, z - Math.cos(pet.turn) * saddles.driver.back);
  }
  /** Floats the boat under its rower. The oars follow the distance covered. */
  function sail(pet, player, x, z, now) {
    let boat = rides.get(player.id);
    if (boat?.id !== 'boat') { boat?.dispose(); boat = createBoat(); scene.add(boat.root); rides.set(player.id, boat); boat.at = { x, z }; }
    const far = Math.hypot(x - boat.at.x, z - boat.at.z);
    boat.at = { x, z };
    if (far < 3) boat.roll(far);
    boat.turn = player.fishing ? boat.turn ?? pet.turn : pet.turn;
    boat.root.position.set(x, afloat + Math.sin(now / 700) * .03, z);
    boat.root.rotation.y = boat.turn;
    boat.row(now);
    pet.root.position.set(x + Math.sin(boat.turn) * boatSeats.driver.front, boatSeats.driver.up + Math.sin(now / 700) * .03, z + Math.cos(boat.turn) * boatSeats.driver.front);
    if (player.speed > .4 && (boat.wake ?? 0) < now) { boat.wake = now + 150; effects.burst(x - Math.sin(boat.turn) * 1.3, .05, z - Math.cos(boat.turn) * 1.3, ['#ffffff', '#c8f0ff'], 2); }
  }
  function perch(player) {
    const pet = actors.get(player.id), lead = actors.get(player.behind), entry = drawn.find(item => item.player === player);
    if (!lead) return;
    const boat = rides.get(player.behind);
    if (boat?.id === 'boat') {
      pet.heading = pet.turn = boat.turn + Math.PI;
      pet.root.position.set(boat.at.x + Math.sin(boat.turn) * boatSeats.passenger.front, boatSeats.passenger.up, boat.at.z + Math.cos(boat.turn) * boatSeats.passenger.front);
      Object.assign(entry, { x: pet.root.position.x, z: pet.root.position.z, height: 0 });
      return;
    }
    const { x, z } = boat?.at ?? { x: entry.x, z: entry.z };
    pet.heading = pet.turn = lead.turn;
    pet.root.position.set(x - Math.sin(lead.turn) * saddles.passenger.back, saddles.passenger.up, z - Math.cos(lead.turn) * saddles.passenger.back);
    Object.assign(entry, { x: pet.root.position.x, z: pet.root.position.z, height: saddles.passenger.up });
  }

  /** Shows the part of the world the player is in and nothing else. */
  function enter(own) {
    const next = own ? zoneOf(own) : 'land';
    if (next !== zone) {
      zone = next;
      land.visible = zone === 'land';
      deep?.leave();
      if (zone === 'deep') deepWorld();
      if (deep) deep.group.visible = zone === 'deep';
      if (zone === 'peak') peakWorld();
      if (peak) peak.group.visible = zone === 'peak';
      const { x, h, z } = own ? stand(own) : { x: 0, h: 0, z: 0 };
      Object.assign(eye, { ready: false, x, y: h, z: z - .3 });
      if (zone === 'peak') peak.shine(h);
      labels.clear();
      contact.tint({ deep: '#22384a', peak: '#5a6a8c' }[zone] ?? '#ffffff');
    }
    const { sky } = sun.userData, light = zone === 'deep' ? deep.mood : zone === 'peak' ? peak.mood : daylight;
    sky.color.set(light.sky); sky.groundColor.set(light.ground); sky.intensity = light.glow;
    sun.color.set(light.sun); sun.intensity = light.light;
    if (zone !== 'land') { scene.fog.color.copy(light.air); scene.background.copy(light.air); Object.assign(scene.fog, { near: light.near, far: light.far }); }
    // A glider sees the land from higher up.
    else if (!eye.filming) Object.assign(scene.fog, { near: 24 + eye.y * 1.4, far: 46 + eye.y * 1.6 });
  }
  /** How high a diver swims above the sand. */
  const hover = .85;
  /** Air bubbles below and, for friends in a boat, on the water right above. */
  function bubbles(player, pet, x, z, height, near, now) {
    if ((pet.breathAt ?? 0) > now || still.matches) return;
    if (near && zone === 'deep') { pet.breathAt = now + (player.speed > .1 ? 420 : 900) + Math.random() * 300; deep.breathe(x + Math.sin(pet.turn ?? 0) * .4, height + .95, z + Math.cos(pet.turn ?? 0) * .4, 2); return; }
    const spot = above(player), sx = toX(spot.x), sz = toZ(spot.y);
    if (zone !== 'land' || Math.abs(sx - eye.x) > sight.wide || Math.abs(sz - eye.z) > sight.deep) return;
    pet.breathAt = now + 380;
    effects.burst(sx + (Math.random() - .5) * .5, .04, sz + (Math.random() - .5) * .4, ['#ffffff', '#d8f6ff'], 3);
  }

  /** Where a player is drawn: on a chair, on the ground, on the way down a slope or in the air. */
  function whereabouts(player, pet, seat, { now, time, delta }) {
    if (seat) return { x: toX(seat.x), z: toZ(seat.y), h: 0 };
    if (player.trip) {
      const at = rideAt(player.trip, time), spot = stand(at), soon = rideAt(player.trip, time + 90), next = stand(soon), sled = player.trip.kind === 'sled';
      return { ...spot, h: (at.free ? 0 : spot.h) + at.high, ride: { sled, dx: next.x - spot.x, dz: next.z - spot.z, dy: sled ? next.h - spot.h : soon.high - at.high, vx: at.vx, vy: at.vy } };
    }
    const spot = stand(player);
    if (zone !== 'peak') { pet.ground = undefined; return spot; }
    const fall = falls.get(player.id), t = fall && (now - fall.started) / 460;
    if (fall && t >= 1) { falls.delete(player.id); effects.burst(spot.x, spot.h + .1, spot.z, ['#ffffff', '#e6edf7', '#d8d2cc'], 9); }
    else if (fall) { const k = t * t; pet.ground = undefined; return { x: spot.x, h: fall.from.h + (spot.h - fall.from.h) * k, z: fall.from.z + (spot.z - fall.from.z) * k + Math.sin(t * Math.PI) * .7 }; }
    // Steps up to a trail or a ledge are taken softly.
    const last = pet.ground, ease = !last || Math.abs(last.h - spot.h) > 3 ? 1 : 1 - Math.exp(-delta * 15);
    pet.ground = { h: ease === 1 ? spot.h : last.h + (spot.h - last.h) * ease, z: ease === 1 ? spot.z : last.z + (spot.z - last.z) * ease };
    return { x: spot.x, ...pet.ground };
  }
  const bent = new THREE.Euler(0, 0, 0, 'YXZ');
  /** Belly to the rock. */
  function cling(player, pet, x, h, z) {
    const { up, back } = slopes.find(({ from, to }) => player.y <= from && player.y >= to), lean = Math.atan2(back, up);
    pet.root.position.set(x, h - .1 + Math.sin(lean) * .34, z + Math.cos(lean) * .34);
    pet.root.quaternion.setFromEuler(bent.set(-lean, 0, 0));
  }
  const ballHalf = .24, axle = new THREE.Vector3();
  /** One child at play. */
  function nurse(child, delta, now) {
    const pet = actor(kids, child.id, child.animal, { lite: true, tiny: true }, childScale), { x, z, h } = stand(child), wet = child.act === 'swim' || zone === 'land' && inSea(child), deepDown = zone === 'deep';
    const act = child.act ? { kind: child.act, time: ['pour', 'dig'].includes(child.act) ? child.since % 1500 : child.since } : wet || deepDown ? { kind: deepDown ? 'dive' : 'swim', time: now, quick: child.speed > .1 } : {};
    if (child.speed > .02 || child.act === 'tumble') pet.heading = Math.atan2(child.vx, child.vy);
    else if (child.look) pet.heading = Math.atan2(child.look.x - child.x, child.look.y - child.y);
    else if (['wave', 'cheer', 'dizzy'].includes(child.act)) pet.heading *= .9;
    const gear = { pour: 'can', fish: 'rod' }[child.act] ?? '';
    if (pet.gear !== gear) { pet.gear = gear; pet.hold(gear ? grips[gear](items[gear].clone()) : null); }
    if (!child.away || deepDown) pet.dress(child.haunt.wear);
    const height = h + child.high + (wet && !child.high ? -.22 : deepDown ? hover * .8 + Math.sin(now / 560 + x) * .08 : 0);
    pet.root.visible = true;
    pet.root.position.set(x, height, z);
    pet.root.quaternion.identity();
    pet.update(delta, now, { ...act, speed: wet || deepDown ? 0 : child.speed, mood: child.mood ?? (child.speed ? 'happy' : undefined) });
    if (child.act === 'tumble') {
      // Rolls over its middle, not over its feet.
      const yaw = Math.atan2(child.vx, child.vy), roll = child.roll;
      pet.turn = pet.heading;
      pet.root.rotation.set(0, 0, 0);
      pet.root.quaternion.setFromAxisAngle(axle.set(Math.cos(yaw), 0, -Math.sin(yaw)), roll);
      pet.root.position.set(x - Math.sin(yaw) * Math.sin(roll) * ballHalf, height + ballHalf - Math.cos(roll) * ballHalf, z - Math.cos(yaw) * Math.sin(roll) * ballHalf);
    }
    const beat = (pet.beatAt ?? 0) < now;
    if (child.play === 'hug' && child.since > 500 && child.since < 2300 && beat) { pet.beatAt = now + (child.since > 1150 && child.since < 1550 ? 60 : 260); effects.hearts(x, height + .75, z); }
    if (child.play === 'spank') for (const hit of plays.spank.hits) if (child.since > hit && child.since < hit + 200 && pet.hitAt !== hit) { pet.hitAt = hit; effects.burst(x, height + .3, z, ['#ffe27a', '#fff6d5', '#ff9d7a'], 7); }
    if (child.play !== 'spank') pet.hitAt = undefined;
    if (child.act === 'tumble' && beat) { pet.beatAt = now + 90; effects.dust(x, z, h); }
    if (child.act === 'dizzy' && beat) { pet.beatAt = now + 230; effects.burst(x + Math.sin(now / 160) * .2, height + .72, z + Math.cos(now / 160) * .2, ['#ffe27a', '#ffffff'], 1); }
    if (child.act === 'dig' && beat && !deepDown) { pet.beatAt = now + 420; effects.dust(x, z + .15, h); }
    if (!wet) contact.add(x, z, .28 / (1 + child.high * .6), h + (zone === 'peak' ? .07 : .02));
    offspring.push({ child, x, z, height });
  }
  /** Sled or glider with its rider. */
  function steer(player, pet, { sled, dx, dy, dz, vx, vy }, near) {
    let craft = crafts.get(player.id);
    if (craft && craft.id !== player.trip.kind) { craft.dispose(); craft = undefined; }
    if (!craft) { craft = createCraft(player.trip.kind); scene.add(craft.root); crafts.set(player.id, craft); craft.turn = Math.atan2(vx, vy); }
    const aim = sled ? Math.atan2(dx, dz) : Math.atan2(vx * .6, vy), gap = Math.atan2(Math.sin(aim - craft.turn), Math.cos(aim - craft.turn));
    craft.turn += gap * .18;
    craft.root.visible = near;
    craft.root.position.copy(pet.root.position);
    if (sled) craft.root.position.y += .1;
    craft.root.quaternion.setFromEuler(bent.set(sled ? -Math.atan2(dy, Math.hypot(dx, dz)) : .08, craft.turn, sled ? -gap * .5 : -vx * .32));
    pet.heading = pet.turn = 0;
    pet.root.quaternion.copy(craft.root.quaternion);
    if (sled) pet.root.position.y += .42;
    if (sled && near && (craft.snowAt ?? 0) < clock.value) { craft.snowAt = clock.value + .06; effects.burst(craft.root.position.x, craft.root.position.y + .1, craft.root.position.z, ['#ffffff', '#e4f1ff'], 2); }
  }
  const signs = [['stall', { x: stall.x, y: stall.y - 80 }, 2.9, '🥾 Giày và dây leo'], ['exit', { x: exit.x + 165, y: exit.y + 10 }, 1.5, '🏡 Lối về vườn'], ['flag', { x: flag.x, y: flag.y - 46 }, 3.9, '🚩 Cột cờ'], ['scope', { x: scope.x, y: scope.y - 40 }, 2, '🔭 Ống nhòm'], ['sledge', sledge, 2.4, '🛷 Máng trượt'], ['launch', launch, 2.7, '🪂 Dù lượn']];

  function garden(frame) {
    const { now, delta, players, identity } = frame;
    const span = eye.reach ?? 0, close = (x, z, room = 0) => Math.abs(x - eye.x) < Math.max(span, sight.wide) + room && z > eye.z - Math.max(span, sight.deep) - room && z < eye.z + Math.max(span, sight.near) + room;
    sight = reachOf(eye, zone === 'land' ? eye.y : 0);
    // Seen with the camera of the last frame, so the box is a little larger than the village.
    lens.setFromProjectionMatrix(looking.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    enter(players.find(player => player.id === identity));
    const dry = zone === 'land';
    scenery.group.visible = !eye.ready || lens.intersectsBox(village);
    if (dry) {
      if (scenery.group.visible) scenery.update(now, frame.garden);
      park.update(now, eye, frame.fun, frame.time);
    }
    contact.begin();
    const alive = new Set(), fishing = new Set(), rolling = new Set();
    drawn = [];
    // In a crowd only the nearest two friends keep every detail.
    const own = players.find(player => player.id === identity) ?? { x: fromX(eye.x), y: fromZ(eye.z) }, away = player => Math.hypot(player.x - own.x, player.y - own.y);
    const fine = new Set([own, ...players.filter(player => player !== own).sort((a, b) => away(a) - away(b)).slice(0, 2)]);
    for (const player of players) {
      alive.add(player.id);
      const pet = actor(actors, player.id, player.animal, { lite: modest && player.id !== identity }, petScale);
      pet.simplify(quality[level].simple > (player.id === identity ? 1 : 0) || modest && player.id !== identity || !fine.has(player));
      const seat = player.seat && stool(tables[player.seat.kind], player.seat.index, tables[player.seat.kind].capacity);
      const { x, z, h, ride: trip } = whereabouts(player, pet, seat, frame);
      const act = actFor(player, frame), swims = act.kind === 'swim', dives = isDeep(player);
      const height = h + (seat ? .24 : swims ? zone === 'peak' ? -.3 : -.5 : dives ? hover + Math.sin(now / 620 + x) * .07 : 0);
      if (player.fishing) { const spot = castSpot(player); pet.heading = Math.atan2(spot.x - player.x, spot.y - player.y); }
      else if (seat) pet.heading = seat.heading;
      else if (act.heading !== undefined) pet.heading = act.heading;
      else if (player.fun?.kind === 'race' && !player.fun.free) pet.heading = Math.PI / 2;
      else if (player.speed > .02) pet.heading = Math.atan2(player.vx, player.vy);
      else if (act.kind === 'wave' || act.mood) pet.heading *= .9;
      const near = player.id === identity || close(x, z, 2);
      if (dives) bubbles(player, pet, x, z, height, near, now);
      equip(pet, act, player);
      pet.dress(player.outfit);
      pet.fade(player.online);
      const ride = park.seat(player);
      pet.root.position.set(x, height, z);
      if (trip) { steer(player, pet, trip, near); rolling.add(player.id); drawn.push({ player, x, z, height: height + (trip.sled ? .3 : 0) }); if (near) { pet.root.visible = true; pet.update(delta, now, { ...act, speed: 0 }); if (trip.sled) contact.add(x, z, .6, h + .12); } else pet.root.visible = false; const pal = pals.get(player.id); if (pal) pal.root.visible = false; continue; }
      if (ride) { pet.root.position.copy(ride.position); park.orient(pet.root, ride.rails); pet.heading = pet.turn = 0; } else if (act.kind === 'climb') cling(player, pet, x, h, z); else pet.root.quaternion.identity();
      pet.root.visible = near && !(ride && player.id === identity && frame.fun?.seatView);
      if (!near) pet.turn = pet.heading;
      else pet.update(delta, now, { ...act, speed: seat || ['fish', 'row', 'ride', 'perch', 'swim', 'dive', 'whee', 'aim', 'climb'].includes(act.kind) ? 0 : player.speed });
      if (act.kind === 'ride') { rolling.add(player.id); pedal(pet, player, x, z); }
      if (player.ride === 'boat') { rolling.add(player.id); sail(pet, player, x, z, now); }
      if (rolling.has(player.id)) rides.get(player.id).root.visible = near;
      if (!near || ride) { const pal = pals.get(player.id); if (pal) pal.root.visible = false; }
      if (!near) { drawn.push({ player, x, z, height }); continue; }
      if (ride) { drawn.push({ player, x: ride.position.x, z: ride.position.z, height: ride.position.y, hits: ride.hits }); continue; }
      if (act.kind === 'climb') { drawn.push({ player, x, z: z + .3, height }); const pal = pals.get(player.id); if (pal) pal.root.visible = false; continue; }
      if (!swims && !inSea(player)) contact.add(x, z, act.kind === 'ride' ? .7 : dives ? .4 : .46 - pet.lift * .2, h + (dives ? .05 : zone === 'peak' ? .07 : .02));
      else if (swims && player.speed > .1 && (pet.dustAt ?? 0) < now) { pet.dustAt = now + 170; effects.burst(x, h + .1, z, ['#ffffff', '#c8f0ff'], 3); }
      if (player.fishing) { fishing.add(player.id); fishingLine(pet, player, now); }
      if (!swims && !dives && !player.behind && player.ride !== 'boat' && player.speed > .5 && (pet.dustAt ?? 0) < now) { pet.dustAt = now + 190; effects.dust(x, z, h); }
      accompany(player, pet, delta, now, x, z, h + (swims ? -.3 : dives ? hover * .75 : 0));
      drawn.push({ player, x, z, height: act.kind === 'ride' ? saddles.driver.up : height });
    }
    for (const { player } of drawn) if (player.behind) perch(player);
    for (const [id, bike] of rides) if (!rolling.has(id)) { bike.dispose(); rides.delete(id); }
    for (const [id, line] of lines) if (!fishing.has(id)) { line.rope.removeFromParent(); line.rope.geometry.dispose(); line.bob.removeFromParent(); lines.delete(id); }
    for (const [kind, seats] of Object.entries(frame.bots)) for (const { id, index } of seats) {
      const key = kind + id, spot = stool(tables[kind], index, tables[kind].capacity);
      alive.add(key);
      const pet = actor(actors, key, botAnimals[Number(id.split('-').at(-1))], { lite: true }, petScale);
      pet.heading = spot.heading;
      pet.root.position.set(toX(spot.x), .24, toZ(spot.y));
      if (!(pet.root.visible = close(toX(spot.x), toZ(spot.y), 2))) continue;
      pet.update(delta, now, { kind: 'sit', time: now });
      contact.add(toX(spot.x), toZ(spot.y), .4);
    }
    // Machines at the wheel of bumper cars.
    if (dry) for (const car of park.cars) if (car.bot && close(toX(car.x), toZ(car.y), 3)) {
      alive.add(car.id);
      const pet = actor(actors, car.id, car.animal, { lite: true }, petScale), ride = park.seat({ id: car.id, fun: { kind: 'karts' } });
      pet.root.position.copy(ride.position); park.orient(pet.root, ride.rails); pet.heading = pet.turn = 0;
      pet.update(delta, now, { kind: 'whee', time: now, driving: true });
      drawn.push({ player: { id: car.id, name: car.name, bot: true }, x: ride.position.x, z: ride.position.z, height: ride.position.y, hits: car.hits });
    }
    sweep(actors, alive); sweep(pals, alive); sweep(crafts, new Set(players.flatMap(({ id, trip }) => trip ? [id] : [])));
    const small = new Set();
    offspring = [];
    // The closest few. The more friends in the picture, the fewer children.
    const crowd = players.filter(player => close(toX(player.x), stand(player).z, 2)).length, room = Math.max(3, 9 - crowd);
    const nearby = frame.children.filter(child => zoneOf(child) === zone && close(toX(child.x), stand(child).z, 2)).sort((a, b) => away(a) - away(b)).slice(0, room);
    for (const child of nearby) {
      small.add(child.id);
      nurse(child, delta, now);
    }
    sweep(kids, small);
    vendor.root.visible = dry && close(vendor.root.position.x, vendor.root.position.z, 2);
    if (vendor.root.visible) vendor.update(delta, now, frame.marketThrowing ? { kind: 'toss', time: now % 520, mood: 'dizzy' } : {});

    for (const pile of frame.garden.piles) if (!piles.has(pile.id)) {
      const mesh = items.make('poop');
      mesh.position.set(toX(pile.x), 0, toZ(pile.y)); mesh.castShadow = true;
      scene.add(mesh); piles.set(pile.id, { mesh, born: now });
    }
    for (const [id, pile] of piles) {
      if (!frame.garden.piles.some(entry => entry.id === id)) { pile.mesh.removeFromParent(); piles.delete(id); continue; }
      const age = (now - pile.born) / 420;
      pile.mesh.scale.setScalar(1.15 * (age < 1 ? Math.max(.01, 1 + Math.sin(age * 9) * .25 * (1 - age)) * Math.min(1, age * 3) : 1));
    }
    fly(frame);
    if (frame.garden.houseActive && Math.random() < delta * 7) effects.hearts(toX(loveHouse.x), 2.1, toZ(loveHouse.y) + .7);
    for (const gesture of frame.gestures) {
      if (gesture.action === 'hug' && Math.random() < delta * 8) { const { x, h, z } = stand(gesture.pose.center); effects.hearts(x, h + 1.25, z); }
      if (gesture.action === 'bonk' && gesture.pose.hit && clubs + 200 < now) { clubs = now; const { x, h, z } = stand(gesture.pose.target); effects.burst(x, h + 1.2, z, ['#ffe27a', '#fff6d5', '#ffb24d'], 7); }
    }
    if (dry && !still.matches && Math.abs(eye.x) < 13 && Math.abs(eye.z) < 9 && Math.random() < delta * 5) effects.petal(eye.x + (Math.random() - .3) * 14, 5, eye.z + (Math.random() - .6) * 9);
    const self = players.find(player => player.id === identity);
    finds.update(now, frame.time, eye, frame.farm.taken);
    if (zone === 'deep') deep.update(delta, now, frame.time, eye, camera, sight, still.matches);
    if (zone === 'peak') peak.update(delta, now, frame.time, eye, frame.peak, still.matches, contact, effects);
    if (!dry) { contact.end(); return; }
    hunting.update(delta, now, frame.time, eye, frame.hunt, self);
    creatures.update(delta, now, frame.time, eye, self, contact, frame.hunt, (id, time) => {
      if (!hunting.returned(id, time)) return false;
      const beast = creatures.list.find(entry => entry.id === id);
      hunting.puff(toX(beast.x), toZ(beast.y));
      return true;
    });
    farmland.update(now, frame.time, eye, frame.farm, new Map(players.map(player => [player.id, player.name])), identity);
    beach.update(now, eye, frame.beach, contact);
    wilds.update(delta, now, eye, still.matches, camera, sight);
    scene.fog.color.copy(wilds.air); scene.background.copy(wilds.air);
    contact.end();
  }

  function fly(frame) {
    const { now, projectiles, players } = frame;
    const live = new Set();
    for (const shot of projectiles) {
      const progress = (now - shot.started) / 480;
      if (progress < 0 || progress >= 1) continue;
      live.add(shot);
      let mesh = shots.get(shot);
      if (!mesh) {
        mesh = items.make(shot.icon ?? gardenActions[shot.action].icon);
        mesh.scale.setScalar(1.3); mesh.castShadow = true;
        scene.add(mesh); shots.set(shot, mesh);
      }
      const target = players.find(player => player.id === shot.target) ?? shot.to;
      const from = stand(shot.from), to = stand(target);
      mesh.position.set(from.x + (to.x - from.x) * progress, from.h + (to.h - from.h) * progress + .75 + Math.sin(progress * Math.PI) * 1.35, from.z + (to.z - from.z) * progress);
      mesh.rotation.set(progress * 9, progress * 6, 0);
    }
    for (const [shot, mesh] of shots) if (!live.has(shot)) {
      mesh.removeFromParent(); shots.delete(shot);
      const target = drawn.find(entry => entry.player.id === shot.target);
      if (!target || now - shot.started > 900) continue;
      if (shot.action === 'flower') effects.hearts(target.x, target.height + 1.1, target.z, 6);
      else effects.burst(target.x, target.height + .9, target.z, shot.action === 'poop' ? ['#8a5a3a', '#a97650', '#6f452c'] : ['#ffe27a', '#fff6d5', '#8fc3ee']);
    }
  }

  const mark3d = (key, spot, text) => { if (spot.inside) labels.place(key, spot, text); };
  function overlays(frame) {
    labels.begin();
    const { now, identity } = frame;
    for (const { player, x, z, height, hits } of drawn) {
      const spot = project(x, height + 1.52, z);
      if (!spot.seen) continue;
      const bubble = frame.speech.get(player.id), talking = bubble?.expires > now;
      if (talking) labels.speech(player.id, spot, bubble.value, player.id === identity, view.width);
      if (!spot.inside) continue;
      if (hits !== undefined) labels.place('hits' + player.id, project(x, height + 1.95, z), '💥 ' + hits);
      labels.name(player, spot, player.id === identity);
      const impact = frame.impacts.get(player.id);
      const reaction = frame.reactions.get(player.id);
      const mark = impact && now - impact.started < 1320 ? gardenActions[impact.action].impact : reaction?.expires > now ? reaction.value : '';
      if (mark) labels.mark(player.id, spot, mark, talking);
    }
    if (identity) {
      const self = drawn.find(({ player }) => player.id === identity);
      if (self) for (const { child, x, z, height } of offspring) if (Math.hypot(x - self.x, z - self.z) < (child.play ? 9 : 4.6)) mark3d('kid' + child.id, project(x, height + 1.02, z), child.text);
      if (zone === 'land') for (const [kind, entry] of Object.entries(tables)) mark3d(kind, project(toX(entry.x), 1.62, toZ(entry.y)), entry.label);
      const own = drawn.find(({ player }) => player.id === identity)?.player;
      if (own && zone === 'land') for (const beast of creatures.list) if (beast.root.visible && Math.hypot(beast.x - own.x, beast.y - own.y) < (own.bow ? 420 : 190)) mark3d(beast.id, project(toX(beast.x), beasts[beast.kind].tall + .3, toZ(beast.y)), beasts[beast.kind].label + (frame.hunt.left(beast) && ' ' + frame.hunt.left(beast)));
      if (zone === 'deep' && own) {
        for (const beast of deep.beasts) if (Math.hypot(beast.x - own.x, beast.y - own.y) < beast.reach + 60) mark3d(beast.id, project(toX(beast.x), beast.high + (beast.id === 'whale' ? 2.4 : 1), toZ(beast.y)), beast.label);
        if (Math.hypot(chest.x - own.x, chest.y - own.y) < 420) mark3d('chest', project(toX(chest.x), 1.35, toZ(chest.y)), '🎁 Rương kho báu');
      }
      if (zone === 'peak' && own) {
        for (const beast of peak.beasts) if (Math.hypot(beast.x - own.x, beast.y - own.y) < 230) mark3d(beast.id, project(beast.spot.x, beast.spot.y + beast.tall, beast.spot.z), beast.icon + ' ' + beast.label);
        for (const [id, spot, tall, text] of signs) if (Math.hypot(spot.x - own.x, spot.y - own.y) < 330) { const { x, h, z } = stand(spot); mark3d(id, project(x, h + tall, z), text); }
      }
      if (zone === 'land' && own && Math.hypot(gate.x - own.x, gate.y - own.y) < 500) mark3d('gate', project(toX(gate.x), 3.75, toZ(gate.y)), '🏔️ Cổng núi');
      if (zone === 'land' && beach.rally) mark3d('ball', project(beach.rally.x, beach.rally.y, beach.rally.z), beach.rally.text);
      mark3d('house', project(toX(loveHouse.x), 3.35, toZ(loveHouse.y)), 'Nhà tình yêu');
    }
    labels.end();
  }

  function render(frame) {
    if (lost) return;
    const started = performance.now();
    renderer.info.reset();
    renderer.shadowMap.autoUpdate = true;
    clock.value = still.matches ? 0 : frame.now / 1000;
    watch(frame.rawDelta);
    portraits.paint(renderer, view, frame);
    if (inTable) {
      table.render(renderer, frame);
      return;
    }
    const own = frame.players.find(player => player.id === frame.identity);
    const visitor = frame.garden.visitors.includes(frame.identity);
    garden(frame);
    const seen = own && drawn.find(({ player }) => player.id === own.id), target = own ? zone === 'peak' || own.trip ? { x: seen?.x ?? toX(own.x), y: Math.max(0, seen?.height ?? 0), z: seen?.z ?? stand(own).z } : { x: toX(own.x), y: 0, z: toZ(own.y) } : visitor ? { x: toX(loveHouse.x), z: toZ(loveHouse.doorY) } : null;
    const shot = park.shot(own, frame.fun?.seatView, camera.aspect, frame.now);
    if (shot) film(frame.delta, shot);
    else follow(frame.delta, target, visitor || Boolean(own?.gesture && own.gesture.kind), own?.trip ? 3 : 1);
    if (own && !shot) {
      point.set(target.x, target.y + .7, target.z).applyMatrix4(camera.matrixWorldInverse);
      focus.point.value.set(point.x / -point.z, point.y / -point.z, -point.z, .15);
    } else focus.point.value.w = 0;
    effects.update(frame.delta);
    overlays(frame);
    renderer.setClearAlpha(1);
    // Shadows of small animals look the same at half the rate and cost almost as much as the picture.
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = !(count++ % quality[level].every);
    renderer.render(scene, camera);
    api.stats = { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, level, cpu: performance.now() - started };
  }

  const api = {
    stats: null, scene, library, resize, render, setTable, table,
    preview: portraits.set,
    /** What is under a point of the garden canvas. */
    pick(viewX, viewY, identity) {
      const list = drawn.filter(({ player }) => player.id !== identity && player.online).sort((a, b) => b.z - a.z);
      for (const { player, x, z, height } of list) {
        const top = project(x, height + 1.5, z), foot = project(x, height, z), wide = (foot.y - top.y) * .38 + 6;
        if (Math.abs(viewX - foot.x) < wide && viewY > top.y - 4 && viewY < foot.y + 10) return { player };
      }
      const roof = project(toX(loveHouse.x), 3, toZ(loveHouse.y)), door = project(toX(loveHouse.x), 0, toZ(loveHouse.doorY));
      if (Math.abs(viewX - door.x) < (door.y - roof.y) * .42 && viewY > roof.y && viewY < door.y + 12) return { house: true };
      for (const beast of creatures.list) {
        if (!beast.root.visible) continue;
        const tall = beasts[beast.kind].tall, top = project(toX(beast.x), tall, toZ(beast.y)), foot = project(toX(beast.x), 0, toZ(beast.y));
        if (Math.abs(viewX - foot.x) < (foot.y - top.y) * .42 + 10 && viewY > top.y - 6 && viewY < foot.y + 12) return { beast: beast.id };
      }
      ray.setFromCamera(new THREE.Vector2(viewX / view.width * 2 - 1, 1 - viewY / view.height * 2), camera);
      if (zone === 'peak') { const { origin, direction } = ray.ray, hit = unfold(origin, direction); return hit ? { ground: { x: fromX(origin.x + direction.x * hit.t), y: hit.y } } : {}; }
      return ray.ray.intersectPlane(floor, point) ? { ground: { x: fromX(point.x), y: fromZ(point.z) } } : {};
    },
    /** Fields changed: draw them again at the next frame. */
    soil() { farmland.refresh(); },
    /** Splashes, dust and hearts for something that happened in the garden. */
    work({ kind, x, y, crop }) {
      const { x: px, h, z: pz } = stand({ x, y });
      farmland.refresh();
      if (kind === 'water') for (let i = 0; i < 3; i++) setTimeout(() => effects.burst(px, .7, pz, ['#8fd8f5', '#c8f0ff', '#6fc0ea'], 8), 180 + i * 170);
      else if (kind === 'harvest') { effects.burst(px, .5, pz, ['#ffe27a', '#fff6d5', '#a9dc6a'], 12); effects.confetti(px, .8, pz, 8); }
      else if (kind === 'worm') effects.burst(px, .4, pz, ['#a8d86a', '#86c24a'], 6);
      else if (kind === 'pick') effects.burst(px, h + .4, pz, ['#fff6d5', '#ffe27a', '#ffffff'], 9);
      else if (kind === 'sand') effects.burst(px, .3, pz, ['#f3dfae', '#e6c98c', '#fff3d0'], 9);
      else effects.burst(px, .25, pz, ['#a97650', '#8a5a3a', '#c79a6c'], 8);
    },
    /** Something happened under water. */
    sea({ act, animal }, now) {
      if (!deep || zone !== 'deep') return;
      if (act === 'chest') { deep.open(now); effects.confetti(toX(chest.x), 1.2, toZ(chest.y), 24); }
      const at = act === 'pet' && deep.cheer(animal);
      if (at) effects.hearts(at.x, at.y + .8, at.z, 7);
    },
    /** Something happened on the mountain. */
    peak({ act, animal, id, from }, now) {
      if (act === 'slip') falls.set(id, { from: stand(from), started: now });
      if (!peak || zone !== 'peak') return;
      if (act === 'flag') { const { x, h, z } = stand(flag); effects.confetti(x, h + 1.4, z, 26); }
      const at = act === 'pet' && peak.cheer(animal);
      if (at) effects.hearts(at.x, at.y + 1.2, at.z, 7);
    },
    cheerBeast(id, now) {
      const beast = creatures.cheer(id, now);
      if (beast) effects.hearts(toX(beast.x), beasts[beast.kind].tall * .85, toZ(beast.y), 7);
    },
    /** Screen position of an actor, for menus. */
    /** Screen position of the sight of an archer. */
    sight(fun, aim) { const { x, y, z } = park.aimPoint(fun, aim); return project(x, y, z); },
    locate(id) {
      const entry = drawn.find(({ player }) => player.id === id);
      return entry && project(entry.x, entry.height + .8, entry.z);
    },
    clear() {
      for (const map of [actors, kids, pals]) sweep(map, new Set());
      for (const bike of rides.values()) bike.dispose();
      rides.clear();
      for (const { mesh } of piles.values()) mesh.removeFromParent();
      piles.clear(); sweep(crafts, new Set()); falls.clear(); effects.clear(); labels.clear(); eye.ready = false;
    },
  };
  /**
   * Compiles every shader and hands every shape to the graphics card before the game starts.
   * Otherwise the picture freezes for a moment whenever something comes into view for the first time.
   */
  async function warmUp() {
    const changed = [], empty = [];
    scene.traverse(node => {
      if (node.isLight || node === scene || !node.isObject3D) return;
      changed.push([node, node.visible, node.frustumCulled]);
      node.visible = true; node.frustumCulled = false;
      if (node.isInstancedMesh && !node.count) { empty.push(node); node.count = 1; }
    });
    camera.position.set(0, 14, 14); camera.lookAt(0, 0, 0); camera.updateMatrixWorld();
    await Promise.race([renderer.compileAsync(scene, camera), new Promise(resolve => { setTimeout(resolve, 4000); })]);
    // One picture of a single pixel is enough.
    renderer.setViewport(0, 0, 1, 1);
    renderer.render(scene, camera);
    renderer.setViewport(0, 0, view.width, view.height);
    for (const [node, visible, culled] of changed) { node.visible = visible; node.frustumCulled = culled; }
    for (const mesh of empty) mesh.count = 0;
  }
  /** Clothes have shaders of their own. They are made ready one by one while the game already runs. */
  function prepareClothes() {
    const waiting = Object.entries(wardrobe).filter(([, { slot }]) => slot === 'top' || slot === 'pants');
    // One sewn piece: its shader serves every other one.
    waiting.push(['party', wardrobe.party]);
    const model = new Pet(library, 'corgi', { lite: true });
    const next = () => {
      const [id, { slot }] = waiting.pop();
      model.dress({ [slot]: id });
      if (!lost) renderer.compileAsync(model.root, camera, scene);
      if (waiting.length) setTimeout(next, 250); else model.dispose();
    };
    setTimeout(next, 1500);
  }
  home = canvas.parentElement;
  resize();
  await warmUp();
  prepareClothes();
  // The sea floor is made ready while the player still looks around on land.
  setTimeout(() => { if (lost) return; const { group } = deepWorld(), shown = group.visible; group.visible = true; renderer.compileAsync(group, camera, scene); group.visible = shown;
    setTimeout(() => { if (lost) return; const { group: hill } = peakWorld(), visible = hill.visible; hill.visible = true; renderer.compileAsync(hill, camera, scene); hill.visible = visible; }, 5000); }, modest ? 14000 : 9000);
  return api;
}

/** How far the ground around the camera target is in the picture. */
const reachOf = ({ distance: far, aspect = 1.6 }, high = 0, distance = far + high * 1.5) => ({ wide: distance * .42 * Math.max(1, aspect) + 4.2, deep: distance * .72 + 3.5, near: distance * .3 + 5 });

/** Soft discs that keep feet on the ground even when real shadows are off. */
function contactShadows(scene, count) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d'), glow = ctx.createRadialGradient(32, 32, 4, 32, 32, 32);
  glow.addColorStop(0, 'rgba(40,70,45,.5)'); glow.addColorStop(.55, 'rgba(40,70,45,.3)'); glow.addColorStop(1, 'rgba(40,70,45,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 64, 64);
  const mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(canvas), transparent: true, depthWrite: false }), count);
  mesh.frustumCulled = false; mesh.renderOrder = 1;
  scene.add(mesh);
  const m = new THREE.Matrix4();
  let used = 0;
  return {
    begin() { used = 0; },
    /** Shadows are green on grass and blue under water. */
    tint(color) { mesh.material.color.set(color); },
    add(x, z, r, y = .02) { if (used < count) mesh.setMatrixAt(used++, m.makeScale(r, 1, r * .85).setPosition(x, y, z)); },
    end() { mesh.count = used; mesh.instanceMatrix.needsUpdate = true; },
  };
}

/** Small character pictures for the lobby, the mirror and lists, drawn with the same renderer. */
function createPortraits(library) {
  const scene = new THREE.Scene();
  const sun = lights(scene);
  sun.position.set(-3, 5, 6);
  const camera = new THREE.PerspectiveCamera(22, 1, .1, 40);
  const jobs = new Map(), pets = new Map();
  let pal;
  return {
    /** target: 2D canvas. options: animal, outfit, act, turn, live (repaint every frame), when. null stops it. */
    set(target, options) { if (options) jobs.set(target, Object.assign(options, { fresh: true })); else jobs.delete(target); },
    paint(renderer, view, frame) {
      for (const [target, job] of jobs) {
        if ((!job.live && !job.fresh) || job.when?.() === false) continue;
        job.fresh = false;
        const key = target.id || job.animal;
        let pet = pets.get(key);
        if (!pet || pet.animal !== job.animal) {
          pet?.dispose();
          pet = new Pet(library, job.animal, { seed: 1.2 });
          pets.set(key, pet);
          scene.add(pet.root);
        }
        for (const other of pets.values()) other.root.visible = other === pet;
        pet.dress(job.outfit);
        const friend = Object.hasOwn(buddies, job.outfit?.friend ?? '') ? job.outfit.friend : undefined;
        if (pal?.id !== friend) { pal?.dispose(); pal = friend && new Buddy(friend, 1); if (pal) scene.add(pal.root); }
        if (pal) { pal.root.visible = !job.close; Object.assign(pal, { x: .62, z: .5, floor: 0, heading: -.2 }); pal.pose((job.live ? frame.now : 1500) / 1000); }
        pet.heading = job.turn?.(frame.now) ?? .22;
        const steps = job.live ? 1 : 40;
        for (let i = 0; i < steps; i++) pet.update(job.live ? frame.delta : .03, job.live ? frame.now : 1500, job.act?.(frame.now) ?? {});
        const ratio = renderer.getPixelRatio();
        const fit = Math.min(1 / ratio, view.width / target.width, view.height / target.height);
        const w = target.width * fit, h = target.height * fit;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        const back = job.close ? 4.7 : 7;
        camera.position.set(0, job.close ? 1.55 : 1.8, back); camera.lookAt(0, job.close ? 1.42 : 1.16, 0);
        const canvas = renderer.domElement;
        renderer.setViewport(0, 0, w, h); renderer.setScissor(0, 0, w, h); renderer.setScissorTest(true);
        renderer.setClearColor(0x000000, 0);
        renderer.render(scene, camera);
        const ctx = target.getContext('2d');
        ctx.clearRect(0, 0, target.width, target.height);
        ctx.drawImage(canvas, 0, canvas.height - h * ratio, w * ratio, h * ratio, 0, 0, target.width, target.height);
        renderer.setScissorTest(false);
        renderer.setViewport(0, 0, view.width, view.height);
      }
    },
  };
}
