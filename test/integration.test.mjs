import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { accounts } from '../economy.mjs';
import { nearMarket } from '../public/market.mjs';
import { pickCatch } from '../fishing.mjs';
import { Duplex } from 'node:stream';
import { setTimeout as wait } from 'node:timers/promises';
import { WebSocket } from 'ws';
import { createGameServer } from '../server.mjs';
import { closeActions, nearby, roomCapacity, tables } from '../public/world.mjs';
import { sitAtLoto } from '../scripts/smoke.mjs';

function fundedAccounts(context, count) {
  const directory = mkdtempSync(join(tmpdir(), 'vuon-card-test-'));
  context.after(() => rmSync(directory, {recursive:true, force:true}));
  const accountFile = join(directory, 'accounts.json');
  const bank = accounts(accountFile);
  const keys = Array.from({length:count}, () => {
    const {key, wallet} = bank.get();
    wallet.coins = 50;
    return key;
  });
  bank.save();
  return { accountFile, keys };
}

function socketPair() {
  const endpoints = [{}, {}];
  const pair = endpoints.map((_, index) => new Duplex({
    read() {},
    write(data, _, done) {
      const other = pair[1 - index];
      if (!other.destroyed) other.push(Buffer.from(data));
      done();
    },
    final(done) {
      const other = pair[1 - index];
      if (!other.destroyed) other.push(null);
      done();
    },
    destroy(error, done) {
      const other = pair[1 - index];
      if (!other.destroyed) other.push(null);
      done(error);
    },
  }));
  return pair;
}

async function client(context, server, join, origin = 'http://garden.test') {
  const [out, incoming] = socketPair();
  server.emit('connection', incoming);
  const socket = new WebSocket('ws://garden.test/ws', { origin, createConnection: () => out });
  context.after(() => {
    socket.terminate();
    out.destroy();
    incoming.destroy();
  });
  const messages = [];
  socket.on('message', raw => messages.push(JSON.parse(raw)));
  await new Promise((resolve, reject) => {
    socket.once('open', resolve);
    socket.once('error', reject);
  });
  const send = (type, input = {}) => socket.send(JSON.stringify({ type, ...input }));
  const next = async (type, filter = () => true, timeout = 3000) => {
    const expires = Date.now() + timeout;
    while (Date.now() < expires) {
      const index = messages.findIndex(message => message.type === type && filter(message));
      if (index !== -1) return messages.splice(index, 1)[0];
      await wait(10);
    }
    throw new Error('Timed out: ' + type);
  };
  send('join', join);
  return { socket, send, next };
}

async function visit(client, id, kind, targetY, fromX, lane) {
  let sequence = 0;
  const target = tables[kind];
  const march = async (x, y, condition) => {
    const sender = setInterval(() => client.send('input', { x, y, sequence: ++sequence }), 65);
    client.send('input', { x, y, sequence: ++sequence });
    try {
      const snapshot = await client.next('snapshot', event =>
        event.players.some(player => player.id === id && condition(player)));
      return snapshot.players.find(player => player.id === id);
    } finally {
      clearInterval(sender);
      await wait(17);
      client.send('input', { x: 0, y: 0, sequence: ++sequence });
    }
  };
  if (kind === 'baucua') {
    await march(0,-1, p => p.y <= 229);
    return march(-1,0, p => nearby(p,target));
  }
  if (kind === 'tienlen') {
    if (lane) {
      const direction = Math.sign(lane.to - lane.from);
      await march(0, direction, p => direction * (p.y - lane.to) >= 0);
      if (lane.only) return;
    }
    return march(1, 0, p => nearby(p, target));
  }
  const approachX = target.x + (fromX === 410 ? 30 : -40);
  if (fromX < approachX) await march(1, 0, p => p.x >= approachX);
  return march(0, -1, p => p.y <= targetY && nearby(p, target));
}

