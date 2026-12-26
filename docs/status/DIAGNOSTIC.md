# DIAGNOSTIC

Status: ready for review on 26 December 2026.

## Done

- `site/data/diagnostic.json`: 20 of 20 questions, `"complete": true`. By domain 5 / 6 / 7 / 2.
- 20 different objectives in 17 of the 19 tasks. This is the maximum: D3 has 8 tasks for 7 questions, and D4 has 3 tasks for 2. Tasks 3.1 and 4.2 have no question.
- 8 easy, 12 medium. 6 recall, 10 scenario, 4 comparison. 16 multiple choice, 4 multiple response.
- Every question was solved again from a list without the answers: 0 mismatches. The writer did this, so it is not an independent check. AUDIT-C does that one.
- `tests/diagnostic/`: checks the number of objectives and tasks, and the difficulty.
- `tests/engine/browser.mjs` passes now. It was waiting for this file.

## Objectives

| Questions | Objectives |
|---|---|
| DG-01 to DG-05 | 1.2.3, 1.1.3, 1.3.1, 1.3.2, 1.4.3 |
| DG-06 to DG-11 | 2.1.5, 2.2.1, 2.2.5, 2.3.1, 2.3.3, 2.4.1 |
| DG-12 to DG-18 | 3.2.2, 3.3.3, 3.4.3, 3.5.4, 3.6.2, 3.7.1, 3.8.1 |
| DG-19, DG-20 | 4.1.1, 4.3.3 |

## Decisions

- D4 has only 2 questions, so they are on purchasing options and support plans.
- DG-20 uses the plans that stay after 1 January 2027. The clue names the older plans once.
- DG-01 is on 1.2.3 and DG-02 on 1.1.3, because the browser test needs a wrong answer in task 1.1, and it answers question 2 wrong.

## Facts not verified

None. All facts were read on the linked AWS pages on 26 December 2026.

## Next

Nothing. MOCKS-A and MOCKS-B: read these 20 scenarios first, so that you do not repeat one.

## Requests

None.
