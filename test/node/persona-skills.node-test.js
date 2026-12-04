'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { generateDNA } = require('../../core/dna');
const { buildPersona } = require('../../core/persona');

test('life story has no undefined skill slots when the agent has a single skill', () => {
  const dna = generateDNA('solo-skill', { skills: ['writing'] });
  const p = buildPersona(dna);
  const growth = p.lifeStory.find((c) => c.title === '成长').text;
  assert.doesNotMatch(growth, /undefined/);
  assert.match(growth, /写作/);
});

test('age is not negative when simYear precedes birth_year', () => {
  const dna = generateDNA('age-edge', {
    origin: { city_archetype: 'harbor-metropolis', birth_year: 2004, family: 'two-parents' },
  });
  const p = buildPersona(dna, { simYear: 1990 });
  assert.ok(p.age >= 0, `age was ${p.age}`);
});
