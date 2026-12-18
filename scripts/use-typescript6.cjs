// Preload (`NODE_OPTIONS="--require ./scripts/use-typescript6.cjs"`) for tools that
// still need the JavaScript TypeScript compiler API. typescript-eslint does not
// support TypeScript 6.1+/7.x yet, so route `require('typescript')` to the
// `typescript6` alias (npm:@typescript/typescript6) for these processes only.
// The project itself type-checks with native `tsc` from `typescript@7`.
const Module = require('node:module');

const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, ...args) {
  if (request === 'typescript') {
    request = 'typescript6';
  }
  return originalResolveFilename.call(this, request, ...args);
};
