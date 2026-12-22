import * as THREE from 'three';

let library;

/** Loads the sculpted geometry once. Every scene and portrait shares it. */
export function loadLibrary(url = '/models.bin') {
  library ??= fetch(url).then(response => {
    if (!response.ok) throw new Error('models ' + response.status);
    return response.arrayBuffer();
  }).then(parse).catch(error => { library = undefined; throw error; });
  return library;
}

function parse(buffer) {
  const size = new DataView(buffer).getUint32(4, true);
  const { unit, meshes, ...data } = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 8, size)));
  const start = Math.ceil((8 + size) / 4) * 4;
  const geometry = {};
  for (const entry of meshes) {
    const g = new THREE.BufferGeometry();
    const raw = new Int16Array(buffer, start + entry.p, entry.v * 3);
    g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(raw, value => value / unit), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(buffer, start + entry.n, entry.v * 3), 3, true));
    g.setIndex(new THREE.BufferAttribute(new Uint16Array(buffer, start + entry.x, entry.i), 1));
    if (entry.j !== undefined) {
      g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint8Array(buffer, start + entry.j, entry.v * 4), 4));
      g.setAttribute('skinWeight', new THREE.BufferAttribute(new Uint8Array(buffer, start + entry.w, entry.v * 4), 4, true));
    }
    if (entry.c !== undefined) {
      // Stored in sRGB for precision; the renderer expects linear values.
      const bytes = new Uint8Array(buffer, start + entry.c, entry.v * 3);
      g.setAttribute('color', new THREE.BufferAttribute(Float32Array.from(bytes, value =>
        value < 10 ? value / 255 / 12.92 : ((value / 255 + .055) / 1.055) ** 2.4), 3));
    }
    geometry[entry.name] = g;
  }
  return { ...data, geometry };
}
