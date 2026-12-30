# MATCH-AIF: same features as the AIF-C01 Study Hub

Last updated: 2026-12-30

The site owner wants both study hubs to be identical in features, behavior and look. Only the content differs. This package did everything under "Requests" in `docs/status/MATCH-CLF.md` of the AIF-C01 repo. Nothing was changed in that repo.

## Done

| Part | Result |
|---|---|
| Rule for "Ready to book" | 85% in each domain over the last 3 mocks together. Before: in each of the 3 mocks |
| Review time in the plan | 40%: 30% daily and 10% mixed quiz. Before: 20% and 10%. The calculated target at 3 hours a week is now 355 days after the start, before 305 |
| Import | Can combine two devices, or replace |
| Damaged progress | Locked, so nothing overwrites it. It can be downloaded or repaired |
| Backup checks | Stricter: a wrong file changes nothing |
| Running mock with a damaged place | Repaired. Before, the page did not open |
| Plan dates | At most 5 years from today |
| Button names | The same as the visible text, for voice control |
| Today | Finished steps survive midnight |
| Content security policy | Only files of this site |
| Notice when the browser cannot save | On every page |
| Link check | Monthly, on day 1 at 10:17 India time. Opens an issue only for dead pages |
| Validate workflow | Runs the browser tests too |

Also matched, because the interface must be the same: AWS references with readable names on lessons, tasks, notes, cards, clues and the glossary (`site/js/core/references.js`, it replaces `sources.js`), search for the plural of short words such as VPCs, an offline copy that is written only when it is complete.

## Saved progress

Version 7. Older progress and backups are upgraded when they are read:

- A calculated target moves later, because reviews get more time.
- An exam date that the learner chose never moves. Hours that the site calculated for it grow, up to 80. Hours that the learner typed stay.
- Answers, reviews, scores, notes and storage names do not change.

## What stays different, and why

| This hub | AIF-C01 hub | Reason |
|---|---|---|
| Storage names start with `clfc02` | `aifc01` | Both sites share one browser storage |
| Version 8 of saved progress (7 until FINAL-PASS) | Version 8 | Each hub has its own history of upgrades |
| Results of the exam monitor on the branch `monitor-results` | On `main` | The rule on `main` here refuses direct commits |
| The plan asks for a practice exam from another source when the learner does not buy the AWS subscription, or fails the AWS practice exam | It does not | See the list below |

## Second check: 30 December 2026, for the final production review

Compared with `main` of the AIF-C01 repo at `9f56508`, after its PRs 42 and 43.

| Check | Result |
|---|---|
| Site code, styles, tests, scripts and workflows, file by file | Only content, exam names, counts and the points in the table above differ |
| 43 addresses in both hubs, with a new, a halfway and a ready learner, on phone and desktop, light and dark: 516 screens for each hub | Same menus, page order, headings, labels, buttons, messages and styles. No console error |
| Backup, combine, offline use, mocks, domain tests, free pretests | Same code and same browser tests. They pass here |

Fixed in this check:

- The plan ended without the outside practice exam that "Ready to book" needs, for a learner who does not buy the AWS subscription or who fails the AWS practice exam. It is now a step, and a calculated target moves with it.
- The monitor trusts only issues and comments of the owner and of `github-actions[bot]`.
- The monitor accepts a short service name, such as Amazon ECS, when AWS writes the long name with the short one in brackets.
- `README.md`: the calculated target date, the domain tests, the free pretests and new counts. `CLAUDE.md`: the ID example `T1-Q01`.

## For the AIF-C01 hub

Not changed there. Better or fixed here:

1. **Plan:** without the AWS subscription, or after a failed AWS practice exam, the plan ends but "Ready to book" still asks for an outside exam. No step says so. See `outsideSteps()` in `site/js/pages/plan.js` and `saveWithPlan()` in `site/js/pages/progress.js`.
2. **References of a term in a lesson:** solved in both hubs, see "Links of terms" below.
3. **`README.md`:** the test of Safari and Firefox (`tests/site/engines.mjs`) is missing from the list of tests.

## Links of terms, 30 December 2026

The site owner wants useful AWS links kept and shown. Both hubs use the same rule for a term in a lesson: the page of the service, then a page about the term itself, then the main page of the glossary entry. AIF-C01: its PR 44.

- Before, this hub hid the last kind: 259 of 627 terms in the lessons had a link. Now 525 have one. The other 102 have no glossary entry with exactly that meaning. The references of the whole lesson are at its end, as before.
- No link was removed. For 49 glossary terms a better page is now first, for example Volume Gateway (before: S3 File Gateway) and Transactional email (before: Amazon Connect). Each of these pages was opened.
- "Amazon S3" in a lesson now finds the service. Before, the short name was not recognized.

## Requests

None open. Seven glossary terms cited a wrong or weak AWS page: AWS Direct Connect, Amazon Q Business, Tape Gateway, Amazon EC2 Auto Scaling, Trace (AWS X-Ray), Landing zone, AWS Cost and Usage Report. They were corrected on 2026-12-30, and each new page was opened and compared with the text of the term. A test keeps these links on the right product.

## Not verified

- A real phone.
- A real dead link issue. The link check itself found no dead link on 2026-12-30: 700 of 702 links work, and the other 2 (calculator.aws, pearsonvue.com) could not be reached from the test computer.
