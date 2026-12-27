# Status: REVIEW-QUESTIONS

Fresh check of every question on 27 December 2026. It did not use the results of the earlier audits.

## Done

| Check | Result |
|---|---|
| Solved again with the saved answer hidden | 1,164 of 1,164 match: 491 practice, 20 diagnostic, 260 mock, 291 lesson checks, 102 comparison quiz |
| Reference links opened | 476 of 476 different links answered with HTTP 200 |
| Explanations and clues read | All |
| References compared with the correct answer | All, by the topic of the page, and by its text where this was in doubt. 30 questions got a better or an extra reference |
| Facts that change often | Checked on live AWS pages: support plans, Trusted Advisor, AWS Health, root user tasks, Lambda time limit, pricing calculator, Reserved Instance sharing, S3 Glacier, service names and retirements |

No saved answer was wrong. 59 questions were improved:

- **Outdated facts:** retirement date of AWS Migration Hub and AWS Application Discovery Service (31 March 2027), new names for Application Migration Service, Amazon Connect and AppStream 2.0, and a shut-down service that was used as a wrong option.
- **Unclear:** only the public AWS Pricing Calculator is free. The version in the console charges for some bill estimates.
- **Clues to the answer:** two correct options were much longer than the others, and one clue was odd.
- **Thin explanations:** 14 questions.

`lastVerified` is new only for these 59 questions.

## New questions

Objectives 4.3.1 and 4.3.7 had no mock question. M3-Q66 (4.3.1) and M3-Q67 (4.3.7) are new. They replace M3-Q26 and M3-Q38, which are retired because other mock or diagnostic questions test the same point. The mock still has 65 active questions with the split 16 / 19 / 22 / 8.

## Decisions

- The exam guide names stay in stems and options. The new name is in the explanation.
- Only question objects were changed in `lessons/*.json` and `comparisons.json`.
- Some mock questions test the same idea as a practice or lesson question, with another story. This is intended.

## Next

Repeat the check when the exam monitor reports a change, and after 31 March 2027 (Migration Hub and Application Discovery Service).

## Requests

None.

## Facts not verified

- `repost.aws` could not be opened from the work environment. Facts about AWS re:Post and the Knowledge Center come from the AWS blog and What's New pages.
- AWS pages can change after this date.