test('three connected players share positions, chat, reactions and a resumable lô tô game', { timeout: 24000 }, async context => {
  const instance = createGameServer({ lotoInterval: 45 });
  const { server } = instance;
  try {
    const a = await client(context, server, { name: 'An', animal: 'corgi' });
    const first = await a.next('welcome');
    const b = await client(context, server, { room: first.room, name: 'Bình', animal: 'cat' });
    const second = await b.next('welcome');
    const c = await client(context, server, { room: first.room, name: 'Chi', animal: 'rabbit' });
    const third = await c.next('welcome');
    assert.equal(third.players.length, 3);

    a.send('chat', { value: 'Chào khu vườn!' });
    assert.equal((await c.next('chat')).value, 'Chào khu vườn!');
    b.send('emoji', { value: '👋' });
    assert.equal((await a.next('emoji')).id, second.id);
    a.send('seat', { table: 'loto' });
    assert.match((await a.next('error')).message, /gần bàn/);

    const [moved, other] = await Promise.all([
      sitAtLoto({ ...a, session: first }, 'trái'),
      sitAtLoto({ ...b, session: second }, 'phải', 2),
    ]);
    const lobby = (await c.next('tables', e => e.tables.loto.seats.length === 2 && e.tables.loto.ticketCounts[second.id] === 2)).tables.loto;
    const owner = lobby.host === first.id ? a : b;
    owner.send('start', {table:'loto', round:0});
    assert.ok(moved.y < 323);
    assert.ok(moved.x < tables.loto.x && other.x > tables.loto.x);
    const seenByGuest = await c.next('snapshot', event =>
      event.players.some(p => p.id === first.id && nearby(p, tables.loto)));
    assert.equal(seenByGuest.players.length, 3);
    const firstGame = (await a.next('tables', message => message.tables.loto.game?.ticket)).tables.loto.game;
    const secondGame = (await b.next('tables', message => message.tables.loto.game?.ticket)).tables.loto.game;
    const guestView = (await c.next('tables', message => message.tables.loto.game)).tables.loto.game;
    assert.equal(firstGame.ticket.flat().length, 15);
    assert.equal(secondGame.ticket.flat().length, 15);
    assert.equal(guestView.ticket, undefined);
    assert.equal(guestView.prize, 15);
    assert.equal(secondGame.tickets.length, 2);
    a.send('action', { table: 'loto', round: firstGame.round, actionId: 'invalid', mode: 'claim' });
    assert.match((await a.next('error')).message, /đủ một hàng/);

    b.socket.terminate();
    await c.next('snapshot', message => message.players.some(p => p.id === second.id && !p.online));
    const restored = await client(context, server, { room: first.room, session: second.session });
    const welcome = await restored.next('welcome');
    assert.equal(welcome.id, second.id);
    assert.equal(welcome.tables.loto.game.round, secondGame.round);
    assert.deepEqual(welcome.tables.loto.game.ticket, secondGame.ticket);

    let calledCount = 0;
    let completeRow;
    while (!completeRow && calledCount < 90) {
      const { tables: current } = await a.next('tables', event => event.tables.loto.game?.called.length > calledCount);
      const { called, ticket } = current.loto.game;
      calledCount = called.length;
      completeRow = ticket.find(row => row.every(number => called.includes(number)));
    }
    assert.ok(completeRow);
    for (const number of completeRow) {
      a.send('action', { table: 'loto', round: firstGame.round, actionId: 'mark-' + number, mode: 'mark', number });
    }
    a.send('action', { table: 'loto', round: firstGame.round, actionId: 'kinh', mode: 'claim' });
    const marking = await restored.next('table-effect', event => event.kind === 'mark');
    assert.equal(marking.id, first.id);
    assert.equal(marking.number, undefined);
    const kinh = await restored.next('table-effect', event => event.kind === 'kinh');
    assert.deepEqual(kinh.targets, [second.id]);
    await assert.rejects(c.next('table-effect', event => event.kind === 'kinh', 120), /Timed out/);

    const won = await c.next('tables', event => event.tables.loto.game?.status === 'finished', 7000);
    assert.deepEqual(won.tables.loto.game.winners, [first.id]);
    assert.deepEqual(won.tables.loto.game.net, {[first.id]:10, [second.id]:-10});
    await a.next('wallet', event => event.wallet.coins === 25);
    assert.equal(welcome.wallet.coins, 5);
    (lobby.host === first.id ? a : restored).send('start', { table: 'loto', round:firstGame.round });
    const replay = await c.next('tables', event => event.tables.loto.game?.round > firstGame.round);
    assert.equal(replay.tables.loto.game.status, 'playing');
  } finally {
    await instance.close().catch(error => {
      if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
    });
  }
});

test('upgrade rejects a foreign origin', async context => {
  const instance = createGameServer();
  try {
    await assert.rejects(client(context, instance.server, {}, 'https://another.test'), /403/);
  } finally {
    await instance.close().catch(error => {
      if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
    });
  }
});

