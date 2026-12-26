# CONTENT-D1

Status: content complete. The merge waits for the request below. Tasks 1.1 to 1.4, 15 objectives. Facts checked on 2026-12-26 against exam guide version 1.3.

| Task | Lessons | Cards | Questions | Complete |
|---|---|---|---|---|
| 1.1 | 3/3 | 13/12 | 15/15 | yes |
| 1.2 | 3/3 | 15/12 | 15/15 | yes |
| 1.3 | 3/3 | 16/12 | 15/15 | yes |
| 1.4 | 6/6 | 24/24 | 30/30 | yes |
| Total | 15/15 | 68/60 | 75/75 | yes |

## Checks

- All 75 practice questions and 45 lesson check questions were solved again with shuffled options and hidden answers: 0 mismatches. The same author wrote and solved them, so an `audit` by another thread is still useful.
- One content error was found in the review and fixed: planning cloud spend belongs to the Governance perspective of AWS CAF, not to Business.
- `npm run validate`: 0 errors. `npm run smoke`: 87 checks, 0 problems.
- All source links answered with HTTP 200.

## Facts marked needs-review

None.

## Decisions

- Objective 1.1.1 is unchanged. It is the quality sample.
- Names in the exam guide are taught first, with the current name next to them.
- Elastic Load Balancing and AWS Transform are not on the in-scope list, so they are flagged `legacy-or-unlisted`.
- The correct option is always stored first. The site shuffles the options.

## AWS changes that matter here

| Service | State on 2026-12-26 |
|---|---|
| AWS Application Discovery Service, AWS Migration Hub | Closed to new customers. They retire on 31 March 2027. AWS recommends AWS Transform. Both are still in the exam guide |
| AWS Application Migration Service | New name: AWS Transform MGN |
| AWS Snow Family | Shut down, and not on the exam list |
| Well-Architected Framework pages | AWS moved them, so some older links do not work |

## Requests

- `tests/extras/extras.test.mjs`, line 37, not owned by this package: the test expects lesson 1.1.1 as the best search result for "economies of scale". Lesson 1.4.6 now has exactly this title and comes first, which is correct. Please change `'1.1.1'` to `'1.4.6'`. Until then `npm test` shows 237 of 238 passed.

## Next

Check the two retiring services again after 31 March 2027.
