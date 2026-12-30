# Status: REVIEW-QUESTIONS

## Final production review, 30 December 2026

| Check | Result |
|---|---|
| Solved again with the saved answer hidden and the options shuffled | 1,504 of 1,504 match: 491 practice, 291 lesson checks, 102 comparison quiz, 20 diagnostic, 80 domain test, 390 mock, 130 pretest |
| New and changed questions solved the same way, by the same reviewer who wrote them | 34 of 34 match |
| Explanations, clues and references | All 340 questions written after the check of 27 December, read in full |
| Facts that change often | Checked on live AWS pages: support plans and prices, Free Tier, Trusted Advisor, AWS Health API, Lambda time limit, S3 Glacier retrieval times, Reserved Instance sharing, root user tasks, data transfer, service retirements |

No saved answer was wrong.

**16 mock questions replaced.** Mocks 1, 3, 4, 5 and 6 had questions that tested the same idea as another mock question. The old ones are retired. The new ones test points of the exam guide that had little or no mock question:

| Retired | New | Topic of the new question |
|---|---|---|
| M1-Q13 | M1-Q66 | Amazon Lex and Amazon Polly |
| M3-Q23 | M3-Q68 | AWS Outposts |
| M3-Q57 | M3-Q69 | Service Quotas |
| M4-Q23 | M4-Q66 | AWS Cost and Usage Reports |
| M5-Q18 | M5-Q66 | Dedicated Instances, Capacity Reservations |
| M5-Q06 | M5-Q67 | AWS CloudHSM |
| M5-Q09 | M5-Q68 | Amazon Detective |
| M5-Q07 | M5-Q69 | IAM credential report |
| M5-Q05 | M5-Q70 | AWS-generated and user-defined tags |
| M6-Q49 | M6-Q66 | Database replication |
| M6-Q45 | M6-Q67 | AWS Resource Access Manager |
| M6-Q47 | M6-Q68 | AWS PrivateLink |
| M6-Q24 | M6-Q69 | Amazon OpenSearch Service |
| M6-Q01 | M6-Q70 | Amazon Neptune |
| M6-Q54 | M6-Q71 | Amazon Q |
| M6-Q36 | M6-Q72 | Partner roles |

Each mock still has 65 active questions, 13 of them with several correct answers, split 16 / 19 / 22 / 8. All 97 objectives have at least one active mock question.

**14 practice questions added** (491 to 505): Q-1.3.2-06, Q-2.2.4-06, Q-2.4.1-06, Q-2.4.3-06, Q-3.2.3-06, Q-3.4.3-06, Q-3.5.4-06, Q-3.5.4-07, Q-3.7.1-06, Q-4.1.4-07, Q-4.3.2-06, Q-4.3.3-08, Q-4.3.4-06, Q-4.3.9-06.

**4 explanations improved:** M1-Q17, M4-Q17 and M4-Q51 now name the words of the exam guide. P2-Q14 says that AWS Audit Manager no longer accepts new customers.

Not verified: `repost.aws` and `calculator.aws` cannot be opened from the work environment.

## Check of 27 December 2026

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

## Facts not verified on 27 December

- `repost.aws` could not be opened from the work environment. Facts about AWS re:Post and the Knowledge Center come from the AWS blog and What's New pages.
- AWS pages can change after this date.
