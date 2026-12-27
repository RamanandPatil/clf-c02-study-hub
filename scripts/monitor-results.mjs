// Moves the results of the exam monitor between this folder and the branch `monitor-results`.
//
//   node scripts/monitor-results.mjs load    take the saved results into this folder
//   node scripts/monitor-results.mjs save    save the results of this folder on the branch
//
// The monitor and Deploy run it. Run `load` yourself before you update the site after an exam
// change (check-updates), so that the new changelog entry, flags and map are in your folder.

import { execFileSync } from 'node:child_process';
import { appendFileSync, globSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { FILES, isResult, joinResults } from '../monitor/lib/results.mjs';

const BRANCH = 'monitor-results';
const git = (args, options = {}) => execFileSync('git', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'inherit'], ...options }).trimEnd();

/** The commit of the branch on GitHub, or null when there is no branch yet. Any other problem throws. */
function fetchSaved() {
  if (!git(['ls-remote', '--heads', 'origin', `refs/heads/${BRANCH}`])) return null;
  git(['fetch', '--quiet', '--depth=1', 'origin', `refs/heads/${BRANCH}`]);
  return git(['rev-parse', 'FETCH_HEAD']);
}
const resultFiles = () => [...new Set([...Object.values(FILES), ...globSync('monitor/snapshots/*.txt').map((path) => path.replaceAll('\\', '/'))])].filter(isResult);

function load() {
  const commit = fetchSaved();
  if (!commit) { console.log('No saved results yet. The files of this folder stay as they are.'); return; }
  // Only normal files, by name. A link or an unknown path on the branch is never followed.
  const saved = Object.fromEntries(git(['ls-tree', '-r', '-z', commit]).split('\0').filter(Boolean).map((line) => line.match(/^(\d+) (\w+) (\w+)\t(.*)$/s))
    .filter((match) => match && match[1] === '100644' && isResult(match[4])).map(([, , , blob, path]) => [path, execFileSync('git', ['cat-file', 'blob', blob], { encoding: 'utf8' })]));
  const main = Object.fromEntries([...resultFiles(), 'site/data/syllabus.json'].map((path) => [path, readFileSync(path, 'utf8')]));
  let changed = 0;
  for (const [path, text] of Object.entries(joinResults(main, saved))) {
    if (main[path] === text) continue;
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
    changed += 1;
  }
  console.log(`Saved results of ${JSON.parse(readFileSync(FILES.status, 'utf8')).lastRun}: ${changed} files updated in this folder.`);
}

function save() {
  const parent = fetchSaved();
  const folder = mkdtempSync(join(tmpdir(), 'monitor-'));
  try {
    // An index of its own: the branch holds only the results, and your staged files are not touched.
    const env = { ...process.env, GIT_INDEX_FILE: join(folder, 'index') };
    git(['add', '--force', '--', ...resultFiles()], { env });
    const tree = git(['write-tree'], { env });
    if (parent && git(['rev-parse', `${parent}^{tree}`]) === tree) { console.log('Nothing to save.'); return; }
    const commit = git(['commit-tree', tree, ...(parent ? ['-p', parent] : []), '-m', `Exam monitor: the check of ${new Date().toISOString().slice(0, 10)}`], { env });
    git(['push', 'origin', `${commit}:refs/heads/${BRANCH}`]);
    console.log(`Results saved on the branch ${BRANCH}.`);
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, 'saved=true\n');
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

const action = { load, save }[process.argv[2]];
if (!action || process.argv.length > 3) { console.error('Use: node scripts/monitor-results.mjs load, or save'); process.exit(2); }
action();