for (const kind of ['blackjack', 'tienlen']) {
  test(kind + ' finishes a private card game, restores a session and starts a rematch', { timeout: 15000 }, async context => {
    const {accountFile, keys} = fundedAccounts(context, 2);
    const instance = createGameServer({accountFile});
    const { server } = instance;
    try {
      const a = await client(context, server, { account: keys[0], name: 'An', animal: 'corgi' });
      const first = await a.next('welcome');
      const b = await client(context, server, { room: first.room, account: keys[1], name: 'Bình', animal: 'cat' });
      const second = await b.next('welcome');
      const observer = await client(context, server, { room: first.room, name: 'Chi', animal: 'rabbit' });
      await observer.next('welcome');

      await Promise.all([
        visit(a, first.id, kind, 282, 380),
        visit(b, second.id, kind, 282, 410),
      ]);
      for (const [guest, id] of [[a, first.id], [b, second.id]]) {
        guest.send('seat', { table: kind });
        await guest.next('tables', message => message.tables[kind].seats.includes(id));
      }
      b.send('start', {table:kind, round:0});
      assert.match((await b.next('error')).message, /Chỉ chủ bàn/);
      a.send('start', {table:kind, round:0});
      a.send('start', {table:kind, round:0});
      const personalView = async guest => (await guest.next('tables', message => message.tables[kind].game)).tables[kind].game;
      const firstGame = await personalView(a);
      const secondGame = await personalView(b);
      const guestGame = await personalView(observer);
      const deal = await a.next('table-effect', event => event.kind === 'deal');
      assert.equal(deal.id, first.id);
      assert.deepEqual(deal.targets, [first.id, second.id]);
      assert.equal(deal.count, kind === 'blackjack' ? 2 : 13);
      assert.equal(deal.privateCards, undefined);
      a.send('prank', { action: 'slipper', target: second.id });
      assert.equal((await b.next('table-effect', event => event.kind === 'prank')).target, second.id);
      b.send('emoji', { value: '👋' });
      assert.equal((await a.next('table-effect', event => event.kind === 'emoji')).value, '👋');
      a.send('prank', { action: 'poop', target: 'outside-table' });
      assert.match((await a.next('error')).message, /cùng bàn/);
      await assert.rejects(observer.next('table-effect', () => true, 120), /Timed out/);

      assert.equal(firstGame.privateCards.length, kind === 'blackjack' ? 2 : 13);
      assert.ok(!firstGame.privateCards.some(card => secondGame.privateCards.includes(card)));
      assert.deepEqual(guestGame.privateCards, []);
      const clients = new Map([[first.id, a], [second.id, b]]);
      let current = guestGame;
      const views = new Map([[first.id, firstGame], [second.id, secondGame]]);
      if (current.status === 'playing') {
        assert.equal(current.revealed, undefined);
        const id = current.turn;
        const [original, welcome] = id === first.id ? [a, first] : [b, second];
        const expectedHand = id === first.id ? firstGame.privateCards : secondGame.privateCards;
        original.socket.terminate();
        await observer.next('snapshot', event => event.players.some(player => player.id === id && !player.online));
        const restored = await client(context, server, { room: first.room, session: welcome.session });
        const resumed = await restored.next('welcome');
        assert.equal(resumed.id, id);
        assert.deepEqual(resumed.tables[kind].game.privateCards, expectedHand);
        clients.set(id, restored);
        views.set(id, resumed.tables[kind].game);
      }

      const openingId = current.turn;
      for (let step = 0; current.status === 'playing' && step < 30; step++) {
        const active = clients.get(current.turn);
        const cached = views.get(current.turn);
        const game = cached?.revision === current.revision ? cached :
          (await active.next('tables', event => event.tables[kind].game?.round === current.round &&
            event.tables[kind].game.revision === current.revision)).tables[kind].game;
        const choice = kind === 'blackjack' ? { mode: game.points < 16 ? 'draw' : 'stand' } :
          game.turn === openingId ? { mode: 'play', cards: [game.opening ?? game.privateCards[0]] } : { mode: 'pass' };
        active.send('action', { table: kind, actionId: 'move-' + step, round: game.round, revision: game.revision, ...choice });
        current = (await observer.next('tables', event =>
          event.tables[kind].game?.revision > game.revision)).tables[kind].game;
        if (kind === 'tienlen' && step === 0) {
          assert.equal(guestGame.opening, null);
          assert.equal(game.turn, first.id);
          assert.deepEqual(current.last.cards, choice.cards);
        }
      }
      assert.equal(current.status, 'finished');
      for (const [id, guest] of clients) {
        const wallet = (await guest.next('wallet', e => e.wallet.locked === 0 && e.wallet.coins === 50 + current.net[id])).wallet;
        assert.equal(wallet.coins, 50 + current.net[id]);
      }
      if (kind === 'tienlen') assert.ok(current.winners.length);
      if (kind === 'blackjack') {
        assert.ok(current.matchups);
        assert.deepEqual(current.privateCards, []);
        assert.equal(current.revealed, undefined);
      }
      clients.get(first.id).send('start', { table: kind, round:current.round });
      const replay = (await observer.next('tables', event => event.tables[kind].game?.round > guestGame.round)).tables[kind].game;
      assert.equal(guestGame.dealer, first.id);
      assert.equal(replay.dealer, first.id);
    } finally {
      await instance.close().catch(error => {
        if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
      });
    }
  });
}

