import { landPicture } from './map.mjs';
import { bounds } from './world.mjs';

const span = { width: bounds.right - bounds.left, height: bounds.bottom - bounds.top };

/**
 * The telescope on the summit: a round look at the whole land from above, with everything that moves there right now.
 * marks(): [{ icon, x, y, label }]. news(): one line of text.
 */
export function createScope({ dialog, canvas, note, marks, news, sound }) {
  const ctx = canvas.getContext('2d'), wide = 1900, view = { x: 450, y: 280 };
  let grip = null;
  const keep = () => { const tall = wide * canvas.height / canvas.width; view.x = Math.max(bounds.left + wide / 2, Math.min(bounds.right - wide / 2, view.x)); view.y = Math.max(bounds.top + tall / 2, Math.min(bounds.bottom - tall / 2, view.y)); };
  canvas.addEventListener('pointerdown', event => { grip = { id: event.pointerId, x: event.clientX, y: event.clientY, from: { ...view } }; canvas.setPointerCapture(event.pointerId); });
  canvas.addEventListener('pointermove', event => {
    if (grip?.id !== event.pointerId) return;
    const scale = wide / canvas.getBoundingClientRect().width;
    view.x = grip.from.x - (event.clientX - grip.x) * scale; view.y = grip.from.y - (event.clientY - grip.y) * scale;
    keep();
  });
  for (const type of ['pointerup', 'pointercancel']) canvas.addEventListener(type, () => { grip = null; });

  function draw() {
    if (!dialog.open) return;
    const { width: w, height: h } = canvas, k = w / wide, picture = landPicture(), scale = picture.width / span.width, tall = h / k;
    ctx.fillStyle = '#7fae6c'; ctx.fillRect(0, 0, w, h);
    ctx.drawImage(picture, (view.x - wide / 2 - bounds.left) * scale, (view.y - tall / 2 - bounds.top) * scale, wide * scale, tall * scale, 0, 0, w, h);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (const { icon, x, y, label } of marks()) {
      const px = w / 2 + (x - view.x) * k, py = h / 2 + (y - view.y) * k;
      if (px < -40 || px > w + 40 || py < -40 || py > h + 40) continue;
      ctx.font = '42px system-ui'; ctx.fillStyle = '#4b3a33'; ctx.fillText(icon, px, py);
      if (!label) continue;
      ctx.font = '700 25px system-ui';
      const long = ctx.measureText(label).width + 22;
      ctx.fillStyle = '#4a90e2ee'; ctx.beginPath(); ctx.roundRect(px - long / 2, py - 60, long, 33, 16); ctx.fill();
      ctx.fillStyle = '#ffffff'; ctx.fillText(label, px, py - 43);
    }
    const text = news();
    if (note.textContent !== text) note.textContent = text;
    requestAnimationFrame(draw);
  }
  return { open() { if (dialog.open) return; keep(); sound.play('open'); dialog.showModal(); draw(); } };
}
