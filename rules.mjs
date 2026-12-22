import { randomInt } from 'node:crypto';

export function shuffle(items) {
  for (let index = items.length - 1; index > 0; index--) {
    const selected = randomInt(index + 1);
    [items[index], items[selected]] = [items[selected], items[index]];
  }
  return items;
}

const deck = () => shuffle(Array.from({ length: 52 }, (_, index) => index));
const rank = card => Math.floor(card / 4);
const cardValue = card => rank(card) === 12 ? 2 : rank(card) === 11 ? 1 : Math.min(rank(card) + 3, 10);

function blackjackTotal(hand) {
  const base = hand.reduce((sum, card) => sum + cardValue(card), 0);
  let totals = new Set([base]);
  for (const card of hand.filter(card => rank(card) === 11)) {
    const next = new Set(totals);
    for (const total of totals) {
      for (const bonus of [9, 10]) if (total + bonus <= 21) next.add(total + bonus);
    }
    totals = next;
  }
  return Math.max(...totals);
}

export function blackjackScore(hand) {
  const points = blackjackTotal(hand);
  if (hand.length === 2 && hand.every(card => rank(card) === 11)) return 300;
  if (hand.length === 2 && points === 21) return 200;
  if (points > 21) return -1;
  if (hand.length === 5) return 150 - points;
  return points;
}

export function blackjackRank(hand) {
  const score = blackjackScore(hand);
  if (score === 300) return 'Xì bàn';
  if (score === 200) return 'Xì dách';
  if (score < 0) return 'Quắc';
  return score >= 100 ? 'Ngũ linh' : '';
}

export function combination(cards) {
  const sorted = [...cards].sort((a, b) => a - b);
  const counts = new Map();
  for (const card of sorted) counts.set(rank(card), (counts.get(rank(card)) || 0) + 1);
  const ranks = [...counts.keys()];
  const consecutive = ranks.at(-1) < 12 &&
    ranks.every((value, index) => value === ranks[0] + index);
  let kind;
  if (counts.size === 1) kind = ['single', 'pair', 'triple', 'four'][cards.length - 1];
  else if (cards.length >= 3 && cards.length === counts.size && consecutive) kind = 'straight';
  else if (counts.size >= 3 && counts.size <= 4 && consecutive &&
    [...counts.values()].every(count => count === 2)) kind = 'pairs';
  return kind ? { kind, size: cards.length, high: sorted.at(-1) } : null;
}

export function beats(next, last) {
  if (!last) return true;
  if (next.kind === last.kind && next.size === last.size && next.high > last.high) return true;
  const twos = rank(last.high) === 12;
  if (next.kind === 'four') return (twos && ['single', 'pair'].includes(last.kind)) ||
    (last.kind === 'pairs' && last.size === 6);
  if (next.kind === 'pairs' && next.size === 6) return twos && last.kind === 'single';
  if (next.kind === 'pairs' && next.size === 8) return (twos && last.size <= 3) ||
    last.kind === 'four' || (last.kind === 'pairs' && last.size === 6);
  return false;
}

export function tienlenInstantWin(hand) {
  if (hand.length !== 13) return '';
  const counts = Array.from({ length: 13 }, (_, value) => hand.filter(card => rank(card) === value).length);
  if (counts[12] === 4) return 'Tứ quý 2';
  if (counts.slice(0, 12).every(Boolean)) return 'Sảnh rồng từ 3 đến Át';
  if (counts.filter(count => count >= 2).length >= 6) return 'Sáu đôi';
  return '';
}

function interruptTarget(combo) {
  return combo && (combo.kind === 'four' || (combo.kind === 'pairs' && combo.size === 6) ||
    (rank(combo.high) === 12 && ['single', 'pair', 'triple'].includes(combo.kind)));
}