test('HTTP serves the game shell and permits only its public assets', async context => {
  const instance = createGameServer();
  context.after(() => instance.close().catch(error => {
    if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
  }));
  async function get(path) {
    const [client, incoming] = socketPair();
    instance.server.emit('connection', incoming);
    try {
      client.write('GET ' + path + ' HTTP/1.1\r\nHost: garden.test\r\nConnection: close\r\n\r\n');
      const chunks = [];
      for await (const bytes of client) chunks.push(bytes);
      return Buffer.concat(chunks).toString('utf8');
    } finally {
      client.destroy();
      incoming.destroy();
    }
  }
  assert.match(await get('/'), /^HTTP\/1.1 200[\s\S]*<canvas id="garden"/);
  assert.match(await get('/app.mjs'), /^HTTP\/1.1 200[\s\S]*javascript/);
  assert.match(await get('/server.mjs'), /^HTTP\/1.1 404/);
});

test('voluntary departure frees the room slot and invalidates its previous session', async context => {
  const instance = createGameServer();
  context.after(() => instance.close().catch(error => {
    if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
  }));
  const host = await client(context, instance.server, { name: 'An', animal: 'corgi' });
  const first = await host.next('welcome');
  const a = await client(context, instance.server, { room: first.room, name: 'Bình', animal: 'cat' });
  await a.next('welcome');
  const b = await client(context, instance.server, { room: first.room, name: 'Chi', animal: 'rabbit' });
  await b.next('welcome');
  host.send('leaveRoom');
  await a.next('snapshot', event => event.players.length === 2 && event.players.every(actor => actor.id !== first.id));
  const old = await client(context, instance.server, { room: first.room, session: first.session });
  assert.equal((await old.next('error')).code, 'session');
  const replacement = await client(context, instance.server, { room: first.room, name: 'Dương', animal: 'rabbit' });
  assert.equal((await replacement.next('welcome')).players.length, 3);
});

test('fishing stays by the pond and all players receive garden actions', async context => {
  const instance = createGameServer({ fishingMs: 230 });
  context.after(() => instance.close().catch(error => {
    if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
  }));
  const a = await client(context, instance.server, { name: 'Corgi', animal: 'corgi' });
  const first = await a.next('welcome');
  const b = await client(context, instance.server, { room: first.room, name: 'Mèo', animal: 'cat' });
  const second = await b.next('welcome');
  const c = await client(context, instance.server, { room: first.room, name: 'Thỏ', animal: 'rabbit' });
  const third = await c.next('welcome');

  b.send('fish');
  assert.match((await b.next('error')).message, /bờ hồ/);
  a.send('fish');
  await c.next('snapshot', event => event.players.some(player => player.id === first.id && player.fishing));
  assert.ok((await b.next('caught')).label);
  await a.next('snapshot', event => event.players.some(player =>
    player.id === first.id && player.fishCount + player.objectCount === 1 && !player.fishing));

  for (const [guest, sender, target, action] of [
    [a, first.id, second.id, 'poop'], [b, second.id, third.id, 'flower'], [c, third.id, first.id, 'slipper'],
  ]) {
    guest.send('prank', { action, target });
    const effects = await Promise.all([a, b, c].map(connection => connection.next('prank', event => event.action === action)));
    for (const effect of effects) {
      assert.equal(effect.id, sender);
      assert.equal(effect.target, target);
      assert.ok(Number.isFinite(effect.from.x) && Number.isFinite(effect.to.y));
    }
  }
  a.send('prank', { action: 'poop', target: second.id });
  assert.match((await a.next('error')).message, /Chờ/);
  b.send('prank', { action: 'flower', target: second.id });
  assert.match((await b.next('error')).message, /Chọn một bạn/);
});

