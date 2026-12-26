# CONTENT-D3A

Status: complete. Tasks 3.1, 3.2 and 3.3: ways to operate, global infrastructure, compute. 13 objectives. Facts checked on 2026-12-26 against exam guide version 1.3.

| Task | Lessons | Cards | Questions | Complete |
|---|---|---|---|---|
| 3.1 | 3/3 | 14/12 | 15/15 | yes |
| 3.2 | 4/4 | 20/16 | 20/20 | yes |
| 3.3 | 6/6 | 29/24 | 30/30 | yes |
| Total | 13/13 | 63/52 | 65/65 | yes |

Question mix: 20 recall, 32 scenario, 13 comparison. 52 multiple choice, 13 multiple response.

## Checks

- All 65 practice questions and 39 lesson check questions were solved again with shuffled options and hidden answers: 0 mismatches. The same author wrote and solved them, so the audit by another thread is still needed.
- After that, weak wrong options in 9 questions were replaced. The correct answers did not change. These edits were read again with the answers visible, not solved blind.

## Facts marked needs-review

None.

## Decisions

- Elastic Load Balancing, AWS CloudShell and AWS Local Zones are not on the in-scope list. The first two are flagged `legacy-or-unlisted`, and the lesson on Regions says it about Local Zones. The exam guide does ask for the purpose of load balancers.
- The exact numbers of Regions, zones and edge locations are not taught, because they change often.
- The correct option is always stored first. The site shuffles the options.

## AWS changes that make older study material wrong

| Topic | State on 2026-12-26 | Source |
|---|---|---|
| AWS Lambda time limit | One run of a function can take up to 30 minutes. Older material says 15. Lambda Managed Instances allow 90 minutes for some calls | [Quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html) |
| AWS Lambda types | Event Functions (the original type), Web Functions and MicroVMs. The lessons teach the original type | [Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html) |
| AWS Outposts servers | No longer sold. New orders for first-generation racks end on 31 December 2026. Second-generation racks continue | [Outposts servers](https://docs.aws.amazon.com/outposts/latest/server-userguide/what-is-outposts.html), [racks](https://aws.amazon.com/outposts/rack/) |
| AWS Elastic Beanstalk | Has a new Cluster mode on Amazon EKS, next to the Standard mode on EC2 | [Beanstalk](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html) |
| AWS App Runner, AWS Proton | App Runner is closed to new customers. Proton is shut down. Not taught | [Maintenance list](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html) |

## Requests

None.

## Next

Nothing. AUDIT-B checks this content.