// Five tickets use disjoint numbers so one daub belongs to exactly one ticket.
export function ticketBook() {
  const pools = Array.from({ length: 9 }, (_, col) => shuffle(Array.from(
    { length: col === 0 ? 9 : col === 8 ? 11 : 10 }, (_, i) => (col === 0 ? 1 : col * 10) + i)));
  const extra = shuffle(Array.from({ length: 9 }, (_, i) => i));
  return Array.from({ length: 5 }, (_, ticket) => {
    const doubles = new Set(Array.from({ length: 6 }, (_, i) => extra[(ticket * 6 + i) % 9]));
    const rows = [[], [], []];
    for (let col = 0; col < 9; col++) {
      const count = doubles.has(col) ? 2 : 1;
      const targets = shuffle([0, 1, 2]).sort((a, b) => rows[a].length - rows[b].length)
        .slice(0, count).sort((a, b) => a - b);
      const values = pools[col].splice(-count).sort((a, b) => a - b);
      targets.forEach((row, i) => rows[row].push(values[i]));
    }
    return rows;
  });
}

export function startGame(kind, ids, round, now, lotoInterval, dealer, ticketCounts = {}) {
  const game = { kind, ids, round, status: 'playing', revision: 0, winners: [], deadline: 0,
    actions: new Map(), effects: [] };
  if (kind === 'loto') {
    const numbers = () => Array.from({ length: 90 }, (_, index) => index + 1);
    game.bag = shuffle(numbers());
    game.called = [];
    game.claims = [];
    game.claimUntil = 0;
    game.claimCall = null;
    game.tickets = Object.fromEntries(ids.map(id => [id, ticketBook().slice(0, ticketCounts[id] ?? 1).flat()]));
    game.marks = Object.fromEntries(ids.map(id => [id, new Set()]));
    game.deadline = now + lotoInterval;
    return game;
  }
  game.cards = deck();
  const count = kind === 'blackjack' ? 2 : Math.min(13, Math.floor(52 / ids.length));
  game.effects.push({ kind: 'deal', id: dealer ?? ids[0], targets: [...ids], count });
  game.hands = Object.fromEntries(ids.map(id => [id, game.cards.splice(0, count).sort((a, b) => a - b)]));
  if (kind === 'blackjack') {
    game.dealer = dealer;
    game.order = [...ids.filter(id => id !== game.dealer), game.dealer];
    game.turn = 0;
    advanceBlackjack(game, now);
  } else {
    game.order = ids;
    game.dealer = dealer ?? ids[0];
    game.opening = null;
    game.turn = ids.indexOf(game.dealer);
    game.passed = new Set();
    game.last = null;
    game.deadline = now + 30000;
    const instantWins = ids.map(id => [id, tienlenInstantWin(game.hands[id])]).filter(([, reason]) => reason);
    if (instantWins.length) {
      finish(game, instantWins.map(([id]) => id),
        'Tới trắng: ' + [...new Set(instantWins.map(([, reason]) => reason))].join(', ') + '.');
    }
  }
  return game;
}

function finish(game, winners, reason = '') {
  game.status = 'finished';
  game.winners = winners;
  game.reason = reason;
  game.deadline = 0;
}

export function cancelGame(game) {
  if (game.status === 'playing') {
    game.cancelled = true;
    finish(game, [], 'Ván kết thúc vì có người rời bàn.');
  }
}

function blackjackFinished(hand) {
  const score = blackjackScore(hand);
  return score < 0 || score >= 100 || hand.length >= 5;
}

function advanceBlackjack(game, now) {
  while (game.turn < game.order.length && blackjackFinished(game.hands[game.order[game.turn]])) game.turn++;
  if (game.turn < game.order.length) {
    game.deadline = now + 20000;
    return;
  }
  const dealerScore = blackjackScore(game.hands[game.dealer]);
  const matchups = Object.fromEntries(game.order.slice(0, -1).map(id => {
    const score = blackjackScore(game.hands[id]);
    const result = score > dealerScore ? 'guest' : 'dealer';
    return [id, result];
  }));
  const winners = Object.keys(matchups).filter(id => matchups[id] === 'guest');
  if (Object.values(matchups).includes('dealer')) winners.push(game.dealer);
  game.matchups = matchups;
  finish(game, winners);
}

