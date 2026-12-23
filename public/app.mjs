import { dyeNames, dyes, dyeSlots, faces, fishPrices, looksKept, market, nearMarket, outfitOf, prizes, requiredCoins, setPrice, sets, slots, spendable, stakeUnit, wardrobe } from './market.mjs';
import { bedPrices, bedState, careLabels, crops, finds, fits, goods, goodsCount, goodsValue, isTreeSpot, nearestBed, nextCare, openBed, reach as bedReach, spotsPerField, tools } from './farm.mjs';
import { canDeliver, dayOf, delivered, ordersOf, stockOf } from './orders.mjs';
import { beasts, findAt, findReach, findSpots, herd, petReach } from './wild.mjs';
import { drawMini, drawWhole, landPicture, placesAt } from './map.mjs';
import { chapters, discoveries } from './notebook.mjs';
import { swimmerAt, swimmers } from './deep.mjs';
import { onWall, rideAt } from './peak.mjs';
import { createScope } from './scope.mjs';
import { createSound } from './sound.mjs';
import { createPrediction, createTimeline, createTrack } from './motion.mjs';
import { straighten, walkRoute } from './route.mjs';
import { createFriends } from './friends.mjs';
import { createExtras } from './extras.mjs';
import { beastNow } from './hunt.mjs';
import { racePace } from './park.mjs';
import { closeGesturePose, createTableScene, drawAnimal, drawGardenMotion, drawFace, drawMarket, drawChatBubble, drawCloseGesture, drawFishing, drawLoveHouse, loadIllustrations, makeBackground,
  seatPositions, stageHeight, stageWidth } from './art.mjs';
import { bedOf, botAnimals, bounds, canFish, closeActions, gardenActions, height, inGestureRange, loveHouse, move, nearby,
  fields, nearHouse, paceAt, pondDistance, poopDuration, regionAt, regions, roomCapacity, speed, tables, width, zoneOf } from './world.mjs';

const element = id => document.getElementById(id);
let canvas = element('garden');
// The 3D view draws everything once it has loaded. `ctx` is only set for the flat 2D fallback.
let view, ctx, background;
const dialog = element('game-panel');
const flatTable = createTableScene(element('table-canvas'));
const tableScene = {
  update: (...details) => (view?.table ?? flatTable).update(...details),
  effect: (...details) => (view?.table ?? flatTable).effect(...details),
};
const timeline = createTimeline();
const keys = new Set();
const touch = { pointer: null, x: 0, y: 0 };
const sprites = new Map();
const reactions = new Map();
const speech = new Map();
const impacts = new Map();
const projectiles = [];
const closeGestures = new Map();
let marketThrowUntil = 0;
const poopEffects = new Map();
/** Short body movements for farm work: id → { kind, x, y, started }. */
const works = new Map();
let farm = { fields: [], taken: {} };
let bedInReach, findInReach, beastInReach, sowing, region = 'village';
let garden = { visitors: [], houseActive: false, piles: [] };
let voice;
let voiceUiGeneration = 0;
const gestureButtons = [];
const selected = new Set();
const encoder = new TextEncoder();
const mobile = matchMedia('(max-width: 760px)');
const touchLayout = matchMedia('(pointer: coarse), (max-width: 760px), (orientation: landscape) and (max-height: 550px)');
const glyphs = { corgi: '🐶', cat: '🐈', rabbit: '🐇', panda: '🐼', fox: '🦊', duck: '🦆' };
const controls = { w: 'up', a: 'left', s: 'down', d: 'right',
  arrowup: 'up', arrowleft: 'left', arrowdown: 'down', arrowright: 'right' };
const emojiLabels = { '👋': 'Chào', '❤️': 'Thích', '😂': 'Cười', '🎉': 'Ăn mừng', '😯': 'Ngạc nhiên', '🐾': 'Dấu chân' };

let room = /^#[A-Za-z0-9_-]{22}$/.test(location.hash) ? location.hash.slice(1) : '';
let wallet = { coins: 0, owned: [], outfit: {}, bucket: [], hand: null, goods: {}, manure: 0, found: [] };
let closetSlot = 'hat', ticketIndex = 0, ticketOrder = 1, betSize = 1;
let route = null;
const petLabels = { corgi: 'Corgi', cat: 'Mèo cam', rabbit: 'Thỏ trắng', fox: 'Cáo đỏ', panda: 'Gấu trúc', duck: 'Vịt vàng' };
const selectedAnimal = () => document.querySelector('input[name="animal"]:checked').value;
let socket;
let connected = false;
let identity;
let profile;
let roster = [];
let tableState = {};
let sitting;
let pending;
let self;
let sequence = 0;
let command = 0;
let reconnectDelay = 300;
let reconnectTimer;
let socketTimer;
let toastTimer;
let lastMovement = { x: 0, y: 0, at: 0 };
let countdownTo = 0;
let lastFrame = performance.now();

let lotoHistoryOpen = false;
let actorState = '';
let lastProbe;
let recoveringAt;
let recoveredIn;
let disconnects = 0;
let wireBytes = 0;
let latency = [];
let status = '';
let targetId;
let tableTargetId;
let unread = 0;
let activePane = 'chat';
let utility = 'bag';
const preferStill = matchMedia('(prefers-reduced-motion: reduce)');
const goalKey = () => 'vuon/goals/' + room + '/' + identity;
const clock = new Intl.DateTimeFormat('vi', { hour: '2-digit', minute: '2-digit' });

function recordGoal(goal) {
  if (!identity) return;
  const key = goalKey() + '/' + goal;
  if (!sessionStorage.getItem(key)) sessionStorage.setItem(key, '1');
}

/** The three wishes of the day with what is still missing. */
function orderRows() {
  const day = dayOf(serverTime(performance.now()));
  return [node('strong', '📋 Đơn hàng hôm nay'), ...ordersOf(day).map(order => {
    const done = delivered(wallet, day, order.index), ready = !done && canDeliver(wallet, order), row = node('div', '', 'order' + (done ? ' goal-done' : ''));
    row.append(node('b', order.from + ' cần'), node('span', order.items.map(item => item.icon + ' ' + item.label + ' ' + (done ? item.count : Math.min(stockOf(wallet, item), item.count) + '/' + item.count)).join(' · ')));
    const give = button(done ? '✓ Đã giao' : 'Giao · ' + order.reward + ' xu', () => {
      element('utility-panel').close();
      startTrip(market, 70, () => send('shop', { mode: 'order', order: order.index }));
    }, 'button small' + (ready ? ' primary' : ''));
    give.disabled = !ready;
    row.append(give);
    return row;
  })];
}

function renderUtility() {
  const content = element('utility-content');
  content.replaceChildren();
  element('utility-title').textContent = utility === 'bag' ? 'Túi đồ' : 'Nhiệm vụ trong phòng';
  if (utility === 'bag') {
    content.append(node('strong', wallet.coins + ' xu Meo Meo', 'wallet-balance'),
      node('p', wallet.hand ? 'Đang cầm · ' + wallet.hand.icon + ' ' + wallet.hand.label : 'Tay đang trống'),
      node('strong', 'Xô cá · ' + wallet.bucket.length + ' món'));
    const counts = new Map();
    for (const item of wallet.bucket) {
      const label = item.icon + ' ' + item.label;
      counts.set(label, (counts.get(label) ?? 0) + 1);
    }
    for (const [label,count] of counts) content.append(node('p', label + ' × ' + count));
    if (!counts.size) content.append(node('p','Bạn có thể bỏ cá và đồ câu được vào xô.', 'muted'));
    content.append(node('strong', '🧺 Giỏ nông sản · ' + goodsCount(wallet) + ' món · bán được ' + goodsValue(wallet) + ' xu'));
    const basket = node('div', '', 'basket');
    for (const [id, count] of Object.entries(wallet.goods)) if (count) basket.append(node('span', goods[id].icon + ' ' + goods[id].label + ' × ' + count));
    if (basket.children.length) content.append(basket);
    content.append(node('p', '💩 Phân bón · ' + wallet.manure + ' túi'));
  } else {
    content.append(...orderRows());
    for (const [id,label] of [['chat','Gửi lời chào trong phòng'],['catch','Câu được một món ở hồ'],['table','Ngồi vào một bàn chơi'],['sow','Gieo một hạt giống ở nông trại'],['harvest','Thu hoạch cây đã chín'],['trade','Mang nông sản đi bán']]) {
      const done = Boolean(sessionStorage.getItem(goalKey() + '/' + id));
      content.append(node('p', (done ? '✓  ' : '○  ') + label, done ? 'goal-done' : ''));
    }
    content.append(node('strong', '📖 Sổ khám phá · ' + discoveries.filter(id => wallet.found.includes(id)).length + '/' + discoveries.length));
    for (const { title, entries } of chapters) {
      const pages = node('div', '', 'notebook');
      for (const [id, { icon, label, likes, region: home, way, treat }] of Object.entries(entries)) {
        const known = wallet.found.includes(id), card = node('span', known ? icon : '❔', known ? 'known' : '');
        card.append(node('b', known || !home ? label : '???'), node('small', known && likes ? 'thích ' + goods[likes].icon : known && treat ? 'thích ' + treat : home ? 'ở ' + regions[home].label : known ? 'đã đến' : way ?? 'chưa đến'));
        pages.append(card);
      }
      content.append(node('span', title, 'chapter'), pages);
    }
  }
}
let tableSeats = [];
let seatSignature = '';
let tableCueTimer;
let drawnPlayers = [];
const camera = { width: 900, height: 560, ratio: 1, scale: 1, x: 0, y: 0 };
const tabKey = () => 'vuon/session/' + room;

function node(tag, label = '', className = '') {
  const entry = document.createElement(tag);
  entry.textContent = label;
  entry.className = className;
  return entry;
}

function button(label, click, className = 'button small') {
  const control = node('button', label, className);
  control.type = 'button';
  control.addEventListener('click', click);
  return control;
}

function toast(message) {
  const output = element(dialog.open ? 'table-notice' : 'toast');
  if (/^(Bạn chưa|Lại gần|Cần |Đường đang)/.test(message)) sound.play('oops');
  element(dialog.open ? 'toast' : 'table-notice').hidden = true;
  output.textContent = message;
  output.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { output.hidden = true; }, 4000);
}

const sound = createSound({ changed: showSound });
function showSound() {
  const any = sound.on.music || sound.on.fx;
  element('sound').textContent = any ? '🔊' : '🔇';
  element('sound').setAttribute('aria-pressed', String(any));
  element('music-on').checked = sound.on.music; element('fx-on').checked = sound.on.fx;
}
showSound();
element('sound').onclick = () => { const any = sound.on.music || sound.on.fx; sound.toggle('music', !any); sound.toggle('fx', !any); };
element('music-on').onchange = event => sound.toggle('music', event.target.checked);
element('fx-on').onchange = event => sound.toggle('fx', event.target.checked);
/** Things far away are quieter. */
const nearness = spot => !spot || !self ? 1 : Math.max(0, 1 - Math.hypot(spot.x - self.x, spot.y - self.y) / 620);
const spotOf = id => drawnPlayers.find(player => player.id === id);

function send(type, data = {}) {
  if (socket?.readyState !== WebSocket.OPEN || (!connected && type !== 'join')) return false;
  const message = JSON.stringify({ type, ...data });
  wireBytes += encoder.encode(message).byteLength;
  socket.send(message);
  return true;
}

function setStatus(label) {
  status = label;
  element('connection').textContent = label;
  showNetworkStats();
}

function showNetworkStats() {
  const samples = latency.map(sample => sample.rtt).sort((a, b) => a - b);
  const p95 = samples[Math.ceil(samples.length * .95) - 1];
  const usage = (wireBytes / 1024).toFixed(1) + ' KiB';
  element('network-stats').textContent = [
    status,
    p95 === undefined ? null : 'p95 ' + p95 + ' ms · ' + samples.length + ' mẫu',
    disconnects + ' lần ngắt',
    recoveredIn === undefined ? null : 'Nối lại gần nhất ' + (recoveredIn / 1000).toFixed(1) + ' giây',
    usage + ' dữ liệu WebSocket',
  ].filter(Boolean).join(' · ');
}

function probe() {
  if (!identity || document.hidden || socket?.readyState !== WebSocket.OPEN) return;
  const now = performance.now();
  if (lastProbe !== undefined) {
    if (now - lastProbe >= 9000) socket.close();
    return;
  }
  if (send('ping', { nonce: now })) lastProbe = now;
}

function refreshLobby() {
  element('join-title').textContent = room ? 'Bạn được mời vào vườn' : 'Hẹn nhau trong vườn';
  element('enter').textContent = room ? 'Vào vườn' : 'Tạo phòng';
}

function connect() {
  clearTimeout(reconnectTimer);
  if (!navigator.onLine) {
    setStatus('Đang ngoại tuyến');
    return;
  }
  if (socket && [WebSocket.CONNECTING, WebSocket.OPEN].includes(socket.readyState)) return;
  const session = room ? sessionStorage.getItem(tabKey()) : null;
  if (!profile && !session) return;
  const client = new WebSocket(new URL('/ws', location.origin.replace(/^http/, 'ws')));
  socket = client;
  element('enter').disabled = true;
  setStatus('Đang kết nối…');
  socketTimer = setTimeout(() => client.close(), 6000);
  client.addEventListener('open', () => {
    send('join', { room, session, account: localStorage.getItem('vuon/account'), ...profile });
  });
  client.addEventListener('close', event => {
    if (socket !== client) return;
    clearTimeout(socketTimer);
    connected = false;
    stopVoice();
    element('enter').disabled = false;
    lastProbe = undefined;
    pending = null;
    if (identity && recoveringAt === undefined) {
      recoveringAt = performance.now();
      disconnects++;
    }
    element('table-offline').hidden = false;
    setStatus(navigator.onLine ? 'Đang vào lại…' : 'Đang ngoại tuyến');
    stopMovement();
    if (event.code === 4001) {
      reset('Phiên này đã được mở ở tab khác.');
      return;
    }
    if (navigator.onLine && (profile || (room && sessionStorage.getItem(tabKey())))) {
      reconnectTimer = setTimeout(connect, reconnectDelay);
      reconnectDelay = Math.min(2500, reconnectDelay * 2);
    }
  });
  client.addEventListener('message', ({ data }) => {
    if (socket !== client) return;
    wireBytes += encoder.encode(data).byteLength;
    receive(JSON.parse(data));
  });
}

