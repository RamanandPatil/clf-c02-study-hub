import assert from 'node:assert/strict';
import test from 'node:test';
import { idsOfTask } from '../../monitor/lib/compare.mjs';
import { objectiveMap, syllabus } from './pages.mjs';

// Number of AWS points ("Knowledge of" and "Skills in") for each task, counted on the guide pages of version 1.3.
const POINTS = { '1.1': 3, '1.2': 3, '1.3': 4, '1.4': 8, '2.1': 6, '2.2': 9, '2.3': 10, '2.4': 6, '3.1': 6, '3.2': 8, '3.3': 6, '3.4': 7, '3.5': 5, '3.6': 8, '3.7': 4, '3.8': 14, '4.1': 7, '4.2': 8, '4.3': 13 };

test('every AWS point has one objective, and every objective has at least one AWS point', () => {
  const tasks = syllabus.domains.flatMap((domain) => domain.tasks);
  assert.deepEqual(Object.keys(objectiveMap).sort(), tasks.map((task) => task.id).sort());
  for (const task of tasks) {
    const ids = task.objectives.map((objective) => objective.id);
    assert.equal(objectiveMap[task.id].length, POINTS[task.id], `points of task ${task.id}`);
    for (const id of objectiveMap[task.id]) assert.ok(ids.includes(id), `${id} is in task ${task.id}`);
    for (const id of ids) assert.ok(objectiveMap[task.id].includes(id), `${id} has an AWS point`);
  }
});

test('the monitor uses the map when AWS lists more points than the site has objectives', () => {
  assert.deepEqual(idsOfTask({ syllabus, objectiveMap }, '1.4', objectiveMap['1.4'].length), objectiveMap['1.4']);
});
