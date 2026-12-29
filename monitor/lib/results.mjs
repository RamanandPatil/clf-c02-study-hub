// The monitor saves its results on their own branch, so `main` can be protected.
// This file joins the results with the files on `main`. Pure functions on { path: text }.
//
// `main` wins as soon as it knows a change: its changelog has the entry. That is the moment
// when check-updates has updated the site, so its flags and its map are the right ones.

export const FILES = {
  status: 'site/data/monitor-status.json', changelog: 'site/data/changelog.json', flags: 'site/data/review-flags.json', map: 'monitor/objective-map.json',
};
const SYLLABUS = 'site/data/syllabus.json';
const SNAPSHOT = /^monitor\/snapshots\/[a-z\d-]+\.txt$/;

/** Only these files come from the results branch. Nothing on it can replace code or lessons. */
export const isResult = (path) => Object.values(FILES).includes(path) || SNAPSHOT.test(path);

const text = (value) => `${JSON.stringify(value, null, 2)}\n`;
const time = (status) => Date.parse(status.lastRun ?? '') || 0;

/**
 * @param main  the files of `main`, with syllabus.json
 * @param saved the files of the results branch, or {} when there is none yet
 * @returns the result files as they must be now
 */
export function joinResults(main, saved) {
  const joined = Object.fromEntries(Object.entries(main).filter(([path]) => isResult(path)));
  if (!Object.keys(saved).length) return joined;
  const missing = Object.values(FILES).filter((path) => saved[path] === undefined);
  if (missing.length) throw new Error(`The saved results are not complete: ${missing.join(', ')}`);
  const [ours, theirs] = [main, saved].map((files) => Object.fromEntries(Object.entries(FILES).map(([key, path]) => [key, JSON.parse(files[path])])));

  if (time(theirs.status) > time(ours.status)) {
    joined[FILES.status] = saved[FILES.status];
    for (const path of Object.keys(saved).filter((entry) => SNAPSHOT.test(entry))) joined[path] = saved[path];
  }

  const known = new Map(ours.changelog.entries.map((entry) => [entry.id, entry]));
  const news = theirs.changelog.entries.filter((entry) => !known.has(entry.id));
  if (!news.length) return joined;

  // An objective that `main` does not have (any more) would make the site invalid.
  const objectives = new Set(JSON.parse(main[SYLLABUS]).domains.flatMap((domain) => domain.tasks).flatMap((task) => task.objectives).map((objective) => objective.id));
  const ids = new Set(news.map((entry) => entry.id));
  const usable = (entry) => ({ ...entry, objectiveIds: entry.objectiveIds.filter((id) => objectives.has(id)) });
  joined[FILES.changelog] = text({
    ...ours.changelog, entries: [...news.map(usable), ...ours.changelog.entries].sort((a, b) => b.date.localeCompare(a.date)),
  });
  joined[FILES.flags] = text({
    ...ours.flags, flags: [...ours.flags.flags, ...theirs.flags.flags.filter((flag) => ids.has(flag.changeId) && objectives.has(flag.objectiveId))],
  });
  // The saved map knows the new page order, so it counts. A null in it may already be repaired on `main`,
  // but an ID that the new change is about is no repair: AWS changed or removed that point.
  const touched = new Set(news.flatMap((entry) => entry.objectiveIds));
  const map = { ...ours.map };
  for (const [taskId, theirIds] of Object.entries(theirs.map)) {
    const ourIds = ours.map[taskId] ?? [];
    const samePage = ourIds.length === theirIds.length && theirIds.every((id, index) => id === null || id === ourIds[index]);
    map[taskId] = samePage ? theirIds.map((id, index) => id ?? (touched.has(ourIds[index]) ? null : ourIds[index])) : theirIds;
  }
  joined[FILES.map] = text(map);
  return joined;
}
