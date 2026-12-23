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
export const slots = { hat: 'Mũ / nón', eyes: 'Mặt', top: 'Áo', pants: 'Quần', shoes: 'Giày', back: 'Lưng', friend: 'Bạn nhỏ' };
/** Slots whose items can be dyed, and the names of the dyes. */
export const dyeSlots = ['hat', 'top', 'pants', 'shoes'], dyeNames = ['Màu gốc', 'Hồng', 'Xanh biển', 'Xanh lá', 'Vàng', 'Tím', 'Cam'];
/** The colours themselves. 0 is the way an item was made. */
export const dyes = [null, '#ff8fb3', '#6fb7f2', '#8fd06a', '#ffd25e', '#b99af2', '#ff9d6b'];
/** Where items come from that are not for sale. */
export const prizes = { toss: 'Thắng ở Ném vòng', chest: 'Mở rương tàu đắm', summit: 'Lên tới đỉnh núi', notebook: 'Tìm đủ Sổ khám phá' };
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
  plushbear: { slot: 'hat', label: 'Gấu bông đội đầu', icon: '🧸', price: 30, prize: 'toss' },
  plushpanda: { slot: 'hat', label: 'Gấu trúc bông đội đầu', icon: '🐼', price: 30, prize: 'toss' },
  plushbunny: { slot: 'hat', label: 'Thỏ bông đội đầu', icon: '🐰', price: 30, prize: 'toss' },
  plushpig: { slot: 'hat', label: 'Heo bông đội đầu', icon: '🐷', price: 30, prize: 'toss' },
  plushkoala: { slot: 'hat', label: 'Koala bông đội đầu', icon: '🐨', price: 30, prize: 'toss' },
  plushlion: { slot: 'hat', label: 'Sư tử bông đội đầu', icon: '🦁', price: 30, prize: 'toss' },
  divehelm: { slot: 'hat', label: 'Mũ lặn đồng', icon: '🪖', price: 45, hint: 'Lặn sâu không bị ép nước' },
  climbhelm: { slot: 'hat', label: 'Mũ leo núi', icon: '⛑️', price: 18 },
  glowcap: { slot: 'hat', label: 'Mũ nấm phát sáng', icon: '🍄', price: 26 },
  ricecooker: { slot: 'hat', label: 'Nồi cơm điện', icon: '🍚', price: 17 },
  turban: { slot: 'hat', label: 'Khăn đóng', icon: '🎎', price: 15 },
  santa: { slot: 'hat', label: 'Mũ ông già Noel', icon: '🎅', price: 12 },
  headset: { slot: 'hat', label: 'Tai nghe tai mèo', icon: '🎧', price: 21 },
  // Won outside the shop.
  captain: { slot: 'hat', label: 'Mũ thuyền trưởng', icon: '🏴‍☠️', price: 60, prize: 'chest' },
  summitcap: { slot: 'hat', label: 'Mũ chinh phục đỉnh', icon: '🏔️', price: 60, prize: 'summit' },
  explorer: { slot: 'hat', label: 'Mũ nhà thám hiểm', icon: '🧭', price: 60, prize: 'notebook' },
  shades: { slot: 'eyes', label: 'Kính đen', icon: '🕶️', price: 5 },
  sunny: { slot: 'eyes', label: 'Kính râm', icon: '😎', price: 9 },
  googly: { slot: 'eyes', label: 'Kính mắt ếch', icon: '🥸', price: 7 },
  lovely: { slot: 'eyes', label: 'Kính trái tim', icon: '😍', price: 10 },
  clown: { slot: 'eyes', label: 'Mũi hề', icon: '🤡', price: 8 },
  mustache: { slot: 'eyes', label: 'Ria mép quý ông', icon: '👨', price: 9 },
  pirate: { slot: 'eyes', label: 'Bịt mắt cướp biển', icon: '🏴‍☠️', price: 11 },
  diver: { slot: 'eyes', label: 'Kính lặn', icon: '🤿', price: 12 },
  swim: { slot: 'eyes', label: 'Kính bơi', icon: '🥽', price: 8 },
  ski: { slot: 'eyes', label: 'Kính trượt tuyết', icon: '🎿', price: 14 },
  starry: { slot: 'eyes', label: 'Kính ngôi sao', icon: '🤩', price: 11 },
  heromask: { slot: 'eyes', label: 'Mặt nạ siêu anh hùng', icon: '🎭', price: 13 },
  vest: { slot: 'top', label: 'Áo đào', icon: '🌸', color: '#f0a5ad', price: 7 },
  melon: { slot: 'top', label: 'Áo dưa hấu', icon: '🍉', color: '#88bb71', price: 8 },
  sailor: { slot: 'top', label: 'Áo thủy thủ', icon: '⚓', color: '#fbfbf6', price: 10 },
  bee: { slot: 'top', label: 'Áo ong vàng', icon: '🐝', color: '#ffd04a', price: 12 },
  bones: { slot: 'top', label: 'Áo bộ xương', icon: '🦴', color: '#3a3846', price: 14 },
  galaxy: { slot: 'top', label: 'Áo dải ngân hà', icon: '🌌', color: '#4b3f8f', price: 22 },
  aodai: { slot: 'top', label: 'Áo dài', icon: '🏮', color: '#e2473f', price: 24 },
  puffer: { slot: 'top', label: 'Áo phao béo', icon: '🧥', color: '#ff8a5c', price: 20 },
  wool: { slot: 'top', label: 'Áo len', icon: '🧶', color: '#5f9f86', price: 13 },
  super: { slot: 'top', label: 'Áo siêu anh hùng', icon: '🦸‍♂️', color: '#3f78d8', price: 18 },
  raincoat: { slot: 'top', label: 'Áo mưa', icon: '☔', color: '#ffd23e', price: 16 },
  hoodie: { slot: 'top', label: 'Áo hoodie', icon: '🧢', color: '#a58be0', price: 15 },
  aloha: { slot: 'top', label: 'Áo hoa đi biển', icon: '🌺', color: '#3fb8b0', price: 12 },
  tux: { slot: 'top', label: 'Áo vest thắt nơ', icon: '🤵', color: '#3b3a4a', price: 25 },
  wetsuit: { slot: 'top', label: 'Áo lặn', icon: '🌊', color: '#3a4456', price: 16 },
  plaid: { slot: 'top', label: 'Áo kẻ ca rô', icon: '🧑‍🌾', color: '#e2574c', price: 11 },
  denim: { slot: 'pants', label: 'Quần bò', icon: '👖', color: '#688aac', price: 5 },
  trunks: { slot: 'pants', label: 'Quần bơi', icon: '🩳', color: '#35a9cf', price: 7 },
  polka: { slot: 'pants', label: 'Quần chấm bi', icon: '🍄', color: '#db7060', price: 6 },
  hearts: { slot: 'pants', label: 'Quần đùi trái tim', icon: '💘', color: '#fff4f2', price: 10 },
  leopard: { slot: 'pants', label: 'Quần da beo', icon: '🐆', color: '#e8b45c', price: 13 },
  rainbow: { slot: 'pants', label: 'Quần cầu vồng', icon: '🌈', color: '#ffffff', price: 16 },
  skirt: { slot: 'pants', label: 'Chân váy xòe', icon: '👗', color: '#ff8fb3', price: 14 },
  dungarees: { slot: 'pants', label: 'Quần yếm', icon: '👨‍🌾', color: '#5f8fc4', price: 15 },
  mermaid: { slot: 'pants', label: 'Đuôi tiên cá', icon: '🧜‍♀️', color: '#3fb8c8', price: 38 },
  tutu: { slot: 'pants', label: 'Váy múa ba lê', icon: '🩰', color: '#ffb3d1', price: 19 },
  jogger: { slot: 'pants', label: 'Quần thể thao', icon: '🏃', color: '#4b5a78', price: 9 },
  silk: { slot: 'pants', label: 'Quần lụa', icon: '🎋', color: '#fffaf0', price: 10 },
  wetpants: { slot: 'pants', label: 'Quần lặn', icon: '🐋', color: '#3a4456', price: 12 },
  snowpants: { slot: 'pants', label: 'Quần tuyết', icon: '⛷️', color: '#5b7fd0', price: 14 },
  grip: { slot: 'shoes', label: 'Giày bám đá', icon: '🥾', color: '#ff7a3a', price: 20, hint: 'Leo vách đỡ mỏi' },
  flippers: { slot: 'shoes', label: 'Chân vịt', icon: '🐸', color: '#3f9bdc', price: 18, hint: 'Bơi và lặn nhanh hơn' },
  beeslip: { slot: 'shoes', label: 'Dép ong bông', icon: '🐝', color: '#ffd04a', price: 11 },
  glowshoe: { slot: 'shoes', label: 'Giày phát sáng', icon: '👟', color: '#7ff0ff', price: 22 },
  boots: { slot: 'shoes', label: 'Ủng đi mưa', icon: '👢', color: '#ffce3a', price: 9 },
  clogs: { slot: 'shoes', label: 'Guốc mộc', icon: '🩴', color: '#c98f5e', price: 8 },
  angel: { slot: 'back', label: 'Cánh thiên thần', icon: '🪽', price: 24 },
  butterfly: { slot: 'back', label: 'Cánh bướm', icon: '🦋', price: 22 },
  shell: { slot: 'back', label: 'Mai rùa', icon: '🐢', price: 15 },
  duckring: { slot: 'back', label: 'Phao vịt', icon: '🦆', price: 16 },
  surf: { slot: 'back', label: 'Ván lướt sóng', icon: '🏄', price: 26 },
  hero: { slot: 'back', label: 'Áo choàng siêu nhân', icon: '🦸', price: 20 },
  rocket: { slot: 'back', label: 'Ba lô tên lửa', icon: '🚀', price: 35 },
  balloons: { slot: 'back', label: 'Chùm bóng bay', icon: '🎈', price: 18 },
  tank: { slot: 'back', label: 'Bình dưỡng khí', icon: '🤿', price: 40, hint: 'Lặn được 2 phút' },
  climbbag: { slot: 'back', label: 'Ba lô leo núi', icon: '🎒', price: 21 },
  sharkfin: { slot: 'back', label: 'Vây cá mập', icon: '🦈', price: 17 },
  guitar: { slot: 'back', label: 'Đàn ghi ta', icon: '🎸', price: 23 },
  crab: { slot: 'friend', label: 'Cua con', icon: '🦀', price: 28 },
  penguin: { slot: 'friend', label: 'Cánh cụt con', icon: '🐧', price: 45 },
  firefly: { slot: 'friend', label: 'Đom đóm', icon: '✨', price: 34 },
  starfriend: { slot: 'friend', label: 'Sao biển con', icon: '🌟', price: 26 },
  chick: { slot: 'friend', label: 'Gà con', icon: '🐤', price: 22 },
};
/** Outfits that belong together, put on with one tap. */
export const sets = {
  diver: { label: 'Thợ lặn', icon: '🤿', items: ['divehelm', 'swim', 'wetsuit', 'wetpants', 'flippers', 'tank'] },
  climber: { label: 'Leo núi', icon: '🧗', items: ['climbhelm', 'ski', 'puffer', 'snowpants', 'grip', 'climbbag'] },
  farmer: { label: 'Nông dân', icon: '🧑‍🌾', items: ['straw', 'plaid', 'dungarees', 'boots', 'chick'] },
  hero: { label: 'Siêu anh hùng', icon: '🦸', items: ['heromask', 'super', 'trunks', 'glowshoe', 'hero'] },
  tet: { label: 'Tết', icon: '🧧', items: ['turban', 'aodai', 'silk', 'clogs'] },
};
export const setPrice = (set, owned) => sets[set].items.reduce((sum, id) => sum + (owned.includes(id) ? 0 : wardrobe[id].price), 0);
/** How many outfits of their own players can keep. */
export const looksKept = 3;
/** What others see: the worn items and the dyes of those. */
export function outfitOf({ outfit = {}, dyes: own = {} }) {
  const dye = Object.fromEntries(dyeSlots.flatMap(slot => own[outfit[slot]] ? [[slot, own[outfit[slot]]]] : []));
  return Object.keys(dye).length ? { ...outfit, dye } : outfit;
}

export const fishPrices = {
  'cá rô': 3, 'cá chép': 5, 'cá trê': 4, 'cá lóc': 7,
  'cá diếc': 5, 'cá sặc': 8, 'cá bống': 10, 'cá koi': 15,
  'cá nục': 3, 'cá thu': 5, 'mực': 7, 'cá ngựa': 13,
};