for (const kind of ['loto', 'blackjack', 'tienlen']) {
  test(kind + ' allows a solo host to start with the maximum bots and keeps human room slots', { timeout: 9000 }, async context => {
    const {accountFile, keys} = fundedAccounts(context, 1);
    const instance = createGameServer({ accountFile, lotoInterval: 90, botInterval: 55 });
    context.after(() => instance.close().catch(error => {
      if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
    }));
    const a = await client(context, instance.server, { account: keys[0], name: 'Corgi', animal: 'corgi' });
    const first = await a.next('welcome');
    await visit(a, first.id, kind, kind === 'loto' ? 228 : 282, 380);
    a.send('seat', { table: kind });
    await a.next('tables', event => event.tables[kind].host === first.id);
    const { botLimit, capacity } = tables[kind];
    for (let index = 0; index < botLimit; index++) a.send('bot', { table: kind, mode: 'add' });
    const lobby = (await a.next('tables', event => event.tables[kind].seats.length === capacity)).tables[kind];
    assert.equal(Object.keys(lobby.bots).length, botLimit);
    const bot = Object.keys(lobby.bots)[0];
    a.send('prank', { action: 'flower', target: bot });
    const reaction = await a.next('table-effect', event => event.kind === 'prank');
    assert.equal(reaction.target, bot);
    assert.equal(reaction.round, undefined);

    a.send('bot', { table: kind, mode: 'add' });
    assert.match((await a.next('error')).message, /Không thể/);
    const observer = await client(context, instance.server, { room: first.room, name: 'Mèo', animal: 'cat' });
    const second = await observer.next('welcome');
    assert.equal(second.players.length, 2);
    if (kind === 'tienlen') {
      await visit(observer, second.id, kind);
      observer.send('seat', { table: kind });
      assert.match((await observer.next('error')).message, /đủ 6 ghế/);
    }
    a.send('start', { table: kind, round:0 });
    const game = (await a.next('tables', event => Boolean(event.tables[kind].game))).tables[kind].game;
    if (kind === 'loto') {
      assert.equal(game.ticket.flat().length, 15);
      const progress = await observer.next('tables', event => event.tables.loto.game?.called.length > 0);
      assert.equal(progress.tables.loto.game.ticket, undefined);
    } else {
      assert.equal(game.dealer, first.id);
      assert.equal(game.deckCount, kind === 'blackjack' ? 46 : 4);
      if (kind === 'tienlen' && game.status === 'playing') {
        assert.equal(game.turn, first.id);
        a.send('action', { table: kind, round: game.round, revision: game.revision,
          actionId: 'host-opens', mode: 'play', cards: [game.privateCards[0]] });
      }
      if (game.status === 'playing') {
        const progress = await observer.next('tables', event => event.tables[kind].game?.revision > 0 ||
          (event.tables[kind].game?.turn === first.id && kind === 'blackjack'));
        if (kind === 'tienlen') {
          assert.deepEqual(progress.tables[kind].game.privateCards, []);
          await observer.next('tables', event => event.tables[kind].game?.revision >= 2);
        }
      }
    }
  });
}

test('Tiến lên seats four human players and rejects a fifth while the room has six slots', { timeout: 10000 }, async context => {
  const instance = createGameServer();
  context.after(() => instance.close().catch(error => {
    if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
  }));
  const host = await client(context, instance.server, { name: 'Chủ bàn', animal: 'corgi' });
  const first = await host.next('welcome');
  const participants = [{ connection: host, id: first.id }];
  for (let index = 1; index < roomCapacity; index++) {
    const connection = await client(context, instance.server, { room: first.room, name: 'Bạn ' + index, animal: 'cat' });
    const welcome = await connection.next('welcome');
    participants.push({ connection, id: welcome.id });
    assert.equal(welcome.players.length, index + 1);
  }
  const overflow = await client(context, instance.server, { room: first.room, name: 'Dư', animal: 'rabbit' });
  assert.equal((await overflow.next('error')).code, 'full');
  const spectator = participants[5];
  await visit(spectator.connection, spectator.id, 'tienlen', undefined, undefined, { from: 406, to: 462, only: true });
  const lanes = [null, null, null, { from: 328, to: 290 }, { from: 365, to: 440 }];
  await Promise.all(participants.slice(0, 5).map(({ connection, id }, index) =>
    visit(connection, id, 'tienlen', undefined, undefined, lanes[index])));
  for (const { connection, id } of participants.slice(0, 4)) {
    connection.send('seat', { table: 'tienlen' });
    await connection.next('tables', event => event.tables.tienlen.seats.includes(id));
  }
  const fifth = participants[4].connection;
  fifth.send('seat', { table: 'tienlen' });
  assert.match((await fifth.next('error')).message, /đủ 4 ghế/);

  host.send('start', { table: 'tienlen', round:0 });
  const game = (await host.next('tables', event => Boolean(event.tables.tienlen.game))).tables.tienlen.game;
  assert.deepEqual(Object.values(game.hands), [13, 13, 13, 13]);
  assert.equal(game.deckCount, 0);
});

test('nearby garden gestures synchronize to everyone and reserve both actors until the animation finishes', async context => {
  const instance = createGameServer();
  context.after(() => instance.close().catch(error => {
    if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
  }));
  const first = await client(context, instance.server, { name: 'Corgi', animal: 'corgi' });
  const sender = await first.next('welcome');
  const second = await client(context, instance.server, { room: sender.room, name: 'Mèo', animal: 'cat' });
  const target = await second.next('welcome');
  const third = await client(context, instance.server, { room: sender.room, name: 'Thỏ', animal: 'rabbit' });
  const observer = await third.next('welcome');

  first.send('gesture', { action: 'hug', target: observer.id });
  assert.match((await first.next('error')).message, /lại gần/);
  first.send('gesture', { action: 'hug', target: target.id });
  const hug = await first.next('gesture');
  assert.equal(hug.id, sender.id);
  assert.equal(hug.target, target.id);
  assert.deepEqual(await second.next('gesture'), hug);
  assert.deepEqual(await third.next('gesture'), hug);

  second.send('gesture', { action: 'bonk', target: sender.id });
  assert.match((await second.next('error')).message, /Chờ/);
  second.send('input', { x: 1, y: 0, sequence: 1 });
  await assert.rejects(third.next('snapshot', event =>
    event.players.some(player => player.id === target.id && player.sequence > 0), 130), /Timed out/);

  await wait(closeActions.hug.duration);
  second.send('gesture', { action: 'bonk', target: sender.id });
  const bonk = await first.next('gesture');
  assert.equal(bonk.action, 'bonk');
  assert.equal(bonk.id, target.id);
  assert.deepEqual(await second.next('gesture'), bonk);
  assert.deepEqual(await third.next('gesture'), bonk);
});

