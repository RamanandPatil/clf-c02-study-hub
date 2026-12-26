import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { idsOfTask } from '../../monitor/lib/compare.mjs';
import { realFiles } from '../helpers.mjs';
import { objectiveMap as sampleMap, syllabus } from './pages.mjs';
import { samplePoints } from './sample-points.mjs';

const realMap = JSON.parse(readFileSync(new URL('../../monitor/objective-map.json', import.meta.url), 'utf8'));
const flagged = realFiles()['review-flags.json'].flags.map((flag) => flag.objectiveId);
const tasks = syllabus.domains.flatMap((domain) => domain.tasks);

// Deploy runs the tests. So this test must also pass right after the monitor saved a change
// of AWS, or the warning about that change would never reach the site. Then a new point has
// null until check-updates fills it, and an objective without a point has a Verify flag.
test('every AWS point has an objective of its own task, and every objective has an AWS point', () => {
  for (const task of tasks) {
    const ids = task.objectives.map((objective) => objective.id);
    for (const id of realMap[task.id]) assert.ok(id === null || ids.includes(id), `${id} is in task ${task.id}`);
    for (const { id, retired } of task.objectives) assert.ok(retired || realMap[task.id].includes(id) || flagged.includes(id), `${id} has an AWS point`);
  }
  for (const id of Object.keys(realMap).filter((key) => !tasks.some((task) => task.id === key))) {
    assert.ok(realMap[id].every((entry) => entry === null), `task ${id} is not in the syllabus`);
  }
});

test('the sample map has one objective for each point of the sample pages', () => {
  for (const task of tasks) {
    assert.equal(sampleMap[task.id].length, samplePoints[task.id].knowledge.length + samplePoints[task.id].skills.length, `points of task ${task.id}`);
  }
});

test('the monitor uses the map when AWS lists more points than the site has objectives', () => {
  assert.deepEqual(idsOfTask({ syllabus, objectiveMap: sampleMap }, '1.4', sampleMap['1.4'].length), sampleMap['1.4']);
});
