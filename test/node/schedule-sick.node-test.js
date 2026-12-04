'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { scheduleType } = require('../../core/life/places');

test('a sick school-age child goes to hospital during school hours, not school', () => {
  assert.equal(scheduleType(10, 10, { sick: true }), 'hospital');
});

test('a sick senior goes to hospital in the morning, not the park', () => {
  assert.equal(scheduleType(10, 70, { sick: true }), 'hospital');
});

test('healthy schedules are unchanged', () => {
  assert.equal(scheduleType(10, 10, {}), 'school');
  assert.equal(scheduleType(10, 30, {}), 'work');
  assert.equal(scheduleType(10, 70, {}), 'park');
  assert.equal(scheduleType(3, 10, { sick: true }), 'home');
});
