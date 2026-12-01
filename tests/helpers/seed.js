/* Deterministic Math.random inside the app's vm context. */
exports.seedRandom = (app, seed = 12345) =>
  app.run(`Math.random=(function(){let s=${seed}>>>0;return function(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})()`);
