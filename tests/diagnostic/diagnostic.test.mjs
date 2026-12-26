// What the DIAGNOSTIC package promises beyond the general content rules.
import assert from 'node:assert/strict';
import test from 'node:test';
import { taskOf } from '../../site/js/core/ids.js';
import { realFiles } from '../helpers.mjs';

const items = realFiles()['diagnostic.json'].items.filter((item) => !item.retired);

test('the diagnostic covers 20 different objectives and at least 17 tasks', () => {
  assert.equal(items.length, 20);
  const objectives = items.map((item) => item.objectiveIds[0]);
  assert.equal(new Set(objectives).size, 20);
  assert.ok(new Set(objectives.map(taskOf)).size >= 17);
});

test('the diagnostic has only easy and medium questions, and both kinds', () => {
  assert.deepEqual([...new Set(items.map((item) => item.difficulty))].sort(), ['easy', 'medium']);
});
