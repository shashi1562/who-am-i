// Node 26 exposes a native `localStorage` global that stays undefined unless
// the runtime is started with --localstorage-file, and it shadows the one
// happy-dom installs. Browsers always have a real one, so give the tests a
// working in-memory stand-in.
if (!globalThis.localStorage) {
  const store = new Map()
  const shim = {
    getItem: (k) => (store.has(String(k)) ? store.get(String(k)) : null),
    setItem: (k, v) => void store.set(String(k), String(v)),
    removeItem: (k) => void store.delete(String(k)),
    clear: () => store.clear(),
    key: (i) => [...store.keys()][i] ?? null,
    get length() {
      return store.size
    },
  }
  Object.defineProperty(globalThis, 'localStorage', {
    value: shim,
    configurable: true,
    writable: true,
  })
  if (globalThis.window) globalThis.window.localStorage = shim
}
