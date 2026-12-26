# CONTENT-D4

Status: complete. Tasks 4.1, 4.2 and 4.3: billing, pricing and support. 19 objectives. Facts checked on 2026-12-26 against exam guide version 1.3.

| Task | Lessons | Cards | Questions | Complete |
|---|---|---|---|---|
| 4.1 | 5/5 | 24/20 | 28/25 | yes |
| 4.2 | 5/5 | 21/20 | 26/25 | yes |
| 4.3 | 9/9 | 38/36 | 47/45 | yes |
| Total | 19/19 | 83/76 | 101/95 | yes |

Question mix: 35 recall, 45 scenario, 21 comparison. 82 multiple choice, 19 multiple response.

## Checks

- All 101 practice questions and 57 lesson check questions were solved again with shuffled options and hidden answers: 0 mismatches. The same author wrote and solved them, so the audit by another thread is still needed.
- After that, the wording of a few options in Q-4.3.4-04, Q-4.3.5-04 and Q-4.3.8-02 was corrected. The correct answers did not change.
- All source links opened with status 200 on 2026-12-26.

## Facts marked needs-review

None. Facts that could not be confirmed are left out:

- When Free Tier credits expire on the paid account plan. Two AWS pages disagree, so the lesson does not say it.
- Concrete S3, EBS and EFS prices per GB. They differ by Region, so the lessons teach how each service counts.

## Decisions

- Support plans: only the four current plans are taught. Developer, Business and Enterprise On-Ramp appear once in the lesson as history, plus one card and one question that ask for the date or warn about an old book.
- AWS Pricing Calculator and AWS Billing and Cost Management are not on the in-scope service list, but the exam guide names them in Domain 4. They are flagged `in-scope`, like the Pricing Calculator in objective 1.1.1.
- AWS Data Exports, AWS Cost Anomaly Detection, AWS Cost Categories, AWS Billing Conductor, AWS Managed Services, AWS Professional Services, AWS Prescriptive Guidance and AWS re:Post are not on that list. They are flagged `legacy-or-unlisted`. The exam guide still asks for the last three.
- The Knowledge Center is taught by the name in the exam guide, with a note that it is now part of AWS re:Post.
- The correct option is always stored first. The site shuffles the options.

## AWS changes that make older study material wrong

| Topic | State on 2026-12-26 | Source |
|---|---|---|
| Enterprise Support price | Starts at USD 5,000 per month. Older material says 15,000 | [Plans ending](https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html) |
| Free Tier | New customers get USD 100 in credits, up to USD 100 more, and choose a free or a paid account plan. The free plan ends after 6 months or when the credits are used. "12 months free" is old | [Free Tier plans](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier-plans.html) |
| Cost Explorer forecast | Up to 18 months. Older material says 12 | [Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) |
| Cost and Usage Report | AWS calls it legacy and recommends CUR 2.0 in AWS Data Exports. The exam guide keeps the old name | [Data Exports](https://docs.aws.amazon.com/cur/latest/userguide/what-is-data-exports.html) |
| Savings Plans | There are four types now. Database Savings Plans are new | [Plan types](https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html) |
| Discount sharing in Organizations | Can be limited to a group of accounts (prioritized or restricted) | [Sharing](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ri-turn-off.html) |
| Amazon EBS pricing | The new gp3a and io2a volumes are billed for stored data. Most other volumes are billed for the created size | [EBS pricing](https://aws.amazon.com/ebs/pricing/) |
| AWS IQ | Closed | [Shutdown list](https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html) |
| Abuse reports | AWS Abuse Signal API is a new way to send them, next to the form | [Abuse Signal API](https://docs.aws.amazon.com/abuse-signal/latest/userguide/what-is-service.html) |

## Requests

None.

## Next

Nothing. AUDIT-C checks this content.
