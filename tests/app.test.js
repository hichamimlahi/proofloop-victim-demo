'use strict';

const test = require('node:test');
const assert = require('node:assert');
const { app, computeTotal, applyDiscount } = require('../src/app');

test('computeTotal additionne prix × quantité', () => {
  assert.strictEqual(computeTotal([{ price: 10, qty: 2 }, { price: 5 }]), 25);
});

test('applyDiscount : 20 % sur 50 donne 40', () => {
  assert.strictEqual(applyDiscount(50, 20), 40);
});

test('applyDiscount : 10 % sur 100 donne 90', () => {
  assert.strictEqual(applyDiscount(100, 10), 90);
});

test('applyDiscount : 10 % sur 200 donne 180', () => {
  assert.strictEqual(applyDiscount(200, 10), 180);
});

test('GET /health répond ok', async () => {
  const server = app.listen(0);
  const { port } = server.address();
  try {
    const res = await fetch(`http://127.0.0.1:${port}/health`);
    assert.deepStrictEqual(await res.json(), { status: 'ok' });
  } finally {
    await new Promise((resolve, reject) => server.close((err) => err ? reject(err) : resolve()));
  }
});
