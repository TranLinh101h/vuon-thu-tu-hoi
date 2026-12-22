import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { performance } from 'node:perf_hooks';
import { setTimeout as wait } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { WebSocket } from 'ws';
import { nearby, tables } from '../public/world.mjs';

const sockets = [];
const timeout = 6500;
const headers = { 'User-Agent': 'VuonThuSmoke/1.0' };
let bytes = 0;

async function player(url, join) {
  const socket = new WebSocket(url, { origin: url.origin.replace(/^ws/, 'http'),
    headers, handshakeTimeout: timeout });
  sockets.push(socket);
  const messages = [];
  socket.on('message', message => {
    bytes += message.length;
    messages.push({ ...JSON.parse(message), receivedAt: performance.now() });
    if (messages.length > 200) messages.shift();
  });
  socket.on('error', () => {});
  await new Promise((resolve, reject) => {
    socket.once('open', resolve);
    socket.once('error', reject);
  });
  const send = (type, data = {}) => {
    const message = JSON.stringify({ type, ...data });
    bytes += Buffer.byteLength(message);
    socket.send(message);
  };
  const next = async (type, accepts = () => true) => {
    const end = performance.now() + timeout;
    while (performance.now() < end) {
      const index = messages.findIndex(entry => entry.type === type && accepts(entry));
      if (index >= 0) return messages.splice(index, 1)[0];
      const failure = messages.find(entry => entry.type === 'error');
      if (failure) throw new Error(failure.message);
      if (socket.readyState !== WebSocket.OPEN) throw new Error('WebSocket đã đóng.');
      await wait(15);
    }
    throw new Error('Quá hạn chờ sự kiện ' + type);
  };
  send('join', join);
  const session = await next('welcome');
  return { send, next, session, socket };
}

export async function sitAtLoto(guest, side, tickets = 1) {
  let sequence = 0;
  const id = guest.session.id;
  const table = tables.loto;
  let position = guest.session.players.find(entry => entry.id === id);
  const travel = async (x, y, reached, step) => {
    const sendInput = () => guest.send('input', { x, y, sequence: ++sequence });
    sendInput();
    const timer = setInterval(sendInput, 75);
    try {
      await guest.next('snapshot', snapshot => {
        position = snapshot.players.find(entry => entry.id === id) ?? position;
        return reached(position);
      });
    } catch (problem) {
      throw new Error(step + ', ghế ' + side + ', vị trí (' + Math.round(position.x) + ', ' +
        Math.round(position.y) + '): ' + problem.message, { cause: problem });
    } finally {
      clearInterval(timer);
      guest.send('input', { x: 0, y: 0, sequence: ++sequence });
    }
  };
  const lane = table.x + (side === 'trái' ? -48 : 32);
  if (position.x < lane) await travel(1, 0, point => point.x >= lane, 'Đi sang làn tới bàn Lô tô');
  await travel(0, -1, point => nearby(point, table), 'Đi tới gần bàn Lô tô');
  guest.send('seat', { table: 'loto' });
  await guest.next('tables', event => event.tables.loto.seats.includes(id));
  guest.send('tickets', { table: 'loto', tickets, round: 0 });
  await guest.next('tables', event => event.tables.loto.ticketCounts[id] === tickets);
  return position;
}

async function run(url) {
  const page = await fetch(url, { headers, signal: AbortSignal.timeout(timeout) });
  assert.equal(page.status, 200, 'Trang game trả về HTTP 200');
  assert.match(await page.text(), /id="garden"/, 'Trang trả về phải là game');
  const address = new URL('/ws', url.href.replace(/^http/, 'ws'));
  const first = await player(address, { name: 'Test Corgi', animal: 'corgi' });
  const { room } = first.session;
  const second = await player(address, { room, name: 'Test Mèo', animal: 'cat' });
  const third = await player(address, { room, name: 'Test Thỏ', animal: 'rabbit' });
  assert.equal(third.session.players.length, 3);
  first.send('chat', { value: 'Kiểm tra phòng' });
  assert.equal((await third.next('chat')).value, 'Kiểm tra phòng');
  second.send('emoji', { value: '👋' });
  assert.equal((await first.next('emoji')).id, second.session.id);
  const samples = (await Promise.all([first, second, third].map(async guest => {
    const durations = [];
    for (let seq = 0; seq < 6; seq++) {
      const started = performance.now();
      guest.send('ping', { nonce: seq });
      const pong = await guest.next('pong', event => event.nonce === seq);
      durations.push(pong.receivedAt - started);
    }
    return durations;
  }))).flat().sort((a, b) => a - b);

  await Promise.all([sitAtLoto(first, 'trái'), sitAtLoto(second, 'phải', 2)]);
  const lobby = await first.next('tables', e => e.tables.loto.seats.length === 2 && e.tables.loto.ticketCounts[second.session.id] === 2);
  const host = lobby.tables.loto.host === first.session.id ? first : second;
  host.send('start', { table:'loto', round:0 });
  const firstTicket = (await first.next('tables', event => event.tables.loto.game?.ticket)).tables.loto.game;
  const secondTicket = (await second.next('tables', event => event.tables.loto.game?.ticket)).tables.loto.game;
  assert.equal(firstTicket.tickets.length, 1);
  assert.equal(new Set(firstTicket.tickets.flat(2)).size, 15);
  assert.equal(secondTicket.tickets.length, 2);
  assert.equal(secondTicket.prize, 15);
  const observer = (await third.next('tables', event => event.tables.loto.game)).tables.loto.game;
  assert.equal(observer.tickets, undefined);
  assert.equal(observer.ticket, undefined);

  second.socket.terminate();
  await third.next('snapshot', event => event.players.some(p => p.id === second.session.id && !p.online));
  const restart = performance.now();
  const restored = await player(address, { room, session: second.session.session });
  const reconnect = Math.round(performance.now() - restart);
  assert.equal(restored.session.id, second.session.id);
  assert.equal(restored.session.tables.loto.game.round, secondTicket.round);
  assert.deepEqual(restored.session.tables.loto.game.tickets, secondTicket.tickets);
  assert.equal(restored.session.wallet.coins, 5);

  const p95 = Math.round(samples[Math.ceil(samples.length * .95) - 1]);
  console.log('Đạt HTTP, 3 WebSocket, chat, emoji, di chuyển, vào ván và khôi phục phiếu.');
  console.log('RTT p95 ' + p95 + ' ms (' + samples.length + ' mẫu) · kết nối lại ' + reconnect +
    ' ms · ' + Math.round(bytes / 1024) + ' KiB thông điệp WebSocket.');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const url = new URL(process.argv[2] || 'http://127.0.0.1:3000');
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error('Hãy dùng URL HTTP hoặc HTTPS của game.');
    await run(new URL(url.origin));
  } catch (problem) {
    console.error('Kiểm tra game thất bại. ' + problem.message);
    process.exitCode = 1;
  } finally {
    for (const socket of sockets) socket.terminate();
  }
}
