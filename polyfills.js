// Polyfill for import.meta on web
if (typeof globalThis !== 'undefined' && !globalThis.import) {
  globalThis.import = {};
}

if (typeof globalThis !== 'undefined' && !globalThis.import.meta) {
  globalThis.import.meta = {
    env: {},
    hot: false,
    url: typeof window !== 'undefined' ? window.location.href : ''
  };
}

export {};
