import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { drawFace, stageHeight, stageWidth } from '../public/art.mjs';
import { gardenActions, tables } from '../public/world.mjs';
import { Pet } from './pet.mjs';
import { build, drum, orb, slab } from './scenery.mjs';
import { createEffects } from './effects.mjs';
import { toon } from './materials.mjs';
import { grips } from './items.mjs';

const suits = ['♠', '♣', '♦', '♥'], ranks = ['3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A', '2'];
const topHeight = .62;

function painted(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = height;
  draw(canvas.getContext('2d'));
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

/** Card meshes. Faces are painted the first time a card is shown. */
function deck() {
  const shape = new THREE.Shape(), w = .29, h = .41, r = .045;
  shape.moveTo(-w + r, -h); shape.lineTo(w - r, -h); shape.quadraticCurveTo(w, -h, w, -h + r); shape.lineTo(w, h - r); shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h); shape.quadraticCurveTo(-w, h, -w, h - r); shape.lineTo(-w, -h + r); shape.quadraticCurveTo(-w, -h, -w + r, -h);
  const front = new THREE.ShapeGeometry(shape, 4), uv = front.attributes.uv, at = front.attributes.position;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (at.getX(i) + w) / (2 * w), (at.getY(i) + h) / (2 * h));
  const back = front.clone().rotateY(Math.PI);
  const frame = (ctx, fill) => { ctx.fillStyle = fill; ctx.fillRect(0, 0, 128, 180); };
  const backing = new THREE.MeshBasicMaterial({ map: painted(128, 180, ctx => {
    frame(ctx, '#fff6df'); ctx.fillStyle = '#d9606b'; ctx.beginPath(); ctx.roundRect(9, 9, 110, 162, 12); ctx.fill();
    ctx.fillStyle = '#f2a0a4'; for (let y = 0; y < 6; y++) for (let x = 0; x < 4; x++) { ctx.beginPath(); ctx.arc(26 + x * 25, 27 + y * 25, 6, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#fff6df'; ctx.beginPath(); ctx.arc(64, 90, 25, 0, 7); ctx.fill(); ctx.fillStyle = '#d9606b'; ctx.font = '34px system-ui'; ctx.textAlign = 'center'; ctx.fillText('✿', 64, 102);
  }) });
  const faces = new Map();
  return card => {
    if (card !== undefined && !faces.has(card)) {
      const rank = ranks[Math.floor(card / 4)], suit = suits[card % 4];
      faces.set(card, new THREE.MeshBasicMaterial({ map: painted(128, 180, ctx => {
        frame(ctx, '#fffdf6'); ctx.strokeStyle = '#dcc7a0'; ctx.lineWidth = 5; ctx.strokeRect(2, 2, 124, 176);
        ctx.fillStyle = card % 4 > 1 ? '#d63a45' : '#2c3444'; ctx.textAlign = 'center';
        ctx.font = 'bold 58px Georgia, serif'; ctx.fillText(rank, 40, 58, 64); ctx.font = '74px system-ui'; ctx.fillText(suit, 78, 150);
      }) }));
    }
    const mesh = new THREE.Group();
    const face = new THREE.Mesh(front, card === undefined ? backing : faces.get(card)), rear = new THREE.Mesh(back, backing);
    face.position.z = .004; mesh.add(face, rear);
    return mesh;
  };
}

export function createTable({ library, items, contactShadows, lights }) {
  const scene = new THREE.Scene();
  const sun = lights(scene);
  sun.position.set(-4, 7, 7);
  const camera = new THREE.PerspectiveCamera(30, stageWidth / stageHeight, .5, 60);
  camera.position.set(0, 4.9, 10.4); camera.lookAt(0, .62, 0); camera.updateMatrixWorld();
  const contact = contactShadows(scene, 12), effects = createEffects(library, scene), card = deck();
  const furniture = new THREE.Group(), loose = new THREE.Group();
  scene.add(furniture, loose);
  const plush = toon({ vertexColors: true });
  const cushion = new THREE.InstancedMesh(build([[new THREE.SphereGeometry(.62, 26, 10).scale(1, .16, 1), '#ffffff']]), toon({ rim: .1 }), 8);
  cushion.frustumCulled = false; scene.add(cushion);
  const pets = new Map(), poses = new Map(), flights = [];
  const ray = new THREE.Raycaster(), point = new THREE.Vector3(), m = new THREE.Matrix4();
  let kind, seats = [], game, places = new Map(), petScale = 1, center = new THREE.Vector3(), spread = 1, still = false;
  let pile = '', pileCards = [], ballNumber, ball, dice = [], diceKey = '', opened = 0, dealer, bowl;

  /** World point under a position of the 760 × 390 stage, on a horizontal plane. */
  function under(x, y, height) {
    ray.setFromCamera(new THREE.Vector2(x / stageWidth * 2 - 1, 1 - y / stageHeight * 2), camera);
    return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -height), new THREE.Vector3());
  }
  function furnish() {
    furniture.clear();
    if (!kind) return;
    const top = tables[kind].color;
    const back = under(380, 120, topHeight), front = under(380, { baucua: 338, loto: 252 }[kind] ?? 304, topHeight);
    center = back.clone().lerp(front, .5);
    const deep = (front.z - back.z) / 2, middle = center.clone().project(camera);
    const wide = under(kind === 'baucua' ? 606 : 590, (1 - middle.y) / 2 * stageHeight, topHeight).x;
    const cloth = new THREE.Color(top), light = '#' + cloth.clone().lerp(new THREE.Color('#fff'), .28).getHexString();
    const mesh = new THREE.Mesh(build([[drum(1, 1.01, .14, 0, 0, 0, 64), '#b77a4a'], [drum(1.015, 1.015, .05, 0, .05, 0, 64), '#dca56c'], [drum(.94, .94, .02, 0, .075, 0, 64), light],
      [drum(.925, .925, .022, 0, .076, 0, 64), top], [drum(.8, .8, .024, 0, .0765, 0, 64), light], [drum(.79, .79, .026, 0, .0768, 0, 64), top], [drum(.3, .4, .55, 0, -.32, 0, 24), '#8f5d3a']]), plush);
    mesh.scale.set(wide, 1, deep); mesh.position.set(center.x, topHeight - .09, center.z);
    furniture.add(mesh);
    // A low wooden deck carries the table and every seat.
    const rear = under(380, 96, 0), near = under(380, 378, 0), floor = new THREE.Mesh(build([[drum(1, 1.012, .1, 0, -.08, 0, 72), '#7fa25f'], [drum(.985, .985, .02, 0, -.032, 0, 72), '#f7eccb'],
      [drum(.93, .93, .02, 0, -.024, 0, 72), '#a9c481'], [drum(.915, .915, .02, 0, -.016, 0, 72), '#dfe5b3']]), plush);
    const halfway = rear.z + (near.z - rear.z) / 2, screen = new THREE.Vector3(0, 0, halfway).project(camera);
    floor.scale.set(under(738, (1 - screen.y) / 2 * stageHeight, 0).x, 1, (near.z - rear.z) / 2);
    floor.position.z = halfway;
    furniture.add(floor);
    spread = Math.min(1.25, wide / 3);
    if (kind === 'baucua') {
      dealer ??= new Pet(library, 'panda', { seed: 8 });
      dealer.dress({ hat: 'cone', top: 'vest' });
      const spot = under(380, 122, 0);
      dealer.root.position.set(spot.x, .12, spot.z); dealer.root.scale.setScalar(petScale * .96);
      scene.add(dealer.root);
      const at = under(380, 158, topHeight);
      const dish = new THREE.Mesh(build([[drum(.62, .5, .07, 0, .03, 0, 32), '#fff2d8'], [drum(.55, .55, .02, 0, .07, 0, 32), '#e9cfa1']]), plush);
      dish.position.copy(at); furniture.add(dish);
      bowl = new THREE.Mesh(build([[new THREE.SphereGeometry(.5, 26, 13, 0, Math.PI * 2, 0, Math.PI / 2), '#da5e4b'], [new THREE.TorusGeometry(.49, .04, 8, 32).rotateX(Math.PI / 2), '#f4c65f'], [orb(.09, 0, .53, 0), '#f4c65f']]), plush);
      bowl.userData.home = at; furniture.add(bowl);
    } else { dealer?.root.removeFromParent(); bowl = null; }
  }
  function arrange() {
    camera.updateMatrixWorld();
    // Pets keep about a quarter of the stage height in every aspect ratio.
    const foot = under(380, 318, 0), depth = foot.clone().applyMatrix4(camera.matrixWorldInverse).z;
    petScale = .275 * 2 * -depth * Math.tan(camera.fov / 2 * Math.PI / 180) / 1.9;
    places = new Map(seats.map(seat => {
      const spot = under(seat.x, seat.y, 0), own = seat.y > 300;
      return [seat.id, { x: spot.x, z: spot.z, heading: own ? (seat.x > 380 ? -.75 : .75) : Math.atan2(-spot.x * .75, 3.4 - spot.z * .4) }];
    }));
    furnish();
    pile = diceKey = ''; ballNumber = undefined;
  }
  const poseOf = id => { if (!poses.has(id)) poses.set(id, {}); return poses.get(id); };

  function forget() {
    poses.clear();
    for (const flight of flights) flight.mesh?.removeFromParent();
    flights.length = 0; loose.clear(); pileCards = []; dice = []; ball = null;
    pile = diceKey = ''; ballNumber = undefined;
  }

  function update(table, nextSeats, round) {
    if (kind !== table || game?.round !== round?.round) forget();
    const layout = table + JSON.stringify(nextSeats.map(({ id, x, y }) => [id, x, y]));
    const changed = layout !== update.layout;
    update.layout = layout;
    kind = table; seats = nextSeats; game = round;
    if (!kind) { for (const pet of pets.values()) pet.dispose(); pets.clear(); effects.clear(); return; }
    if (changed) arrange();
  }

  function effect(event, now) {
    if (!seats.some(seat => seat.id === event.id)) return;
    const actor = poseOf(event.id);
    if (event.kind === 'slam' || event.kind === 'draw') actor.motion = { start: now, kind: event.kind };
    if (event.kind === 'draw') flights.push({ icon: 'card', target: event.id, at: now, duration: 420, arc: .8 });
    if (event.kind === 'mark') actor.writing = now + 850;
    if (event.kind === 'emoji') actor.emoji = { value: event.value, until: now + 2450, since: now };
    if (event.kind === 'deal') {
      const count = Math.min(13, event.count);
      actor.dealing = now + 650 + count * event.targets.length * 27;
      for (let index = 0; index < count; index++) event.targets.forEach((id, seat) => flights.push({ icon: 'card', id: event.id, target: id,
        at: now + 130 + (index * event.targets.length + seat) * 27, duration: 370, arc: .55 }));
    }
    if (event.kind === 'kinh') {
      actor.cheering = now + 1350; actor.since = now;
      event.targets.forEach((id, index) => flights.push({ icon: 'poop', id: event.id, target: id, at: now + 410 + index * 410, duration: 450, arc: 1.3, hit: 'poop' }));
    }
    if (event.kind === 'prank' && Object.hasOwn(gardenActions, event.action)) {
      actor.toss = now;
      flights.push({ icon: event.action, id: event.id, target: event.target, at: now + 120, duration: 470, arc: 1.4, hit: event.action });
    }
  }

  function playedCards(now) {
    const cards = kind === 'tienlen' && game?.last?.cards || [];
    const key = cards.join();
    if (key !== pile) {
      pile = key;
      for (const entry of pileCards) entry.mesh.removeFromParent();
      const from = places.get(game?.last?.id) ?? { x: 0, z: 3 };
      const size = 1.4 * spread * Math.min(1, 2 / camera.aspect), spot = under(380, 228, topHeight);
      const step = Math.min(.5 * size, 4.4 * spread / Math.max(1, cards.length));
      pileCards = cards.map((value, index) => {
        const mesh = card(value), off = index - (cards.length - 1) / 2;
        loose.add(mesh);
        return { mesh, from, size, x: spot.x + off * step, z: spot.z + Math.abs(off) * .015, tilt: -off * .035, order: index, at: now + index * 28 };
      });
    }
    for (const entry of pileCards) {
      const t = Math.min(1, Math.max(0, (now - entry.at) / 330)), ease = 1 - (1 - t) ** 3;
      entry.mesh.position.set(entry.from.x + (entry.x - entry.from.x) * ease, topHeight + .26 * entry.size + entry.order * .006 + Math.sin(ease * Math.PI) * .9, entry.from.z + (entry.z - entry.from.z) * ease);
      entry.mesh.rotation.set(-.72, (1 - ease) * 5, entry.tilt);
      entry.mesh.scale.setScalar((.5 + ease * .5) * entry.size);
    }
  }

  function calledBall(now) {
    const number = kind === 'loto' && game?.status === 'playing' ? game.called.at(-1) : undefined;
    if (number !== ballNumber) {
      ballNumber = number;
      ball?.mesh.removeFromParent(); ball = null;
      if (number !== undefined) {
        const colors = ['#f07b71', '#f4b44a', '#7cbf66', '#5fb0d6', '#a987d8'];
        const map = painted(256, 128, ctx => {
          ctx.fillStyle = colors[number % 5]; ctx.fillRect(0, 0, 256, 128);
          for (const x of [64, 192]) { ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.arc(x, 64, 37, 0, 7); ctx.fill(); ctx.fillStyle = '#3a3340'; ctx.font = 'bold 44px system-ui'; ctx.textAlign = 'center'; ctx.fillText(number, x, 80); }
        });
        const mesh = new THREE.Mesh(new THREE.SphereGeometry(.46, 28, 18).rotateY(Math.PI), new THREE.MeshToonMaterial({ map, gradientMap: plush.gradientMap }));
        loose.add(mesh); ball = { mesh, born: now, map };
      }
    }
    if (!ball) return;
    const t = (now - ball.born) / 700, bounce = t < 1 ? Math.abs(Math.cos(t * Math.PI * 2.5)) * (1 - t) * 1.5 : 0;
    ball.mesh.position.set(center.x, topHeight + .46 + bounce, center.z + .1);
    ball.mesh.rotation.set(-.32, t < 1 ? (1 - t) * 7 : Math.sin(now / 900) * .16, 0);
  }

  function rolling(now, delta) {
    if (kind !== 'baucua') return;
    const shaking = game?.phase === 'shake', shown = game?.phase === 'result' && game.dice;
    const home = bowl.userData.home, beat = shaking && !still ? Math.sin(now / 48) : 0;
    const key = shown ? game.round + game.dice.join() : '';
    if (key !== diceKey) {
      diceKey = key; opened = now;
      for (const die of dice) die.removeFromParent();
      dice = [];
      if (shown) dice = game.dice.map((face, index) => {
        const map = faceMaps.get(face) ?? painted(128, 128, ctx => { ctx.fillStyle = '#fff8e8'; ctx.fillRect(0, 0, 128, 128); drawFace(ctx, face, 64, 66, 118); });
        faceMaps.set(face, map);
        const side = new THREE.MeshToonMaterial({ map, gradientMap: plush.gradientMap });
        const die = new THREE.Mesh(dieShape, side);
        die.userData = { x: home.x + (index - 1) * .78, z: home.z + .12 };
        loose.add(die);
        return die;
      });
    }
    const t = Math.min(1, (now - opened) / 420), lift = shown ? 1 - (1 - t) ** 3 : 0;
    bowl.position.set(home.x + beat * .14 + lift * 1.7, home.y + .08 + Math.abs(beat) * .16 + Math.sin(lift * Math.PI) * .8, home.z - lift * .25);
    bowl.rotation.set(0, 0, beat * .16 - lift * .3);
    dice.forEach((die, index) => {
      const roll = Math.max(0, 1 - (now - opened - 120 - index * 90) / 520);
      die.position.set(die.userData.x, home.y + .36 + Math.abs(Math.sin(roll * 7)) * roll * .8, die.userData.z);
      die.rotation.set(-.26 + roll * 9, (index - 1) * -.1 + roll * 7, 0);
      die.scale.setScalar(1.12);
    });
    dealer.heading = 0;
    dealer.update(delta, now, shaking ? { kind: 'shake', time: now } : shown ? { mood: 'happy' } : {});
  }
  const dieShape = new RoundedBoxGeometry(.56, .56, .56, 3, .09), faceMaps = new Map();

  function flying(now) {
    for (let i = flights.length - 1; i >= 0; i--) {
      const flight = flights[i];
      if (now < flight.at) continue;
      const from = places.get(flight.id) ?? { x: center.x - 1.3, z: center.z }, to = places.get(flight.target), t = (now - flight.at) / flight.duration;
      if (!to || t >= 1) {
        flight.mesh?.removeFromParent();
        flights.splice(i, 1);
        if (to && flight.hit) {
          poseOf(flight.target).impact = { value: flight.hit, since: now, until: now + 1050 };
          if (flight.hit === 'flower') effects.hearts(to.x, 1.7 * petScale, to.z, 7);
          else effects.burst(to.x, 1.4 * petScale, to.z, flight.hit === 'poop' ? ['#8a5a3a', '#a97650', '#6f452c'] : ['#ffe27a', '#fff6d5', '#8fc3ee'], 11);
        }
        continue;
      }
      if (!flight.mesh) {
        flight.mesh = flight.icon === 'card' ? card() : items.make(flight.icon);
        flight.mesh.scale.setScalar(flight.icon === 'card' ? .72 : 2.1);
        loose.add(flight.mesh);
      }
      const ease = t * t * (3 - 2 * t);
      flight.mesh.position.set(from.x + (to.x - from.x) * ease, .95 + Math.sin(t * Math.PI) * flight.arc, from.z + (to.z - from.z) * ease);
      if (flight.icon === 'card') flight.mesh.rotation.set(-1.3, 0, t * 6); else flight.mesh.rotation.set(t * 8, t * 5, 0);
    }
  }

  function fan(pet, count) {
    if (pet.fanCount === count) return;
    pet.fanCount = count;
    pet.fan?.removeFromParent(); pet.fan = null;
    if (!count) return;
    const group = new THREE.Group();
    for (let i = 0; i < count; i++) {
      const c = card(), off = i - (count - 1) / 2;
      c.position.set(off * .14, -Math.abs(off) * .02, i * .008); c.rotation.z = -off * .17;
      group.add(c);
    }
    group.scale.setScalar(.8); group.position.set(0, .55, .72); group.rotation.x = -.15; group.rotation.y = Math.PI;
    pet.body.add(group); pet.fan = group;
  }

  function people(now, delta) {
    const alive = new Set();
    contact.begin();
    if (kind === 'baucua') contact.add(dealer.root.position.x, dealer.root.position.z, .8);
    let used = 0;
    for (const seat of seats) {
      const place = places.get(seat.id), pose = poseOf(seat.id);
      if (!place) continue;
      alive.add(seat.id);
      let pet = pets.get(seat.id);
      if (pet && pet.animal !== seat.animal) { pet.dispose(); pets.delete(seat.id); pet = null; }
      if (!pet) { pet = new Pet(library, seat.animal); scene.add(pet.root); pets.set(seat.id, pet); }
      pet.root.position.set(place.x, .12, place.z); pet.root.scale.setScalar(petScale);
      pet.heading = place.heading; pet.dress(seat.outfit); pet.fade(seat.online);
      const winner = kind !== 'loto' && kind !== 'baucua' && game?.status === 'finished' && game.winners?.includes(seat.id);
      const playing = game?.status === 'playing', hand = playing && game.hands?.[seat.id];
      let act = {};
      if (pose.impact?.until > now) act = { kind: pose.impact.value === 'flower' ? 'smitten' : 'splat', time: now - pose.impact.since };
      else if (winner && !still) act = { kind: 'cheer', time: now };
      else if (pose.cheering > now) act = { kind: 'cheer', time: now - pose.since };
      else if (pose.toss && now - pose.toss < 430) act = { kind: 'toss', time: now - pose.toss };
      else if (pose.motion && now - pose.motion.start < 650) act = { kind: pose.motion.kind, time: now - pose.motion.start };
      else if (pose.dealing > now) act = { kind: 'deal', time: now };
      else if (pose.writing > now) act = { kind: 'write', time: now };
      else if (pose.emoji?.until > now) act = pose.emoji.value === '👋' ? { kind: 'wave', time: now } : pose.emoji.value === '🎉' ? { kind: 'cheer', time: now - pose.emoji.since } :
        { mood: { '❤️': 'love', '😂': 'happy', '😯': 'wow' }[pose.emoji.value] ?? 'happy' };
      else if (playing && game.turn === seat.id) act = { kind: hand ? 'hold' : 'think', time: now };
      else if (hand) act = { kind: 'hold', time: now };
      else if (game?.status === 'finished' && game.winners?.length) act = { mood: 'sleepy' };
      const gear = act.kind === 'write' ? 'pen' : '';
      if (pet.gear !== gear) { pet.gear = gear; pet.hold(gear ? grips.pen(items.pen.clone()) : null); }
      fan(pet, act.kind === 'hold' ? Math.min(5, hand) : 0);
      pet.update(delta, now, act);
      if (winner && Math.random() < delta * 12) effects.confetti(place.x, 2.1 * petScale, place.z, 2);
      contact.add(place.x, place.z, .82 * petScale + .1, .015);
      const active = playing && game.turn === seat.id, pulse = active ? 1.06 + Math.sin(now / 240) * .04 : 1;
      cushion.setMatrixAt(used, m.makeScale(pulse * petScale, 1, pulse * petScale).setPosition(place.x, .06, place.z));
      cushion.setColorAt(used++, new THREE.Color(active ? '#ffcf5c' : '#f3e2bf'));
      seat.symbol = pose.cheering > now ? '🎉 Kinh!' : pose.impact?.until > now ? gardenActions[pose.impact.value].impact : pose.emoji?.until > now ? pose.emoji.value : winner ? '🏆' : '';
    }
    cushion.count = used; cushion.instanceMatrix.needsUpdate = true;
    if (cushion.instanceColor) cushion.instanceColor.needsUpdate = true;
    contact.end();
    for (const [id, pet] of pets) if (!alive.has(id)) { pet.dispose(); pets.delete(id); }
  }

  return {
    update, effect,
    resize(aspect) {
      if (Math.abs(aspect - camera.aspect) < .005) return;
      camera.aspect = aspect; camera.updateProjectionMatrix();
      if (kind) arrange();
    },
    render(renderer, frame) {
      if (!kind) return;
      const { now, delta } = frame;
      still = frame.still;
      people(now, delta); playedCards(now); calledBall(now); rolling(now, delta); flying(now);
      effects.update(delta);
      frame.marks?.(seats.map(seat => {
        const place = places.get(seat.id);
        if (!seat.symbol || !place) return null;
        point.set(place.x, 2.3 * petScale, place.z).project(camera);
        return { id: seat.id, text: seat.symbol, x: (point.x + 1) * 50, y: Math.max(4, (1 - point.y) * 50) };
      }).filter(Boolean));
      renderer.setClearColor(0x000000, 0);
      renderer.render(scene, camera);
    },
  };
}
