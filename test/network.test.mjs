import assert from 'node:assert/strict';
import test from 'node:test';
import { setTimeout as wait } from 'node:timers/promises';
import { WebSocket } from 'ws';
import { createGameServer } from '../server.mjs';

async function open(context) {
  const instance = createGameServer();
  context.after(() => instance.close());
  await new Promise(resolve => instance.server.listen(0, '127.0.0.1', resolve));
  const { port } = instance.server.address();
  const join = async (options = { origin: 'http://127.0.0.1:' + port }, room) => {
    const socket = new WebSocket('ws://127.0.0.1:' + port + '/ws', options), messages = [];
    socket.on('message', data => messages.push(JSON.parse(data)));
    await new Promise((resolve, reject) => { socket.once('open', resolve); socket.once('error', reject); });
    socket.send(JSON.stringify({ type: 'join', name: 'Bé', animal: 'cat', room }));
    while (!messages.some(({ type }) => type === 'welcome')) await wait(5);
    const welcome = messages.find(({ type }) => type === 'welcome'), player = instance.rooms.get(welcome.room).players.get(welcome.id);
    return { socket, messages, welcome, player, snapshots: () => messages.filter(({ type }) => type === 'snapshot'), input: (x, y, sequence) => socket.send(JSON.stringify({ type: 'input', x, y, sequence })) };
  };
  return { instance, join };
}

test('moving players are reported twenty times a second in small, compressed messages', async context => {
  const { join } = await open(context), guest = await join();
  assert.match(guest.socket.extensions, /permessage-deflate/);
  await wait(200);
  const before = guest.snapshots().length, bytes = guest.socket._socket.bytesRead;
  let sequence = 0;
  const timer = setInterval(() => guest.input(sequence % 20 < 10 ? 1 : -1, 0, ++sequence), 65);
  await wait(1500);
  clearInterval(timer);
  const count = guest.snapshots().length - before;
  assert.ok(count >= 22 && count <= 32, count + ' snapshots');
  assert.ok((guest.socket._socket.bytesRead - bytes) / count < 160, 'bytes per snapshot');
});

test('the last of several directions that arrive together counts', async context => {
  const { join } = await open(context), guest = await join();
  guest.input(1, 0, 1); guest.input(0, 1, 2); guest.input(-1, 0, 3);
  await wait(30);
  assert.deepEqual([guest.player.input.x, guest.player.input.sequence], [-1, 3]);
});

test('a slow line skips old positions and gets the newest one afterwards', async context => {
  const { join } = await open(context), guest = await join();
  await wait(150);
  Object.defineProperty(guest.player.socket, 'bufferedAmount', { configurable: true, get: () => 9000 });
  const before = guest.snapshots().length;
  guest.input(1, 0, 1);
  await wait(200);
  guest.input(0, 0, 2);
  await wait(200);
  assert.equal(guest.snapshots().length, before);
  delete guest.player.socket.bufferedAmount;
  await wait(200);
  const { players: [last] } = guest.snapshots().at(-1);
  assert.ok(guest.snapshots().length > before);
  assert.ok(Math.abs(last.x - guest.player.x) < .01);
});

test('a player next to the server invites friends to the public address', async context => {
  const { join } = await open(context), first = await join();
  assert.equal(first.welcome.share, undefined);
  const friend = await join({ origin: 'https://vuon.example.app', headers: { host: 'vuon.example.app' } }, first.welcome.room);
  assert.equal(friend.welcome.share, undefined);
  assert.equal((await join(undefined, first.welcome.room)).welcome.share, 'https://vuon.example.app');
});
