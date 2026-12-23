import { bikes, inviteReach } from './bikes.mjs';
import { createClimber } from './climber.mjs';
import { createDiver } from './diver.mjs';
import { createNursery } from './nursery.mjs';
import { createBeachgoer } from './beachgoer.mjs';
import { createFair } from './fair.mjs';
import { createHunter } from './hunter.mjs';
import { market, nearMarket, spendable } from './market.mjs';
import { arrowsPerRound, drift, laps, ringsPerGame, tickets } from './park.mjs';
import { attractions, inSea, nearRide, zoneOf } from './world.mjs';

/**
 * Buttons, banners and panels for getting about and for the park, the hunt and the beach.
 * app.mjs keeps the connection, the players and the frame loop and passes the few things needed here.
 */
export function createExtras({ element, node, button, send, toast, sound, startTrip, stopMovement, openScope, state }) {
  const actions = document.querySelector('.context-actions');
  const slots = new Map();
  /** One reusable button in the action row. An empty text hides it. */
  function show(id, text, click, className = 'button primary') {
    let control = slots.get(id);
    if (!control) {
      control = button('', () => control.click2?.(), className);
      control.id = id;
      control.hidden = true;
      slots.set(id, control);
      actions.append(control);
    }
    control.click2 = click;
    control.hidden = !text;
    if (text && control.textContent !== text) control.textContent = text;
    return control;
  }

  // A question from a friend stays until it is answered or runs out.
  const banner = node('div', '', 'banner');
  banner.hidden = true;
  banner.setAttribute('role', 'alertdialog');
  document.querySelector('.scene').append(banner);
  let bannerUntil = 0;
  function ask(text, until, choices) {
    banner.replaceChildren(node('strong', text), ...choices.map(([label, run, primary]) => button(label, () => { banner.hidden = true; run(); }, 'button small' + (primary ? ' primary' : ''))));
    banner.hidden = false;
    bannerUntil = until;
  }

  // Going to another part of the world: a curtain hides the moment where the picture changes.
  const curtain = node('div', '', 'curtain');
  document.querySelector('.scene').append(curtain);
  let zone;
  function travelled(spot) {
    const next = spot && zoneOf(spot);
    if (!next || next === zone) return;
    if (zone) {
      curtain.className = 'curtain';
      void curtain.offsetWidth;
      curtain.classList.add('open', next === 'land' ? zone : next);
      sound.play(next === 'peak' || zone === 'peak' ? 'wind' : 'splash');
    }
    zone = next;
  }

  const me = () => state.roster.find(player => player.id === state.identity);
  const buyBike = item => {
    if (nearMarket(state.self.confirmed)) return send('bike', { mode: 'buy', item });
    element('closet').close();
    startTrip(market, 70, () => send('bike', { mode: 'buy', item }));
  };
  const toggleRide = () => {
    const own = me();
    if (!own) return;
    stopMovement();
    send('bike', { mode: own.ride || own.behind ? 'off' : 'on' });
    if (own.ride !== 'boat') sound.play('bell');
  };

  const invite = button('🚲 Mời lên xe', () => { send('bike', { mode: 'invite', target: state.targetId }); state.closeTarget(); });
  invite.hidden = true;
  element('target-actions').append(invite);

  /* ---------- The park ---------- */
  let fun = null, seatView = false, flights = [];
  const panel = node('div', '', 'fun-panel'), title = node('strong'), detail = node('span'), tools = node('div', '', 'fun-tools');
  panel.hidden = true;
  panel.append(title, detail, tools);
  const sight = node('div', '', 'sight');
  sight.hidden = true;
  document.querySelector('.scene').append(panel, sight);
  let toolKey = '';
  /** choices: [id, text, run]. Buttons are only rebuilt when they change. */
  function tell(heading, text, choices) {
    panel.hidden = !heading;
    if (!heading) { toolKey = ''; return; }
    if (title.textContent !== heading) title.textContent = heading;
    if (detail.textContent !== text) detail.textContent = text;
    const key = choices.map(([id, label]) => id + label).join('|');
    if (key === toolKey) return;
    toolKey = key;
    tools.replaceChildren(...choices.map(([, label, run]) => button(label, run, 'button small')));
  }
  const left = (until, time) => Math.max(0, Math.ceil((until - time) / 1000));
  const play = (kind, mode, more) => { stopMovement(); send('fun', { kind, mode, ...more }); };
  const nameOf = id => state.roster.find(player => player.id === id)?.name ?? '';

  // Aiming: drag anywhere, the sight follows the finger, letting go shoots.
  const aim = { on: false, pointer: null, x: 0, y: 0, fromX: 0, fromY: 0, baseX: 0, baseY: 0, pull: .2 };
  const steady = now => ({ x: aim.x + Math.sin(now / 610) * .11 + Math.sin(now / 370) * .05, y: aim.y + Math.cos(now / 530) * .1 });
  const scene = document.querySelector('.scene');
  scene.addEventListener('pointerdown', event => {
    if (!aim.on || event.target.tagName !== 'CANVAS' || aim.pointer !== null) return;
    Object.assign(aim, { pointer: event.pointerId, fromX: event.clientX, fromY: event.clientY, baseX: aim.x, baseY: aim.y });
    event.target.setPointerCapture?.(event.pointerId);
    sound.play('draw');
  });
  scene.addEventListener('pointermove', event => {
    if (aim.pointer !== event.pointerId) return;
    const scale = 1 / Math.max(70, Math.min(130, scene.clientHeight * .17));
    const [wide, low, high] = aim.on === 'toss' ? [1.6, -1, 1] : [3, -1.4, 2.4];
    aim.x = Math.max(-wide, Math.min(wide, aim.baseX + (event.clientX - aim.fromX) * scale));
    aim.y = Math.max(low, Math.min(high, aim.baseY - (event.clientY - aim.fromY) * scale));
  });
  for (const type of ['pointerup', 'pointercancel']) scene.addEventListener(type, event => {
    if (aim.pointer !== event.pointerId) return;
    aim.pointer = null;
    if (type === 'pointerup' && aim.on) play(aim.on, 'shoot', steady(performance.now()));
  });

  function archeryPanel(own) {
    const round = fun.archery[own.id];
    if (!round) return tell('', '', []);
    const over = round.arrow >= arrowsPerRound, push = drift(round.wind, Math.min(round.arrow, arrowsPerRound - 1)) * 10, strong = Math.round(Math.abs(push));
    aim.on = !over && 'archery';
    const board = fun.scores.length ? ' · Cao nhất phòng: ' + fun.scores[0].name + ' ' + fun.scores[0].best : '';
    if (over) tell('🎯 ' + round.score + ' điểm' + (round.prize ? ' · +' + round.prize + ' xu' : ''), round.hits.map(({ points }) => points).join(' + ') + board, [['again', 'Bắn lượt nữa · ' + tickets.archery + ' xu', () => play('archery', 'join')], ['leave', 'Rời trường bắn', () => play('archery', 'leave')]]);
    else tell('🎯 Mũi ' + (round.arrow + 1) + '/' + arrowsPerRound + ' · ' + round.score + ' điểm', (strong ? 'Gió ' + (push < 0 ? '←' : '→') + ' lệch khoảng ' + strong + ' vòng' : 'Trời lặng gió') + ' · Kéo để ngắm, thả để bắn', [['leave', 'Rời trường bắn', () => play('archery', 'leave')]]);
  }
  function ridePanel(own, time) {
    const { kind } = own.fun, ride = fun[kind], { icon, label } = attractions[kind];
    const view = ['view' + seatView, seatView ? '👁 Nhìn từ ngoài' : '👁 Nhìn từ ghế ngồi', () => { seatView = !seatView; }];
    if (ride.phase === 'run') tell(icon + ' ' + label, ride.seats.filter(Boolean).map(nameOf).join(', '), [view]);
    else tell(icon + ' Khởi hành sau ' + left(ride.leavesAt, time) + ' giây', ride.seats.filter(Boolean).length + '/' + ride.seats.length + ' chỗ · bạn bè lên kịp thì đi chung', [view, ['leave', 'Xuống', () => play(kind, 'leave')]]);
  }
  function racePanel(own, time) {
    const { race } = fun, racer = race.racers[own.id], leave = [['leave', 'Bỏ cuộc', () => play('race', 'leave')]];
    if (!racer) return tell('', '', []);
    if (race.phase === 'gather') return tell('🚴 Xuất phát sau ' + left(race.startsAt, time) + ' giây', Object.keys(race.racers).length + '/6 tay đua · chạy ' + laps + ' vòng, nhặt ⚡, tránh bùn', leave);
    const ahead = Object.values(race.racers).filter(other => other.mark > racer.mark).length + race.results.length + 1;
    tell('🚴 Vòng ' + Math.min(laps, racer.lap + 1) + '/' + laps, 'Đang thứ ' + ahead + ' · ' + ((time - race.startsAt) / 1000).toFixed(0) + ' giây' + (own.boost ? ' · ⚡ tăng tốc!' : ''), leave);
  }
  let beeped = 0;
  const beach = createBeachgoer({ send, toast, sound, show, stopMovement, state });
  const diver = createDiver({ node, send, toast, sound, show, stopMovement, state });
  const climber = createClimber({ node, send, sound, show, stopMovement, openScope, state });
  const nursery = createNursery({ node, button, send, sound, show, stopMovement, startTrip, toast, state });
  const fair = createFair({ send, toast, sound, tell, play, state });
  let drawnAt = 0;
  const hunter = createHunter({ button, send, toast, sound, show, stopMovement, state });

  return {
    show, ask,
    get aiming() { return Boolean(aim.on); },
    /** The stick drives a bumper car instead of the animal. */
    get steering() { return fair.steering(fun); },
    steer: fair.steer,
    /** An attraction decides where the player goes. */
    get held() { const own = me(); return Boolean(own?.trip || own?.fun && !own.fun.free && !fair.steering(fun)); },
    /** The bow is in the hand, so drags on the garden aim. */
    get armed() { return hunter.armed; },
    get hunt() { return hunter.world; },
    trail: hunter.trail,
    sync(welcome) { fun = welcome.fun; hunter.sync(welcome.hunt); beach.sync(welcome.beach); climber.sync(welcome.peak); nursery.sync(welcome.kids); },
    nursery,
    get peak() { return climber.world; },
    get beach() { return beach.world; },
    ball: beach.ball,
    /** What the 3D view needs to draw the attractions. */
    frame(now) {
      const own = me();
      flights = flights.filter(flight => now - flight.started < 380);
      const seconds = Math.min(.1, (now - drawnAt) / 1000);
      drawnAt = now;
      return { state: fun, flights, fair: fun && fair.frame(now, fun, seconds), seatView: seatView && ['coaster', 'wheel'].includes(own?.fun?.kind), own: own && fun?.archery[own.id], pull: aim.pointer === null ? .15 : 1 };
    },
    /** Keeps the sight of the bow on the target. place(lane, aim) gives a screen position. */
    drawSight(now, place) {
      const own = me(), show = Boolean(aim.on && own?.fun);
      sight.hidden = !show;
      if (!show) return;
      const { x, y } = place(own.fun, steady(now));
      sight.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) translate(-50%,-50%) scale(' + (aim.pointer === null ? 1.25 : 1) + ')';
    },
    /** Handles the messages that belong here. */
    receive(event) {
      if (event.type === 'bike-invite') {
        sound.play('bell');
        ask((state.roster.find(({ id }) => id === event.from)?.ride === 'boat' ? '🚣 ' : '🚲 ') + event.name + ' mời bạn lên ' + (state.roster.find(({ id }) => id === event.from)?.ride === 'boat' ? 'thuyền' : 'xe'), event.until, [
          ['Đồng ý', () => { stopMovement(); send('bike', { mode: 'accept', from: event.from }); }, true],
          ['Không', () => send('bike', { mode: 'refuse' })]]);
        return true;
      }
      if (event.type === 'fun') {
        const before = fun, own = state.identity;
        fun = event;
        for (const kind of ['coaster', 'wheel']) if (before?.[kind].phase !== 'run' && fun[kind].phase === 'run' && fun[kind].seats.includes(own)) sound.play(kind === 'wheel' ? 'bell' : 'whistleblow');
        if (fun.toss[own]?.ring === ringsPerGame && before?.toss[own]?.ring < ringsPerGame) setTimeout(() => sound.play(fun.toss[own]?.prize ? 'win' : 'lose'), 620);
        if (before && fun.race.racers[own] && before.race.racers[own]?.lap < fun.race.racers[own].lap) sound.play('bell');
        return true;
      }
      if (event.type === 'arrow') {
        const now = performance.now();
        flights.push({ ...event, started: now });
        const mine = event.id === state.identity;
        sound.play('arrow', mine ? 1 : .35);
        setTimeout(() => {
          sound.play(event.points ? 'thud' : 'oops', mine ? 1 : .3);
          if (mine) toast(event.points === 10 ? '🎯 Trúng hồng tâm! 10 điểm' : event.points ? event.points + ' điểm' : 'Trượt mất rồi');
          if (mine && event.index === arrowsPerRound - 1) sound.play(fun.archery[event.id]?.prize ? 'win' : 'lose');
        }, 380);
        return true;
      }
      if (event.type === 'bolt') { sound.play('zoom'); return true; }
      return fair.receive(event) || hunter.receive(event) || beach.receive(event) || diver.receive(event) || climber.receive(event) || nursery.receive(event);
    },
    /** Rows of the bicycle tab in the shop. */
    bikeRows() {
      const { wallet } = state;
      return Object.entries(bikes).map(([id, { icon, label, price }]) => {
        const owned = wallet.bikes?.includes(id), used = wallet.bike === id, row = node('div', '', 'closet-row' + (used ? ' worn' : ''));
        const name = node('div', '', 'preview-item');
        name.append(node('i', icon), node('b', label));
        const near = state.self?.confirmed && nearMarket(state.self.confirmed);
        const use = button(used ? 'Đang dùng' : owned ? 'Dùng xe này' : near ? 'Mua · ' + price + ' xu' : 'Đến quầy mua · ' + price + ' xu', () => owned ? send('bike', { mode: 'pick', item: id }) : buyBike(id), 'button small' + (owned ? '' : ' primary'));
        use.disabled = used || !owned && spendable(wallet) < price;
        row.append(name, use);
        return row;
      });
    },
    /** Called every frame while the player is in the garden. active: free to act. */
    look(time, active) {
      if (!banner.hidden && time > bannerUntil) banner.hidden = true;
      const own = me(), spot = state.self?.confirmed;
      const riding = own?.ride && own.ride !== 'boat';
      show('ride-action', active && (own?.ride === 'boat' || own?.behind && state.roster.find(({ id }) => id === own.behind)?.ride === 'boat' ? '🚣 Xuống thuyền' : own?.behind ? '🚲 Xuống xe' : riding ? '🚲 Xuống xe' : state.wallet.bike && spot && zoneOf(spot) === 'land' && !inSea(spot) && !own?.ride ? '🚲 Lên xe' : ''), toggleRide, 'button');
      // Attractions within reach and the panel of the one being played.
      const near = active && !own?.behind && fun && Object.keys(attractions).find(id => tickets[id] !== undefined && fun[id] && nearRide(spot, id) && (state.solid || id === 'race'));
      const closed = near && fun[near].phase === 'run';
      show('fun-action', near && (closed ? attractions[near].icon + ' Đang chạy, đợi lượt sau' : attractions[near].icon + ' ' + attractions[near].label + (tickets[near] ? ' · ' + tickets[near] + ' xu' : ' · miễn phí')), () => closed || play(near, 'join')).disabled = Boolean(closed);
      aim.on = false;
      const kind = own?.fun?.kind;
      hunter.look(time, active);
      beach.look(time, active);
      diver.look(time, active && !own?.fun);
      const board = climber.look(time, active && !own?.fun);
      nursery.look(time, active && !own?.fun);
      travelled(state.self);
      if (!kind || !fun) board ? tell(board.title, board.text, []) : tell('', '', []);
      else if (kind === 'karts') fair.kartsPanel(own, fun);
      else if (kind === 'toss') aim.on = fair.tossPanel(own, fun) && 'toss';
      else (kind === 'archery' ? archeryPanel : kind === 'race' ? racePanel : ridePanel)(own, time);
      // While somebody aims, the panel leaves the middle to the targets.
      panel.classList.toggle('aside', Boolean(aim.on));
      if (!aim.on) { aim.pointer = null; aim.x = aim.y = 0; }
      // Three beeps and a start signal.
      if (kind === 'race' && fun.race.phase === 'gather') { const count = left(fun.race.startsAt, time); if (count !== beeped && count <= 3) sound.play(count ? 'beep' : 'zoom'); beeped = count; }
      const target = !invite.closest('[hidden]') && state.roster.find(player => player.id === state.targetId);
      invite.hidden = !(own?.ride && target && !target.behind && Math.hypot(target.x - spot.x, target.y - spot.y) <= inviteReach + (own.ride === 'boat' ? 60 : 0) && !state.roster.some(({ behind }) => behind === own.id));
    },
    key(key) {
      if (hunter.key(key)) return true;
      if (key !== 'b' || !(me()?.ride || me()?.behind || state.wallet.bike)) return false;
      toggleRide();
      return true;
    },
    reset() { banner.hidden = true; panel.hidden = sight.hidden = true; fun = null; flights = []; fair.reset(); hunter.reset(); beach.reset(); diver.reset(); climber.reset(); nursery.reset(); zone = undefined; aim.on = false; aim.pointer = null; for (const control of slots.values()) control.hidden = true; },
  };
}
