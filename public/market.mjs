export const stakeUnit = 5;
export const spendable = wallet => wallet.coins - (wallet.locked ?? 0);

export function requiredCoins(kind, tickets, isDealer, seats) {
  if (kind === 'loto') return stakeUnit * tickets;
  if (kind === 'blackjack') return stakeUnit * 2 * (isDealer ? Math.max(1, seats - 1) : 1);
  return stakeUnit;
}
export const market = { x: 174, y: 444 };
export const nearMarket = player => Math.hypot(player.x - market.x, player.y - market.y) <= 78;
export const faces = {
  bau: ['🍐', 'Bầu'], cua: ['🦀', 'Cua'], tom: ['🦐', 'Tôm'],
  ca: ['🐟', 'Cá'], ga: ['🐓', 'Gà'], nai: ['🦌', 'Nai'],
};
export const slots = { hat: 'Mũ / nón', eyes: 'Mặt', top: 'Áo', pants: 'Quần', back: 'Lưng' };
export const wardrobe = {
  beret: { slot: 'hat', label: 'Mũ dâu', icon: '🍓', price: 6 },
  cone: { slot: 'hat', label: 'Nón úp nồi', icon: '🥣', price: 5 },
  blossom: { slot: 'hat', label: 'Nón hoa', icon: '🌼', price: 8 },
  straw: { slot: 'hat', label: 'Mũ rơm', icon: '👒', price: 8 },
  propeller: { slot: 'hat', label: 'Mũ chong chóng', icon: '🚁', price: 14 },
  duckling: { slot: 'hat', label: 'Vịt con ngồi đầu', icon: '🐥', price: 18 },
  frog: { slot: 'hat', label: 'Mũ ếch', icon: '🐸', price: 12 },
  crown: { slot: 'hat', label: 'Vương miện', icon: '👑', price: 40 },
  wizard: { slot: 'hat', label: 'Mũ phù thủy', icon: '🧙', price: 20 },
  party: { slot: 'hat', label: 'Mũ sinh nhật', icon: '🥳', price: 9 },
  chef: { slot: 'hat', label: 'Mũ đầu bếp', icon: '👨‍🍳', price: 11 },
  toilet: { slot: 'hat', label: 'Cây chà đội đầu', icon: '🪠', price: 13 },
  poopy: { slot: 'hat', label: 'Mũ cục phân', icon: '💩', price: 15 },
  // Won at the ring toss, never sold.
  plushbear: { slot: 'hat', label: 'Gấu bông đội đầu', icon: '🧸', price: 30, prize: true },
  plushpanda: { slot: 'hat', label: 'Gấu trúc bông đội đầu', icon: '🐼', price: 30, prize: true },
  plushbunny: { slot: 'hat', label: 'Thỏ bông đội đầu', icon: '🐰', price: 30, prize: true },
  plushpig: { slot: 'hat', label: 'Heo bông đội đầu', icon: '🐷', price: 30, prize: true },
  plushkoala: { slot: 'hat', label: 'Koala bông đội đầu', icon: '🐨', price: 30, prize: true },
  plushlion: { slot: 'hat', label: 'Sư tử bông đội đầu', icon: '🦁', price: 30, prize: true },
  shades: { slot: 'eyes', label: 'Kính đen', icon: '🕶️', price: 5 },
  sunny: { slot: 'eyes', label: 'Kính râm', icon: '😎', price: 9 },
  googly: { slot: 'eyes', label: 'Kính mắt ếch', icon: '🥸', price: 7 },
  lovely: { slot: 'eyes', label: 'Kính trái tim', icon: '😍', price: 10 },
  clown: { slot: 'eyes', label: 'Mũi hề', icon: '🤡', price: 8 },
  mustache: { slot: 'eyes', label: 'Ria mép quý ông', icon: '👨', price: 9 },
  pirate: { slot: 'eyes', label: 'Bịt mắt cướp biển', icon: '🏴‍☠️', price: 11 },
  diver: { slot: 'eyes', label: 'Kính lặn', icon: '🤿', price: 12 },
  vest: { slot: 'top', label: 'Áo đào', icon: '🌸', color: '#f0a5ad', price: 7 },
  melon: { slot: 'top', label: 'Áo dưa hấu', icon: '🍉', color: '#88bb71', price: 8 },
  sailor: { slot: 'top', label: 'Áo thủy thủ', icon: '⚓', color: '#fbfbf6', price: 10 },
  bee: { slot: 'top', label: 'Áo ong vàng', icon: '🐝', color: '#ffd04a', price: 12 },
  bones: { slot: 'top', label: 'Áo bộ xương', icon: '🦴', color: '#3a3846', price: 14 },
  galaxy: { slot: 'top', label: 'Áo dải ngân hà', icon: '🌌', color: '#4b3f8f', price: 22 },
  denim: { slot: 'pants', label: 'Quần bò', icon: '👖', color: '#688aac', price: 5 },
  trunks: { slot: 'pants', label: 'Quần bơi', icon: '🩳', color: '#35a9cf', price: 7 },
  polka: { slot: 'pants', label: 'Quần chấm bi', icon: '🍄', color: '#db7060', price: 6 },
  hearts: { slot: 'pants', label: 'Quần đùi trái tim', icon: '💘', color: '#fff4f2', price: 10 },
  leopard: { slot: 'pants', label: 'Quần da beo', icon: '🐆', color: '#e8b45c', price: 13 },
  rainbow: { slot: 'pants', label: 'Quần cầu vồng', icon: '🌈', color: '#ffffff', price: 16 },
  angel: { slot: 'back', label: 'Cánh thiên thần', icon: '🪽', price: 24 },
  butterfly: { slot: 'back', label: 'Cánh bướm', icon: '🦋', price: 22 },
  shell: { slot: 'back', label: 'Mai rùa', icon: '🐢', price: 15 },
  duckring: { slot: 'back', label: 'Phao vịt', icon: '🦆', price: 16 },
  surf: { slot: 'back', label: 'Ván lướt sóng', icon: '🏄', price: 26 },
  hero: { slot: 'back', label: 'Áo choàng siêu nhân', icon: '🦸', price: 20 },
  rocket: { slot: 'back', label: 'Ba lô tên lửa', icon: '🚀', price: 35 },
  balloons: { slot: 'back', label: 'Chùm bóng bay', icon: '🎈', price: 18 },
};

export const fishPrices = {
  'cá rô': 3, 'cá chép': 5, 'cá trê': 4, 'cá lóc': 7,
  'cá diếc': 5, 'cá sặc': 8, 'cá bống': 10, 'cá koi': 15,
  'cá nục': 3, 'cá thu': 5, 'mực': 7, 'cá ngựa': 13,
};
