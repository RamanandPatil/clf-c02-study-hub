# MONITOR

Status: merged and live on 26 December 2026. First run on GitHub: 27 December 2026, started by hand. All 12 pages were read, the 12 snapshots were saved, no issue opened, and Deploy passed.

## Change on 27 December 2026: results on their own branch

The rule `protect-main` refused the commit of the monitor (tested with a run on GitHub: "Cannot update this protected ref"). An AWS change would have opened an issue, but the site would never have shown it.

- The monitor now saves its files on the branch `monitor-results` and never writes to `main`. `scripts/monitor-results.mjs` loads and saves them.
- Deploy adds them to the site before its tests. Only the status, the changelog, the flags, the map and the snapshots are taken, never code or lessons.
- For a change that is not in the changelog on `main` yet, the results branch counts. As soon as `main` has the entry, the flags and the map on `main` count. While a newer change waits, the saved map counts, but a `null` that was already repaired on `main` stays repaired.
- **check-updates starts with `node scripts/monitor-results.mjs load`.** Commit the loaded files together with the update. The text of each alert issue says this too.
- The copy of these files on `main` is therefore older than the live site. Read the Updates page, or run `load`, to see the last run.

## Done

- Schedule: `13 4 * * 1,3,5`, which is 09:43 India time on Monday, Wednesday and Friday. The copy still had the time of the AIF monitor.
- Alarm for a new exam code: `CLF-C03` and later, also `CLF-C10` and up. `CLF-C02` raises none.
- Domain pages must contain both "Knowledge of" and "Skills in" to count as real.
- "Technologies and concepts" is a source. It was added by FOUNDATION and is now tested.
- The run report says what was read: weightings, tasks, points and in-scope services.
- The run report names every difference between AWS and the site. The first run opens no issue, so an earlier change would otherwise stay unseen.
- The run report names every AWS point without an objective ID.
- New sample pages in our own words, in `tests/monitor/pages.mjs` and `tests/monitor/sample-points.mjs`.
- `monitor/objective-map.json` compared point by point with the 4 live domain pages and the `K` and `S` codes in the spec: no mistakes.

## Found in the review before the merge, and fixed

- Deploy runs the tests, and some tests read the real map. After a change by AWS, the monitor saves a new map, those tests would fail, and the site would never show the change. The tests now use their own copy, `tests/monitor/sample-map.json`, and the test of the real map accepts a change that waits for `check-updates`.
- The run report did not name a task that is missing on AWS. Now it does.

## Tested

- A full copy of the repo after simulated runs: the first run, and a run with a new version, a point added and one removed, a task added and one removed, and a service replaced. Tests, validation and browser check pass after both.

- All 12 source URLs opened from the cloud session. The dry run on the live pages read 4 weightings, 19 tasks with 135 points, and 111 in-scope services, and changed no file.
- Copies of the live pages with one edit each: new version, 3rd point of task 1.4 (gives 1.4.1), CLF-C03, weighting, exam format, new service, new topic. Each got the right level.
- The Updates page with a simulated change and a failed page: 380 px and desktop, light and dark, no console errors.
- The first run started by the schedule passed on Monday, 28 December 2026. GitHub started it at 18:28 India time, not 09:43. A late start is not a fault.
- Not tested: a real issue, because AWS has changed nothing yet.

## The map does not always repair itself

`monitor/objective-map.json` gives each AWS point its objective ID, in page order. When AWS adds a point to a task where several points share an objective, the map gets `null` for it. Adding the objective to the syllabus is not enough. During `check-updates`, put the right ID in the place of `null`. The run report says which task and point.

## Decisions

- Any new line about this exam on the "coming soon" page is High, also when it names only CLF-C02. AWS announces new versions there.
- The starting snapshots are not in the pull request. The first run on GitHub saves them, as the spec says.

## Requests

None open. The note about the map is in `CLAUDE.md` since 26 December 2026, as Ramanand agreed.

## Facts not verified

None.
