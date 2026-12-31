# FINAL-PASS: issues from the final check of 30 December 2026

Two reviews check the whole site: all code and the live deployment, and every page and exam. This package fixes what they find.

## Issues

| # | Problem | Fix | Also in the AIF-C01 hub? |
|---|---|---|---|
| 1 | At about 7.5 to 10 study hours a week, the plan promises a mixed quiz of 30 questions, but the Quiz page opened with 10 | The Quiz page now offers 30 too. A test checks that every number in the plan exists on the Quiz page | Probably: both hubs use the same code. Not checked there |
| 2 | The limit of 20 new flashcards a day counts each session, not each day, so Today offers 20 more after each session | The new cards of the day are saved, so the limit counts all sessions of a day together. Approved by the site owner on 2026-12-30: saved progress is now version 8. Older progress and backups are upgraded when they are read, and nothing else in them changes | Yes, in the code of its live site on 2026-12-30 |
| 3 | On Progress, "I passed one" did not move a calculated exam date. The result of an official AWS test did | The tick, and removing it, now calculates the date again. A browser test checks it | Yes, in the code of its live site on 2026-12-30 |
| 4 | The menu link of the open page did nothing, for example Quiz on the result of a quiz | It starts the page again. An unfinished quiz or diagnostic keeps its place and answers | Yes, in the code of its live site on 2026-12-30 |
| 5 | With text of 175% or more on a phone, Compare scrolled sideways, and at 200% the search box had the wrong shape. Labs had the same problem from 150%. With wide letters also Today, Learn, Progress and Final 48 hours | Badges and numbers go below the text when there is no room, and the bar at the top keeps its height. A repeat test found more: the grade buttons of a flashcard, the bar of a running mock, the mock report and the open menu, and some long words at 320 pixels. The browser tests now check every state they stop at, at 320 and 380 pixels and 150%, 175% and 200% text (`tests/large-text.mjs`) | Yes, in the code of its live site on 2026-12-30 |
| 6 | Today said "See what is missing" when all checks for "Ready to book" had passed | It then says "See the checks" | Yes, in the code of its live site on 2026-12-30 |
| 7 | Today took the exam guide version from the monitor. After a new AWS guide it would say that the site already follows it | It shows the version in `syllabus.json`. Updates still warns about the newer guide | Found there first |
| 8 | "Copy progress for Claude" wrote mock dates in UTC, so a mock between 00:00 and 05:30 in India had the day before | It uses the local day | Found there first |

Issues 1 to 3: PR 38. Issues 4 to 6: PR 39. The rest of issue 5: PR 40. Issues 7 and 8, reported by the AIF-C01 project on 2026-12-31: the PR after it.

## Requests

None for this repo. The AIF-C01 hub needs the same check for issues 1 to 6.
