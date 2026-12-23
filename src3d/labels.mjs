/** Crisp HTML text that follows points of the 3D scene. Elements are reused between frames. */
export function createLabels(root) {
  const pool = new Map();
  let frame = 0;
  function get(key, className) {
    let entry = pool.get(key);
    if (!entry) {
      const element = document.createElement('div');
      element.className = 'tag ' + className;
      root.append(element);
      entry = { element, text: null };
      pool.set(key, entry);
    }
    entry.frame = frame;
    return entry;
  }
  const say = (entry, text) => { if (entry.text !== text) { entry.text = text; entry.element.textContent = text; } };
  const put = (entry, x, y) => {
    const place = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-100%)';
    if (entry.spot !== place) entry.element.style.transform = entry.spot = place;
  };
  return {
    begin() { frame++; },
    name(player, spot, own) {
      const entry = get('n' + player.id, 'tag-name' + (own ? ' own' : ''));
      say(entry, player.name); put(entry, spot.x, spot.y);
      if (entry.online !== player.online) { entry.online = player.online; entry.element.style.opacity = player.online ? '' : '.55'; }
    },
    speech(id, spot, text, own, width) {
      const entry = get('s' + id, 'tag-speech' + (own ? ' own' : ''));
      say(entry, text); put(entry, Math.max(88, Math.min(width - 88, spot.x)), Math.max(74, spot.y - 24));
    },
    mark(id, spot, text, raised) { const entry = get('m' + id, 'tag-mark'); say(entry, text); put(entry, spot.x + (raised ? 58 : 0), spot.y - 20); },
    place(id, spot, text) { const entry = get('p' + id, 'tag-place'); say(entry, text); put(entry, spot.x, spot.y); },
    end() { for (const [key, entry] of pool) if (entry.frame !== frame) { entry.element.remove(); pool.delete(key); } },
    clear() { for (const { element } of pool.values()) element.remove(); pool.clear(); },
  };
}
