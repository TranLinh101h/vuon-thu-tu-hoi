import { randomBytes, randomInt } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { promisify } from 'node:util';
import { brotliCompress, constants, gzip } from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { WebSocket, WebSocketServer } from 'ws';
import { animals, canFish, closeActions, gardenActions, inGestureRange, move, nearby, openPosition,
  castSpot, roomCapacity, tables, zoneOf } from './public/world.mjs';
import { cancelGame, gameAction, gameView, startGame, updateGame } from './rules.mjs';
import { botNames, playBots } from './bots.mjs';
import { pickCatch, pickSeaCatch } from './fishing.mjs';
import { bringKids, helpOut, kidEvent, kidsView, kidView, takeKids } from './family.mjs';
import { createGarden, gardenActors, gardenView, sellChild, startPoop, takeOffline, updateGarden, visitHouse } from './garden.mjs';

import { explore, farmView, meetBeast, pickUp, sellGoods, tend } from './farming.mjs';
import { goodsCount } from './public/farm.mjs';
import { dayOf, deliver } from './public/orders.mjs';
import { carry, dropPassenger, hopOff, rideEvent } from './riding.mjs';
import { isAway, seatedAt } from './whereabouts.mjs';
import { createFun, funEvent, funView, heldBy, quitFun, updateFun } from './fun.mjs';
import { beachView, buildCastle, createBeach, updateBeach } from './beachside.mjs';
import { kartsMotion } from './stalls.mjs';
import { createHunt, huntEvent, huntView, updateHunt } from './hunting.mjs';
import { racePace } from './public/park.mjs';
import { isDeep } from './public/deep.mjs';
import { diveEvent, updateSea } from './sea.mjs';
import { createPeak, hikeEvent, peakView, updatePeak } from './mountain.mjs';
import { accounts, diceRound, diceView, fundRound, rollDice, settleRound, wager, dye, keepLook, wear, wearLook, wearSet } from './economy.mjs';
import { requiredCoins, spendable, market, nearMarket, outfitOf, wardrobe } from './public/market.mjs';
const assetDirectory = new URL('./public/', import.meta.url);
const assets = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/app.mjs', ['app.mjs', 'text/javascript; charset=utf-8']],
  ['/motion.mjs', ['motion.mjs', 'text/javascript; charset=utf-8']],
  ['/game3d.js', ['game3d.js', 'text/javascript; charset=utf-8']],
  ['/models.bin', ['models.bin', 'application/octet-stream']],
  ['/farm.mjs', ['farm.mjs', 'text/javascript; charset=utf-8']],
  ['/orders.mjs', ['orders.mjs', 'text/javascript; charset=utf-8']],
  ['/wild.mjs', ['wild.mjs', 'text/javascript; charset=utf-8']],
  ['/sound.mjs', ['sound.mjs', 'text/javascript; charset=utf-8']],
  ['/map.mjs', ['map.mjs', 'text/javascript; charset=utf-8']],
  ['/route.mjs', ['route.mjs', 'text/javascript; charset=utf-8']],
  ['/park.mjs', ['park.mjs', 'text/javascript; charset=utf-8']],
  ['/hunt.mjs', ['hunt.mjs', 'text/javascript; charset=utf-8']],
  ['/hunter.mjs', ['hunter.mjs', 'text/javascript; charset=utf-8']],
  ['/beach.mjs', ['beach.mjs', 'text/javascript; charset=utf-8']],
  ['/ground.mjs', ['ground.mjs', 'text/javascript; charset=utf-8']],
  ['/deep.mjs', ['deep.mjs', 'text/javascript; charset=utf-8']],
  ['/peak.mjs', ['peak.mjs', 'text/javascript; charset=utf-8']],
  ['/kids.mjs', ['kids.mjs', 'text/javascript; charset=utf-8']],
  ['/friends.mjs', ['friends.mjs', 'text/javascript; charset=utf-8']],
  ['/nursery.mjs', ['nursery.mjs', 'text/javascript; charset=utf-8']],
  ['/scope.mjs', ['scope.mjs', 'text/javascript; charset=utf-8']],
  ['/climber.mjs', ['climber.mjs', 'text/javascript; charset=utf-8']],
  ['/diver.mjs', ['diver.mjs', 'text/javascript; charset=utf-8']],
  ['/notebook.mjs', ['notebook.mjs', 'text/javascript; charset=utf-8']],
  ['/beachgoer.mjs', ['beachgoer.mjs', 'text/javascript; charset=utf-8']],
  ['/fair.mjs', ['fair.mjs', 'text/javascript; charset=utf-8']],
  ['/bikes.mjs', ['bikes.mjs', 'text/javascript; charset=utf-8']],
  ['/extras.mjs', ['extras.mjs', 'text/javascript; charset=utf-8']],
  ['/market.mjs', ['market.mjs', 'text/javascript; charset=utf-8']],
  ['/art.mjs', ['art.mjs', 'text/javascript; charset=utf-8']],
  ['/world.mjs', ['world.mjs', 'text/javascript; charset=utf-8']],
  ['/voice.mjs', ['voice.mjs', 'text/javascript; charset=utf-8']],
  ['/garden-ui.css', ['garden-ui.css', 'text/css; charset=utf-8']],
  ['/garden.jpg', ['garden.jpg', 'image/jpeg']],
  ['/pavilion.jpg', ['pavilion.jpg', 'image/jpeg']],
  ['/animals.png', ['animals.png', 'image/png']],
  ['/spring-pets.png', ['spring-pets.png', 'image/png']],
  ['/spring-props.png', ['spring-props.png', 'image/png']],
  ['/sign.png', ['sign.png', 'image/png']],
  ['/landmarks.png', ['landmarks.png', 'image/png']],
  ['/style.css', ['style.css', 'text/css; charset=utf-8']],
]);
const packers = { br: promisify(brotliCompress), gzip: promisify(gzip) };
const packed = new Map();
/** Reads one public file, compressing text and models once per version of the file. */
async function loadAsset([file, type], accepts) {
  const url = new URL(file, assetDirectory);
  const { mtimeMs, size } = await stat(url);
  const version = size.toString(36) + '-' + Math.round(mtimeMs).toString(36);
  const encoding = type.startsWith('image/') ? '' : ['br', 'gzip'].find(name => accepts.includes(name)) ?? '';
  const key = file + ' ' + encoding;
  if (packed.get(key)?.version !== version) {
    const body = readFile(url).then(raw => encoding === 'br' ? packers.br(raw, { params: { [constants.BROTLI_PARAM_QUALITY]: 9 } }) :
      encoding ? packers.gzip(raw) : raw);
    packed.set(key, { version, body });
    body.catch(() => packed.delete(key));
  }
  return { body: await packed.get(key).body, encoding, etag: '"' + version + (encoding && '-' + encoding) + '"' };
}
const emojis = ['👋', '❤️', '😂', '🎉', '😯', '🐾'];
const token = () => randomBytes(16).toString('base64url');
const advance = 50;
/** Children on the farm look after thirsty beds every so many steps. */
const helpEvery = 40;
const spawn = [
  { x: 380, y: 323 }, { x: 410, y: 363 }, { x: 376, y: 398 },
  { x: 430, y: 328 }, { x: 453, y: 365 }, { x: 423, y: 406 },
];
const isOpen = socket => socket?.readyState === WebSocket.OPEN && socket.bufferedAmount < 128_000;
const send = (socket, event) => { if (isOpen(socket)) socket.send(JSON.stringify(event)); };
/** More unsent bytes than this mean a slow line. New positions would only queue up behind old ones there. */
const backlog = 6000;
/** Compressing keeps the dictionary between messages: snapshots repeat almost everything, so little is left of them. */
const squeeze = { threshold: 200, zlibDeflateOptions: { level: 3, memLevel: 7 }, concurrencyLimit: 20 };
/** A player who has not been heard for this long stops. Shorter gaps are ordinary hiccups of the network. */
const silence = 400;
const hundredth = value => Math.round(value * 100) / 100;
const loopback = ['localhost', '127.0.0.1', '[::1]'];
const fromHere = address => ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(address);