test('voice signaling is opt-in, private to the receiver and stops when they disconnect', async context => {
  const instance = createGameServer();
  context.after(() => instance.close().catch(error => {
    if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
  }));
  const first = await client(context, instance.server, { name: 'Corgi', animal: 'corgi' });
  const a = await first.next('welcome');
  const second = await client(context, instance.server, { room: a.room, name: 'Mèo', animal: 'cat' });
  const b = await second.next('welcome');
  const observer = await client(context, instance.server, { room: a.room, name: 'Thỏ', animal: 'rabbit' });
  await observer.next('welcome');
  first.send('voice', { enabled: true });
  assert.deepEqual((await first.next('voice-peers')).peers, [a.id]);
  const description = { type: 'offer', sdp: 'audio-offer' };
  first.send('voice-signal', { target: b.id, description });
  await assert.rejects(second.next('voice-signal', () => true, 120), /Timed out/);
  second.send('voice', { enabled: true });
  assert.equal((await first.next('voice-peers')).peers.length, 2);
  first.send('voice-signal', { target: b.id, description });
  assert.deepEqual(await second.next('voice-signal'), { type: 'voice-signal', from: a.id, description });
  await assert.rejects(observer.next('voice-signal', () => true, 120), /Timed out/);
  second.socket.terminate();
  assert.deepEqual((await first.next('voice-peers')).peers, [a.id]);
});

test('house entry is synchronized over room snapshots and a child outlives the connection of one parent', { timeout: 10000 }, async context => {
  const instance = createGameServer();
  context.after(() => instance.close().catch(error => {
    if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
  }));
  const first = await client(context, instance.server, { name: 'Corgi', animal: 'corgi' });
  const a = await first.next('welcome');
  const second = await client(context, instance.server, { room: a.room, name: 'Mèo', animal: 'cat' });
  const b = await second.next('welcome');
  first.send('house');
  assert.match((await first.next('error')).message, /đi đến cửa/);
  async function walkToHouse(connection, id, lane) {
    let sequence = 0;
    async function walk(x, y, reached) {
      const step = () => connection.send('input', { x, y, sequence: ++sequence });
      step();
      const interval = setInterval(step, 65);
      try {
        await connection.next('snapshot', event => event.players.some(player => player.id === id && reached(player)));
      } finally {
        clearInterval(interval);
        connection.send('input', { x: 0, y: 0, sequence: ++sequence });
        await wait(30);
      }
    }
    await walk(0, -1, player => player.y <= lane);
    await walk(-1, 0, player => player.x <= 350);
  }
  await Promise.all([walkToHouse(first, a.id, 224), walkToHouse(second, b.id, 250)]);
  first.send('house');
  await second.next('snapshot', event => event.garden.visitors.includes(a.id));
  second.send('house');
  await first.next('snapshot', event => event.garden.houseActive);
  const born = await first.next('kids', event => event.kids.length === 1, 4800);
  assert.deepEqual(born.kids[0].parents, [a.id, b.id]);
  assert.equal(born.kids[0].animal, 'corgi');
  second.socket.terminate();
  await first.next('snapshot', event => event.players.some(player => player.id === b.id && !player.online));
  const kid = instance.rooms?.get(a.room)?.garden.children.size ?? 1;
  assert.equal(kid, 1);
});

