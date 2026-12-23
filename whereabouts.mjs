export const seatedAt = (room, player) => Object.keys(room.tables).find(kind => room.tables[kind].seats.has(player.id));
/** At a table, in the love house or inside an attraction: the player is not free to roam. */
export const isAway = (room, player) => Boolean(seatedAt(room, player) || room.garden.visitors.includes(player.id) || player.fun || player.trip);
