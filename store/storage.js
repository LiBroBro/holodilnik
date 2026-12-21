const memory = new Map();

const webStorage = (() => {
  try {
    const store = typeof globalThis !== 'undefined' ? globalThis.localStorage : null;
    if (!store) return null;
    const probe = '__kitchen_probe__';
    store.setItem(probe, '1');
    store.removeItem(probe);
    return store;
  } catch (e) {
    return null;
  }
})();

export async function readJSON(key) {
  try {
    const raw = webStorage ? webStorage.getItem(key) : memory.get(key) || null;
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

export async function writeJSON(key, value) {
  try {
    const raw = JSON.stringify(value);
    if (webStorage) webStorage.setItem(key, raw);
    else memory.set(key, raw);
  } catch (e) {
    return false;
  }
  return true;
}
