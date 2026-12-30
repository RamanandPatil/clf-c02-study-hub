# CONFIDENCE: improvements for learner confidence

Asked by Ramanand on 30 December 2026. Five improvements, one pull request each or together where they share files.

## Done

- **On track:** a level between "Learning" and "Ready to book" on Progress and Today. The strict check did not change. Rules: `checkTrack()` in `site/js/core/readiness.js`.
- **Confidence report** and **score of new questions apart from repeats:** `site/js/core/insight.js`, shown on Progress, in quiz results, and in "Copy progress for Claude". The saved progress format did not change.

## Decisions

- Percentages of Sure, Unsure and Guess use first answers only. "Sure, but wrong" uses all answers, and a topic leaves the list when a retest fixes the mistake.
- Mock exams do not ask how sure you are, as in the real exam, so they are not in the confidence report.

## Next

Mocks 5 and 6, domain tests, and the fuller study plan.