test('dice table keeps bets after leaving and settles the wallet of a returning account', {timeout:26000}, async context => {
  const instance=createGameServer();
  context.after(()=>instance.close().catch(e=>{if (e.code!=='ERR_SERVER_NOT_RUNNING') throw e;}));
  const host=await client(context,instance.server,{name:'Cáo',animal:'fox'});
  const first=await host.next('welcome');
  const viewer=await client(context,instance.server,{name:'Vịt',animal:'duck',room:first.room});
  await viewer.next('welcome');
  assert.equal(first.wallet.coins,15);
  let sequence=0;
  async function walk(x,y,done) {
    const step=()=>host.send('input',{x,y,sequence:++sequence});
    step();const tick=setInterval(step,65);
    try { await host.next('snapshot',e=>done(e.players.find(p=>p.id===first.id)),4000); }
    finally {clearInterval(tick);host.send('input',{x:0,y:0,sequence:++sequence});}
  }
  await walk(0,-1,p=>p.y<=229);
  await walk(-1,0,p=>nearby(p,tables.baucua));
  host.send('seat',{table:'baucua'});
  await host.next('tables', e=>e.tables.baucua.host===first.id && !e.tables.baucua.game);
  host.send('start',{table:'baucua',round:0});
  const game=(await host.next('tables',e=>!!e.tables.baucua.game)).tables.baucua.game;
  const bet={mode:'bet',table:'baucua',round:game.round,actionId:'once',amount:3,face:'ga'};
  host.send('action',bet);
  host.send('action',bet);
  await host.next('wallet',e=>e.wallet.coins===12);
  const publicGame=(await viewer.next('tables',e=>e.tables.baucua.game?.totals.ga===3)).tables.baucua.game;
  assert.deepEqual(publicGame.mine,{});
  host.send('leaveRoom');
  await viewer.next('snapshot',e=>e.players.length===1);
  const next=await client(context,instance.server,{name:'Cáo',animal:'fox',room:first.room,account:first.account});
  assert.equal((await next.next('welcome')).wallet.coins,12);
  const outcome=(await viewer.next('tables',e=>e.tables.baucua.game?.phase==='result',18000)).tables.baucua.game;
  const matches=outcome.dice.filter(f=>f==='ga').length;
  const paid=matches ? 3*(1+matches) : 0;
  const wallet=(await next.next('wallet')).wallet;
  assert.equal(wallet.coins,12+paid);
  assert.equal(wallet.escrow,0);
});

test('a mixed bucket sells fish at the posted price and throws the boot back once', {timeout:9000}, async context => {
  const dir=mkdtempSync(join(tmpdir(),'vuon-market-'));
  context.after(()=>rmSync(dir,{recursive:true,force:true}));
  const file=join(dir,'accounts.json');
  const bank=accounts(file), {key,wallet}=bank.get();
  wallet.bucket.push(pickCatch(26));
  wallet.hand=pickCatch(99);
  bank.save();
  const instance=createGameServer({accountFile:file});
  context.after(()=>instance.close().catch(e=>{if (e.code!=='ERR_SERVER_NOT_RUNNING') throw e;}));
  const guest=await client(context,instance.server,{name:'Mèo',animal:'cat',account:key});
  const welcome=await guest.next('welcome');
  guest.send('shop',{mode:'store'});
  assert.equal((await guest.next('wallet')).wallet.bucket.length,2);
  guest.send('shop',{mode:'carry'});
  guest.send('shop',{mode:'sell'});
  await guest.next('error');
  let sequence=0;
  async function walk(x,y,done) {
    const step=()=>guest.send('input',{x,y,sequence:++sequence});
    step();const timer=setInterval(step,65);
    try {await guest.next('snapshot',e=>done(e.players.find(p=>p.id===welcome.id)));}
    finally {clearInterval(timer);guest.send('input',{x:0,y:0,sequence:++sequence});}
  }
  await walk(0,1,p=>p.y>=435);
  await walk(-1,0,nearMarket);
  guest.send('shop',{mode:'sell'});
  assert.deepEqual((await guest.next('return-junk')).icons,['🥾']);
  const payout=(await guest.next('wallet',e=>e.wallet.coins===30)).wallet;
  assert.deepEqual(payout.bucket,[]);
  guest.send('shop',{mode:'sell'});
  await guest.next('error');
  assert.equal(accounts(file).get(key).wallet.coins,30);
});

test('a moving player passes through a standing player on both clients', async context => {
  const instance = createGameServer();
  context.after(() => instance.close().catch(error => {
    if (error.code !== 'ERR_SERVER_NOT_RUNNING') throw error;
  }));
  const first = await client(context, instance.server, { name: 'Cáo', animal: 'fox' });
  const a = await first.next('welcome');
  const second = await client(context, instance.server, { name: 'Mèo', animal: 'cat', room: a.room });
  await second.next('welcome');
  const third = await client(context, instance.server, { name: 'Vịt', animal: 'duck', room: a.room });
  const c = await third.next('welcome');
  const standing = c.players.find(p => p.id === c.id);
  const start = a.players.find(p => p.id === a.id);
  assert.ok(start.y < standing.y && Math.abs(start.x - standing.x) < 10);
  let sequence = 0;
  const tick = setInterval(() => first.send('input', { x: 0, y: 1, sequence: ++sequence }), 65);
  try {
    for (const peer of [first, third]) {
      await peer.next('snapshot', e => e.players.some(p => p.id === a.id && p.x === start.x && p.y > standing.y + 28));
    }
  } finally {
    clearInterval(tick);
    first.send('input', { x: 0, y: 0, sequence: ++sequence });
  }
});

