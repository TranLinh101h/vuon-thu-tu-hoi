import { beats, blackjackScore, combination, gameAction } from './rules.mjs';

export const botNames = ['Sóc Mít', 'Vịt Bơ', 'Thỏ Mây', 'Mèo Mơ', 'Corgi Khoai'];

function chooseCards(hand, last, opening) {
  let best;
  let bestCombo;
  const subset = [];
  function visit(index) {
    if (index === hand.length) {
      if (!subset.length || (opening != null && !subset.includes(opening))) return;
      if (best && subset.length < best.length) return;
      const combo = combination(subset);
      if (!combo || !beats(combo, last)) return;
      if (!best || subset.length > best.length || combo.high < bestCombo.high) {
        best = [...subset];
        bestCombo = combo;
      }
      return;
    }
    visit(index + 1);
    subset.push(hand[index]);
    visit(index + 1);
    subset.pop();
  }
  visit(0);
  return best;
}

export function playBots(game, bots, now) {
  if (!game || game.status !== 'playing' || !bots.size) return false;
  const act = (id, mode, data = {}) => gameAction(game, id, {
    round: game.round, revision: game.revision, actionId: 'bot-' + game.revision, mode, ...data,
  }, now) === null;

  if (game.kind === 'loto') {
    let changed = false;
    for (const id of game.ids) {
      if (!bots.has(id) || game.claims.includes(id)) continue;
      const rows = game.tickets[id];
      const marks = game.marks[id];
      const matching = rows.flat().find(number => game.called.includes(number) && !marks.has(number));
      if (matching !== undefined) changed = act(id, 'mark', { number: matching }) || changed;
      const mayClaim = rows.some(row => row.every(number => marks.has(number)) &&
        (!game.claimUntil || Math.max(...row.map(number => game.called.indexOf(number))) === game.claimCall));
      if (mayClaim) changed = act(id, 'claim') || changed;
    }
    return changed;
  }

  const id = game.order[game.turn];
  if (!bots.has(id)) return false;
  const hand = game.hands[id];
  if (game.kind === 'blackjack') return act(id, blackjackScore(hand) < 16 ? 'draw' : 'stand');
  const cards = chooseCards(hand, game.last?.combo, game.opening);
  return cards ? act(id, 'play', { cards }) : act(id, 'pass');
}
