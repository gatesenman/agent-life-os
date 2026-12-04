'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { checkInvariants } = require('../../core/formula');

function eng(ledger, balance) {
  return { adapters: { payment: { ledger, balance } }, timeline: [], world: {} };
}

test('L2 rejects a spend entry whose amount is not negative', () => {
  const ledger = [
    { type: 'fund', amount: 20, memo: 'init' },
    { type: 'spend', amount: 5, memo: 'unsigned spend', approval: 'auto' },
  ];
  const v = checkInvariants(eng(ledger, 25), null);
  assert.ok(v.some((x) => x.law === 'L2' && /支出/.test(x.msg)), JSON.stringify(v));
});

test('L2 rejects a negative fund and a non-finite ledger amount', () => {
  const v1 = checkInvariants(eng([
    { type: 'fund', amount: -20, memo: 'withdraw as fund' },
    { type: 'earn', amount: 20, memo: 'offset' },
  ], 0), null);
  assert.ok(v1.some((x) => x.law === 'L2' && /注资/.test(x.msg)), JSON.stringify(v1));
  const v2 = checkInvariants(eng([{ type: 'fund', amount: NaN, memo: 'nan fund' }], 0), null);
  assert.ok(v2.some((x) => x.law === 'L2'), JSON.stringify(v2));
});
