# CONFIDENCE: improvements for learner confidence

Asked by Ramanand on 30 December 2026. Five improvements, one pull request each or together where they share files.

## Done

- **On track:** a level between "Learning" and "Ready to book" on Progress and Today. The strict check did not change. Rules: `checkTrack()` in `site/js/core/readiness.js`.
- **Confidence report** and **score of new questions apart from repeats:** `site/js/core/insight.js`, shown on Progress, in quiz results, and in "Copy progress for Claude". The saved progress format did not change.
- **Before and now, mini-mock, and pace in mocks:** three ideas from the AIF-C01 site, approved by Ramanand on 30 December 2026. The pace adds one optional field, `seconds`, to a mock attempt. The saved progress is now version 5. Migration 4 changes nothing, because old attempts stay valid without the field.
- **Domain tests:** four tests with 20 new questions each, in `site/data/domain-tests/`, on their own page. Today suggests a test when the lessons of a domain are complete. Progress shows the first try. All 80 questions were solved again with the answers hidden: 0 differences.
- **Fuller study plan:** comparisons, optional labs and domain tests come right after the last lesson they need. Every week has a mixed quiz (10% of the time). Finished work disappears. The target at 3 hours a week moved from 241 to 294 days after the start, because this work was not counted before.

## Decisions

- A mini-mock is a mock attempt with the ID `mini`. It has 20 questions, so the readiness rules (65 questions) ignore it. Its answers count as practice.
- Time runs only while the question is on the screen. The list of questions and a locked phone do not count for a question, but the exam clock goes on.
- The score of a domain test is calculated from the saved answers (`domainTestScore()` in `insight.js`), so the saved format did not change. An unfinished test is in `sessions.domain1` to `sessions.domain4`.
- Percentages of Sure, Unsure and Guess use first answers only. "Sure, but wrong" uses all answers, and a topic leaves the list when a retest fixes the mistake.
- Mock exams do not ask how sure you are, as in the real exam, so they are not in the confidence report.

## Next

Mocks 5 and 6. The plan already treats every mock after number 4 as a reserve: it appears only when 3 good mocks in a row are still missing.