function tienlenTurn(game, id, mode, cards, now) {
  if (mode === 'play') {
    if (!Array.isArray(cards) || cards.length < 1 || cards.length > 13 ||
      new Set(cards).size !== cards.length || !cards.every(card => game.hands[id].includes(card))) {
      return 'Chọn các lá bài có trong tay bạn.';
    }
    const next = combination(cards);
    if (!next || !beats(next, game.last?.combo) || (game.opening !== null && !cards.includes(game.opening))) {
      return 'Bộ bài chưa hợp lệ hoặc chưa thắng bộ trên bàn.';
    }
    if (game.order[game.turn] !== id) {
      if (next.kind !== 'pairs' || next.size !== 8 || !interruptTarget(game.last?.combo)) {
        return 'Chỉ bốn đôi thông được chặt ngoài lượt trong tình huống này.';
      }
      game.turn = game.order.indexOf(id);
      game.passed.delete(id);
    }
    game.effects.push({ kind: 'slam', id, cards: [...cards] });
    game.opening = null;
    game.hands[id] = game.hands[id].filter(card => !cards.includes(card));
    game.last = { id, cards: [...cards].sort((a, b) => a - b), combo: next };
    if (!game.hands[id].length) {
      finish(game, [id]);
      return;
    }
  } else {
    if (!game.last) return 'Bạn cần đánh một bộ để mở vòng.';
    game.passed.add(id);
  }
  do {
    game.turn = (game.turn + 1) % game.order.length;
  } while (game.passed.has(game.order[game.turn]));
  if (game.last.id === game.order[game.turn]) {
    game.passed.clear();
    game.last = null;
  }
  game.deadline = now + 30000;
}

export function gameAction(game, id, action, now) {
  if (!game || game.status !== 'playing' || action.round !== game.round || !game.ids.includes(id)) {
    return 'Ván này đã kết thúc hoặc chưa bắt đầu.';
  }
  const seen = game.actions.get(id) || new Set();
  if (seen.has(action.actionId)) return null;
  if (game.kind !== 'loto' && action.revision !== game.revision) return 'Lượt đã thay đổi.';
  let error;
  if (game.kind === 'loto') {
    if (action.mode === 'mark') {
      const number = action.number;
      if (!game.called.includes(number) || !game.tickets[id].flat().includes(number)) {
        return 'Ô này chưa có số được gọi.';
      }
      if (!game.marks[id].has(number)) {
        game.marks[id].add(number);
        game.effects.push({ kind: 'mark', id });
      }
    } else if (action.mode === 'claim') {
      const completedCalls = game.tickets[id]
        .filter(row => row.every(number => game.marks[id].has(number)))
        .map(row => Math.max(...row.map(number => game.called.indexOf(number))));
      if (!completedCalls.length) {
        return 'Bạn cần đánh dấu đủ một hàng để báo Kinh.';
      }
      if (game.claimUntil && !completedCalls.includes(game.claimCall) && !game.claims.includes(id)) {
        return 'Đồng thắng chỉ áp dụng cho hàng hoàn tất ở cùng lượt gọi số.';
      }
      if (!game.claims.includes(id)) {
        game.claims.push(id);
        game.effects.push({ kind: 'kinh', id, targets: game.ids.filter(other => other !== id) });
      }
      if (!game.claimUntil) {
        game.claimCall = Math.max(...completedCalls);
        game.claimUntil = now + 5000;
        game.deadline = game.claimUntil;
      }
    } else return 'Hành động lô tô chưa hợp lệ.';
  } else {
    const yourTurn = game.order[game.turn] === id;
    if (!yourTurn && (game.kind === 'blackjack' || action.mode !== 'play' || !interruptTarget(game.last?.combo))) {
      return 'Chưa đến lượt bạn.';
    }
    if (game.kind === 'blackjack') {
      if (action.mode === 'draw' && game.hands[id].length < 5) {
        game.hands[id].push(game.cards.pop());
        game.effects.push({ kind: 'draw', id });
        if (blackjackFinished(game.hands[id])) game.turn++;
      } else if (action.mode === 'stand') {
        if (blackjackTotal(game.hands[id]) < 16) return 'Cần ít nhất 16 điểm để dằn.';
        game.turn++;
      }
      else return 'Bạn có thể chọn Rút lá hoặc Dằn.';
      advanceBlackjack(game, now);
    } else {
      if (!['play', 'pass'].includes(action.mode)) return 'Chọn Đánh bài hoặc Bỏ lượt.';
      error = tienlenTurn(game, id, action.mode, action.cards, now);
    }
  }
  if (error) return error;
  seen.add(action.actionId);
  if (seen.size > 256) seen.delete(seen.values().next().value);
  game.actions.set(id, seen);
  game.revision++;
  return null;
}