function reset(message, clearRoom = false) {
  clearTimeout(reconnectTimer);
  clearTimeout(socketTimer);
  stopVoice();
  if (room) sessionStorage.removeItem(tabKey());
  if (clearRoom) {
    room = '';
    history.replaceState(null, '', '/');
  }
  profile = null;
  identity = null;
  connected = false;
  roster = [];
  tableState = {};
  self = null;
  sitting = null;
  pending = null;
  selected.clear();

  actorState = '';
  sprites.clear();
  timeline.clear();
  view?.clear();
  extras.reset();
  marketThrowUntil = 0;
  reactions.clear();
  speech.clear();
  impacts.clear();
  projectiles.length = 0;
  closeGestures.clear();
  poopEffects.clear();
  garden = { visitors: [], houseActive: false, piles: [] };
  element('poop-action').hidden = true;
  closeTarget();
  closeTableTools();
  tableScene.update(undefined, [], undefined);
  route = null;
  document.body.classList.remove('in-room', 'drawer-open');
  for (const id of ['closet','child-panel','profile-panel','utility-panel']) if (element(id).open) element(id).close();
  for (const id of ['wallet','drawer','wardrobe-open']) element(id).hidden = true;
  element('drawer').setAttribute('aria-expanded','false');
  unread = 0; element('unread').hidden = true;
  if (socket) {
    const previous = socket;
    socket = null;
    previous.close();
  }
  lastProbe = undefined;
  recoveringAt = undefined;
  recoveredIn = undefined;
  disconnects = 0;
  wireBytes = 0;
  latency = [];
  setStatus('');
  element('enter').disabled = false;
  element('lobby').hidden = false;
  for (const id of ['sidebar', 'invite', 'scene-hud', 'walk-pad', 'controls-hint', 'fish-counter']) element(id).hidden = true;
  if (dialog.open) dialog.close();
  if (element('invite-panel').open) element('invite-panel').close();
  refreshLobby();
  toast(message);
}

function receive(event) {
  switch (event.type) {
    case 'error':
      if (['session', 'room'].includes(event.code)) reset(event.message, event.code === 'room');
      else if (['full', 'profile'].includes(event.code)) reset(event.message);
      else if (element('closet').open) element('closet-notice').textContent = event.message;
      else toast(event.message);
      pending = null;
      return;
    case 'welcome':
      clearTimeout(socketTimer);
      connected = true;
      identity = event.id;
      room = event.room;
      friendsAddress = event.share;
      localStorage.setItem('vuon/account',event.account);
      element('restore-code').value = '';
      for (const id of ['wallet','drawer','wardrobe-open']) element(id).hidden = false;
      updateWallet(event.wallet);
      sessionStorage.setItem(tabKey(), event.session);
      history.replaceState(null, '', '/#' + room);
      reconnectDelay = 300;
      self = null;
      profile = null;
      if (recoveringAt !== undefined) {
        recoveredIn = Math.round(performance.now() - recoveringAt);
        recoveringAt = undefined;
      }
      element('table-offline').hidden = true;
      setStatus('Đã kết nối');
      probe();
      element('lobby').hidden = true;
      document.body.classList.add('in-room');
      for (const id of ['sidebar', 'invite', 'scene-hud', 'controls-hint', 'fish-counter']) element(id).hidden = false;
      updateTouchControls();
      element('messages').replaceChildren();
      element('poop-action').hidden = false;
      timeline.observe(event.time, performance.now());
      if (event.garden) garden = event.garden;
      if (event.farm) farm = event.farm;
      extras.sync(event);
      element('minimap').hidden = false;
      for (const message of event.chat) appendChat(message);
      updateRoster(event.players, event.time);
      updateTables(event.tables);
      break;
    case 'farm': farm = { fields: event.fields, taken: event.taken }; view?.soil(); break;
    case 'work':
      works.set(event.id, { ...event, started: performance.now() });
      view?.work(event);
      sound.play(event.kind === 'clear' ? 'sow' : event.kind, nearness(event));
      if (event.id === identity && ['sow', 'harvest'].includes(event.kind)) recordGoal(event.kind);
      break;
    case 'beast': {
      const index = herd.findIndex(({ id }) => id === event.beast), spot = index < 0 ? null : beastSpot(index);
      if (!spot) break;
      works.set(event.id, { kind: event.act, x: spot.x, y: spot.y, started: performance.now() });
      view?.cheerBeast(event.beast, performance.now());
      sound.call(herd[index].kind, nearness(spot));
      break;
    }
    case 'snapshot':
      timeline.observe(event.time, performance.now());
      if (event.garden) garden = event.garden;
      updateRoster(event.players, event.time);
      break;
    case 'voice-peers':
    case 'voice-signal':
      voice?.receive(event);
      break;
    case 'poop-start':
      poopEffects.set(event.id, performance.now());
      sound.play('poop', nearness(spotOf(event.id)));
      if (event.id === identity) stopMovement();
      break;
    case 'tables': updateTables(event.tables); break;
    case 'table-effect': receiveTableEffect(event); break;
    case 'chat':
      if (event.id === identity) recordGoal('chat');
      else if (!document.body.classList.contains('drawer-open') || activePane !== 'chat' || dialog.open) {
        element('unread').hidden = false;
        element('unread').textContent = String(Math.min(99, ++unread));
      }
      appendChat(event);
      speech.set(event.id, { value: event.value, expires: performance.now() + 5500 });
      sound.play('chat');
      break;
    case 'emoji':
      // Already shown when the button was pressed.
      if (event.id === identity && performance.now() - cheeredAt < 1500 && !sitting) break;
      showEmoji(event);
      break;
    case 'wallet': updateWallet(event.wallet); break;
    case 'notice':
      toast(event.message);
      if (/^(Khám phá|Bạn mới quen)/.test(event.message)) sound.play('discover');
      break;
    case 'return-junk':
      marketThrowUntil = performance.now() + 480 + (event.icons.length - 1) * 180;
      event.icons.forEach((icon, index) => projectiles.push({ ...event, action:'slipper', icon, started:performance.now()+index*180 }));
      break;
    case 'caught':
      if (event.id === identity) recordGoal('catch');
      sound.play('caught', nearness(spotOf(event.id)));
      reactions.set(event.id, { value: event.icon, expires: performance.now() + 2400 });
      if (event.id === identity) toast(event.category === 'fish' ? 'Câu được ' + event.label + ' · ' + event.price + ' xu tại quầy' : 'Vớt được ' + event.label + '!');
      break;
    case 'prank':
      if (Object.hasOwn(gardenActions, event.action)) {
        if (projectiles.length >= 18) projectiles.shift();
        projectiles.push({ ...event, started: performance.now() });
        sound.play('toss', nearness(event.from));
        if (event.target === identity) toast(playerName(event.id) + ' · ' + gardenActions[event.action].label);
      }
      break;
    case 'gesture':
      if (Object.hasOwn(closeActions, event.action)) {
        for (const [id, active] of closeGestures) {
          if ([event.id, event.target].some(guest => guest === active.id || guest === active.target)) {
            closeGestures.delete(id);
          }
        }
        closeGestures.set(event.id, { ...event, started: performance.now() });
        sound.play(event.action === 'hug' ? 'hug' : 'bonk', nearness(spotOf(event.id)));
        if (event.id === identity || event.target === identity) {
          closeTarget();
          stopMovement();
        }
      }
      break;
    case 'pong':
      if (lastProbe !== undefined && event.nonce === lastProbe) {
        const now = performance.now();
        const rtt = Math.round(now - lastProbe);
        lastProbe = undefined;
        latency = latency.filter(sample => now - sample.at < 1800000);
        latency.push({ at: now, rtt });
        setStatus(rtt + ' ms');
      }
      break;
    default:
      extras.receive(event);
      if (event.type === 'sea' || event.type === 'peak') view?.[event.type](event, performance.now());
  }
}

let cheeredAt = -Infinity;
function showEmoji(event) {
  sound.play('emoji', nearness(spotOf(event.id)));
  sound.call(roster.find(player => player.id === event.id)?.animal, nearness(spotOf(event.id)) * .8);
  if (sitting && tableState[sitting].seats.includes(event.id)) tableScene.effect({ ...event, kind: 'emoji' }, performance.now());
  else reactions.set(event.id, { value: event.value, expires: performance.now() + 2400 });
}

const playerName = id => roster.find(player => player.id === id)?.name ||
  Object.values(tableState).map(table => table.bots?.[id] ?? table.game?.botNames?.[id]).find(Boolean) ||
  'Người chơi';

function updateRoster(players, time) {
  roster = players;
  if (targetId && !players.some(player => player.id === targetId && player.online)) closeTarget();
  const signature = JSON.stringify(players.map(({ id, name, animal, online }) => [id, name, animal, online]));
  if (signature !== actorState) {
    actorState = signature;
    element('players').replaceChildren(...players.map(player => {
      const label = glyphs[player.animal] + ' ' + player.name +
        (player.id === identity ? ' (bạn)' : '') + (player.online ? '' : ' · mất mạng');
      const item = node('li');
      if (player.id === identity || !player.online) item.textContent = label;
      else item.append(button(label, () => {
        const point = view ? view.locate(player.id) : drawnPlayers.find(entry => entry.id === player.id);
        if (view) openTarget(player, point?.x ?? camera.width / 2, point?.y ?? camera.height / 2);
        else openTarget(player, point ? camera.x + point.x * camera.scale : camera.width / 2,
          point ? camera.y + (point.y - 25) * camera.scale : camera.height / 2);
      }, 'player-target'));
      return item;
    }));
    element('population').textContent = players.filter(player => player.online).length + '/' + roomCapacity;
    drawTables();
  }
  for (const id of sprites.keys()) if (!players.some(player => player.id === id)) sprites.delete(id);
  for (const player of players) {
    if (player.id === identity) {
      const settled = !player.push && player.sequence >= sequence && !lastMovement.x && !lastMovement.y;
      sequence = Math.max(sequence, player.sequence);
      self ??= createPrediction(player);
      self.confirm(player, settled, paceAt(player, player.ride) * (player.fun ? 1.42 : 1));
      self.confirmed = player;
      element('fish-counter').textContent = '🎣 ' + player.fishCount + ' cá · ' + player.objectCount + ' đồ vật';
    } else if (sprites.has(player.id)) sprites.get(player.id).add(player, time);
    else sprites.set(player.id, createTrack(player, time));
  }
  if (sitting) refreshTableScene();
  if (targetId) refreshGestureOptions();
}

/** Address for invitations while this browser sits next to the server and uses its short way. */
let friendsAddress;
function appendChat(event) {
  const messages = element('messages');
  const mine = event.id === identity;
  const follow = mine || messages.scrollHeight - messages.scrollTop - messages.clientHeight < 48;
  const line = node('div', '', 'chat-line' + (mine ? ' mine' : ''));
  const author = node('strong', (glyphs[event.animal] ?? '🐾') + ' ' + (mine ? 'Bạn' : event.name), 'chat-author');
  if (event.at) author.append(node('time', clock.format(event.at)));
  line.append(author, node('p', event.value, 'chat-text'));
  messages.append(line);
  if (messages.children.length > 50) messages.firstChild.remove();
  if (follow) messages.scrollTop = messages.scrollHeight;
}

function tableInReach() {
  if (!self?.confirmed || sitting || self.confirmed.fun || self.confirmed.behind) return null;
  return Object.keys(tables).find(key => nearby(self.confirmed, tables[key])) || null;
}

function voiceState(mode, label, blocked = false) {
  const control = element('voice-toggle');
  control.textContent = mode === 'off' ? '🎙 Nói trực tiếp' : '🎙 Tắt mic';
  control.setAttribute('aria-pressed', String(mode === 'on'));
  const status = element('voice-status');
  status.textContent = label;
  status.hidden = label === 'Chat chữ';
  element('voice-listen').hidden = !blocked;
  // Music steps back while people talk.
  sound.duck(mode === 'on');
}

function stopVoice() {
  voiceUiGeneration++;
  voice?.stop(false);
}

async function toggleVoice() {
  if (!connected) return;
  if (voice) return voice.toggle(identity);
  const attempt = ++voiceUiGeneration;
  try {
    const { createVoice } = await import('/voice.mjs');
    if (attempt !== voiceUiGeneration || !connected) return;
    voice = createVoice({ send, state: voiceState });
    await voice.toggle(identity);
  } catch {
    if (attempt === voiceUiGeneration) voiceState('off', 'Không tải được chat giọng nói. Thử tải lại trang.');
  }
}

function tryHouse() {
  if (!connected || !self?.confirmed) return;
  stopMovement();
  send('house');
}

function tryFishing() {
  if (!self?.confirmed || sitting) return;
  if (!canFish(self.confirmed)) {
    toast('Đi đến bờ hồ hoặc bờ biển để thả cần.');
    return;
  }
  stopMovement();
  sound.play('cast');
  if (!send('fish')) toast('Đang mất kết nối.');
}

function closeTarget() {
  targetId = undefined;
  element('target-menu').hidden = true;
}

function refreshGestureOptions() {
  const own = self?.confirmed;
  const target = roster.find(player => player.id === targetId);
  const atTable = Object.values(tableState).some(table => table.seats.includes(targetId));
  const show = own && target?.online && !atTable && inGestureRange(own, target);
  for (const control of gestureButtons) control.hidden = !show;
}

function closeTableTarget() {
  tableTargetId = undefined;
  element('table-target').hidden = true;
}

function toggleTableEmoji(open) {
  element('table-emojis').hidden = !open;
  element('table-emoji-toggle').setAttribute('aria-expanded', String(open));
}

function closeTableTools() {
  closeTableTarget();
  toggleTableEmoji(false);
  clearTimeout(tableCueTimer);
  element('table-cue').textContent = '';
  seatSignature = '';
}

function openTableTarget(seat) {
  if (!connected || !seat?.online || seat.id === identity) return;
  tableTargetId = seat.id;
  toggleTableEmoji(false);
  const stage = element('table-stage');
  const menu = element('table-target');
  element('table-target-name').textContent = seat.name;
  menu.hidden = false;
  const x = seat.x * stage.clientWidth / stageWidth;
  const y = seat.y * stage.clientHeight / stageHeight;
  menu.style.left = Math.max(6, Math.min(stage.clientWidth - menu.offsetWidth - 6, x + 22)) + 'px';
  menu.style.top = Math.max(6, Math.min(stage.clientHeight - menu.offsetHeight - 6, y - 30)) + 'px';
  element('table-target-actions').firstElementChild?.focus({ preventScroll: true });
}

