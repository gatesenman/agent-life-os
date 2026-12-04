'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateDNA, validateDNA } = require('../../core/dna');

test('validateDNA rejects NaN genome values', () => {
  const a = generateDNA('genome-nan');
  a.genome.openness = NaN;
  const errs = validateDNA(a);
  assert.ok(errs.some((e) => /openness/.test(e)), errs.join('; '));
});

test('validateDNA rejects non-finite genome values', () => {
  const a = generateDNA('genome-inf');
  a.genome.curiosity = Infinity;
  const errs = validateDNA(a);
  assert.ok(errs.some((e) => /curiosity/.test(e)), errs.join('; '));
});
