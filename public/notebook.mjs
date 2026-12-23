import { swimmers } from './deep.mjs';
import { highlanders } from './peak.mjs';
import { beasts } from './wild.mjs';
import { regions } from './world.mjs';

/** Everything there is to discover, in the order the notebook shows it. */
export const chapters = [
  { title: 'Vùng đất', entries: Object.fromEntries(Object.entries(regions).filter(([id, { zone }]) => id !== 'village' && !zone)) },
  { title: 'Thú rừng', entries: beasts },
  { title: 'Dưới biển', entries: { ...Object.fromEntries(Object.entries(regions).filter(([, { zone }]) => zone === 'deep')), ...swimmers } },
  { title: 'Trên núi', entries: { ...Object.fromEntries(Object.entries(regions).filter(([, { zone }]) => zone === 'peak')), ...highlanders } },
];
export const discoveries = chapters.flatMap(({ entries }) => Object.keys(entries));