export function updateGame(game, now, lotoInterval) {
  if (!game || game.status !== 'playing' || now < game.deadline) return false;
  if (game.kind === 'loto') {
    if (game.claimUntil) finish(game, game.claims);
    else if (game.bag.length) {
      game.called.push(game.bag.pop());
      game.deadline = now + (game.bag.length ? lotoInterval : 15000);
    } else finish(game, [], 'Đã gọi hết số.');
  } else if (game.kind === 'blackjack') {
    const hand = game.hands[game.order[game.turn]];
    while (blackjackScore(hand) >= 0 && blackjackScore(hand) < 16 && hand.length < 5) {
      hand.push(game.cards.pop());
      game.effects.push({ kind: 'draw', id: game.order[game.turn] });
    }
    game.turn++;
    advanceBlackjack(game, now);
  } else {
    const id = game.order[game.turn];
    if (game.last) tienlenTurn(game, id, 'pass', [], now);
    else tienlenTurn(game, id, 'play', [game.opening ?? game.hands[id][0]], now);
  }
  game.revision++;
  return true;
}

export function gameView(game, id) {
  if (!game) return null;
  const { kind, round, status, revision, winners, reason, deadline } = game;
  const view = { kind, round, status, revision, winners, reason, botNames: game.botNames, net: game.net, prize: game.prize,
    remaining: Math.max(0, deadline - Date.now()) };
  if (kind === 'loto') return { ...view, called: game.called, claims: game.claims, confirming: !!game.claimUntil,
    ticket: game.tickets[id]?.slice(0, 3),
    tickets: game.tickets[id] && Array.from({ length: game.tickets[id].length / 3 }, (_, i) => game.tickets[id].slice(i * 3, i * 3 + 3)), marks: [...(game.marks[id] || [])] };
  const hands = Object.fromEntries(game.ids.map(player => [player, game.hands[player].length]));
  const privateCards = game.hands[id] || [];
  const visible = { ...view, hands, privateCards, deckCount: game.cards.length,
    turn: game.order[game.turn], dealer: game.dealer };
  if (kind === 'blackjack' && privateCards.length) {
    visible.points = blackjackTotal(privateCards);
    visible.handRank = blackjackRank(privateCards);
  }
  if (kind === 'blackjack' && status === 'finished' && !game.cancelled) {
    visible.matchups = game.matchups;
    visible.scores = Object.fromEntries(game.ids.map(guest => [guest, {
      points: blackjackTotal(game.hands[guest]), rank: blackjackRank(game.hands[guest]),
    }]));
  }
  if (kind === 'tienlen') {
    Object.assign(visible, { last: game.last, opening: visible.turn === id ? game.opening : null,
      canInterrupt: game.ids.includes(id) && visible.turn !== id && Boolean(interruptTarget(game.last?.combo)) });
  }
  return visible;
}
