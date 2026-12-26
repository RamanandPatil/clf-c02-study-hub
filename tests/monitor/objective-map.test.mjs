import assert from 'node:assert/strict';
import test from 'node:test';
import { idsOfTask } from '../../monitor/lib/compare.mjs';
import { objectiveMap, syllabus } from './pages.mjs';
import { samplePoints } from './sample-points.mjs';

/** Number of AWS points of a task. */
const points = (id) => samplePoints[id].knowledge.length + samplePoints[id].skills.length;

test('every AWS point has one objective, and every objective has at least one AWS point', () => {
  const tasks = syllabus.domains.flatMap((domain) => domain.tasks);
  assert.deepEqual(Object.keys(objectiveMap).sort(), tasks.map((task) => task.id).sort());
  for (const task of tasks) {
    const ids = task.objectives.map((objective) => objective.id);
    assert.equal(objectiveMap[task.id].length, points(task.id), `points of task ${task.id}`);
    for (const id of objectiveMap[task.id]) assert.ok(ids.includes(id), `${id} is in task ${task.id}`);
    for (const id of ids) assert.ok(objectiveMap[task.id].includes(id), `${id} has an AWS point`);
  }
});

test('the monitor uses the map when AWS lists more points than the site has objectives', () => {
  assert.deepEqual(idsOfTask({ syllabus, objectiveMap }, '1.4', objectiveMap['1.4'].length), objectiveMap['1.4']);
});
