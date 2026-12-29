import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { FILES, isResult, joinResults } from '../../monitor/lib/results.mjs';

const script = fileURLToPath(new URL('../../scripts/monitor-results.mjs', import.meta.url));
const SYLLABUS = 'site/data/syllabus.json';
const SNAP = 'monitor/snapshots/domain1.txt';
const entry = (id, objectiveIds = ['1.1.1']) => ({ id, date: id.slice(4, 14), kind: 'exam', objectiveIds });
const flag = (changeId, objectiveId = '1.1.1') => ({ changeId, objectiveId });
const files = ({ lastRun, entries = [], flags = [], map = {}, snapshot = 'old\n' }) => ({
  [SYLLABUS]: JSON.stringify({ domains: [{ tasks: [{ objectives: [{ id: '1.1.1' }, { id: '1.1.2' }] }] }] }),
  [FILES.status]: JSON.stringify({ lastRun }), [FILES.changelog]: JSON.stringify({ entries }),
  [FILES.flags]: JSON.stringify({ flags }), [FILES.map]: JSON.stringify(map), [SNAP]: snapshot,
});
const [MON, WED, FRI] = ['2027-01-04', '2027-01-06', '2027-01-08'];
const A = entry(`CHG-${MON}-01`);
const B = entry(`CHG-${WED}-01`, ['1.1.2', '9.9.9']);
const read = (joined, key) => JSON.parse(joined[FILES[key]]);

test('without a saved run, the files of main stay', () => {
  const main = files({ lastRun: MON });
  const { [SYLLABUS]: _, ...results } = main;
  assert.deepEqual(joinResults(main, {}), results);
});

test('a saved change reaches the site: entry, flag, map and snapshot', () => {
  const joined = joinResults(files({ lastRun: MON, entries: [A] }), files({ lastRun: WED, entries: [B, A], flags: [flag(B.id, '1.1.2'), flag(B.id, '9.9.9')], map: { 1.1: ['1.1.1', null] }, snapshot: 'new\n' }));
  assert.deepEqual(read(joined, 'changelog').entries.map(({ id, objectiveIds }) => [id, objectiveIds]), [[B.id, ['1.1.2']], [A.id, ['1.1.1']]]);
  assert.deepEqual(read(joined, 'flags').flags, [flag(B.id, '1.1.2')], 'an objective that main does not have is left out');
  assert.deepEqual(read(joined, 'map'), { 1.1: ['1.1.1', null] });
  assert.equal(joined[SNAP], 'new\n');
  assert.equal(read(joined, 'status').lastRun, WED);
});

test('after check-updates, a removed flag and a repaired map on main stay', () => {
  const joined = joinResults(files({ lastRun: MON, entries: [A], map: { 1.1: ['1.1.1', '1.1.2'] } }), files({ lastRun: FRI, entries: [A], flags: [flag(A.id)], map: { 1.1: ['1.1.1', null] }, snapshot: 'new\n' }));
  assert.deepEqual(read(joined, 'flags').flags, []);
  assert.deepEqual(read(joined, 'map'), { 1.1: ['1.1.1', '1.1.2'] });
  assert.equal(joined[SNAP], 'new\n', 'the newest snapshot, or the same change would be reported again');
});

test('a new change of the page wins over the old map on main, but a repair on main stays', () => {
  const map = (ours, theirs, news) => read(joinResults(files({ lastRun: MON, entries: [A], map: { 1.1: ours } }), files({ lastRun: WED, entries: [entry(B.id, news), A], map: { 1.1: theirs } })), 'map')['1.1'];
  assert.deepEqual(map(['1.1.1', '1.1.2'], ['1.1.2', '1.1.1'], []), ['1.1.2', '1.1.1'], 'AWS changed the order');
  assert.deepEqual(map(['1.1.1', '1.1.2'], ['1.1.1', null], ['1.1.2']), ['1.1.1', null], 'AWS replaced a point');
  assert.deepEqual(map(['1.1.1', '1.1.2'], ['1.1.1', null], ['1.1.1']), ['1.1.1', '1.1.2'], 'the null was repaired on main');
  assert.deepEqual(map(['1.1.1', '1.1.2'], ['1.1.1', null, '1.1.2'], []), ['1.1.1', null, '1.1.2'], 'AWS added a point');
});

