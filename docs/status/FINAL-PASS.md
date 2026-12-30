# FINAL-PASS: issues from the final check of 30 December 2026

Two reviews check the whole site: all code and the live deployment, and every page and exam. This package fixes what they find.

## Issues

| # | Problem | Fix | Also in the AIF-C01 hub? |
|---|---|---|---|
| 1 | At about 7.5 to 10 study hours a week, the plan promises a mixed quiz of 30 questions, but the Quiz page opened with 10 | The Quiz page now offers 30 too. A test checks that every number in the plan exists on the Quiz page | Probably: both hubs use the same code. Not checked there |
| 2 | The limit of 20 new flashcards a day counts each session, not each day, so Today offers 20 more after each session | The new cards of the day are saved, so the limit counts all sessions of a day together. Approved by the site owner on 2026-12-30: saved progress is now version 8. Older progress and backups are upgraded when they are read, and nothing else in them changes | Probably. Not checked there |
| 3 | On Progress, "I passed one" did not move a calculated exam date. The result of an official AWS test did | The tick, and removing it, now calculates the date again. A browser test checks it | Probably. Not checked there |

## Requests

None for this repo. The AIF-C01 hub needs the same check for issues 1 to 3.
