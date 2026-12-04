'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { MockPayment } = require('../../core/adapters/payment/mock');

test('pay rejects a negative amount and must not credit the wallet', async () => {
  const p = new MockPayment({ startBalance: 20 });
  await assert.rejects(() => p.pay({ amount: -5, merchant: 'shop', memo: 'disguised credit' }));
  assert.equal(p.balance, 20);
  assert.equal(p.ledger.length, 1);
});

test('pay rejects NaN and zero; receive rejects a non-positive amount', async () => {
  const p = new MockPayment({ startBalance: 20 });
  await assert.rejects(() => p.pay({ amount: NaN, merchant: 'shop', memo: 'nan' }));
  await assert.rejects(() => p.pay({ amount: 0, merchant: 'shop', memo: 'zero' }));
  await assert.rejects(() => p.receive({ amount: -1, memo: 'neg earn' }));
  await assert.rejects(() => p.receive({ amount: Number.POSITIVE_INFINITY, memo: 'inf' }));
  assert.equal(p.balance, 20);
  assert.equal(p.ledger.filter((t) => t.type !== 'fund').length, 0);
});
