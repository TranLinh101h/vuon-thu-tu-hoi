import test from 'node:test';
import assert from 'node:assert/strict';
import { blackjackScore, beats, combination, gameAction, gameView, startGame, tienlenInstantWin, updateGame } from '../rules.mjs';
import { playBots } from '../bots.mjs';
import { pickCatch } from '../fishing.mjs';
import { move } from '../public/world.mjs';

test('lô tô prevents an early claim, calls unique numbers and awards eligible co-winners', () => {
  const game = startGame('loto', ['a', 'b'], 1, 0, 100, 'a');
  game.tickets = { a: [[1, 2, 3, 4, 5]], b: [[1, 2, 3, 4, 5]] };
  game.bag = [5, 4, 3, 2, 1];
  const perform = (player, mode, actionId, now, number) =>
    gameAction(game, player, { round: 1, actionId, mode, number }, now);
  assert.match(perform('a', 'mark', 'early', 0, 1), /chưa có số/);
  for (let number = 1; number <= 5; number++) {
    updateGame(game, number * 100, 100);
    for (const id of ['a', 'b']) assert.equal(perform(id, 'mark', 'mark' + number, number * 100, number), null);
  }
  assert.deepEqual(game.called, [1, 2, 3, 4, 5]);
  assert.equal(perform('a', 'claim', 'claim', 600), null);
  assert.equal(perform('b', 'claim', 'claim', 601), null);
  updateGame(game, 5600, 100);
  assert.deepEqual(game.winners, ['a', 'b']);
});

test('xì dách evaluates natural hands, hides private cards and deduplicates a draw', () => {
  assert.equal(blackjackScore([44, 28]), 200);
  assert.equal(blackjackScore([44, 48]), 13);
  assert.equal(blackjackScore([44, 45]), 300);
  assert.equal(blackjackScore([28, 32, 40]), -1);
  const game = startGame('blackjack', ['dealer', 'guest'], 2, 0, 0, 'dealer');
  game.hands = { dealer: [0, 4], guest: [8, 12] };
  game.turn = 0;
  game.status = 'playing';
  game.cards = [16];
  assert.deepEqual(gameView(game, 'guest').privateCards, [8, 12]);
  assert.equal(gameView(game, 'observer').revealed, undefined);
  const request = { round: 2, revision: 0, mode: 'draw', actionId: 'same' };
  assert.match(gameAction(game, 'dealer', request, 0), /Chưa đến lượt/);
  assert.equal(gameAction(game, 'guest', request, 0), null);
  assert.equal(gameAction(game, 'guest', request, 0), null);
  assert.equal(game.hands.guest.length, 3);
});

test('Tiến lên matches combos and resets after all others pass', () => {
  assert.equal(combination([36, 40, 44]).kind, 'straight');
  assert.equal(combination([40, 44, 48]), null);
  assert.equal(beats(combination([0, 1, 4, 5, 8, 9]), combination([48])), true);
  const game = startGame('tienlen', ['a', 'b', 'c'], 3, 0, 0, 'a');
  game.hands = { a: [0, 1, 20], b: [5, 10], c: [9, 13] };
  game.status = 'playing';
  game.turn = 0;
  game.opening = 0;
  const perform = (id, mode, cards = []) => gameAction(game, id, {
    round: 3, revision: game.revision, mode, cards, actionId: String(game.revision),
  }, 0);
  assert.match(perform('a', 'play', [20]), /chưa hợp lệ/);
  assert.equal(perform('a', 'play', [0, 1]), null);
  assert.equal(perform('b', 'pass'), null);
  assert.equal(perform('c', 'pass'), null);
  assert.equal(game.last, null);
  assert.equal(perform('a', 'play', [20]), null);
  assert.deepEqual(game.winners, ['a']);
});

test('world movement stops at the pond and preserves diagonal speed', () => {
  const point = { x: 345, y: 322 };
  assert.deepEqual(move(point, -1, 0, .05), point);
  const straight = move({ x: 390, y: 360 }, 1, 0, .05);
  const diagonal = move({ x: 390, y: 360 }, 1, 1, .05);
  assert.ok(Math.abs(Math.hypot(diagonal.x - 390, diagonal.y - 360) - (straight.x - 390)) < .0001);
});

test('a late lô tô confirmation only shares victory with the same completion call', () => {
  const game = startGame('loto', ['a', 'b', 'c'], 1, 0, 100, 'a');
  game.tickets = { a: [[1, 2, 3, 4, 5]], b: [[1, 2, 3, 4, 6]], c: [[2, 3, 4, 5, 6]] };
  game.called = [1, 2, 3, 4, 5, 6, 7];
  for (const id of game.ids) game.marks[id] = new Set(game.tickets[id][0]);
  const claim = id => gameAction(game, id, { mode: 'claim', round: 1, actionId: 'claim' }, 100);
  assert.equal(claim('b'), null);
  assert.match(claim('a'), /cùng lượt/);
  assert.equal(claim('c'), null);
  updateGame(game, 5100, 100);
  assert.deepEqual(game.winners, ['b', 'c']);
});