test('older saved results do not replace a newer run on main', () => {
  const joined = joinResults(files({ lastRun: FRI, snapshot: 'newest\n' }), files({ lastRun: MON }));
  assert.equal(joined[SNAP], 'newest\n');
  assert.equal(read(joined, 'status').lastRun, FRI);
});

test('incomplete results stop with an error', () => assert.throws(() => joinResults(files({ lastRun: MON }), { [SNAP]: 'x' }), /not complete/));

test('only result files are taken', () => {
  for (const path of ['site/js/core/app.js', 'site/index.html', 'site/data/lessons/1.1.json', 'monitor/snapshots/../lib/run.mjs', 'monitor/sources.json']) assert.equal(isResult(path), false, path);
  assert.equal(isResult(SNAP), true);
});

test('save and load with a real repository: main is never touched', (t) => {
  const root = mkdtempSync(join(tmpdir(), 'results-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const env = { ...process.env, GITHUB_OUTPUT: '', GIT_CONFIG_GLOBAL: '/dev/null' };
  for (const role of ['AUTHOR', 'COMMITTER']) Object.assign(env, { [`GIT_${role}_NAME`]: 'Test', [`GIT_${role}_EMAIL`]: 'test@example.com' });
  const run = (cwd, command, ...args) => execFileSync(command, args, { cwd, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const write = (folder, content) => { for (const [path, text] of Object.entries(content)) { mkdirSync(join(folder, path, '..'), { recursive: true }); writeFileSync(join(folder, path), text); } };
  const work = join(root, 'work');
  mkdirSync(work);
  run(root, 'git', 'init', '-q', '--bare', 'origin.git');
  run(work, 'git', 'init', '-q', '-b', 'main');
  write(work, files({ lastRun: MON, entries: [A] }));
  run(work, 'git', 'add', '.');
  run(work, 'git', 'commit', '-qm', 'start');
  run(work, 'git', 'remote', 'add', 'origin', join(root, 'origin.git'));
  run(work, 'git', 'push', '-q', 'origin', 'main');
  const start = run(work, 'git', 'rev-parse', 'main');
  const other = join(root, 'other');
  cpSync(work, other, { recursive: true });

  assert.match(run(work, process.execPath, script, 'load'), /No saved results/);
  write(work, files({ lastRun: WED, entries: [B, A], snapshot: 'first\n' }));
  assert.match(run(work, process.execPath, script, 'save'), /Results saved/);
  assert.match(run(work, process.execPath, script, 'save'), /Nothing to save/);
  write(work, files({ lastRun: FRI, entries: [B, A], snapshot: 'second\n' }));
  run(work, process.execPath, script, 'save');
  assert.equal(run(join(root, 'origin.git'), 'git', 'rev-parse', 'main'), start);
  assert.equal(run(join(root, 'origin.git'), 'git', 'rev-list', '--count', 'monitor-results'), '2');
  assert.deepEqual(run(join(root, 'origin.git'), 'git', 'ls-tree', '-r', '--name-only', 'monitor-results').split('\n').sort(), [...Object.values(FILES), SNAP].sort());
  assert.equal(run(work, 'git', 'diff', '--cached', '--name-only'), '');

  assert.match(run(other, process.execPath, script, 'load'), /4 files updated|5 files updated/);
  assert.equal(readFileSync(join(other, SNAP), 'utf8'), 'second\n');
  assert.equal(JSON.parse(readFileSync(join(other, FILES.changelog), 'utf8')).entries.length, 2);
});