/** Moves a player along the held direction for the time that really passed since the last call. */
function walk(player, now) {
  const seconds = Math.min(100, now - (player.walkedAt ?? now)) / 1000;
  player.walkedAt = now;
  if (player.behind || heldBy(player) || now - player.input.at >= silence || !(player.input.x || player.input.y)) return false;
  Object.assign(player, move(player, player.input.x, player.input.y, seconds, player.ride, player.fun ? racePace(player, player.boost) : player.pace));
  return true;
}

export function createGameServer({ lotoInterval = 4000, reconnectMs = 60000, botInterval = 1050, fishingMs, accountFile,
  voiceIceServers = [{ urls: 'stun:stun.l.google.com:19302' }] } = {}) {
  const rooms = new Map();
  const bank = accounts(accountFile);
  const wsServer = new WebSocketServer({ noServer: true, maxPayload: 16384, perMessageDeflate: squeeze });
  /** Address that friends use, learned from the latest visitor who came through a tunnel on this machine. */
  let shared;
  const server = createServer(async (request, response) => {
    const asset = assets.get(request.url?.split('?')[0]);
    if (!asset || !['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(404).end('Not found');
      return;
    }
    try {
      const { body, encoding, etag } = await loadAsset(asset, request.headers['accept-encoding'] ?? '');
      const fresh = request.headers['if-none-match']?.split(/,\s*/).some(tag => tag.replace(/^W\//, '') === etag);
      response.writeHead(fresh ? 304 : 200, {
        'Content-Type': asset[1],
        'Cache-Control': 'no-cache',
        ETag: etag,
        Vary: 'Accept-Encoding',
        ...(encoding ? { 'Content-Encoding': encoding } : {}),
        'Referrer-Policy': 'no-referrer',
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'self'; style-src 'self'; connect-src 'self' ws: wss:; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'",
      }).end(fresh || request.method === 'HEAD' ? undefined : body);
    } catch {
      response.writeHead(500).end('Không đọc được tệp game.');
    }
  });

  server.on('upgrade', (request, socket, head) => {
    let validOrigin = false, near = false;
    try {
      const origin = new URL(request.headers.origin);
      validOrigin = ['http:', 'https:'].includes(origin.protocol) && origin.host === request.headers.host;
      near = loopback.includes(origin.hostname);
      if (validOrigin && !near && origin.protocol === 'https:' && fromHere(request.socket.remoteAddress)) shared = origin.origin;
    } catch { /* An origin is required for browser clients. */ }
    if (request.url !== '/ws' || !validOrigin || wsServer.clients.size >= 100) {
      socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\n\r\n');
      return;
    }
    wsServer.handleUpgrade(request, socket, head, client => { client.near = near; wsServer.emit('connection', client); });
  });

  const roster = room => [...room.players.values()].map(({ id, name, animal, x, y, input, facing, socket, castAt, fishCount, objectCount, wallet, carryingBucket, ride, behind, fun, boost, bow, pace, air, stungUntil, grip, climbAt, trip, warmUntil }) =>
    ({ id, name, animal, x: hundredth(x), y: hundredth(y), push: input.x || input.y ? { x: input.x, y: input.y } : undefined, sequence: input.sequence, facing, online: !!socket,
      outfit: outfitOf(wallet), carrying: wallet.hand?.icon ?? (carryingBucket ? '🪣' : goodsCount(wallet) ? '🧺' : null), fishing: Boolean(castAt), fishCount, objectCount, ride: ride || undefined, behind: behind || undefined, fun: fun || undefined, boost: boost || undefined, bow: bow || undefined,
      pace: pace && pace !== 1 ? pace : undefined, air: air || undefined, stung: stungUntil > Date.now() ? stungUntil : undefined,
      grip: grip || undefined, climbAt: climbAt || undefined, trip: trip || undefined, warm: warmUntil > Date.now() ? warmUntil : undefined }));
  const broadcast = (room, event) => {
    const text = JSON.stringify(event);
    for (const { socket } of room.players.values()) if (isOpen(socket)) socket.send(text);
  };
  /** Positions to everybody. Whoever still has old ones on the way gets the newest as soon as the line is free. */
  const snapshot = (room, now) => {
    const waiting = [...room.players.values()].flatMap(({ socket }) => isOpen(socket) && (room.dirty || socket.behind) ? [socket] : []);
    room.dirty = false;
    if (!waiting.length) return;
    let text;
    for (const socket of waiting) {
      socket.behind = socket.bufferedAmount > backlog;
      if (!socket.behind) socket.send(text ??= JSON.stringify({ type: 'snapshot', tick: room.tick, time: now, players: roster(room), garden: gardenView(room.garden, room.players) }));
    }
  };
  const funUpdate = room => broadcast(room, { type: 'fun', ...funView(room.fun) });
  const huntUpdate = room => broadcast(room, { type: 'hunt', ...huntView(room.hunt) });
  /** Children walk by the clock, so this is only needed when one comes, goes or plays with somebody. */
  const kidsUpdate = room => broadcast(room, { type: 'kids', kids: kidsView(room.garden) });
  const farmUpdate = room => broadcast(room, { type: 'farm', ...farmView(room) });
  const voicePeers = room => {
    const active = [...room.players.values()].filter(player => player.voice && player.socket);
    const peers = active.map(player => player.id);
    for (const player of active) send(player.socket, { type: 'voice-peers', peers, iceServers: voiceIceServers });
  };
  function stopVoice(room, player) {
    if (!player.voice) return;
    player.voice = false;
    voicePeers(room);
  }
  const viewFor = (room, player) => Object.fromEntries(Object.entries(room.tables).map(([kind, table]) =>
    [kind, { seats: [...table.seats], bots: Object.fromEntries(table.bots),
      ticketCounts: table.ticketCounts, host: hostOf(room, table), game: kind === 'baucua' && table.game ? diceView(table.game, player.account) : gameView(table.game, player.id) }]));
  function settle(table) {
    const affected = settleRound(table.game);
    if (!affected) return;
    bank.save();
    for (const space of rooms.values()) for (const player of space.players.values()) {
      if (affected.has(player.wallet)) walletUpdate(player);
    }
  }
  const notifyTables = room => {
    for (const table of Object.values(room.tables)) settle(table);
    for (const player of room.players.values()) send(player.socket, { type: 'tables', tables: viewFor(room, player) });
  };
  const tableEffect = (room, name, effect) => {
    const table = room.tables[name];
    for (const id of table.seats) {
      send(room.players.get(id)?.socket, { type: 'table-effect', table: name, round: table.game?.round, ...effect });
    }
  };
  const publishGames = room => {
    notifyTables(room);
    for (const [kind, table] of Object.entries(room.tables)) {
      for (const effect of table.game?.effects.splice(0) ?? []) tableEffect(room, kind, effect);
    }
  };
  const error = (socket, message, code) => send(socket, { type: 'error', message, code });
  const hostOf = (room, table) => [...table.seats].find(id => room.players.get(id)?.socket);

  function join(socket, message) {
    const key = typeof message.room === 'string' ? message.room : '';
    let room = rooms.get(key);
    if (key && !room) return error(socket, 'Phòng đã đóng hoặc link mời không hợp lệ.', 'room');
    if (message.session) {
      const existing = room && [...room.players.values()].find(player => player.session === message.session);
      if (!existing) return error(socket, 'Phiên cũ đã hết hạn. Bạn có thể tham gia lại.', 'session');
      if ([...rooms.values()].some(space => [...space.players.values()].some(guest =>
        guest !== existing && guest.account === existing.account && guest.socket))) {
        return error(socket, 'Hồ sơ này đã mở trong phòng khác.', 'session');
      }
      stopVoice(room, existing);
      if (existing.socket) existing.socket.close(4001, 'Replaced');
      else Object.assign(existing, openPosition(existing, gardenActors(room.garden, room.players)));
      existing.socket = socket;
      existing.expires = 0;
      welcome(socket, room, existing);
      return notifyTables(room);
    }
    const name = typeof message.name === 'string' ? message.name.trim().replace(/[\p{Cc}\p{Cf}]/gu, '') : '';
    if (!name || [...name].length > 20 || !animals.includes(message.animal)) {
      return error(socket, 'Nhập biệt danh từ 1–20 ký tự và chọn một nhân vật.', 'profile');
    }
    if (message.restore && !bank.has(message.account)) return error(socket, 'Mã hồ sơ không khớp với máy chủ này.', 'profile');
    if (bank.has(message.account)) {
      for (const space of rooms.values()) for (const guest of space.players.values()) {
        if (guest.account === message.account && guest.socket) return error(socket, 'Hồ sơ này đang chơi ở một tab khác.', 'profile');
      }
    }
    if (room?.players.size >= roomCapacity) return error(socket, 'Phòng đã đủ ' + roomCapacity + ' người.', 'full');
    if (!room) {
      if (rooms.size >= 40) return error(socket, 'Máy chủ đang đủ phòng.');
      const roomKey = token();
      room = {
        key: roomKey, players: new Map(), chat: [], garden: createGarden(), fun: createFun(), hunt: createHunt(), beach: createBeach(), peak: createPeak(), taken: new Map(), tick: 0, round: 0, dirty: true,
        tables: Object.fromEntries(Object.keys(tables).map(kind => [kind, {
          seats: new Set(), bots: new Map(), ticketCounts: {}, game: null, nextBotAt: 0,
        }])),
      };
      rooms.set(roomKey, room);
    }
    const index = spawn.findIndex((_, position) => ![...room.players.values()].some(player => player.spawn === position));
    const point = openPosition(spawn[index], gardenActors(room.garden, room.players));
    const { key: account, wallet } = bank.get(message.account);
    const player = { account, wallet, id: token(), session: token(), name, animal: message.animal, ...point, spawn: index,
      socket, facing: 1, input: { x: 0, y: 0, sequence: 0, at: 0 }, expires: 0,
      chatAt: 0, emojiAt: 0, prankAt: 0, castAt: 0, gestureUntil: 0, fishCount: 0, objectCount: 0 };
    room.players.set(player.id, player);
    const family = bringKids(room.garden, player);
    welcome(socket, room, player);
    if (family) kidsUpdate(room);
    farmUpdate(room);
  }

  function welcome(socket, room, player) {
    socket.room = room;
    socket.player = player;
    room.dirty = true;
    send(socket, { type: 'welcome', time: Date.now(), share: socket.near ? shared : undefined, room: room.key, session: player.session, id: player.id,
      account: player.account, wallet: player.wallet, players: roster(room), chat: room.chat, tables: viewFor(room, player), garden: gardenView(room.garden, room.players), kids: kidsView(room.garden), farm: farmView(room), fun: funView(room.fun), hunt: huntView(room.hunt), beach: beachView(room.beach), peak: peakView(room.peak) });
  }

  function leave(room, player, table) {
    delete table.ticketCounts[player.id];
    table.seats.delete(player.id);
    if (table.game?.status === 'playing' && table.game.ids.includes(player.id)) {
      if (table.game.kind !== 'loto' || [...table.seats].filter(id => table.game.ids.includes(id)).length < 2) {
        cancelGame(table.game);
      } else if (table.game.status === 'playing') {
        table.game.ids = table.game.ids.filter(id => id !== player.id);
        table.game.claims = table.game.claims.filter(id => id !== player.id);
        if (!table.game.claims.length && table.game.claimUntil) {
          table.game.claimUntil = 0;
          table.game.deadline = Date.now() + lotoInterval;
        }
      }
    }
    if (table.game?.kind === 'baucua' && !table.seats.size && (!table.game.bets.size || table.game.phase === 'result')) table.game = null;
    if (![...table.seats].some(id => !table.bots.has(id)) && table.game?.kind !== 'baucua') {
      if (table.game) cancelGame(table.game);
      settle(table);
      table.seats.clear();
      table.bots.clear();
      table.game = null;
    }
    notifyTables(room);
  }

  function removeBot(table, id) {
    table.bots.delete(id);
    table.seats.delete(id);
  }

  function addBot(table, kind) {
    const index = botNames.findIndex((_, n) => !table.bots.has('bot-' + kind + '-' + n));
    const id = 'bot-' + kind + '-' + index;
    table.bots.set(id, botNames[index]);
    table.seats.add(id);
  }

  function startTable(room, table, kind, player, now) {
    const humanIds = [...table.seats].filter(id => !table.bots.has(id));
    const eligible = humanIds.filter(id => {
      const guest = room.players.get(id);
      if (!guest?.socket) return false;
      return id === player.id || spendable(guest.wallet) >= requiredCoins(kind, table.ticketCounts[id] ?? 1, false, 2);
    });
    const seats = Math.max(2, eligible.length + table.bots.size);
    const needed = requiredCoins(kind, table.ticketCounts[player.id] ?? 1, true, seats);
    if (spendable(player.wallet) < needed) return error(player.socket, 'Bạn cần có ' + needed + ' xu để mở ván này.');
    // Validate the complete lineup before changing seats or touching wallets.
    for (const id of humanIds) if (!eligible.includes(id)) {
      table.seats.delete(id);
      delete table.ticketCounts[id];
      send(room.players.get(id)?.socket, { type:'notice', message:'Bạn đã về vườn vì ví chưa đủ xu cho ván mới.' });
    }
    if (table.seats.size === 1) addBot(table, kind);
    const game = startGame(kind, [...eligible, ...table.bots.keys()], ++room.round, now, lotoInterval, player.id, table.ticketCounts);
    fundRound(game, new Map(eligible.map(id => [id, room.players.get(id).wallet])));
    table.game = game;
    game.botNames = Object.fromEntries(table.bots);
    table.ticketCounts = {};
    table.nextBotAt = now + botInterval;
    bank.save();
    eligible.forEach(id => walletUpdate(room.players.get(id)));
    publishGames(room);
  }

  function walletUpdate(player) {
    send(player.socket, { type: 'wallet', wallet: player.wallet });
  }

  function removePlayer(room, player) {
    stopVoice(room, player);
    dropPassenger(room, player);
    quitFun(room, player, true);
    takeOffline(room.garden, player.id, room.players);
    player.poopAt = 0;
    room.players.delete(player.id);
    player.socket = null;
    for (const table of Object.values(room.tables)) {
      if (table.seats.has(player.id)) leave(room, player, table);
    }
    if (!room.players.size && !room.tables.baucua.game?.bets.size) rooms.delete(room.key);
    room.dirty = true;
    farmUpdate(room);
    if (takeKids(room.garden, player.id)) kidsUpdate(room);
  }

  function tableEvent(socket, room, player, message, now) {
    const kind = message.table;
    if (typeof kind !== 'string' || !Object.hasOwn(tables, kind)) return error(socket, 'Bàn không tồn tại.');
    const table = room.tables[kind];
    const { capacity, botLimit } = tables[kind];
    if (message.type === 'seat') {
      if (table.seats.has(player.id)) return;
      if (room.garden.visitors.includes(player.id)) return error(socket, 'Ra khỏi nhà trước nhé.');
      if (player.gestureUntil > now) return error(socket, 'Chờ bạn thú thực hiện xong hành động.');
      if (!nearby(player, tables[kind])) return error(socket, 'Hãy tới gần bàn để tham gia.');
      if (kind === 'tienlen' && table.seats.size - table.bots.size >= tables.tienlen.humanLimit) {
        return error(socket, 'Bàn Tiến lên đã đủ 4 ghế người thật.');
      }
      if (kind === 'tienlen' && table.seats.size >= capacity) {
        return error(socket, 'Bàn Tiến lên đã đủ ' + capacity + ' ghế.');
      }
      if (kind !== 'baucua' && table.game?.status === 'playing') return error(socket, 'Bàn đang chơi, đợi ván sau nhé.');
      if (Object.values(room.tables).some(entry => entry.seats.has(player.id))) {
        return error(socket, 'Rời bàn hiện tại trước khi đổi bàn.');
      }
      if (table.seats.size >= capacity) {
        const bot = [...table.bots.keys()].at(-1);
        if (!bot) return error(socket, 'Bàn đã đủ ' + capacity + ' ghế.');
        removeBot(table, bot);
      }
      player.castAt = 0;
      player.input = { ...player.input, x: 0, y: 0 };
      dropPassenger(room, player);
      room.dirty = true;
      table.seats.add(player.id);
      notifyTables(room);
      return;
    }
    if (!table.seats.has(player.id)) return error(socket, 'Bạn chưa ngồi tại bàn này.');
    if (message.type === 'leave') return leave(room, player, table);
    if (message.type === 'start') {
      if (hostOf(room, table) !== player.id) return error(socket, 'Chỉ chủ bàn mới có thể bắt đầu ván.');
      if (message.round !== (table.game?.round ?? 0)) return;
      if (kind === 'baucua') {
        if (table.game && table.game.phase !== 'result') return;
        table.game = diceRound(++room.round, now);
        return notifyTables(room);
      }
      if (table.game?.status === 'playing') return;
      return startTable(room, table, kind, player, now);
    }
    if (message.type === 'tickets' && kind === 'loto') {
      if (table.game?.status === 'playing' || message.round !== (table.game?.round ?? 0)) return;
      if (!Number.isInteger(message.tickets) || message.tickets < 1 || message.tickets > 5) return error(socket, 'Chọn từ 1 đến 5 vé.');
      if (spendable(player.wallet) < message.tickets * 5) return error(socket, 'Không đủ xu mua số vé này.');
      table.ticketCounts[player.id] = message.tickets;
      return notifyTables(room);
    }
    if (kind === 'baucua') {
      if (!table.game || message.type !== 'action' || message.mode !== 'bet' || message.round !== table.game.round ||
          typeof message.actionId !== 'string' || !message.actionId || message.actionId.length > 64) return error(socket, 'Vòng cược đã đổi.');
      if (!table.game.bets.has(player.account) && player.wallet.escrow) return error(socket, 'Chờ kết quả ở bàn trước.');
      const problem = wager(table.game, player.account, player.wallet, message.face, message.amount, message.actionId, now);
      if (problem) return error(socket, problem);
      bank.save();
      walletUpdate(player);
      notifyTables(room);
      return;
    }
    if (message.type === 'bot') {
      if (hostOf(room, table) !== player.id || table.game?.status === 'playing') {
        return error(socket, 'Chủ bàn có thể đổi số bot trước khi bắt đầu ván.');
      }
      if (message.mode === 'add' && table.seats.size < capacity && table.bots.size < botLimit) {
        addBot(table, kind);
      } else if (message.mode === 'remove' && table.bots.has(message.botId)) {
        removeBot(table, message.botId);
      } else return error(socket, 'Không thể thay đổi ghế bot này.');
      notifyTables(room);
      return;
    }
    if (typeof message.actionId !== 'string' || !message.actionId || message.actionId.length > 64) {
      return error(socket, 'Mã hành động không hợp lệ.');
    }
    if (updateGame(table.game, now, lotoInterval)) notifyTables(room);
    const problem = gameAction(table.game, player.id, message, now);
    if (problem) return error(socket, problem);
    publishGames(room);
  }

  wsServer.on('connection', socket => {
    socket.on('error', () => socket.terminate());
    socket.isAlive = true;
    socket.on('pong', () => { socket.isAlive = true; });
    let bucket = 0;
    let voiceBucket = 0;
    let bucketTime = 0;
    const handshake = setTimeout(() => { if (!socket.player) socket.close(1008, 'Join timeout'); }, 10000);
    handshake.unref();
    socket.on('message', (data, binary) => {
      if (binary) return;
      const now = Date.now();
      if (now - bucketTime > 1000) { bucket = 0; voiceBucket = 0; bucketTime = now; }
      if (++bucket > 175) return socket.close(1008, 'Rate limit');
      let message;
      try { message = JSON.parse(data); } catch { return; }
      if (!message || typeof message !== 'object') return;
      if (message.type === 'voice-signal') {
        if (++voiceBucket > 120) return;
      } else if (bucket - voiceBucket > 55) return socket.close(1008, 'Rate limit');
      if (data.length > 4096 && message.type !== 'voice-signal') return;
      if (!socket.player) {
        if (message.type === 'join') join(socket, message);
        return;
      }
      const { player, room } = socket;
      if (player.socket !== socket) return;
      if (message.type === 'leaveRoom') {
        removePlayer(room, player);
        socket.close(1000, 'Left room');
        return;
      }
      if (message.type === 'ping') return send(socket, { type: 'pong', nonce: message.nonce });
      if (message.type === 'voice') {
        if (typeof message.enabled !== 'boolean') return;
        if (message.enabled) {
          player.voice = true;
          voicePeers(room);
        } else stopVoice(room, player);
        return;
      }
      if (message.type === 'voice-signal') {
        const target = room.players.get(message.target);
        if (!player.voice || !target?.voice || !target.socket || target === player) return;
        const { description, candidate } = message;
        if (description && ['offer', 'answer'].includes(description.type) &&
            typeof description.sdp === 'string' && description.sdp.length <= 14000) {
          send(target.socket, { type: 'voice-signal', from: player.id,
            description: { type: description.type, sdp: description.sdp } });
        } else if (candidate && typeof candidate.candidate === 'string' && candidate.candidate.length <= 1800 &&
            (candidate.sdpMid == null || typeof candidate.sdpMid === 'string') &&
            (candidate.sdpMLineIndex == null || Number.isInteger(candidate.sdpMLineIndex))) {
          send(target.socket, { type: 'voice-signal', from: player.id, candidate: { candidate: candidate.candidate,
            sdpMid: candidate.sdpMid, sdpMLineIndex: candidate.sdpMLineIndex } });
        }
        return;
      }
      if (player.behind && !['bike', 'chat', 'emoji', 'prank', 'input'].includes(message.type)) return error(socket, 'Xuống xe trước nhé.');
      if (message.type === 'bike') {
        if (message.mode !== 'refuse' && isAway(room, player)) return error(socket, 'Ra vườn trước nhé.');
        if (player.gestureUntil > now) return error(socket, 'Chờ bạn thú thực hiện xong hành động.');
        const result = rideEvent(room, player, message, now);
        if (result.problem) return error(socket, result.problem);
        if (result.save) { bank.save(); walletUpdate(player); }
        if (result.invite) send(result.invite.socket, { type: 'bike-invite', from: player.id, name: player.name, until: result.invite.invite.until });
        if (result.notice) send(socket, { type: 'notice', message: result.notice });
        room.dirty = true;
        return;
      }
      if (player.fun && !['fun', 'chat', 'emoji', 'prank', 'input'].includes(message.type)) return error(socket, 'Chơi xong trò này đã nhé.');
      if (message.type === 'fun') {
        if (seatedAt(room, player) || room.garden.visitors.includes(player.id)) return error(socket, 'Ra vườn trước nhé.');
        if (player.gestureUntil > now) return error(socket, 'Chờ bạn thú thực hiện xong hành động.');
        const result = funEvent(room, player, message, now);
        if (result.problem) return error(socket, result.problem);
        if (result.shot) broadcast(room, result.shot);
        if (result.save) { bank.save(); walletUpdate(player); }
        if (result.notice) send(socket, { type: 'notice', message: result.notice });
        return;
      }
      if (message.type === 'hunt') {
        if (isAway(room, player)) return error(socket, 'Ra vườn trước nhé.');
        if (player.ride) return error(socket, 'Xuống xe rồi hãy đi săn nhé.');
        if (player.gestureUntil > now) return error(socket, 'Chờ bạn thú thực hiện xong hành động.');
        const result = huntEvent(room, player, message, now);
        if (result.problem) return error(socket, result.problem);
        if (result.shot) broadcast(room, result.shot);
        if (result.save) { bank.save(); walletUpdate(player); }
        if (result.notice) send(socket, { type: 'notice', message: result.notice });
        return;
      }
      if (message.type === 'dive') {
        if (isAway(room, player)) return error(socket, 'Ra vườn trước nhé.');
        if (player.gestureUntil > now) return error(socket, 'Chờ bạn thú thực hiện xong hành động.');
        const result = diveEvent(room, player, message, now);
        if (result.problem) return error(socket, result.problem);
        if (result.sea) broadcast(room, { type: 'sea', id: player.id, ...result.sea });
        if (result.winners) { bank.save(); for (const { friend, notice } of result.winners) { walletUpdate(friend); send(friend.socket, { type: 'notice', message: notice }); } }
        if (result.notice) send(socket, { type: 'notice', message: result.notice });
        return;
      }
      if (message.type === 'hike') {
        if (isAway(room, player)) return error(socket, 'Ra vườn trước nhé.');
        if (player.gestureUntil > now) return error(socket, 'Chờ bạn thú thực hiện xong hành động.');
        const result = hikeEvent(room, player, message, now);
        if (result.problem) return error(socket, result.problem);
        if (result.save) { bank.save(); walletUpdate(player); }
        if (result.changed || result.event) broadcast(room, { type: 'peak', ...peakView(room.peak), id: player.id, ...result.event });
        if (result.notice) send(socket, { type: 'notice', message: result.notice });
        return;
      }
      if (zoneOf(player) !== 'land' && ['house', 'poop', 'castle'].includes(message.type) || isDeep(player) && message.type === 'gesture') return error(socket, 'Về vườn rồi hãy làm nhé.');
      if (message.type === 'castle') {
        if (isAway(room, player) || player.ride) return error(socket, 'Xuống bãi cát trước nhé.');
        const result = buildCastle(room, player, now);
        if (result.problem) return error(socket, result.problem);
        if (result.work) broadcast(room, { type: 'work', id: player.id, ...result.work });
        if (result.notice) send(socket, { type: 'notice', message: result.notice });
        return;
      }
      if (message.type === 'house' || message.type === 'poop') {
        if (Object.values(room.tables).some(table => table.seats.has(player.id))) {
          return error(socket, 'Rời bàn trước nhé.');
        }
        if (message.type === 'house') {
          const problem = visitHouse(room.garden, player, now, gardenActors(room.garden, room.players));
          if (problem) return error(socket, problem);
          dropPassenger(room, player);
        } else {
          if (room.garden.visitors.includes(player.id) || !startPoop(player, now)) {
            return error(socket, 'Chờ bạn thú thực hiện xong hành động.');
          }
          broadcast(room, { type: 'poop-start', id: player.id });
        }
        room.dirty = true;
        return;
      }
      if (message.type === 'kid') {
        if (isAway(room, player)) return error(socket, 'Ra vườn trước nhé.');
        if (player.gestureUntil > now) return error(socket, 'Chờ bạn thú thực hiện xong hành động.');
        const result = kidEvent(room.garden, player, message, now);
        if (result.problem) return error(socket, result.problem);
        Object.assign(player, { gestureUntil: now + result.busy, input: { ...player.input, x: 0, y: 0 }, castAt: 0 });
        room.dirty = true;
        broadcast(room, { type: 'kid', kid: kidView(result.kid) });
        return;
      }
      if (message.type === 'gesture') {
        const target = room.players.get(message.target);
        if (!target?.socket || target === player || typeof message.action !== 'string' ||
          !Object.hasOwn(closeActions, message.action)) return error(socket, 'Hành động này không hợp lệ.');
        if (target.fun) return error(socket, 'Bạn này đang chơi trong khu vui chơi.');
        if (target.behind) return error(socket, 'Bạn này đang ngồi sau xe.');
        if (!inGestureRange(player, target)) return error(socket, 'Bạn cần lại gần nhân vật kia.');
        if (room.garden.visitors.includes(player.id) || room.garden.visitors.includes(target.id)) {
          return error(socket, 'Bạn thú đang ở trong nhà.');
        }
        if (Object.values(room.tables).some(table => table.seats.has(player.id) || table.seats.has(target.id))) {
          return error(socket, 'Hành động này dùng khi hai bạn đang ở trong vườn.');
        }
        if (player.gestureUntil > now || target.gestureUntil > now) {
          return error(socket, 'Chờ bạn thú thực hiện xong hành động.');
        }
        const { duration } = closeActions[message.action];
        for (const guest of [player, target]) {
          guest.gestureUntil = now + duration;
          guest.input = { ...guest.input, x: 0, y: 0 };
          guest.castAt = 0;
        }
        room.dirty = true;
        broadcast(room, { type: 'gesture', action: message.action, id: player.id, target: target.id,
          from: { x: player.x, y: player.y }, to: { x: target.x, y: target.y } });
        return;
      }
      if (['tend', 'pick', 'beast'].includes(message.type)) {
        if (Object.values(room.tables).some(table => table.seats.has(player.id)) || room.garden.visitors.includes(player.id)) {
          return error(socket, 'Ra vườn trước nhé.');
        }
        if (player.gestureUntil > now || now - (player.workAt ?? 0) < 250) return;
        player.workAt = now;
        const result = message.type === 'tend' ? tend(room, player, message, now) : message.type === 'pick' ? pickUp(room, player, message, now) :
          meetBeast(player, message, now, room.hunt);
        if (result.problem) return error(socket, result.problem);
        bank.save();
        walletUpdate(player);
        if (result.owner && result.owner !== player) {
          walletUpdate(result.owner);
          if (result.work.kind === 'water' || result.work.kind === 'worm') send(result.owner.socket, { type: 'notice', message: player.name + ' vừa chăm cây giúp bạn 💚' });
        }
        if (result.notice) send(socket, { type: 'notice', message: result.notice });
        if (result.work) broadcast(room, { type: 'work', id: player.id, ...result.work });
        if (result.act) broadcast(room, { type: 'beast', id: player.id, act: result.act, beast: message.beast });
        if (message.type !== 'beast') farmUpdate(room);
        room.dirty = true;
        return;
      }
      if (message.type === 'shop') {
        if (Object.values(room.tables).some(table => table.seats.has(player.id)) || room.garden.visitors.includes(player.id)) {
          return error(socket, 'Ra vườn để dùng quầy này.');
        }
        const wallet = player.wallet;
        let notice;
        const dressing = { wear: () => wear(wallet, message.item), dye: () => dye(wallet, message.item, message.dye), set: () => wearSet(wallet, message.set),
          keep: () => keepLook(wallet, message.look), look: () => wearLook(wallet, message.look) };
        if (Object.hasOwn(dressing, message.mode)) {
          const problem = dressing[message.mode]();
          if (problem) return error(socket, problem);
        } else if (message.mode === 'remove' && Object.values(wardrobe).some(item => item.slot === message.slot)) {
          delete wallet.outfit[message.slot];
        } else if (message.mode === 'store' && wallet.hand) {
          wallet.bucket.push(wallet.hand);
          wallet.hand = null;
          player.carryingBucket = false;
          notice = 'Đã bỏ vào xô.';
        } else if (message.mode === 'carry' && wallet.bucket.length && !wallet.hand) {
          player.carryingBucket = true;
        } else if (message.mode === 'sellChild') {
          const problem = sellChild(room.garden, player, message.child);
          if (problem) return error(socket, problem);
          bank.dropKid(message.child);
          for (const parent of room.players.values()) if (parent !== player) walletUpdate(parent);
          kidsUpdate(room);
          notice = 'Đã nhận 5 xu Meo Meo.';
        } else if (message.mode === 'sellGoods') {
          const result = sellGoods(player);
          if (result.problem) return error(socket, result.problem);
          notice = result.notice;
        } else if (message.mode === 'order') {
          if (!nearMarket(player)) return error(socket, 'Mang hàng đến quầy để giao nhé.');
          const order = Number.isInteger(message.order) && deliver(wallet, dayOf(now), message.order);
          if (!order) return error(socket, 'Đơn này còn thiếu hàng hoặc đã giao rồi.');
          if (!wallet.bucket.length) player.carryingBucket = false;
          notice = '📋 ' + order.from + ' cảm ơn bạn! Nhận ' + order.reward + ' xu.';
        } else if (message.mode === 'sell' && nearMarket(player)) {
          const items = wallet.hand ? [wallet.hand] : player.carryingBucket ? wallet.bucket : [];
          if (!items.length) return error(socket, 'Hãy cầm món đồ hoặc xách xô đến quầy.');
          let earned = 0;
          const junk = [];
          for (const item of items) {
            if (item.category === 'fish') earned += item.price;
            else junk.push(item.icon);
          }
          if (wallet.hand) wallet.hand = null;
          else { wallet.bucket = []; player.carryingBucket = false; }
          wallet.coins += earned;
          if (junk.length) broadcast(room, { type: 'return-junk', icons: junk.slice(0, 8), target: player.id,
            from: market, to: { x: player.x, y: player.y } });
          notice = 'Quầy trả ' + earned + ' xu' + (junk.length ? ' · Chủ quầy ném trả đồ vật!' : '.');
        } else return error(socket, 'Chưa thể thực hiện. Hãy kiểm tra món đang cầm và vị trí quầy.');
        bank.save();
        walletUpdate(player);
        if (notice) send(socket, { type: 'notice', message: notice });
        room.dirty = true;
        return;
      }
      if (message.type === 'fish') {
        if (room.garden.visitors.includes(player.id)) return error(socket,'Ra vườn trước khi thả cần.');
        if (player.wallet.hand) return error(socket, 'Bỏ món đang cầm vào xô hoặc mang đi bán trước.');
        player.carryingBucket = false;
        if (player.gestureUntil > now) return error(socket, 'Chờ bạn thú thực hiện xong hành động.');
        if (!canFish(player) || Object.values(room.tables).some(table => table.seats.has(player.id))) {
          return error(socket, 'Hãy đến bờ hồ hoặc bờ biển để câu cá.');
        }
        if (!player.castAt) {
          player.castAt = now + (fishingMs ?? randomInt(2500, 4300));
          player.input = { ...player.input, x: 0, y: 0 };
          player.facing = player.x > castSpot(player).x ? -1 : 1;
          room.dirty = true;
        }
        return;
      }
      if (message.type === 'prank') {
        if (typeof message.action !== 'string' || !Object.hasOwn(gardenActions, message.action)) {
          return error(socket, 'Hành động này không hợp lệ.');
        }
        const seatedAt = Object.keys(room.tables).find(kind => room.tables[kind].seats.has(player.id));
        const target = room.players.get(message.target);
        const seatedTarget = seatedAt && room.tables[seatedAt].seats.has(message.target) &&
          (target?.socket || room.tables[seatedAt].bots.has(message.target));
        if (message.target === player.id || (seatedAt ? !seatedTarget : !target?.socket)) {
          return error(socket, seatedAt ? 'Chọn một bạn đang ngồi cùng bàn.' : 'Chọn một bạn đang ở trong vườn.');
        }
        if (now - player.prankAt < 1000) return error(socket, 'Chờ một chút trước khi làm tiếp nhé.');
        player.prankAt = now;
        if (seatedAt) {
          tableEffect(room, seatedAt, { kind: 'prank', action: message.action, id: player.id, target: message.target });
          return;
        }
        broadcast(room, { type: 'prank', action: message.action, id: player.id, target: target.id,
          from: { x: player.x, y: player.y }, to: { x: target.x, y: target.y } });
        return;
      }
      if (message.type === 'input') {
        if (player.fun?.kind === 'karts') {
          if (![message.x, message.y].every(value => Number.isFinite(value) && Math.abs(value) <= 1) || !Number.isSafeInteger(message.sequence) || message.sequence <= player.input.sequence) return;
          player.input = { ...player.input, x: 0, y: 0, sequence: message.sequence };
          player.steer = { x: message.x, y: message.y };
          return;
        }
        if (player.behind || heldBy(player) || player.gestureUntil > now || room.garden.visitors.includes(player.id) || Object.values(room.tables).some(t => t.seats.has(player.id))) return;
        if (![message.x, message.y].every(value => Number.isFinite(value) && Math.abs(value) <= 1) ||
          !Number.isSafeInteger(message.sequence) || message.sequence <= player.input.sequence) return;
        walk(player, now);
        player.input = { x: message.x, y: message.y, sequence: message.sequence, at: now };
        if (message.x || message.y) player.castAt = 0;
        if (Math.abs(message.x) > .2) player.facing = Math.sign(message.x);
        room.dirty = true;
        return;
      }
      if (message.type === 'chat' || message.type === 'emoji') {
        const isChat = message.type === 'chat';
        const rate = isChat ? 'chatAt' : 'emojiAt';
        const value = typeof message.value === 'string' ? message.value.trim() : '';
        if (now - player[rate] < (isChat ? 750 : 900)) return error(socket, 'Bạn gửi hơi nhanh rồi.');
        if (isChat ? !value || [...value].length > 160 : !emojis.includes(value)) return;
        player[rate] = now;
        const event = { type: message.type, id: player.id, name: player.name, value };
        if (isChat) {
          Object.assign(event, { at: now, animal: player.animal });
          room.chat.push(event);
          if (room.chat.length > 50) room.chat.shift();
        }
        if (!isChat) {
          const seatedAt = Object.keys(room.tables).find(kind => room.tables[kind].seats.has(player.id));
          if (seatedAt) {
            tableEffect(room, seatedAt, { kind: 'emoji', id: player.id, value });
            return;
          }
        }
        broadcast(room, event);
        return;
      }
      if (['seat', 'leave', 'start', 'tickets', 'action', 'bot'].includes(message.type)) tableEvent(socket, room, player, message, now);
    });
    socket.on('close', () => {
      clearTimeout(handshake);
      const { player, room } = socket;
      if (player?.socket !== socket) return;
      player.socket = null;
      stopVoice(room, player);
      dropPassenger(room, player);
      if (player.behind) hopOff(room, player);
      quitFun(room, player);
      takeOffline(room.garden, player.id, room.players);
      player.poopAt = 0;
      player.castAt = 0;
      player.input = { ...player.input, x: 0, y: 0 };
      player.expires = Date.now() + reconnectMs;
      room.dirty = true;
      notifyTables(room);
    });
  });

  const timer = setInterval(() => {
    const now = Date.now();
    for (const room of rooms.values()) {
      room.tick++;
      for (const player of room.players.values()) {
        if (player.expires && now >= player.expires) {
          removePlayer(room, player);
        } else if (walk(player, now)) {
          room.dirty = true;
          const found = explore(player);
          if (found) {
            bank.save();
            walletUpdate(player);
            send(player.socket, { type: 'notice', message: found });
          }
        }
        if (player.castAt && now >= player.castAt) {
          player.castAt = 0;
          const caught = castSpot(player).sea ? pickSeaCatch() : pickCatch();
          player.wallet.hand = caught;
          bank.save();
          walletUpdate(player);
          if (caught.category === 'fish') player.fishCount++;
          else player.objectCount++;
          broadcast(room, { type: 'caught', id: player.id, ...caught });
          room.dirty = true;
        }
      }
      carry(room);
      if (updatePeak(room, now, {
        tell: (player, notice) => send(player.socket, { type: 'notice', message: notice }),
        slip: (player, from) => broadcast(room, { type: 'peak', ...peakView(room.peak), id: player.id, act: 'slip', from: { x: hundredth(from.x), y: hundredth(from.y) } }),
      })) broadcast(room, { type: 'peak', ...peakView(room.peak) });
      updateSea(room, now, (player, notice, save) => { if (save) { bank.save(); walletUpdate(player); } send(player.socket, { type: 'notice', message: notice }); });
      if (updateFun(room, now, { paid: player => { bank.save(); walletUpdate(player); }, tell: (player, event) => send(player.socket, event), seconds: advance / 1000 })) funUpdate(room);
      if (room.fun.karts.phase === 'run' && !(room.tick % 2)) { broadcast(room, kartsMotion(room.fun.karts, now)); room.fun.karts.bumps = []; }
      if (updateHunt(room, now)) huntUpdate(room);
      if (updateBeach(room, now)) broadcast(room, { type: 'beach', ...beachView(room.beach) });
      const dice = room.tables.baucua;
      if (dice.game) {
        if (dice.game.phase === 'result' && now >= dice.game.deadline) {
          dice.game = hostOf(room, dice) ? diceRound(++room.round, now) : null;
          notifyTables(room);
        } else if (rollDice(dice.game, now)) {
          if (dice.game.phase === 'result') {
            bank.save();
            for (const space of rooms.values()) for (const guest of space.players.values()) {
              if (dice.game.bets.has(guest.account)) walletUpdate(guest);
            }
          }
          notifyTables(room);
        }
      }
      if (!room.players.size) {
        if (!dice.game) rooms.delete(room.key);
        continue;
      }
      room.dirty = updateGarden(room.garden, room.players, now, token) || room.dirty;
      const { newborn } = room.garden;
      if (newborn) {
        room.garden.newborn = null;
        bank.save();
        for (const { id } of newborn.parents) { const parent = room.players.get(id); walletUpdate(parent); send(parent.socket, { type: 'notice', message: '👶 Bé ' + newborn.name + ' chào đời! Bé chạy đi chơi rồi, mở bản đồ để tìm nhé.' }); }
        kidsUpdate(room);
      }
      if (!(room.tick % helpEvery) && room.garden.children.size) {
        const helped = helpOut(room.garden, room.players, now);
        if (helped.size) { bank.save(); for (const parent of helped) walletUpdate(parent); farmUpdate(room); }
      }
      snapshot(room, now);
      let changed = false;
      for (const table of Object.values(room.tables)) {
        if (table === dice) continue;
        changed = updateGame(table.game, now, lotoInterval) || changed;
        if (table.bots.size && now >= table.nextBotAt) {
          table.nextBotAt = now + botInterval;
          changed = playBots(table.game, table.bots, now) || changed;
        }
      }
      if (changed) publishGames(room);
    }
  }, advance);
  const heartbeat = setInterval(() => {
    for (const client of wsServer.clients) {
      if (!client.isAlive) client.terminate();
      else { client.isAlive = false; client.ping(); }
    }
  }, 15000);

  const stopTimers = () => { clearInterval(timer); clearInterval(heartbeat); };
  server.on('close', stopTimers);
  return { server, rooms, close: () => {
    stopTimers();
    for (const client of wsServer.clients) client.terminate();
    wsServer.close();
    return new Promise((accept, reject) => server.close(error => error ? reject(error) : accept()));
  } };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const host = process.env.HOST || '127.0.0.1';
  const port = Number(process.env.PORT || 3000);
  const voiceIceServers = process.env.VOICE_ICE_SERVERS ? JSON.parse(process.env.VOICE_ICE_SERVERS) : undefined;
  if (voiceIceServers && !Array.isArray(voiceIceServers)) throw new Error('VOICE_ICE_SERVERS phải là mảng JSON.');
  const { server } = createGameServer({ voiceIceServers, accountFile: process.env.ACCOUNT_FILE || fileURLToPath(new URL('./data/accounts.json', import.meta.url)) });
  server.once('error', error => {
    console.error('Không mở được cổng ' + port + ': ' + error.message);
    process.exitCode = 1;
    server.close();
  });
  server.listen(port, host, () => console.log('Vườn Thú Tụ Hội · http://' + host + ':' + port));
}