test('xì dách scores every guest against the dealer separately', () => {
  const game = startGame('blackjack', ['dealer', 'winner', 'loser'], 1, 0, 0, 'dealer');
  game.hands = { dealer: [20, 32], winner: [24, 40], loser: [12, 36] };
  game.status = 'playing';
  game.turn = 2;
  const request = { round: 1, revision: 0, mode: 'stand', actionId: 'stand' };
  assert.equal(gameAction(game, 'dealer', request, 0), null);
  assert.deepEqual(gameView(game, 'winner').matchups, { winner: 'guest', loser: 'dealer' });
  assert.deepEqual(game.winners, ['winner', 'dealer']);
});

test('Tiến lên supports tới trắng and validates a four-pair interrupt', () => {
  const pairs = [0, 1, 4, 5, 8, 9, 12, 13];
  assert.equal(tienlenInstantWin([...pairs, 16, 17, 20, 21, 24]), 'Sáu đôi');
  assert.equal(tienlenInstantWin([...pairs, 48, 49, 50, 51, 24]), 'Tứ quý 2');
  assert.equal(tienlenInstantWin(Array.from({ length: 13 }, (_, index) => index * 4)), 'Sảnh rồng từ 3 đến Át');
  const game = startGame('tienlen', ['a', 'b', 'c'], 1, 0, 0, 'a');
  game.status = 'playing';
  game.opening = null;
  game.hands = { a: [48, 32], b: [49, 36], c: [...pairs, 40] };
  game.turn = 0;
  const play = (id, cards) => gameAction(game, id, { round: 1, revision: game.revision,
    actionId: String(game.revision), mode: 'play', cards }, 0);
  assert.equal(play('a', [48]), null);
  assert.equal(gameView(game, 'c').canInterrupt, true);
  assert.match(play('c', pairs.slice(0, 6)), /bốn đôi thông/);
  assert.equal(play('c', pairs), null);
  assert.deepEqual(game.hands.c, [40]);
  assert.equal(game.last.id, 'c');
  assert.equal(game.order[game.turn], 'a');
});

test('bots mark called numbers and make legal card decisions', () => {
  const bots = new Map([['bot', 'Sóc Mít']]);
  const loto = startGame('loto', ['human', 'bot'], 1, 0, 100, 'human');
  loto.tickets.bot = [[1, 2, 3, 4, 5]];
  loto.called = [4, 3, 2, 5, 1];
  for (let index = 0; index < 5; index++) assert.equal(playBots(loto, bots, 1000 + index), true);
  assert.deepEqual(loto.claims, ['bot']);

  const blackjack = startGame('blackjack', ['human', 'bot'], 2, 0, 100, 'human');
  blackjack.hands = { human: [24, 40], bot: [4, 16] };
  blackjack.cards = [28];
  blackjack.status = 'playing';
  blackjack.turn = 0;
  assert.equal(playBots(blackjack, bots, 1000), true);
  assert.deepEqual(blackjack.hands.bot, [4, 16, 28]);
  assert.equal(playBots(blackjack, bots, 2100), true);
  assert.equal(blackjack.order[blackjack.turn], 'human');

  const tienlen = startGame('tienlen', ['human', 'bot'], 3, 0, 100, 'human');
  tienlen.status = 'playing';
  tienlen.turn = 1;
  tienlen.hands = { human: [24, 40], bot: [0, 4, 5, 10, 48] };
  tienlen.last = { id: 'human', cards: [1, 2], combo: combination([1, 2]) };
  assert.equal(playBots(tienlen, bots, 1000), true);
  assert.deepEqual(tienlen.last.cards, [4, 5]);
});

test('Kinh emits one celebration and targets every other seat, including bots', () => {
  const game = startGame('loto', ['human', 'human-2', 'bot'], 1, 0, 100, 'human');
  game.tickets.human = [[1, 2, 3, 4, 5]];
  game.called = [1, 2, 3, 4, 5];
  for (const number of game.called) {
    assert.equal(gameAction(game, 'human', { round: 1, mode: 'mark', number, actionId: 'mark' + number }, 50), null);
  }
  for (const actionId of ['claim', 'retry']) {
    assert.equal(gameAction(game, 'human', { round: 1, mode: 'claim', actionId }, 100), null);
  }
  assert.equal(game.effects.filter(effect => effect.kind === 'mark').length, 5);
  assert.deepEqual(game.effects.filter(effect => effect.kind === 'kinh'), [
    { kind: 'kinh', id: 'human', targets: ['human-2', 'bot'] },
  ]);
});

test('the pond has eight fish and weights the three objects at 25, 20 and 15 percent', () => {
  const results = Array.from({ length: 100 }, (_, roll) => pickCatch(roll));
  const objects = results.filter(item => item.category === 'object');
  assert.equal(objects.length, 60);
  assert.equal(new Set(results.filter(item => item.category === 'fish').map(item => item.label)).size, 8);
  for (const [label, count] of [['chiếc dép', 25], ['chiếc ủng', 20], ['cây chà bồn cầu', 15]]) {
    assert.equal(objects.filter(item => item.label === label).length, count);
  }
});
