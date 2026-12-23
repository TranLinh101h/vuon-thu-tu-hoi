import assert from 'node:assert/strict';
import test from 'node:test';
import { activities } from '../scripts/economy.mjs';

/** Middle of a few runs, so that luck does not decide. */
const xu = name => { const runs = [0, 1, 2].map(activities[name]).sort((a, b) => a - b); return runs[1]; };
test('planting stays worth the work: hunting and the park do not pay better', () => {
  const plain = xu('Trồng dưa hấu'), best = xu('Trồng dưa hấu, bón phân mua');
  for (const name of ['Săn Đồng Voi', 'Săn Rừng Thông', 'Bắn cung, mới chơi', 'Xe điện đụng, một mình với máy', 'Ném vòng, quen tay (đủ thú bông)']) assert.ok(xu(name) < plain, name);
  for (const name of ['Săn ba khu, đi xe đạp, bắn giỏi', 'Bắn cung, rất giỏi', 'Nhặt vỏ sò, sao biển']) assert.ok(xu(name) < best, name);
  for (const name of ['Lặn biển, đủ đồ lặn', 'Leo núi, có giày bám đá']) assert.ok(xu(name) < best * 1.05, name);
  assert.ok(xu('Câu cá biển') < xu('Câu cá hồ') * 1.12);
});