for (const kind of ['loto', 'blackjack', 'tienlen']) {
  test(kind + ' completes and reopens with one human and an automatic opponent', {timeout:20000}, async context => {
    const {accountFile, keys} = fundedAccounts(context, 1);
    const gameServer = createGameServer({accountFile, lotoInterval:50, botInterval:50});
    context.after(() => gameServer.close().catch(e => {if (e.code !== 'ERR_SERVER_NOT_RUNNING') throw e;}));
    const human = await client(context, gameServer.server, {name:'Một người', animal:'cat', account:keys[0]});
    const {id} = await human.next('welcome');
    await visit(human, id, kind, kind === 'loto' ? 228 : 282, 380);
    human.send('seat', {table:kind});
    await human.next('tables', e => e.tables[kind].host === id);
    human.send('start', {table:kind, round:0});
    const first = (await human.next('tables', e => e.tables[kind].game)).tables[kind];
    assert.equal(first.seats.length, 2);
    assert.equal(Object.keys(first.bots).length, 1);
    const round = first.game.round;
    let game = first.game;
    if (kind === 'loto') {
      game = (await human.next('tables', e => e.tables[kind].game?.status === 'finished', 14000)).tables[kind].game;
    } else {
      for (let move = 0; game.status === 'playing' && move < 160; move++) {
        if (game.turn === id) {
          const choice = kind === 'blackjack' ? {mode:game.points < 16 ? 'draw' : 'stand'} :
            game.last ? {mode:'pass'} : {mode:'play', cards:[game.privateCards[0]]};
          human.send('action', {table:kind, round, revision:game.revision, actionId:'single-' + move, ...choice});
        }
        const revision = game.revision;
        game = (await human.next('tables', e => e.tables[kind].game?.revision > revision)).tables[kind].game;
      }
    }
    assert.equal(game.status, 'finished');
    await human.next('wallet', e => e.wallet.coins === 50 + game.net[id] && !(e.wallet.locked || e.wallet.ticketEscrow));
    human.send('start', {table:kind, round});
    human.send('start', {table:kind, round});
    const second = (await human.next('tables', e => e.tables[kind].game?.round > round)).tables[kind];
    assert.deepEqual(second.seats, first.seats);
    assert.equal(second.game.round, round + 1);
    human.send('leave', {table:kind});
    const empty = (await human.next('tables', e => !e.tables[kind].seats.length && !e.tables[kind].game && e.tables[kind].host === undefined)).tables[kind];
    assert.deepEqual(empty.bots, {});
  });
}

test('two humans finish a dice round, transfer ownership and restart with settled wallets', {timeout:26000}, async context => {
  const gameServer = createGameServer();
  context.after(() => gameServer.close().catch(e => {if (e.code !== 'ERR_SERVER_NOT_RUNNING') throw e;}));
  const host = await client(context, gameServer.server, {name:'Chủ',animal:'cat'});
  const first = await host.next('welcome');
  const guest = await client(context, gameServer.server, {room:first.room,name:'Bạn',animal:'fox'});
  const second = await guest.next('welcome');
  for (const [peer, id] of [[host,first.id], [guest,second.id]]) {
    await visit(peer, id, 'baucua');
    peer.send('seat', {table:'baucua'});
    const lobby = (await peer.next('tables', e => e.tables.baucua.seats.includes(id))).tables.baucua;
    assert.equal(lobby.game, null);
    assert.equal(lobby.host, first.id);
  }
  guest.send('start', {table:'baucua',round:0});
  assert.match((await guest.next('error')).message, /Chỉ chủ bàn/);
  host.send('start', {table:'baucua',round:0});
  const round = (await host.next('tables', e => e.tables.baucua.game)).tables.baucua.game.round;
  for (const [peer,face] of [[host,'ga'],[guest,'ca']]) {
    peer.send('action',{table:'baucua', round, mode:'bet', face, amount:2, actionId:'one'});
    await peer.next('wallet', e => e.wallet.coins === 13);
  }
  for (const [peer,face] of [[host,'ga'],[guest,'ca']]) {
    const outcome = (await peer.next('tables', e => e.tables.baucua.game?.phase === 'result',18000)).tables.baucua.game;
    assert.deepEqual(outcome.mine, {[face]:2});
    const hits = outcome.dice.filter(side => side === face).length;
    assert.equal(outcome.paid, hits ? 2 * (1 + hits) : 0);
    await peer.next('wallet', e => e.wallet.coins === 13 + outcome.paid && e.wallet.escrow === 0);
  }
  host.send('leave', {table:'baucua'});
  await guest.next('tables', e => e.tables.baucua.host === second.id);
  guest.send('start', {table:'baucua',round});
  const next = (await guest.next('tables', e => e.tables.baucua.game?.round > round)).tables.baucua;
  assert.deepEqual(next.seats, [second.id]);
  assert.deepEqual(next.game.totals, {});
  assert.deepEqual(next.game.mine, {});
});
