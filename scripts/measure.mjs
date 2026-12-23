/** How heavy the picture is in every area, seen on a phone held sideways: npm run measure */
import { areas, limits, measure } from './areas.mjs';

const view = await measure();
for (const name of Object.keys(areas)) {
  const { calls, triangles } = view(name);
  console.log(name.padEnd(22), String(calls).padStart(4) + ' lệnh vẽ', String(Math.round(triangles / 1000)).padStart(5) + 'k tam giác', calls > limits.calls || triangles > limits.triangles ? '  ← vượt giới hạn' : '');
}
process.exit();
