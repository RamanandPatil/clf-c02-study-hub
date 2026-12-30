# FREE-TESTS: official AWS tests in the plan, and our own free versions

Asked for by Ramanand on 2026-12-30.

## Done

- 130 new questions: `site/data/pretests/pretest-1.json` (P1-Q01 to P1-Q65) and `pretest-2.json` (P2-Q01 to P2-Q65). Domain split 16/19/22/8 in each.
- Every question was solved again (9 later rewrites were checked one by one) with the answers hidden and the options shuffled: 0 mismatches. The check was done by the same author, so it is not an independent review.
- All source links open.
- Compared with the 1,144 questions on `main` (commit e6e5738) and in the domain tests of PR 28: near-duplicates rewritten.

## Next

- Wait for the domain tests, the fuller study plan, and mocks 5 and 6 on `main`.
- Compare the 130 questions with those new questions.
- Add the folder `pretests/` to the loader, the ID patterns, the validator and the content counts.
- Site: the three official AWS tests in the plan and on Progress, the free versions next to the two paid tests, the warning and the disclaimer. Saved progress goes to version 6.

## Decisions

- The free tests do not count as an "outside practice exam" and do not count as mocks for the readiness check.
- Results are shown as a percentage and per domain. No scaled score is given.
- Disclaimer, settled on 2026-12-30 (no personal name): "This is not an official AWS test. It was built by the site owner with the help of AI, and it reflects our own opinion of what the exam covers. The real test can be different, and a good score here does not guarantee a pass."
