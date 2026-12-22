import { bikes, inviteReach } from './bikes.mjs';
import { market, nearMarket, spendable } from './market.mjs';
import { inSea } from './world.mjs';

/**
 * Buttons, banners and panels for getting about and for the park, the hunt and the beach.
 * app.mjs keeps the connection, the players and the frame loop and passes the few things needed here.
 */
export function createExtras({ element, node, button, send, toast, sound, startTrip, stopMovement, state }) {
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
    sound.play('bell');
  };

  const invite = button('🚲 Mời lên xe', () => { send('bike', { mode: 'invite', target: state.targetId }); state.closeTarget(); });
  invite.hidden = true;
  element('target-actions').append(invite);

  return {
    show, ask,
    /** Handles the messages that belong here. */
    receive(event) {
      if (event.type === 'bike-invite') {
        sound.play('bell');
        ask('🚲 ' + event.name + ' mời bạn lên xe', event.until, [
          ['Đồng ý', () => { stopMovement(); send('bike', { mode: 'accept', from: event.from }); }, true],
          ['Không', () => send('bike', { mode: 'refuse' })]]);
        return true;
      }
      return false;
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
      show('ride-action', active && (own?.behind ? '🚲 Xuống xe' : riding ? '🚲 Xuống xe' : state.wallet.bike && spot && !inSea(spot) && !own?.ride ? '🚲 Lên xe' : ''), toggleRide, 'button');
      const target = !invite.closest('[hidden]') && state.roster.find(player => player.id === state.targetId);
      invite.hidden = !(riding && target && !target.behind && Math.hypot(target.x - spot.x, target.y - spot.y) <= inviteReach && !state.roster.some(({ behind }) => behind === own.id));
    },
    key(key) {
      if (key !== 'b' || !(me()?.ride || me()?.behind || state.wallet.bike)) return false;
      toggleRide();
      return true;
    },
    reset() { banner.hidden = true; for (const control of slots.values()) control.hidden = true; },
  };
}