function refreshTableScene() {
  const table = tableState[sitting];
  if (!table) return;
  const ownCorner = view && ['blackjack', 'tienlen'].includes(sitting) ? { x: 236, y: 344 } : {};
  tableSeats = seatPositions(table.seats, identity, sitting).map(place => {
    // In 3D the own animal sits to the side of the card tables, so it never covers the cards.
    const position = place.id === identity ? { ...place, ...ownCorner } : place;
    const avatar = roster.find(player => player.id === position.id);
    const bot = Boolean(table.bots?.[position.id]);
    return { ...position, name: playerName(position.id), bot, online: bot || Boolean(avatar?.online),
      animal: bot ? botAnimals[Number(position.id.split('-').at(-1))] : avatar?.animal ?? 'corgi',
      outfit: avatar?.outfit, current: table.game?.status === 'playing' && table.game?.turn === position.id,
      host: table.host === position.id, dealer: ['blackjack','tienlen'].includes(sitting) && (table.game?.dealer ?? table.host) === position.id };
  });
  tableScene.update(sitting, tableSeats, table.game);
  if (tableTargetId && !tableSeats.some(seat => seat.id === tableTargetId && seat.online)) closeTableTarget();
  const signature = JSON.stringify([tableSeats, table.game?.hands]);
  if (seatSignature === signature) return;
  seatSignature = signature;
  element('table-seats').replaceChildren(...tableSeats.map(seat => {
    const own = seat.id === identity;
    const label = seat.name + (own ? ' · bạn' : seat.bot ? ' · bot' : '') +
      (seat.host ? ' · chủ bàn' : '') + (seat.dealer ? ' · cái' : '') + (!seat.online ? ' · mất mạng' : '');
    const badge = own || !seat.online ? node('div', '', 'table-seat') :
      button('', () => openTableTarget(tableSeats.find(entry => entry.id === seat.id)), 'table-seat');
    badge.style.left = seat.x / stageWidth * 100 + '%';
    badge.style.top = seat.y / stageHeight * 100 + '%';
    if (seat.current) badge.classList.add('current-seat');
    const remaining = table.game?.hands?.[seat.id];
    badge.append(node('span', (seat.current ? (sitting === 'blackjack' ? '▼ Rút · ' : '▼ Đánh · ') : '') + label + (Number.isInteger(remaining) ? ' · ' + remaining + ' lá' : '')));
    if (!own && seat.online) badge.setAttribute('aria-label', 'Tương tác với ' + label);
    return badge;
  }));
}

function receiveTableEffect(event) {
  if (!sitting || event.table !== sitting || event.round !== tableState[sitting]?.game?.round) return;
  tableScene.effect(event, performance.now());
  sound.play({ kinh: 'discover', prank: 'splat', emoji: 'emoji', mark: 'tap' }[event.kind] ?? 'card');
  if (event.kind === 'kinh' || event.kind === 'deal') {
    element('table-cue').textContent = playerName(event.id) +
      (event.kind === 'kinh' ? ' báo Kinh!' : ' đang chia bài…');
    clearTimeout(tableCueTimer);
    tableCueTimer = setTimeout(() => { element('table-cue').textContent = ''; }, 2200);
  }
}

function openTarget(target, x, y) {
  if (!connected || !target.online || target.id === identity) return;
  targetId = target.id;
  stopMovement();
  refreshGestureOptions();
  const menu = element('target-menu');
  element('target-name').textContent = target.name;
  menu.hidden = false;
  menu.style.left = Math.max(8, Math.min(camera.width - menu.offsetWidth - 8, x + 12)) + 'px';
  menu.style.top = Math.max(8, Math.min(camera.height - menu.offsetHeight - 8, y - 24)) + 'px';
  element('target-actions').firstElementChild?.focus({ preventScroll: true });
}

function updateTouchControls() {
  element('walk-pad').hidden = !identity;
}

function sit(kind) {
  if (!send('seat', { table: kind })) toast('Đang mất kết nối.');
  else pending = kind;
}

function drawTables() {
  const rows = Object.entries(tables).map(([kind, table]) => {
    const state = tableState[kind];
    const row = node('div', '', 'table-row game-' + kind);
    const count = state?.seats.length || 0;
    const full = kind === 'tienlen' && sitting !== kind && (count >= table.capacity ||
      count - Object.keys(state?.bots ?? {}).length >= table.humanLimit);
    const enter = button(sitting === kind ? 'Mở bàn' : full ? 'Đủ ghế' : 'Đến bàn', () => {
      if (sitting === kind && !dialog.open) { stopMovement(); dialog.showModal(); }
      else if (sitting === kind) return;
      else {
        document.body.classList.remove('drawer-open');
        element('drawer').setAttribute('aria-expanded','false');
        startTrip(table,108,()=>sit(kind));
      }
    });
    enter.disabled = full;
    const badge = node('span', {loto:'90',blackjack:'A♠',tienlen:'2♥',baucua:'⚄'}[kind], 'table-glyph');
    const title = node('div','', 'table-description');
    title.append(node('strong',table.label),node('small',count+'/'+table.capacity+' ghế' + (state?.game?.status === 'playing' ? ' · Đang chơi' : '')));
    row.append(badge, title, enter);
    return row;
  });
  element('table-list').replaceChildren(...rows);
}

function tableSounds(before, game) {
  if (!game) return;
  if (game.phase === 'shake' && before?.phase !== 'shake') sound.play('dice');
  else if (game.phase === 'result' && before?.phase === 'shake' || game.status === 'finished' && before?.status === 'playing' && before.round === game.round) {
    const net = game.net?.[identity] ?? (game.paid || 0);
    sound.play(game.winners?.includes(identity) || net > 0 ? 'win' : net < 0 || game.winners?.length ? 'lose' : 'open');
  } else if (game.called?.length > (before?.called?.length ?? 0)) sound.play('pick');
}

