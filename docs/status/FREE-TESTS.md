# FREE-TESTS: official AWS tests in the plan, and our own free versions

Asked for by Ramanand on 2026-12-30.

## Done

- 130 new questions: `site/data/pretests/pretest-1.json` (P1-Q01 to P1-Q65) and `pretest-2.json` (P2-Q01 to P2-Q65). Domain split 16/19/22/8 in each.
- Every question was solved again (9 later rewrites were checked one by one) with the answers hidden and the options shuffled: 0 mismatches. The check was done by the same author, so it is not an independent review.
- All source links open.
- Compared with all other 1,274 questions, also mocks 5 and 6 and the domain tests: near-duplicates rewritten. The validator now checks this too.
- Site: free tests on the Mock exam page (`#/mock/pretest-1`, `#/mock/pretest-2`), "Official AWS tests" on Progress (`#/progress/official`), the tests in the plan, and the results in "Copy progress for Claude". Logic: `site/js/core/official.js`.
- Saved progress is version 6: `officialTests` and `noSubscription`. Migration 5 changes nothing in old data.
- The default target moved from 294 to 305 days at 3 hours a week, because the question set and the pretest were not in the plan before.

## Decisions

- The free tests do not count as an "outside practice exam" and do not count as mocks for the readiness check.
- Results are shown as a percentage and per domain. No scaled score is given.
- Disclaimer, settled on 2026-12-30 (no personal name): "This is not an official AWS test. It was built by the site owner with the help of AI, and it reflects our own opinion of what the exam covers. The real test can be different, and a good score here does not guarantee a pass."
