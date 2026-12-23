import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { areas, limits, measure } from '../scripts/areas.mjs';

test('no area costs more than a phone can draw', async t => {
  const draw = await measure();
  for (const name of Object.keys(areas)) await t.test(name, () => {
    const { calls, triangles } = draw(name);
    assert.ok(calls > 20, 'nothing was drawn');
    assert.ok(calls <= limits.calls, calls + ' draw calls, at most ' + limits.calls);
    assert.ok(triangles <= limits.triangles, triangles + ' triangles, at most ' + limits.triangles);
  });
});

test('the first visit downloads at most 2.6 MB of 3D files', async () => {
  const sizes = await Promise.all(['game3d.js', 'models.bin'].map(async file => gzipSync(await readFile(new URL('../public/' + file, import.meta.url))).length));
  assert.ok(sizes.reduce((sum, size) => sum + size, 0) <= 2.6e6, sizes.join(' + '));
});