function updateTables(next) {
  const previous = tableState[sitting];
  const previousTable = sitting;
  tableState = next;
  sitting = Object.keys(next).find(kind => next[kind].seats.includes(identity));
  if (targetId) refreshGestureOptions();
  if (pending === sitting) pending = null;
  drawTables();
  if (sitting) {
    const current = next[sitting];
    ticketOrder = current.ticketCounts?.[identity] ?? 1;
    if (previous?.game?.round !== current.game?.round) ticketIndex = 0;
    const game = current.game;
    if (previousTable !== sitting || previous?.game?.round !== game?.round) closeTableTools();
    refreshTableScene();
    countdownTo = game?.status === 'playing' ? performance.now() + game.remaining : 0;
    if (previousTable !== sitting || previous?.game?.round !== game?.round) selected.clear();
    else for (const card of selected) if (!game?.privateCards?.includes(card)) selected.delete(card);
    if (previousTable !== sitting || previous?.game?.round !== game?.round ||
      previous?.game?.revision !== game?.revision || previous?.game?.status !== game?.status ||
      previous?.host !== current.host || previous?.seats.join() !== current.seats.join() ||
      JSON.stringify(previous?.ticketCounts) !== JSON.stringify(current.ticketCounts)) drawGame();
    tableSounds(previous?.game, game);
    if (!preferStill.matches && game && previous?.game?.revision !== game.revision) {
      let reveal;
      if (game.called?.length > (previous?.game?.called?.length ?? 0)) reveal = dialog.querySelector('.loto-number');
      if (game.last && (game.last.cards.join() !== previous?.game?.last?.cards.join() || game.last.id !== previous?.game?.last?.id)) reveal = dialog.querySelector('.card-board .cards');
      if (game.phase === 'result' && previous?.game?.phase !== 'result') reveal = dialog.querySelector('.dice-result');
      reveal?.animate([{ opacity: .45, transform: 'translateY(-6px) scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: 210, easing: 'ease-out' });
    }
    if (!dialog.open) {
      recordGoal('table');
      stopMovement();
      dialog.showModal();
    }
  } else {
    if (previousTable) {
      closeTableTools();
      tableScene.update(undefined, [], undefined);
    }
    if (dialog.open) dialog.close();
  }
}

function action(mode, details = {}) {
  const game = tableState[sitting]?.game;
  if (!game) return;
  if (!send('action', { table: sitting, round: game.round, revision: game.revision,
    actionId: Date.now().toString(36) + '-' + (++command), mode, ...details })) toast('Đang mất kết nối.');
}

const suits = ['♠', '♣', '♦', '♥'];
const ranks = ['3','4','5','6','7','8','9','10','J','Q','K','A','2'];
const cardLabel = card => ranks[Math.floor(card / 4)] + suits[card % 4];
const suitNames = ['bích', 'chuồn', 'rô', 'cơ'];
const formatCards = cards => cards.map(cardLabel).join('  ');

function drawGame() {
  const content = element('game-content');
  const { seats, game, bots = {}, host } = tableState[sitting];
  dialog.dataset.kind = sitting;
  dialog.dataset.phase = game?.status ?? 'waiting';
  element('table-center').replaceChildren();
  element('game-title').textContent = tables[sitting].label;
  content.replaceChildren();
  const members = node('div', '', 'seat-list');
  for (const id of seats) {
    const label = (bots[id] ? 'Bot · ' : '') + playerName(id) +
      (id === host ? (sitting === 'blackjack' ? ' · Nhà cái' : ' · Chủ bàn') : '') +
      (sitting === 'loto' && game?.status !== 'playing' ? ' · ' + (tableState[sitting].ticketCounts[id] ?? 1) + ' vé' : '');
    members.append(node('span', label, 'seat-chip'));
  }
  const isHost = host === identity;
  const start = () => send('start', { table: sitting, round: game?.round ?? 0 });
  if (sitting === 'baucua') {
    if (game) drawDice(content, game);
    if (!game || game.phase === 'result') {
      if (isHost) content.append(button(game ? 'Mở lượt cược mới' : 'Bắt đầu đặt cược', start, 'button primary'));
      else if (!game) content.append(node('p', 'Đang chờ ' + playerName(host) + ' mở lượt cược.', 'muted'));
    }
    return;
  }
  if (game?.status !== 'playing') content.append(members);
  if (game?.prize) content.append(node('strong', (sitting === 'loto' ? 'Quỹ vé' : 'Thưởng nhất bàn') + ' · ' + game.prize + ' xu'));
  if (sitting === 'blackjack') {
    const rules = node('details');
    rules.append(node('summary','Luật Xì dách'), node('p','Xì bàn là hai Át. Xì dách là Át với 10, J, Q hoặc K trong hai lá đầu. Xì bàn > Xì dách > ngũ linh > điểm thường. Át tính 1, 10 hoặc 11. Tối đa 5 lá. Cái so riêng với từng dân, đồng hạng và điểm thì cái ăn. Từ 16 điểm mới được dằn. Mỗi tụ ăn/thua 5 xu. Nếu bên thắng có xì bàn hoặc ngũ linh, mỗi bên cộng/trừ 10 xu.', 'muted'));
    content.append(rules);
  }
  if (!game || game.status === 'finished') {
    if (game) {
      content.append(node('strong', game.matchups ? 'Kết quả từng tụ' : game.winners.length ? '🎉 Thắng ván: ' + game.winners.map(playerName).join(', ') : 'Ván đã kết thúc', 'game-result'));
      if (game.net?.[identity] !== undefined) {
        const net = game.net[identity];
        content.append(node('strong','Kết quả ví của bạn · ' + (net > 0 ? '+' : '') + net + ' xu'));
      }
      if (game.reason) content.append(node('p', game.reason, 'muted'));
      if (game.scores?.[game.dealer]) {
        const dealer = game.scores[game.dealer];
        content.append(node('strong','Nhà cái ' + playerName(game.dealer) + ' · ' + (dealer.rank || dealer.points+' điểm')));
      }
      if (game.matchups) for (const [id, outcome] of Object.entries(game.matchups)) {
        const result = { guest: 'thắng nhà cái', dealer: 'thua nhà cái', tie: 'hòa' }[outcome];
        const hand = game.scores?.[id];
        const delta = game.net?.[id];
        const money = delta === undefined ? '' : ' · ' + (delta > 0 ? '+' : '') + delta + ' xu';
        if (outcome) content.append(node('p', playerName(id) + (hand ? ' · ' + (hand.rank || hand.points+' điểm') : '') + ' · ' + result + money));
      }
      if (game.kind === 'blackjack' && game.privateCards?.length) {
        content.append(node('p', 'Bài của bạn · ' + formatCards(game.privateCards), 'muted'));
      }
    }
    content.append(node('p', isHost ? (seats.length === 1 ? 'Chơi ngay với một bot hoặc mời bạn vào bàn.' : 'Bạn có thể bắt đầu ván ngay.') : 'Đang chờ chủ bàn ' + playerName(host) + ' bắt đầu.', 'muted'));
    const actions = node('div', '', 'bot-actions');
    if (host === identity) {
      const add = button('＋ Thêm bot', () => send('bot', { mode: 'add', table: sitting }));
      add.disabled = seats.length >= tables[sitting].capacity || Object.keys(bots).length >= tables[sitting].botLimit;
      actions.append(add);
      for (const [id, name] of Object.entries(bots)) {
        actions.append(button('Bỏ ' + name, () => send('bot', { mode: 'remove', table: sitting, botId: id })));
      }
    }
    if (sitting === 'loto') {
      content.append(node('strong','Số vé của bạn · 5 xu mỗi vé'));
      const options = node('div','','tabs');
      for (let n = 1; n <= 5; n++) {
        const pick = button(n+' vé', () => send('tickets', { table:sitting, tickets:n, round:game?.round ?? 0 }));
        pick.disabled = spendable(wallet) < n * stakeUnit;
        pick.setAttribute('aria-pressed', String(n === ticketOrder));
        options.append(pick);
      }
      content.append(options);
    } else if (sitting === 'blackjack') {
      content.append(node('p','Mỗi tụ ±5 xu. Xì bàn hoặc ngũ linh thắng ±10 xu.','muted'));
    } else {
      content.append(node('p','Thắng +' + Math.max(2, seats.length) * stakeUnit + ' xu · Thua −5 xu · Miễn phí vào ván.','muted'));
    }
    const needed = requiredCoins(sitting, ticketOrder, host === identity, seats.length);
    content.append(actions);
    if (isHost) {
      const play = button((game ? 'Chơi ván mới' : 'Bắt đầu') + (sitting === 'loto' ? ' · ' + needed + ' xu' : ''), start, 'button primary');
      // The server calculates the final seats, including guests returning to the garden.
      content.append(play);
    } else if (spendable(wallet) < needed) content.append(node('p','Bạn cần ' + needed + ' xu để tham gia ván kế tiếp.', 'muted'));
    return;
  }
  const timer = node('p', '', 'muted');
  timer.id = 'round-timer';
  content.append(timer);
  if (sitting === 'loto') {
    const stage = node('div', '', 'loto-stage');
    const number = node('strong', String(game.called.at(-1) ?? '–'), 'loto-number');
    number.setAttribute('aria-label', game.called.length ? 'Số vừa gọi: ' + game.called.at(-1) : 'Chưa gọi số');
    const info = node('div');
    info.append(node('strong', game.confirming ? 'Đang xác nhận Kinh' : 'Số vừa gọi'));
    const history = node('div', '', 'loto-history');
    history.setAttribute('aria-label', 'Tám số gần nhất');
    for (const value of game.called.slice(-8)) history.append(node('span', String(value)));
    info.append(history, node('p', game.called.length + '/90 số đã gọi', 'muted'));
    stage.append(number, info);
    const allNumbers = node('details');
    allNumbers.append(node('summary', 'Xem toàn bộ số đã gọi', 'muted'),
      node('p', game.called.join(', ') || 'Chưa có số.', 'muted'));
    allNumbers.open = lotoHistoryOpen;
    allNumbers.addEventListener('toggle', () => { if (allNumbers.isConnected) lotoHistoryOpen = allNumbers.open; });
    content.append(stage, allNumbers);
    if (game.ticket) {
      const marks = new Set(game.marks);
      const called = new Set(game.called);
      const tickets = game.tickets;
      const rowsComplete = tickets.flat().filter(row => row.every(n => marks.has(n))).length;
      const tabs = node('div','','tabs ticket-tabs');
      tickets.forEach((ticket,i) => {
        const waiting = ticket.flat().some(n => called.has(n) && !marks.has(n));
        const tab = button('Vé ' + (i+1) + (waiting ? ' •' : ''), () => {ticketIndex=i;drawGame();});
        tab.setAttribute('aria-pressed', String(ticketIndex===i));
        tabs.append(tab);
      });
      content.append(tabs);
      for (const numbers of tickets[ticketIndex]) {
        const count = numbers.filter(number => marks.has(number)).length;
        const row = node('div', '', 'loto-row ticket-grid' + (count === numbers.length ? ' completed' : ''));
        for (let col = 0; col < 9; col++) {
          const value = numbers.find(n => Math.min(8,Math.floor(n/10)) === col);
          if (value === undefined) { row.append(node('span','','blank-cell')); continue; }
          const marked = marks.has(value);
          const tile = button(String(value), () => action('mark', { number: value }),
            'button ' + (marked ? 'marked' : called.has(value) ? 'called' : ''));
          tile.disabled = marked || !called.has(value);
          tile.setAttribute('aria-pressed', String(marked));
          row.append(tile);
        }
        content.append(row);
      }
      const reported = game.claims.includes(identity);
      const claim = button(reported ? '✓ Đã báo Kinh' : 'Báo Kinh!', () => action('claim'), 'button primary');
      claim.disabled = reported || !rowsComplete;
      const footer = node('div', '', 'loto-footer');
      footer.append(node('p', rowsComplete ? rowsComplete + ' hàng đã đủ' : 'Chạm số sáng để đánh dấu.', 'muted'), claim);
      content.append(footer);
    }
    return;
  }
  const yourTurn = game.turn === identity;
  const canPlay = yourTurn || game.canInterrupt;
  if (Number.isInteger(game.points)) {
    content.append(node('p', 'Bài của bạn · ' + game.points + ' điểm' + (game.handRank ? ' · ' + game.handRank : ''), 'muted'));
  }
  content.append(node('strong', (yourTurn ? 'Bạn' : playerName(game.turn)) + (sitting === 'blackjack' ? ' đang rút bài' : ' đang đánh bài'), 'turn-banner'));

  const board = node('div', '', 'card-board');
  const deck = node('div', '', 'deck');
  const stock = sitting === 'blackjack' ?
    button('♠', () => action('draw'), 'deck-back') : node('span', '♠', 'deck-back');
  if (sitting === 'blackjack') {
    stock.disabled = !yourTurn;
    stock.setAttribute('aria-label', 'Rút lá từ bộ bài');
  }
  deck.append(stock, node('span', Number.isInteger(game.deckCount) ? game.deckCount + ' lá' : 'Bộ bài'));
  board.append(deck);
  if (sitting === 'tienlen') {
    const middle = node('div');
    middle.append(node('p', game.last ? playerName(game.last.id) + ' vừa đánh' : 'Mở vòng bằng một bộ hợp lệ.'));
    if (game.last) {
      const played = node('div', '', 'cards');
      for (const card of game.last.cards) played.append(node('span', cardLabel(card), 'card' + (card % 4 >= 2 ? ' red' : '')));
      middle.append(played);
    }
    board.append(middle);
    if (game.canInterrupt) content.append(node('p', 'Có thể chặt ngoài lượt bằng bốn đôi thông.', 'muted'));
  } else board.append(node('p', 'Chạm bộ bài để rút khi đến lượt.', 'muted'));
  element('table-center').append(board);
  const hand = node('div', '', 'cards own-hand');
  for (const card of game.privateCards) {
    const color = card % 4 >= 2 ? ' red' : '';
    const baseClasses = 'button card' + color;
    const tile = button('', () => {
      if (sitting !== 'tienlen') return;
      if (selected.has(card)) selected.delete(card);
      else selected.add(card);
      tile.classList.toggle('selected', selected.has(card));
      tile.setAttribute('aria-pressed', String(selected.has(card)));
      main.disabled = !canPlay || selected.size === 0;
    }, baseClasses + (selected.has(card) ? ' selected' : ''));
    tile.append(node('span', ranks[Math.floor(card / 4)]), node('span', suits[card % 4]));
    tile.setAttribute('aria-label', ranks[Math.floor(card / 4)] + ' ' + suitNames[card % 4]);
    if (sitting === 'tienlen') tile.setAttribute('aria-pressed', String(selected.has(card)));
    else tile.disabled = true;
    hand.append(tile);
  }
  content.append(hand);
  const controls = node('div', '', 'game-buttons');
  const draw = sitting === 'blackjack';
  const main = button(draw ? 'Rút lá' : 'Đánh bài', () =>
    draw ? action('draw') : action('play', { cards: [...selected] }), 'button primary');
  const pass = button(draw ? (game.points < 16 ? 'Dằn từ 16 điểm' : 'Dằn') : 'Bỏ lượt', () => action(draw ? 'stand' : 'pass'));
  main.disabled = !canPlay || (!draw && selected.size === 0);
  pass.disabled = !yourTurn || (draw ? game.points < 16 : !game.last);
  controls.append(pass, main);
  content.append(controls);
}

function updateWallet(next) {
  if (next.coins > wallet.coins && next.escrow === wallet.escrow) sound.play('coin');
  else if (JSON.stringify(next.outfit) !== JSON.stringify(wallet.outfit)) sound.play('wear');
  wallet = next;
  element('wallet').textContent = '◉ ' + wallet.coins + ' xu Meo Meo';
  if (element('closet').open) drawCloset();
  if (element('utility-panel').open) renderUtility();
  if (element('seed-panel').open) drawSeeds();
  if (sitting && tableState[sitting]) drawGame();
}

function drawDice(content, game) {
  if (!game) return;
  const open = game.phase === 'bet';
  const header = node('div','','dice-header');
  const heading = open ? 'Đang nhận cược' : game.phase==='shake' ? 'Nhà cái đang lắc' : 'Kết quả lần lắc';
  header.append(node('strong',heading),node('span',wallet.coins+' xu trong ví'));
  content.append(header);
  const timer = node('strong','','turn-banner');timer.id='round-timer';content.append(timer);
  const totalBet = Object.values(game.mine).reduce((sum, value) => sum + value, 0);
  if (game.dice) {
    const result = node('p', game.dice.map(face => faces[face][0]).join('　'), 'dice-result');
    if (game.paid !== undefined) {
      const net = game.paid - totalBet;
      result.append('　Nhận ' + game.paid + ' xu · Kết quả ' + (net > 0 ? '+' : '') + net + ' xu');
    }
    content.append(result);
  }
  const help=node('details','','bet-help');
  help.append(node('summary','Đã đặt ' + totalBet + ' xu · Cách trả xu'),
    node('p','Chỉ trừ số xu đã đặt. Chạm nhiều cửa để đặt thêm. Trúng cửa được hoàn khoản đặt và cộng một lần khoản đặt cho mỗi mặt trùng.','muted'));
  content.append(help);
  const mat = node('div', '', 'dice-mat');
  const sizes=node('div','','tabs bet-chips');
  sizes.setAttribute('aria-label','Mức đặt cược');
  for (const size of [1,2,5]) {
    const control=button(size+' xu',()=>{betSize=size;drawGame();});
    control.setAttribute('aria-pressed',String(betSize===size)); sizes.append(control);
  }

  const board=node('div','','dice-board');
  for (const [face,[,label]] of Object.entries(faces)) {
    const tile=button('',()=>action('bet',{face,amount:betSize}),'bet-tile');
    tile.disabled=!open || spendable(wallet) < betSize;
    const art=node('canvas');art.width=96;art.height=76;art.setAttribute('aria-hidden','true');
    drawFace(art.getContext('2d'),face,48,38,80);
    const mine = game.mine[face] ?? 0;
    tile.setAttribute('aria-label', label + ' · Bạn đặt ' + mine + ' xu · Cả bàn ' + (game.totals[face] ?? 0) + ' xu');
    tile.append(art, node('strong',label), node('small', 'Bàn ' + (game.totals[face] ?? 0)));
    if (mine) tile.append(node('span', String(mine), 'my-stake'));
    board.append(tile);
  }
  mat.append(board, sizes);
  element('table-center').append(mat);
}

/** Seconds of the latest frames, to tell how smooth the game runs on this device. */
const beats = [];
let beatShownAt = 0;
function measureFrames(seconds, now) {
  // A hidden tab or a long pause says nothing about the device.
  if (!(seconds > 0) || seconds > 1) { beats.length = 0; return; }
  beats.push(seconds);
  if (beats.length > 240) beats.shift();
  if (now - beatShownAt < 1000 || beats.length < 30 || !document.body.classList.contains('drawer-open') || activePane !== 'room') return;
  beatShownAt = now;
  element('frame-rate').textContent = frameReport();
}
function frameReport() {
  const slow = [...beats].sort((a, b) => b - a)[Math.floor(beats.length * .05)], mean = beats.reduce((sum, value) => sum + value, 0) / beats.length;
  return ['FPS ' + Math.round(1 / mean), 'lúc chậm nhất ' + Math.round(1 / slow), view?.stats && 'hình mức ' + (6 - view.stats.level) + '/6', view?.stats && view.stats.calls + ' lệnh vẽ, ' + Math.round(view.stats.triangles / 1000) + 'k tam giác', !view && 'bản 2D'].filter(Boolean).join(' · ');
}
element('copy-rate').onclick = async () => {
  if (beats.length < 30) return;
  const text = frameReport() + ' · ' + regions[region].label + ' · màn hình ' + innerWidth + '×' + innerHeight + ' @' + devicePixelRatio;
  try { await navigator.clipboard.writeText(text); toast('Đã chép: ' + text); } catch { toast(text); }
};

let mirrorOutfit = {}, closetOnly = 'all';
/** What is being tried on without paying: an item of one slot, a dye for it, or a whole set. */
let trying = {};
const tryOn = next => { trying = next; sound.play('wear'); drawCloset(); };
function drawCloset() {
  const options = element('closet-items'), tabs = element('closet-tabs'), scrolled = options.scrollTop;
  options.replaceChildren(); tabs.replaceChildren();
  element('closet-coins').textContent = wallet.coins + ' xu Meo Meo';
  for (const [id, name] of [['sets', '✨ Bộ đồ'], ...Object.entries(slots), ['bikes', '🚲 Xe đạp']]) {
    const tab = button(name, () => { closetSlot = id; trying = {}; options.scrollTop = 0; drawCloset(); });
    tab.setAttribute('aria-pressed', String(closetSlot === id));
    tabs.append(tab);
  }
  const worn = trying.outfit ?? { ...wallet.outfit, ...(trying.item && { [wardrobe[trying.item].slot]: trying.item }) };
  mirrorOutfit = outfitOf({ outfit: worn, dyes: { ...wallet.dyes, ...trying.dyes } });
  if (!view) {
    const mirror = element('mirror').getContext('2d');
    mirror.clearRect(0, 0, 220, 220);
    drawAnimal(mirror, 110, 182, self?.confirmed?.animal ?? selectedAnimal(), 1, 3, 0, mirrorOutfit);
  }
  const filters = element('closet-filter');
  filters.hidden = !slots[closetSlot];
  filters.replaceChildren(...Object.entries({ all: 'Tất cả', mine: 'Đang có', new: 'Chưa có' }).map(([id, label]) => {
    const pick = button(label, () => { closetOnly = id; options.scrollTop = 0; drawCloset(); });
    pick.setAttribute('aria-pressed', String(closetOnly === id));
    return pick;
  }));
  drawDyes(worn);
  if (closetSlot === 'bikes') options.append(...extras.bikeRows());
  else if (closetSlot === 'sets') options.append(...setRows());
  else {
    const rows = Object.entries(wardrobe).filter(([id, item]) => item.slot === closetSlot && (closetOnly === 'all' || wallet.owned.includes(id) === (closetOnly === 'mine'))).map(([id, item]) => clothesRow(id, item));
    options.append(...rows.length ? rows : [node('p', closetOnly === 'mine' ? 'Bạn chưa có món nào ở ngăn này.' : 'Bạn đã có đủ món ở ngăn này rồi!', 'muted')]);
  }
  options.scrollTop = scrolled;
}
function closetCard({ icon, label, note, worn, tried, look }) {
  const row = node('div', '', 'closet-row' + (worn ? ' worn' : '') + (tried ? ' trying' : '')), sample = button('', look, 'preview-item');
  sample.append(node('i', icon), node('b', label));
  if (note) sample.append(node('small', note));
  row.append(sample);
  return row;
}
function clothesRow(id, item) {
  const owned = wallet.owned.includes(id), worn = wallet.outfit[item.slot] === id;
  const row = closetCard({ icon: item.icon, label: item.label, note: item.hint, worn, tried: trying.item === id, look: () => tryOn({ item: id }) });
  const use = button(worn ? 'Cởi' : owned ? 'Mặc' : item.prize ? '🎁 ' + prizes[item.prize] : 'Mua · ' + item.price + ' xu', () => {
    const colour = trying.item === id && trying.dyes?.[id];
    trying = {};
    send('shop', worn ? { mode: 'remove', slot: item.slot } : { mode: 'wear', item: id });
    if (!worn && colour) send('shop', { mode: 'dye', item: id, dye: colour });
  }, 'button small' + (owned ? '' : ' primary') + (item.prize && !owned ? ' prize' : ''));
  use.disabled = !owned && (Boolean(item.prize) || spendable(wallet) < item.price);
  row.append(use);
  return row;
}
/** Colours for the item of this slot that the mirror shows. */
function drawDyes(worn) {
  const row = element('closet-dyes'), id = dyeSlots.includes(closetSlot) ? worn[closetSlot] : undefined;
  row.hidden = !id;
  if (!id) return;
  const now = trying.dyes?.[id] ?? wallet.dyes?.[id] ?? 0;
  row.replaceChildren(node('span', wardrobe[id].icon + ' Màu'), ...dyes.map((colour, index) => {
    const dot = button('', () => {
      if (wallet.owned.includes(id) && wallet.outfit[closetSlot] === id) { trying = {}; send('shop', { mode: 'dye', item: id, dye: index }); }
      else tryOn({ ...trying, dyes: { ...trying.dyes, [id]: index } });
    }, 'dye');
    if (colour) dot.style.background = colour; else dot.textContent = '↺';
    dot.title = dyeNames[index];
    dot.setAttribute('aria-label', dyeNames[index]);
    dot.setAttribute('aria-pressed', String(index === now));
    return dot;
  }));
}
function setRows() {
  const outfitFor = items => Object.fromEntries(items.map(id => [wardrobe[id].slot, id]));
  const same = outfit => JSON.stringify(Object.entries(outfit).sort()) === JSON.stringify(Object.entries(wallet.outfit).sort());
  const ready = Object.entries(sets).map(([id, { icon, label, items }]) => {
    const price = setPrice(id, wallet.owned), outfit = outfitFor(items), worn = same(outfit);
    const row = closetCard({ icon, label: 'Bộ ' + label, note: items.map(item => wardrobe[item].icon).join(' '), worn, tried: trying.set === id, look: () => tryOn({ set: id, outfit }) });
    const use = button(worn ? 'Đang mặc' : price ? 'Mua đủ · ' + price + ' xu' : 'Mặc cả bộ', () => { trying = {}; send('shop', { mode: 'set', set: id }); }, 'button small' + (price ? ' primary' : ''));
    use.disabled = worn || spendable(wallet) < price;
    row.append(use);
    return row;
  });
  const kept = Array.from({ length: looksKept }, (_, index) => {
    const look = wallet.looks?.[index], worn = look && same(look.outfit);
    const row = closetCard({ icon: look ? '👚' : '➕', label: 'Bộ của tôi ' + (index + 1), note: look ? Object.values(look.outfit).map(item => wardrobe[item]?.icon).join(' ') : 'Còn trống', worn, tried: trying.set === index,
      look: () => { if (look) tryOn({ set: index, outfit: look.outfit, dyes: { ...Object.fromEntries(Object.values(look.outfit).map(id => [id, 0])), ...look.dyes } }); } });
    const buttons = node('div', '', 'look-buttons'), save = button('Lưu', () => { trying = {}; send('shop', { mode: 'keep', look: index }); toast('👚 Đã lưu bộ đang mặc vào ngăn ' + (index + 1)); }, 'button small');
    save.disabled = !Object.keys(wallet.outfit).length;
    buttons.append(save);
    if (look) { const put = button('Mặc', () => { trying = {}; send('shop', { mode: 'look', look: index }); }, 'button small'); put.disabled = worn; buttons.append(put); }
    row.append(buttons);
    return row;
  });
  return [...ready, ...kept];
}
element('wardrobe-open').onclick=()=>{stopMovement();trying={};drawCloset();element('closet-notice').textContent='Chạm một món để thử lên nhân vật, chưa mất xu.';element('closet').showModal();};
element('save-profile').onclick=()=>{
  stopMovement();element('profile-code').value=localStorage.getItem('vuon/account');
  element('profile-panel').showModal();element('profile-code').select();
};
element('prices').append(...Object.entries(fishPrices).map(([name,price]) => node('span',name+' · '+price+' xu')),
  ...Object.values(goods).map(({ icon, label, sell }) => node('span', icon + ' ' + label + ' · ' + sell + ' xu')));
element('closet-close').onclick=()=>element('closet').close();
function showRoomPane(name) {
  activePane = name;
  for (const tab of document.querySelectorAll('[data-tab]')) tab.setAttribute('aria-pressed', String(tab.dataset.tab === name));
  for (const pane of document.querySelectorAll('[data-pane]')) pane.hidden = pane.dataset.pane !== name;
  if (name === 'chat') {
    unread = 0;
    element('unread').hidden = true;
    element('messages').scrollTop = element('messages').scrollHeight;
  }
}
function toggleRoom(open, pane = activePane) {
  document.body.classList.toggle('drawer-open', open);
  element('drawer').setAttribute('aria-expanded', String(open));
  if (open) { stopMovement(); showRoomPane(pane); }
}
for (const tab of document.querySelectorAll('[data-tab]')) tab.onclick = () => showRoomPane(tab.dataset.tab);
element('drawer').onclick = () => toggleRoom(!document.body.classList.contains('drawer-open') || activePane !== 'chat', 'chat');
element('room-close').onclick = () => toggleRoom(false);
element('room-menu').onclick = () => toggleRoom(!document.body.classList.contains('drawer-open') || activePane !== 'room', 'room');
for (const [id,mode] of [['bag-open','bag'],['goals-open','goals']]) {
  element(id).onclick = () => {
    stopMovement(); utility = mode; renderUtility(); element('utility-panel').showModal();
  };
}
element('store').onclick=()=>{route=null;send('shop',{mode:'store'});};
element('carry').onclick=()=>send('shop',{mode:'carry'});
/** The way from here to a place, as a line of points to walk along. */
function wayTo(from, destination, reach, hurry) {
  const steps = walkRoute(from, destination, reach, hurry);
  if (!steps) return null;
  const path = straighten(from, steps);
  let length = 0, last = from;
  for (const point of path) { length += Math.hypot(point.x - last.x, point.y - last.y); last = point; }
  return { path, destination, distance: p => Math.hypot(p.x - destination.x, p.y - destination.y), deadline: performance.now() + 6000 + length / speed * 1500 / Math.min(1, paceAt(self.confirmed, self.confirmed.ride)) };
}
/** chase: gives the place again while walking, for somebody who moves. */
function startTrip(destination, reach, arrival, chase) {
  if (!self?.confirmed || sitting) return;
  if (garden.visitors.includes(identity)) return toast('Ra khỏi nhà trước nhé.');
  if (self.confirmed.fun || self.confirmed.trip) return toast('Chơi xong trò này đã nhé.');
  if (self.confirmed.behind) return toast('Xuống xe rồi tự đi nhé.');
  if (zoneOf(self.confirmed) !== zoneOf(destination)) return toast(zoneOf(self.confirmed) === 'peak' ? 'Xuống núi trước nhé.' : 'Nổi lên mặt nước trước nhé.');
  stopMovement();
  if (Math.hypot(self.confirmed.x - destination.x, self.confirmed.y - destination.y) <= reach) return arrival();
  const way = wayTo(self.confirmed, destination, reach);
  if (!way) return toast('Đường đang bị chắn. Hãy lại gần rồi thử lại.');
  route = { ...way, reach, arrival, chase, checkAt: 0 };
}
/** Bends the way when the friend at its end walked on. Far away a new search costs more and matters less. */
function keepUp(now) {
  const { chase, destination, reach } = route, spot = chase?.(), own = self.confirmed;
  if (!spot) return;
  const left = route.distance(own), missed = left <= reach && Math.hypot(spot.x - own.x, spot.y - own.y) > reach + 20;
  if (!missed && (now < route.checkAt || Math.hypot(spot.x - destination.x, spot.y - destination.y) < Math.max(60, left * .25))) return;
  route.checkAt = now + 1200;
  const way = wayTo(self, spot, reach, 1.5);
  if (way?.path.length) Object.assign(route, way);
}
/** Server clock as drawn on screen. Wild animals and plants follow it. */
const serverTime = now => identity ? timeline.at(now) : Date.now();
const ownField = () => farm.fields.find(({ id }) => id === identity)?.field;
const bedAt = ({ field, bed }) => farm.fields.find(entry => entry.field === field)?.beds[bed];
const careFor = (spot, time) => {
  const owner = farm.fields.find(({ field }) => field === spot.field), own = owner?.id === identity;
  if (!owner) return null;
  if (openBed(owner.open, spot.bed)) return nextCare(owner.beds[spot.bed], time, own);
  return own && spot.bed === owner.open ? 'open' : null;
};
/** The closest bed with something to do. */
function findBed(point, time) {
  let best, gap = bedReach;
  for (const { field } of farm.fields) {
    for (let bed = 0; bed < spotsPerField; bed++) {
      const spot = { field, bed, ...bedOf(field, bed) }, away = Math.hypot(point.x - spot.x, point.y - spot.y);
      if (away < gap && careFor(spot, time)) { best = spot; gap = away; }
    }
  }
  return best;
}
function tendBed(spot) {
  const care = careFor(spot, serverTime(performance.now()));
  if (!care) {
    const plant = bedAt(spot);
    if (!plant) return;
    const { left } = bedState(plant, serverTime(performance.now()));
    return toast(crops[plant.crop].icon + ' ' + crops[plant.crop].label + (left <= 0 ? ' đã chín' : ' đang lớn, còn khoảng ' + (left < 60000 ? Math.ceil(left / 1000) + ' giây' : Math.ceil(left / 60000) + ' phút')) + '.');
  }
  if (care === 'open') {
    if (spendable(wallet) < bedPrices[spot.bed]) return toast('Cần ' + bedPrices[spot.bed] + ' xu để mở luống này.');
    stopMovement();
    return send('tend', { mode: 'open', field: spot.field, bed: spot.bed });
  }
  if (care !== 'sow') { stopMovement(); return send('tend', { mode: care, field: spot.field, bed: spot.bed }); }
  stopMovement();
  sowing = spot;
  drawSeeds();
  sound.play('open');
  element('seed-panel').showModal();
}
const placeNames = { bed: 'Trồng ở luống', vine: 'Giàn leo · hái nhiều lứa', tree: 'Cây ăn quả · trồng một lần, không cần tưới' };
function drawSeeds() {
  const list = element('seed-list'), mine = farm.fields.find(({ id }) => id === identity);
  element('seed-title').textContent = sowing && isTreeSpot(sowing.bed) ? 'Chọn cây ăn quả' : 'Chọn hạt giống';
  list.replaceChildren();
  for (const [place, title] of Object.entries(placeNames)) {
    const some = Object.entries(crops).filter(([id, crop]) => (crop.place ?? 'bed') === place && (!sowing || fits(id, sowing.bed)));
    if (!some.length) continue;
    const row = node('div', '', 'seed-row');
    row.append(...some.map(([id, { icon, label, seed, sell, grow, harvests, gives = 1, calm }]) => {
      const choice = button('', () => {
        element('seed-panel').close();
        if (sowing) send('tend', { mode: 'sow', field: sowing.field, bed: sowing.bed, crop: id });
      }, 'seed');
      choice.append(node('i', icon), node('b', label), node('small', (place === 'bed' ? 'Hạt ' : 'Cây ') + seed + ' xu · bán ' + (gives > 1 ? gives + ' quả × ' : '') + sell + ' xu'),
        node('small', '⏱ ' + (grow / 60000).toLocaleString('vi') + ' phút' + (harvests ? ' × ' + harvests + ' lứa' : '') + (calm ? ' · luống cạnh ít sâu' : '')));
      choice.disabled = spendable(wallet) < seed;
      return choice;
    }));
    list.append(node('strong', title, 'seed-kind'), row);
  }
  element('buy-manure').textContent = '💩 Mua phân bón · 2 xu (đang có ' + wallet.manure + ')';
  const shelf = element('farm-tools'), offer = (id, owned) => {
    const { icon, label, price, hint } = tools[id];
    const buy = button(icon + ' ' + label + (owned ? ' · đã có' : ' · ' + price + ' xu') + ' · ' + hint.toLowerCase(), () => { element('seed-panel').close(); send('tend', { mode: id, field: sowing.field, bed: sowing.bed }); });
    buy.disabled = owned || spendable(wallet) < price;
    return buy;
  };
  shelf.replaceChildren(...(sowing && !isTreeSpot(sowing.bed) ? [offer('sprinkler', mine?.sprinklers?.includes(sowing.bed)), offer('scarecrow', Boolean(mine?.scarecrow))] : []));
}
element('buy-manure').onclick = () => send('tend', { mode: 'manure' });
element('farm-action').onclick = () => bedInReach && tendBed(bedInReach);
element('feed-action').onclick = () => { const spot = feedableBed(serverTime(performance.now())); if (spot) { stopMovement(); send('tend', { mode: 'feed', field: spot.field, bed: spot.bed }); } };
function feedableBed(time) {
  const spot = self?.confirmed && wallet.manure > 0 && nearestBed(self.confirmed), plant = spot && spot.field === ownField() && bedAt(spot);
  return plant && !plant.fed && !bedState(plant, time).ripe ? spot : null;
}
const pickUp = () => { if (findInReach) { stopMovement(); send('pick', findInReach.pile ? { pile: findInReach.pile } : { spot: findInReach.spot }); } };
const meet = food => { if (beastInReach) { stopMovement(); send('beast', { beast: herd[beastInReach.index].id, food }); } };
element('pick-action').onclick = pickUp;
element('beast-action').onclick = () => meet(false);
element('beast-feed').onclick = () => meet(true);
element('sell-goods').onclick = () => startTrip(market, 70, () => { send('shop', { mode: 'sellGoods' }); recordGoal('trade'); });

const label = (id, text) => { const control = element(id); control.hidden = !text; if (text && control.textContent !== text) control.textContent = text; };
/** Buttons for what is within reach in the farm and the forests. */
function lookAround(now, active, present) {
  const time = serverTime(now), own = self?.confirmed;
  bedInReach = active ? findBed(own, time) : undefined;
  label('farm-action', bedInReach && careLabels[careFor(bedInReach, time)]);
  element('feed-action').hidden = !active || !feedableBed(time);
  findInReach = undefined;
  let gap = findReach;
  if (active) {
    findSpots.forEach((spot, index) => {
      const away = Math.hypot(spot.x - own.x, spot.y - own.y);
      if (away >= gap) return;
      const { cycle, kind } = findAt(index, time);
      if (farm.taken[index] === cycle) return;
      gap = away; findInReach = { spot: index, text: '✋ Nhặt ' + finds[kind].icon + ' ' + finds[kind].label };
    });
    for (const pile of garden.piles) { const away = Math.hypot(pile.x - own.x, pile.y - own.y); if (away < gap) { gap = away; findInReach = { pile: pile.id, text: '✋ Hốt 💩 làm phân bón' }; } }
  }
  label('pick-action', findInReach?.text);
  beastInReach = undefined;
  if (active) for (let index = 0, best = petReach; index < herd.length; index++) {
    if (Math.hypot(regions[herd[index].region].x - own.x, regions[herd[index].region].y - own.y) > 460) continue;
    const spot = beastSpot(index, time), away = Math.hypot(spot.x - own.x, spot.y - own.y);
    if (away < best && !spot.gone) { best = away; beastInReach = { index, ...beasts[herd[index].kind] }; }
  }
  if (extras.armed) beastInReach = undefined;
  label('beast-action', beastInReach && '🤚 Vuốt ve ' + beastInReach.icon + ' ' + beastInReach.label);
  label('beast-feed', beastInReach && wallet.goods[beastInReach.likes] > 0 && 'Cho ăn ' + goods[beastInReach.likes].icon);
  extras.look(time, present && !own.fun);
  const count = active && goodsCount(wallet);
  label('sell-goods', count > 0 && (nearMarket(own) ? '🧺 Bán ' + count + ' món · ' + goodsValue(wallet) + ' xu' : ['farm', 'village'].includes(region) && (route?.destination === market ? 'Đang đi đến quầy…' : '🧺 Đem đi bán · ' + goodsValue(wallet) + ' xu')));
}

const extras = createExtras({ element, node, button, send, toast, sound, startTrip, stopMovement, openScope: () => farSight.open(), state: {
  get identity() { return identity; }, get self() { return self; }, get roster() { return roster; }, get wallet() { return wallet; },
  get region() { return region; }, get targetId() { return targetId; }, get garden() { return garden; }, closeTarget, get busy() { return dialog.open; },
  /** Most attractions only exist in the 3D picture. */
  get solid() { return Boolean(view); },
  time: () => serverTime(performance.now()), nearness,
  /** The place on the land under a point of the screen. An animal counts as the ground under its feet. */
  placeAt(x, y) {
    const rect = canvas.getBoundingClientRect(), viewX = x - rect.left, viewY = y - rect.top;
    if (!view) return { x: (viewX - camera.x) / camera.scale, y: (viewY - camera.y) / camera.scale };
    const hit = view.pick(viewX, viewY, identity);
    return hit.beast ? beastSpot(herd.findIndex(({ id }) => id === hit.beast)) : hit.player ? roster.find(({ id }) => id === hit.player.id) : hit.ground;
  } } });

const friends = createFriends({ node, button, toast, startTrip, glyphs, state: { get identity() { return identity; }, get self() { return self; }, get players() { return drawnPlayers; } } });
let heading = 0, mapDrawnAt = 0, wholeDrawnAt = 0;
const mapState = () => {
  const field = ownField();
  return { x: self.x, y: self.y, heading, kids: extras.nursery.around(zoneOf(self), glyphs), friends: friends.marks(performance.now()), field: field === undefined || zoneOf(self) !== 'land' ? null : fields[field], path: route?.path };
};
let mapPicture, wholePicture;
function refreshMap(now, input) {
  if (!self) return;
  if (input.x || input.y) heading = Math.atan2(input.x, -input.y);
  const next = regionAt(self);
  if (next !== region || !element('region-name').textContent) { region = next; element('region-name').textContent = regions[region].icon + ' ' + regions[region].label; }
  if (now - mapDrawnAt < 90) return;
  mapDrawnAt = now;
  friends.watch(now);
  const state = mapState(), round = ({ x, y }) => Math.round(x) + ',' + Math.round(y);
  const picture = [round(state), state.heading.toFixed(2), state.field ? round(state.field) : '', ...state.friends.map(friend => round(friend) + friend.icon + (friend.heading?.toFixed(1) ?? '')), '|', ...state.kids.map(({ x, y }) => (x >> 4) + ',' + (y >> 4)), '|', ...(state.path ?? []).map(round)].join(' ');
  // Friends keep walking while the large map is open.
  if (element('map-panel').open && now - wholeDrawnAt > 250) {
    wholeDrawnAt = now;
    friends.refresh();
    if (picture !== wholePicture) { wholePicture = picture; mapToLand = drawWhole(element('map-canvas'), state); }
  }
  // Nothing moved, so the last picture still fits.
  if (picture === mapPicture) return;
  mapPicture = picture;
  drawMini(element('minimap-canvas'), state);
}
let mapToLand;
function openMap() {
  if (!self || dialog.open) return;
  stopMovement();
  mapToLand = drawWhole(element('map-canvas'), mapState());
  const field = ownField(), places = zoneOf(self) !== 'land' ? placesAt(self) : [...(field === undefined ? [] : [{ icon: '⭐', label: 'Vườn của bạn', ...fields[field], reach: 40 }]), { ...regions.village, reach: 60 }, ...placesAt(self)];
  element('map-places').replaceChildren(...places.map(place => button(place.icon + ' ' + place.label, () => travel(place, place.reach))));
  extras.nursery.openMap(zoneOf(self), glyphs, () => element('map-panel').close());
  friends.openMap(() => element('map-panel').close());
  wholePicture = undefined;
  sound.play('open');
  element('map-panel').showModal();
}
function travel(place, reach) {
  element('map-panel').close();
  startTrip(place, reach, () => {});
}
element('minimap').onclick = openMap;
/** What the telescope shows: friends, wild animals and things that wait to be picked up. */
const farSight = createScope({ dialog: element('scope-panel'), canvas: element('scope-canvas'), note: element('scope-note'), sound,
  marks() {
    const time = serverTime(performance.now());
    return [...findSpots.flatMap((spot, index) => { const { cycle, kind } = findAt(index, time); return regions[spot.region].zone || farm.taken[index] === cycle ? [] : [{ icon: finds[kind].icon, x: spot.x, y: spot.y }]; }),
      ...herd.flatMap(({ kind }, index) => { const spot = beastSpot(index, time); return spot.gone ? [] : [{ icon: beasts[kind].icon, x: spot.x, y: spot.y }]; }),
      ...drawnPlayers.filter(player => player.id !== identity && player.online && zoneOf(player) === 'land').map(({ animal, name, x, y }) => ({ icon: glyphs[animal] ?? '🐾', x, y, label: name }))];
  },
  news() {
    const time = serverTime(performance.now()), { every, icon, label, region } = swimmers.whale;
    if (swimmerAt('whale', time)) return icon + ' ' + label + ' đang bơi qua ' + regions[region].label + '!';
    return icon + ' ' + label + ' sẽ ghé ' + regions[region].label + ' sau ' + Math.ceil((every - time % every) / 60000) + ' phút. Kéo để nhìn chỗ khác.';
  } });
element('map-canvas').onclick = event => {
  const box = event.target.getBoundingClientRect(), scale = event.target.width / box.width;
  const spot = mapToLand((event.clientX - box.left) * scale, (event.clientY - box.top) * scale), finger = mapToLand(24 * scale, 0).x - mapToLand(0, 0).x;
  const friend = friends.marks(performance.now()).map(mark => ({ id: mark.id, away: Math.hypot(mark.x - spot.x, mark.y - spot.y) })).sort((a, b) => a.away - b.away)[0];
  if (friend?.away < finger) friends.visit(friend.id); else travel(spot, 60);
};
element('sell').onclick=()=>startTrip(market,78,()=>send('shop',{mode:'sell'}));
element('child-sale').onclick=()=>{
  stopMovement();
  const children=extras.nursery.mine;
  element('child-options').replaceChildren(...children.map(c=>button('Gửi bé '+c.name+' · '+petLabels[c.animal]+' · 5 xu',()=>{
    send('shop',{mode:'sellChild',child:c.id});element('child-panel').close();
  })));
  element('child-panel').showModal();
};
element('child-close').onclick=()=>element('child-panel').close();

function vector() {
  const now = performance.now();
  const midGesture = [...closeGestures.values()].some(event => (event.id === identity || event.target === identity) &&
    now - event.started < closeActions[event.action].duration);
  if (!identity || !connected || dialog.open || extras.held ||
    element('closet').open || element('child-panel').open || element('map-panel').open || element('scope-panel').open || element('seed-panel').open || targetId || midGesture || extras.nursery.busy(serverTime(now)) || garden.visitors.includes(identity) || now - poopEffects.get(identity) < poopDuration ||
    element('invite-panel').open || document.activeElement instanceof HTMLInputElement) return { x: 0, y: 0 };
  if (route && (keys.size || touch.x || touch.y)) route = null;
  if (route && self?.confirmed) {
    keepUp(now);
    const p = self.confirmed;
    if (route.distance(p) <= route.reach) {
      const arrival = route.arrival;
      route = null;
      arrival();
    } else {
      const path = route.path;
      while (path.length && Math.hypot(self.x-path[0].x,self.y-path[0].y)<10) path.shift();
      if (!path.length || now > route.deadline) {
        route = null;
        toast('Đường đang bị chắn. Hãy lại gần rồi thử lại.');
      } else {
        const dx = path[0].x-self.x, dy=path[0].y-self.y, far = Math.hypot(dx,dy);
        return { x: dx/far, y: dy/far };
      }
    }
  }
  const x = Number(keys.has('right')) - Number(keys.has('left')) + touch.x;
  const y = Number(keys.has('down')) - Number(keys.has('up')) + touch.y;
  const length = Math.max(1, Math.hypot(x, y));
  return { x: x / length, y: y / length };
}

const steer = value => Math.round(value * 1000) / 1000;
function syncMovement() {
  if (!identity) return;
  const direction = vector(), x = steer(direction.x), y = steer(direction.y);
  if (x || y || lastMovement.x || lastMovement.y) send('input', { x, y, sequence: ++sequence });
  lastMovement = { x, y, at: performance.now() };
}

/** Sends a new direction at once instead of waiting for the next regular message. */
function reactToInput({ x, y }, now) {
  const turned = Math.hypot(x - lastMovement.x, y - lastMovement.y);
  const started = Boolean(x || y) !== Boolean(lastMovement.x || lastMovement.y);
  if ((started || turned > .12) && now - lastMovement.at > 25) syncMovement();
}

function stopMovement() {
  route = null;
  keys.clear();
  resetJoystick();
  syncMovement();
}

function resetJoystick() {
  Object.assign(touch, { pointer: null, x: 0, y: 0 });
  element('joystick-thumb').style.transform = element('walk-pad').style.transform = '';
  element('walk-pad').classList.remove('held');
}

function resizeScene() {
  view?.resize();
  const { width: viewWidth, height: viewHeight } = document.querySelector('.scene').getBoundingClientRect();
  if (!viewWidth || !viewHeight) return;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  Object.assign(camera, { width: viewWidth, height: viewHeight, ratio });
  if (ctx) {
    canvas.width = Math.round(viewWidth * ratio);
    canvas.height = Math.round(viewHeight * ratio);
  }
  if (targetId) closeTarget();
}

function followCamera(elapsed) {
  const fit = Math.min(camera.width / width, camera.height / height);
  const compact = mobile.matches || (camera.width < 1100 && camera.height < 520);
  const scale = self ? Math.max(camera.width / width, camera.height / height, compact ? 1.15 : fit) * 1.12 : fit;
  // Coordinates may be negative outside the village, so the limits come from the land.
  const offset = (center, view, low, high) => Math.min(-low * scale, Math.max(view - high * scale, view / 2 - center * scale));
  const blend = camera.scale === scale && !preferStill.matches ? 1 - Math.exp(-elapsed * 15) : 1;
  camera.x += (offset(self?.x ?? width / 2, camera.width, bounds.left, bounds.right) - camera.x) * blend;
  camera.y += (offset(self?.y ?? height / 2, camera.height, bounds.top, bounds.bottom) - camera.y) * blend;
  camera.scale = scale;
}

function landProjectiles(now) {
  for (let index = projectiles.length - 1; index >= 0; index--) {
    const flight = projectiles[index];
    const progress = (now - flight.started) / 480;
    if (progress < 1) continue;
    if (progress < 4) {
      impacts.set(flight.target, { action: flight.action, started: now });
      sound.play(flight.action === 'flower' ? 'hug' : flight.action === 'poop' ? 'splat' : 'bonk', nearness(spotOf(flight.target)));
    }
    projectiles.splice(index, 1);
  }
}

function drawProjectiles(now) {
  for (const flight of projectiles) {
    const progress = (now - flight.started) / 480;
    if (progress < 0) continue;
    const target = drawnPlayers.find(player => player.id === flight.target) || flight.to;
    const x = flight.from.x + (target.x - flight.from.x) * progress;
    const y = flight.from.y + (target.y - flight.from.y) * progress - 22 - Math.sin(progress * Math.PI) * 43;
    ctx.save();
    ctx.translate(x, y);
    if (flight.action === 'slipper') ctx.rotate(progress * 7);
    ctx.font = '25px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(flight.icon ?? gardenActions[flight.action].icon, 0, 0);
    ctx.restore();
  }
}

function drawActor(player, now) {
  const { x, y } = player;
  ctx.globalAlpha = player.online ? 1 : .54;
  const impact = impacts.get(player.id);
  const elapsed = impact && now - impact.started;
  const reacting = impact && elapsed < 1320;
  let offsetX = 0;
  let offsetY = 0;
  if (reacting) {
    const intensity = Math.max(0, 1 - elapsed / 740);
    offsetX = impact.action === 'slipper' ? Math.sin(elapsed / 30) * 10 * intensity :
      impact.action === 'poop' ? Math.sin(elapsed / 60) * 3 * intensity : 0;
    offsetY = impact.action === 'flower' ? -Math.abs(Math.sin(elapsed / 140)) * 13 * intensity :
      impact.action === 'slipper' ? -Math.sin(Math.min(elapsed, 470) / 470 * Math.PI) * 9 : 0;
    ctx.fillStyle = gardenActions[impact.action].color;
    for (let index = 0; index < 7; index++) {
      const angle = index * Math.PI * 2 / 7 - elapsed / 600;
      const radius = 9 + elapsed / 42;
      ctx.beginPath();
      ctx.arc(x + Math.cos(angle) * radius, y - 15 + Math.sin(angle) * radius * .6, 2 + index % 2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (impact) impacts.delete(player.id);
  if (player.fishing) drawFishing(ctx, x, y, now);
  const pooping = now - poopEffects.get(player.id) < poopDuration;
  if (pooping) {
    ctx.save();
    ctx.translate(x + Math.sin(now / 70) * 1.8, y + 3);
    ctx.scale(1.16, .72);
    drawAnimal(ctx, 0, 0, player.animal, player.facing, 1.02, 0, player.outfit, now);
    ctx.restore();
  } else drawAnimal(ctx, x + offsetX, y + offsetY, player.animal, player.facing,
    1.02, player.moving ? Math.sin(now / 100) : 0, player.outfit, now);
  if (player.carrying) {
    ctx.font='17px system-ui';ctx.textAlign='center';
    ctx.fillText(player.carrying,x+player.facing*14,y-12+Math.sin(now/230));
  }
  ctx.font = 'bold 14px system-ui';
  ctx.textAlign = 'center';
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#3a5243';
  ctx.strokeText(player.name, x, y - 55, 166);
  ctx.fillStyle = '#fffae3';
  ctx.fillText(player.name, x, y - 55, 166);
  const bubble = speech.get(player.id);
  let top = y - 63;
  if (bubble?.expires > now) {
    const screenLeft = -camera.x / camera.scale;
    const screenRight = screenLeft + camera.width / camera.scale;
    const bubbleX = Math.max(screenLeft + 81, Math.min(screenRight - 81, x));
    if (top < 66 - camera.y / camera.scale) {
      drawChatBubble(ctx, bubbleX, y + 78, bubble.value, player.id === identity, true);
    } else top -= drawChatBubble(ctx, bubbleX, top, bubble.value, player.id === identity) + 6;
  } else if (bubble) speech.delete(player.id);
  const reaction = reactions.get(player.id);
  if (reacting || reaction?.expires > now) {
    ctx.font = '23px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText(reacting ? gardenActions[impact.action].impact : reaction.value, x, top);
  } else if (reaction) reactions.delete(player.id);
}

/** Drops effects that have run their course. */
function expire(now) {
  landProjectiles(now);
  for (const [id, work] of works) if (now - work.started > 1000) works.delete(id);
  for (const [id, started] of poopEffects) if (now - started >= poopDuration) poopEffects.delete(id);
  for (const [id, impact] of impacts) if (now - impact.started >= 1320) impacts.delete(id);
  for (const notes of [speech, reactions]) for (const [id, note] of notes) if (note.expires <= now) notes.delete(id);
}

/** Everybody visible in the garden this frame, with smooth positions and velocities. */
function placePlayers(now, seconds, input) {
  const poses = new Map(), active = [];
  for (const [id, event] of closeGestures) {
    const elapsed = now - event.started;
    const pose = closeGesturePose(event, elapsed);
    if (!pose) {
      if (elapsed >= 0) closeGestures.delete(id);
      continue;
    }
    poses.set(event.id, pose.actor);
    poses.set(event.target, pose.target);
    active.push({ action: event.action, id: event.id, target: event.target, pose, elapsed });
  }
  const before = self && { x: self.x, y: self.y };
  if (extras.steering) { extras.steer(input); input = { x: 0, y: 0 }; }
  const time = timeline.at(now), driver = self?.confirmed?.behind && sprites.get(self.confirmed.behind);
  // On the back seat the driver decides where to go.
  if (driver) Object.assign(self, (({ x, y }) => ({ x, y }))(driver.sample(time)));
  // A sled or a glider follows the clock.
  else if (self?.confirmed?.trip) Object.assign(self, (({ x, y }) => ({ x, y }))(rideAt(self.confirmed.trip, time)));
  else if (self?.confirmed) self.advance(input, seconds, now, self.confirmed.ride, self.confirmed.fun ? racePace(self, self.confirmed.boost) : self.confirmed.pace);
  const players = roster.filter(player => !garden.visitors.includes(player.id)).map(player => {
    if (poses.has(player.id)) return { ...player, ...poses.get(player.id), vx: 0, vy: 0, speed: 0 };
    if (player.trip) { const { x, y, vx, vy } = rideAt(player.trip, time); return { ...player, x, y, vx, vy, speed: 0, moving: false }; }
    if (player.behind) {
      const lead = roster.find(({ id }) => id === player.behind);
      if (player.behind === identity && self) return { ...player, x: self.x, y: self.y, vx: input.x, vy: input.y, speed: Math.hypot(input.x, input.y), moving: false };
      const spot = sprites.get(player.behind)?.sample(time);
      return spot ? { ...player, ...spot, facing: lead?.facing ?? player.facing, moving: false } : player;
    }
    if (player.id === identity && self) {
      const walked = seconds ? Math.hypot(self.x - before.x, self.y - before.y) / seconds / speed : 0;
      const pace = Math.hypot(input.x, input.y);
      return { ...player, x: self.x, y: self.y, facing: Math.abs(input.x) > .2 ? Math.sign(input.x) : player.facing, moving: pace > 0,
        vx: input.x, vy: input.y, speed: pace ? Math.max(.25, Math.min(1, walked)) : 0 };
    }
    const spot = sprites.get(player.id)?.sample(time);
    return spot ? { ...player, ...spot, moving: spot.speed > 0 } : player;
  }).sort((a, b) => a.y - b.y);
  return { players, active };
}

/** Crops, finds and wild animals of the 2D view. */
function drawFlatWilds(now) {
  const time = serverTime(now), put = (icon, x, y, size) => { ctx.font = size + 'px system-ui'; ctx.fillText(icon, x, y); };
  for (const { id, field, beds } of farm.fields) beds.forEach((plant, index) => {
    const spot = bedOf(field, index), state = bedState(plant, time);
    if (!plant) return;
    put(state.ripe ? crops[plant.crop].icon : isTreeSpot(index) ? '🌳' : state.share < .3 && !plant.times ? '🌱' : '🌿', spot.x, spot.y + 8, (18 + state.share * 14) * (plant.big && state.ripe ? 1.5 : 1));
    const care = { water: '💧', worm: '🐛', harvest: '✨' }[nextCare(plant, time, id === identity)];
    if (care) put(care, spot.x + 18, spot.y - 12, 15);
  });
  findSpots.forEach((spot, index) => { const { cycle, kind } = findAt(index, time); if (farm.taken[index] !== cycle) put(finds[kind].icon, spot.x, spot.y, 20); });
  for (const { x, y } of extras.beach.castles) put('🏰', x, y, 26);
  const ball = extras.ball(time);
  if (ball) put('🏐', ball.x, ball.y - ball.high * 30, 22);
  for (const { kind, x, y } of extras.hunt.meat) if (kind) put('🥩', x, y, 24);
  herd.forEach(({ kind }, index) => { const spot = beastSpot(index, time); if (!spot.gone) put(beasts[kind].icon, spot.x, spot.y, beasts[kind].big ? 64 : 34); });
}

function drawFlat(now, seconds, active) {
  ctx.setTransform(camera.ratio, 0, 0, camera.ratio, 0, 0);
  ctx.clearRect(0, 0, camera.width, camera.height);
  followCamera(seconds);
  ctx.save();
  ctx.translate(camera.x, camera.y);
  ctx.scale(camera.scale, camera.scale);
  ctx.drawImage(landPicture(), bounds.left, bounds.top, bounds.right - bounds.left, bounds.bottom - bounds.top);
  ctx.drawImage(background, 0, 0, width, height);
  drawGardenMotion(ctx, now);
  drawMarket(ctx, now, marketThrowUntil > now);
  drawLoveHouse(ctx, garden.houseActive, garden.visitors.length > 0, now);
  ctx.font = '24px system-ui';
  ctx.textAlign = 'center';
  for (const pile of garden.piles) ctx.fillText('💩', pile.x, pile.y + 5);
  drawFlatWilds(now);
  for (const player of drawnPlayers) drawActor(player, now);
  ctx.globalAlpha = 1;
  for (const child of extras.nursery.place(serverTime(now))) {
    const y = child.y - child.high * 46;
    drawAnimal(ctx, child.x, y, child.animal, (child.vx || (child.look?.x ?? child.x) - child.x) < 0 ? -1 : 1, .55, child.speed || child.act === 'tumble' ? Math.sin(now / 72) : 0, {}, now);
    if (self && Math.hypot(child.x - self.x, child.y - self.y) > 190) continue;
    ctx.font = '11px system-ui';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#4b3a33';
    ctx.fillText(child.text, child.x, y - 32);
  }
  for (const { action, pose, elapsed } of active) drawCloseGesture(ctx, action, pose, elapsed);
  drawProjectiles(now);
  ctx.restore();
}

/** Adds what the 3D view needs to know about hugs and bonks: who faces whom and how far the swing is. */
function gestureActs(active, time) {
  for (const { id, kind, time: elapsed, x, y } of extras.nursery.minders(time)) {
    const actor = drawnPlayers.find(player => player.id === id);
    if (actor) actor.gesture = { kind: { hug: 'cuddle', spank: 'smack' }[kind] ?? kind, time: elapsed, heading: Math.atan2(x - actor.x, y - actor.y) };
  }
  for (const { action, id, target, pose, elapsed } of active) {
    const actor = drawnPlayers.find(player => player.id === id), other = drawnPlayers.find(player => player.id === target);
    if (!actor || !other) continue;
    const heading = Math.atan2(other.x - actor.x, other.y - actor.y);
    if (action === 'hug') for (const guest of [actor, other]) {
      guest.x += (guest.x - pose.center.x) * .2 * pose.blend;
      guest.y += (guest.y - pose.center.y) * .6 * pose.blend;
    }
    actor.gesture = { kind: action, time: elapsed, depth: pose.swing, heading };
    other.gesture = action === 'hug' ? { kind: 'hug', time: elapsed, heading: heading + Math.PI } :
      { kind: 'bonked', time: elapsed, depth: pose.recoil, heading: heading + Math.PI };
  }
}

const seatedBots = () => Object.fromEntries(Object.entries(tableState).map(([kind, table]) =>
  [kind, table.seats.map((id, index) => ({ id, index })).filter(({ id }) => table.bots?.[id])]));
const seatOf = id => {
  for (const [kind, table] of Object.entries(tableState)) {
    const index = table.seats.indexOf(id);
    if (index >= 0) return { kind, index };
  }
};
const showMarks = marks => {
  const key = marks.map(({ id, text, x, y }) => id + text + x.toFixed(1) + y.toFixed(1)).join();
  if (showMarks.key === key) return;
  showMarks.key = key;
  element('table-marks').replaceChildren(...marks.map(({ text, x, y }) => {
    const mark = node('span', text, 'table-mark');
    mark.style.left = x + '%';
    mark.style.top = y + '%';
    return mark;
  }));
};

function drawSolid(now, seconds, rawSeconds, active) {
  view.setTable(dialog.open);
  if (!dialog.open) {
    gestureActs(active, serverTime(now));
    for (const player of drawnPlayers) {
      player.seat = seatOf(player.id);
      if (player.fishing) player.fishingSince = fishingSince.get(player.id) ?? (fishingSince.set(player.id, now), now);
      else fishingSince.delete(player.id);
    }
  }
  view.render({ now, delta: seconds, rawDelta: rawSeconds, identity, players: drawnPlayers, garden, children: dialog.open ? [] : extras.nursery.place(serverTime(now)),
    bots: seatedBots(), time: serverTime(now), farm, works, gestures: active, impacts, poops: poopEffects, reactions, speech, projectiles,
    marketThrowing: marketThrowUntil > now, still: preferStill.matches, marks: showMarks, fun: extras.frame(now), hunt: extras.trail(now, serverTime(now)), peak: extras.peak, beach: { ...extras.beach, now: extras.ball(serverTime(now)) } });
}
const fishingSince = new Map();

function frame(now) {
  const rawSeconds = Math.max(0, now - lastFrame) / 1000;
  const elapsed = Math.min(.05, rawSeconds);
  lastFrame = now;
  measureFrames(rawSeconds, now);
  if (dialog.open) {
    const timer = element('round-timer');
    if (timer && countdownTo) {
      const value = 'Còn ' + Math.max(0, Math.ceil((countdownTo - now) / 1000)) + 's';
      if (timer.textContent !== value) timer.textContent = value;
    }
    sound.area('table');
    if (view) drawSolid(now, elapsed, rawSeconds, []);
    else if (ctx) flatTable.draw(now);
    requestAnimationFrame(frame);
    return;
  }
  const input = vector();
  if (identity) reactToInput(input, now);
  expire(now);
  const { players, active: gestures } = placePlayers(now, elapsed, input);
  drawnPlayers = players;
  if (view) drawSolid(now, elapsed, rawSeconds, gestures);
  else if (ctx) drawFlat(now, elapsed, gestures);
  refreshMap(now, input);
  sound.area(sitting ? 'table' : region);
  if (self && identity) {
    sound.nature(now, region, pondDistance(self) < 1.9);
    const own = drawnPlayers.find(player => player.id === identity);
    if (own && !sitting) sound.walk(now, own.speed ?? 0, zoneOf(self) === 'deep' ? 'paddle' : zoneOf(self) === 'peak' ? onWall(self) ? 'grab' : region === 'camp' ? 'grass' : 'snow' : region === 'savanna' || region === 'village' ? 'sand' : 'grass');
  }
  const near = tableInReach();
  const join = element('near-table');
  if (join.dataset.table !== (near || '')) {
    join.dataset.table = near || '';
    join.hidden = !near;
    if (near) join.textContent = 'Vào bàn ' + tables[near].label;
  }
  const fish = element('fish');
  const present = !!self?.confirmed && !sitting && !garden.visitors.includes(identity), active = present && !self.confirmed.fun && !self.confirmed.behind && !self.confirmed.trip;
  const canCast = Boolean(active && canFish(self.confirmed));
  fish.hidden = !canCast;
  fish.hidden ||= Boolean(wallet.hand);
  const atMarket = active && nearMarket(self.confirmed);
  lookAround(now, active, present);
  if (view) extras.drawSight(now, view.sight);
  element('store').hidden = !active || !wallet.hand;
  element('carry').hidden = !active || wallet.hand || !wallet.bucket.length || self.confirmed.carrying === '🪣';
  element('sell').hidden = !active || (!wallet.hand && self.confirmed.carrying !== '🪣');
  const sellLabel = atMarket ? 'Bán tại quầy' : route?.destination === market ? 'Đang đi đến quầy…' : 'Mang đến quầy';
  if (element('sell').textContent !== sellLabel) element('sell').textContent = sellLabel;
  element('child-sale').hidden = !atMarket || !extras.nursery.mine.length;
  fish.disabled = Boolean(self?.confirmed.fishing);
  const fishLabel = fish.disabled ? '🎣 Đang câu…' : '🎣 Câu cá';
  if (fish.textContent !== fishLabel) fish.textContent = fishLabel;
  const inside = garden.visitors.includes(identity);
  const houseButton = element('house-action');
  houseButton.hidden = !self?.confirmed || sitting || (!inside && !nearHouse(self.confirmed));
  houseButton.disabled = garden.houseActive;
  const houseLabel = garden.houseAtLimit ? '🏠 Hai bạn đã đủ 10 bé' :
    garden.houseActive ? '💕 Nhà tình yêu đang sáng' :
    inside ? '🏠 Ra ngoài · đang chờ bạn' : '🏠 Vào Nhà tình yêu';
  if (houseButton.textContent !== houseLabel) houseButton.textContent = houseLabel;
  element('poop-action').hidden = !identity || zoneOf(self?.confirmed ?? { y: 0 }) !== 'land';
  element('poop-action').disabled = inside || !active || poopEffects.has(identity);
  if (!identity && ctx) {
    const hero = element('hero-pet').getContext('2d');hero.clearRect(0,0,300,220);
    drawAnimal(hero,150,195,selectedAnimal(),1,3.5,Math.sin(now/500)*.25,{},now);
  }
  requestAnimationFrame(frame);
}

resizeScene();
new ResizeObserver(resizeScene).observe(document.querySelector('.scene'));
new ResizeObserver(() => view?.resize()).observe(element('table-stage'));
touchLayout.addEventListener('change', updateTouchControls);
function clickGarden(event) {
  if (!connected || dialog.open || self?.confirmed?.fun || extras.armed) return;
  if (stick.dragged) { stick.dragged = false; return; }
  const rect = canvas.getBoundingClientRect();
  const viewX = event.clientX - rect.left;
  const viewY = event.clientY - rect.top;
  let target, house, beast, x, y;
  if (view) {
    const hit = view.pick(viewX, viewY, identity);
    target = hit.player;
    house = hit.house;
    beast = hit.beast;
    ({ x, y } = hit.ground ?? {});
  } else {
    x = (viewX - camera.x) / camera.scale;
    y = (viewY - camera.y) / camera.scale;
    target = [...drawnPlayers].reverse().find(player => player.id !== identity && player.online &&
      Math.abs(x - player.x) <= 27 && y >= player.y - 54 && y <= player.y + 12);
    house = Math.abs(x - loveHouse.x) <= 56 && Math.abs(y - loveHouse.y) <= 66;
  }
  if (target) return openTarget(target, viewX, viewY);
  closeTarget();
  if (beast) return approachBeast(beast);
  if (x !== undefined && self?.confirmed && !sitting) {
    const bed = nearestBed({ x, y }, 40), spot = findSpots.findIndex((place, index) => Math.hypot(place.x - x, place.y - y) < 34 && farm.taken[index] !== findAt(index, serverTime(performance.now())).cycle);
    if (bed && farm.fields.some(({ field }) => field === bed.field)) return startTrip(bed, 62, () => tendBed(bed));
    if (spot >= 0) return startTrip(findSpots[spot], 50, () => send('pick', { spot }));
  }
  if (house && self?.confirmed && (nearHouse(self.confirmed) || garden.visitors.includes(identity))) tryHouse();
  else if (x !== undefined && pondDistance({ x, y }) <= 1.1) tryFishing();
}
/** Where an animal is now, also while it runs away from a hunter. */
function beastSpot(index, time = serverTime(performance.now())) { return beastNow(index, time, extras.hunt.beasts[herd[index].id]); }
function approachBeast(id) {
  if (!self?.confirmed || sitting) return;
  const index = herd.findIndex(entry => entry.id === id);
  startTrip(beastSpot(index), 70, () => send('beast', { beast: id }));
}
for (const [action, details] of Object.entries(gardenActions)) {
  element('target-actions').append(button(details.icon + ' ' + details.label, () => {
    if (targetId && !send('prank', { target: targetId, action })) toast('Đang mất kết nối.');
    closeTarget();
  }));
}
for (const [action, details] of Object.entries(closeActions)) {
  const control = button(details.icon + ' ' + details.label, () => {
    if (targetId && !send('gesture', { target: targetId, action })) toast('Đang mất kết nối.');
    closeTarget();
  });
  control.hidden = true;
  gestureButtons.push(control);
  element('target-actions').append(control);
}
element('close-target').addEventListener('click', closeTarget);
element('fish').addEventListener('click', tryFishing);

function drawChoices() {
  for (const sample of document.querySelectorAll('canvas[data-animal]')) {
    const { animal } = sample.dataset;
    if (view) view.preview(sample, { animal, close: true });
    else {
      const brush = sample.getContext('2d');
      brush.clearRect(0, 0, sample.width, sample.height);
      drawAnimal(brush, 34, 56, animal, 1, 1);
    }
  }
}

/** The picture book look, for devices without WebGL 2 or when the 3D files cannot load. */
async function startFlat() {
  if (canvas.dataset.engine) {
    // A canvas that already belongs to WebGL cannot switch to 2D drawing.
    const fresh = canvas.cloneNode();
    canvas.replaceWith(fresh);
    canvas = fresh;
  }
  canvas.addEventListener('click', clickGarden);
  document.body.classList.add('flat');
  ctx = canvas.getContext('2d');
  background = makeBackground();
  resizeScene();
  drawChoices();
  await loadIllustrations();
  background = makeBackground();
  drawChoices();
  if (element('closet').open) drawCloset();
}

async function startSolid() {
  const { createView, supported } = await import('/game3d.js');
  if (!supported()) throw new Error('WebGL 2 is not available.');
  view = await createView({ canvas, overlay: element('garden-tags'), stage: element('table-stage'), still: preferStill });
  canvas.addEventListener('click', clickGarden);
  document.body.classList.add('solid');
  // Pictures are drawn at twice their layout size to stay sharp.
  for (const picture of document.querySelectorAll('canvas[data-animal], #hero-pet, #mirror')) { picture.width *= 2; picture.height *= 2; }
  element('hero-pet').height = 660;
  view.preview(element('hero-pet'), { get animal() { return selectedAnimal(); }, live: true, when: () => !identity,
    turn: now => .2 + Math.sin(now / 1400) * .3, act: now => now % 6000 < 2200 ? { kind: 'wave', time: now } : {} });
  view.preview(element('mirror'), { get animal() { return self?.confirmed?.animal ?? selectedAnimal(); }, get outfit() { return mirrorOutfit; },
    live: true, when: () => element('closet').open, turn: now => Math.sin(now / 1300) * .7 });
  drawChoices();
  resizeScene();
  if (sitting) refreshTableScene();
}
if (new URLSearchParams(location.search).has('2d')) startFlat();
else startSolid().catch(error => {
  console.warn('Chuyển sang bản 2D:', error.message);
  view = undefined;
  startFlat();
});
for (const [emoji, label] of Object.entries(emojiLabels)) {
  const control = button(emoji, () => {
    const now = performance.now();
    if (now - cheeredAt > 950 && send('emoji', { value: emoji }) && !sitting) { cheeredAt = now; showEmoji({ id: identity, value: emoji }); }
    element('emoji-list').closest('details').querySelector('summary').focus({ preventScroll: true });
  }, '');
  control.setAttribute('aria-label', label);
  element('emoji-list').append(control);
  const atTable = button(emoji, () => {
    if (!send('emoji', { value: emoji })) toast('Đang mất kết nối.');
    toggleTableEmoji(false);
    element('table-emoji-toggle').focus();
  }, '');
  atTable.setAttribute('aria-label', label);
  element('table-emojis').append(atTable);
}
for (const [action, details] of Object.entries(gardenActions)) {
  element('table-target-actions').append(button(details.icon + ' ' + details.label, () => {
    if (tableTargetId && !send('prank', { target: tableTargetId, action })) toast('Đang mất kết nối.');
    closeTableTarget();
  }));
}
element('close-table-target').addEventListener('click', closeTableTarget);
element('table-emoji-toggle').addEventListener('click', () => {
  closeTableTarget();
  toggleTableEmoji(element('table-emojis').hidden);
});
// The stick rests in the corner. Touching anywhere on the left half of the garden brings it under the thumb.
const pad = element('joystick'), stick = { x: 0, y: 0, reach: 40, dragged: false, waiting: null };
const stickRest = () => {
  element('walk-pad').style.transform = '';
  const { left, top, width: wide, height: tall } = pad.getBoundingClientRect();
  return { x: left + wide / 2, y: top + tall / 2, reach: wide * .3 };
};
function updateJoystick(event) {
  if (touch.pointer !== event.pointerId) return;
  let x = event.clientX - stick.x, y = event.clientY - stick.y;
  const { reach } = stick, far = Math.hypot(x, y);
  if (far > reach) {
    // The base follows a thumb that slides too far, so turning back always answers at once.
    x *= reach / far; y *= reach / far;
    stick.x = event.clientX - x; stick.y = event.clientY - y;
    element('walk-pad').style.transform = 'translate(' + (stick.x - stick.home.x) + 'px,' + (stick.y - stick.home.y) + 'px)';
  }
  const pull = Math.hypot(x, y), rest = reach * .14;
  // Full speed from two thirds of the way in any direction, a slow stroll close to the centre.
  const power = pull < rest ? 0 : Math.min(1, .4 + .6 * (pull - rest) / (reach * .66 - rest));
  touch.x = pull ? x / pull * power : 0;
  touch.y = pull ? y / pull * power : 0;
  element('joystick-thumb').style.transform = 'translate(' + x + 'px,' + y + 'px)';
}
function grabStick(event, from) {
  if (document.activeElement instanceof HTMLInputElement) document.activeElement.blur();
  const home = stickRest();
  Object.assign(stick, { home, reach: home.reach, x: from?.x ?? home.x, y: from?.y ?? home.y });
  element('walk-pad').style.transform = 'translate(' + (stick.x - home.x) + 'px,' + (stick.y - home.y) + 'px)';
  element('walk-pad').classList.add('held');
  touch.pointer = event.pointerId;
  event.target.setPointerCapture?.(event.pointerId);
  updateJoystick(event);
}
pad.addEventListener('pointerdown', event => {
  if (touch.pointer !== null) return;
  event.preventDefault();
  grabStick(event);
});
const garden3d = document.querySelector('.scene');
garden3d.addEventListener('pointerdown', event => {
  if (event.target.tagName !== 'CANVAS' || !identity || dialog.open || event.pointerType === 'mouse' || touch.pointer !== null || extras.aiming || extras.armed && event.clientX >= camera.width * .5) return;
  stick.dragged = false;
  if (event.clientX < camera.width * .5) stick.waiting = { id: event.pointerId, x: event.clientX, y: event.clientY };
});
garden3d.addEventListener('pointermove', event => {
  const start = stick.waiting;
  // A short touch stays a tap on the garden, a drag becomes the stick.
  if (start?.id === event.pointerId && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 9) {
    stick.waiting = null;
    stick.dragged = true;
    if (touch.pointer === null) grabStick(event, start);
  }
  updateJoystick(event);
});
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  garden3d.addEventListener(type, event => {
    if (stick.waiting?.id === event.pointerId) stick.waiting = null;
    if (touch.pointer !== event.pointerId) return;
    resetJoystick();
    syncMovement();
  });
}
document.addEventListener('keydown', event => {
  if (!identity || document.querySelector('dialog[open]') || event.target instanceof HTMLInputElement) return;
  const key = event.key.toLowerCase();
  if (key === 'escape') { closeTarget(); toggleRoom(false); }
  if (Object.hasOwn(controls, key)) {
    closeTarget();
    event.preventDefault();
    keys.add(controls[key]);
  }
  if (key === 'm' && !event.repeat) openMap();
  if (!event.repeat && extras.key(key)) return event.preventDefault();
  if (key === 'e' && !event.repeat) {
    if (bedInReach) return event.preventDefault(), tendBed(bedInReach);
    if (findInReach) return pickUp();
    if (beastInReach) return meet(false);
    if (self?.confirmed && (nearHouse(self.confirmed) || garden.visitors.includes(identity))) return tryHouse();
    const table = tableInReach();
    if (table && !pending) sit(table);
    else if (self?.confirmed && canFish(self.confirmed)) tryFishing();
  }
});
document.addEventListener('keyup', event => keys.delete(controls[event.key.toLowerCase()]));
window.addEventListener('blur', stopMovement);
window.addEventListener('offline', () => socket?.close());
window.addEventListener('online', connect);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopMovement();
  else {
    lastProbe = undefined;
    connect();
    probe();
  }
});
element('chat-input').addEventListener('focus', stopMovement);
element('join').addEventListener('submit', event => {
  event.preventDefault();
  if (touchLayout.matches && matchMedia('(orientation: landscape)').matches && document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().then(() => screen.orientation?.lock?.('landscape')).catch(() => {});
  }
  const code = element('restore-code').value.trim();
  profile = { name: element('nickname').value, animal: new FormData(event.target).get('animal'),
    ...(code ? {account:code, restore:true} : {}) };
  connect();
});
element('chat-form').addEventListener('submit', event => {
  event.preventDefault();
  const input = element('chat-input');
  if (input.value.trim() && send('chat', { value: input.value })) input.value = '';
});
element('invite').addEventListener('click', async () => {
  const link = new URL('/#' + room, friendsAddress ?? location.href).href;
  try {
    await navigator.clipboard.writeText(link);
    toast('Đã sao chép link mời.');
  } catch {
    stopMovement();
    const field = element('invite-url');
    field.value = link;
    element('invite-panel').showModal();
    field.focus();
    field.select();
  }
});
element('exit-room').addEventListener('click', () => {
  send('leaveRoom');
  reset('Bạn đã rời phòng.', true);
});
element('near-table').addEventListener('click', () => {
  const table = tableInReach();
  if (table) sit(table);
});
element('house-action').addEventListener('click', tryHouse);
element('poop-action').addEventListener('click', () => {
  stopMovement();
  send('poop');
});
element('voice-toggle').addEventListener('click', toggleVoice);
element('voice-listen').addEventListener('click', () => voice?.listen());
element('leave-table').addEventListener('click', () => {
  if (sitting && !send('leave', { table: sitting })) toast('Đang mất kết nối.');
});
dialog.addEventListener('cancel', event => {
  event.preventDefault();
  if (tableTargetId || !element('table-emojis').hidden) {
    closeTableTarget();
    toggleTableEmoji(false);
    return;
  }
  if (sitting && !send('leave', { table: sitting })) toast('Đang mất kết nối.');
});
setInterval(syncMovement, 65);
setInterval(probe, 4000);
refreshLobby();
connect();
requestAnimationFrame(frame);
