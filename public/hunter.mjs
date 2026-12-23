import { goods } from './farm.mjs';
import { arrowPack, arrowPrice, arrowReach, arrowTime, beastNow, bowPrice, canHunt, healAfter, meatReach, openLane, reload, steady, toughness } from './hunt.mjs';
import { spendable } from './market.mjs';
import { beasts, herd } from './wild.mjs';
import { nearHut } from './world.mjs';

/** The hunt as the player sees it: buying a bow, aiming with a drag, arrows on their way and meat on the ground. */
export function createHunter({ button, send, toast, sound, show, stopMovement, state }) {
  let world = { beasts: {}, meat: [] }, flights = [], known = false, told = false, shotAt = 0;
  const scene = document.querySelector('.scene'), aim = { pointer: null, touch: false, x: 0, y: 0, fromX: 0, fromY: 0, dragged: false };
  const me = () => state.roster.find(player => player.id === state.identity);
  const armed = () => Boolean(me()?.bow);
  const ask = (mode, more) => send('hunt', { mode, ...more });
  // Arrows left and the way to put the bow back. It keeps to the corner over the stick, away from animals and the aiming thumb.
  const quiver = button('', () => ask('rest'), 'button quiver');
  quiver.hidden = true;
  scene.append(quiver);

  /** Direction of the bow. A drag points where the arrow goes, a mouse or a short tap points at a place. */
  function direction(time) {
    const from = state.self;
    let x = aim.x - aim.fromX, y = aim.y - aim.fromY;
    if (!aim.touch || !aim.dragged) {
      const place = state.placeAt(aim.x, aim.y);
      if (!place) return null;
      x = place.x - from.x; y = place.y - from.y;
    }
    const long = Math.hypot(x, y);
    return long < 6 ? null : steady(from, { x: x / long, y: y / long }, time, world.beasts, aim.touch ? .2 : .08);
  }
  scene.addEventListener('pointerdown', event => {
    if (!armed() || event.target.tagName !== 'CANVAS' || aim.pointer !== null || state.busy) return;
    const touch = event.pointerType !== 'mouse';
    // The left half of a phone belongs to the stick.
    if (touch && event.clientX < scene.clientWidth * .5 || !touch && event.button) return;
    Object.assign(aim, { pointer: event.pointerId, touch, dragged: false, x: event.clientX, y: event.clientY, fromX: event.clientX, fromY: event.clientY });
    event.target.setPointerCapture?.(event.pointerId);
    sound.play('draw');
  });
  scene.addEventListener('pointermove', event => {
    if (aim.pointer !== event.pointerId) return;
    aim.x = event.clientX; aim.y = event.clientY;
    if (Math.hypot(aim.x - aim.fromX, aim.y - aim.fromY) > 16) aim.dragged = true;
  });
  for (const type of ['pointerup', 'pointercancel']) scene.addEventListener(type, event => {
    if (aim.pointer !== event.pointerId) return;
    const time = state.time(), way = type === 'pointerup' && armed() ? direction(time) : null;
    aim.pointer = null;
    if (!way) return;
    if (!state.wallet.arrows) return toast('Hết mũi tên rồi, ghé chòi thợ săn mua thêm nhé.');
    if (performance.now() - shotAt < reload) return;
    shotAt = performance.now();
    known = true;
    ask('shoot', { ...way, at: time });
  });

  const reachable = time => {
    const { self, identity } = state;
    return self?.confirmed && world.meat.find(meat => time >= meat.born && time < meat.until && (meat.owner === identity || time >= meat.free) && Math.hypot(meat.x - self.confirmed.x, meat.y - self.confirmed.y) <= meatReach);
  };
  let near;
  const take = () => { if (near) { stopMovement(); ask('take', { meat: near.id }); } };

  return {
    get armed() { return armed(); },
    /** What the server last said about animals and meat. */
    get world() { return world; },
    sync(next) { world = next; },
    receive(event) {
      if (event.type === 'hunt') { world = event; return true; }
      if (event.type !== 'shot') return false;
      const mine = event.id === state.identity, loud = mine ? 1 : state.nearness(event.from), wait = Math.max(0, event.time + arrowTime(event.far) - state.time());
      flights.push(event);
      sound.play('arrow', loud);
      setTimeout(() => {
        if (!event.beast) return;
        const { kind } = herd.find(({ id }) => id === event.beast), { label, icon } = beasts[kind], left = toughness[kind] - event.hits;
        sound.play(event.safe ? 'oops' : event.down ? 'poof' : 'thud', loud);
        if (!event.safe && !event.down) sound.call?.(kind, loud * .7);
        if (mine && !event.safe) toast(event.down ? icon + ' ' + label + ' để lại 🥩, bạn được nhặt trước trong 10 giây' : '🎯 Trúng ' + label.toLowerCase() + '! Cần thêm ' + left + ' mũi');
      }, wait);
      return true;
    },
    /** What the 3D view draws of the hunt. */
    trail(now, time) {
      flights = flights.filter(({ time: start, far }) => time < start + arrowTime(far) + 60);
      const way = aim.pointer !== null && armed() && state.self ? direction(time) : null;
      return { ...world, flights, armed: armed(), own: state.identity, aim: way && { ...way, far: openLane(state.self, way, arrowReach) }, left: ({ id, kind }) => {
        const beast = world.beasts[id];
        return beast?.hits && time < beast.hurt + healAfter ? '●'.repeat(beast.hits) + '○'.repeat(toughness[kind] - beast.hits) : '';
      } };
    },
    look(time, active) {
      const { wallet, self } = state, spot = self?.confirmed, own = me(), hut = active && spot && nearHut(spot), free = active && spot && !own?.ride && !own?.behind;
      show('buy-bow', hut && !wallet.bow && '🏹 Mua cung · ' + bowPrice + ' xu', () => ask('bow')).disabled = spendable(wallet) < bowPrice;
      show('buy-arrows', hut && wallet.bow && '➶ Mua ' + arrowPack + ' mũi tên · ' + arrowPack * arrowPrice + ' xu', () => ask('arrows', { count: arrowPack })).disabled = spendable(wallet) < arrowPack * arrowPrice;
      show('hold-bow', free && wallet.bow && !own?.bow && canHunt(spot) && '🏹 Cầm cung · ' + wallet.arrows + ' mũi', () => ask('hold'));
      near = free && reachable(time);
      show('take-meat', near && '🥩 Nhặt ' + goods['meat-' + near.kind].label.toLowerCase(), take);
      const ready = Boolean(own?.bow && active), text = '🏹 ' + (wallet.arrows || 'Hết tên') + ' · Cất cung';
      quiver.hidden = !ready;
      document.body.classList.toggle('armed', ready);
      if (!ready) aim.pointer = null;
      else if (quiver.textContent !== text) quiver.textContent = text;
      if (ready && !known && !told) { told = true; toast('Kéo về phía con thú để ngắm, thả tay để bắn.'); }
    },
    key(key) {
      if (key === 'e' && near) { take(); return true; }
      if (key !== 'f' || !state.wallet.bow) return false;
      ask(armed() ? 'rest' : 'hold');
      return true;
    },
    reset() { quiver.hidden = true; document.body.classList.remove('armed'); world = { beasts: {}, meat: [] }; flights = []; aim.pointer = null; near = undefined; },
  };
}
