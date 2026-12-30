# MATCH-AIF: same features as the AIF-C01 Study Hub

Last updated: 2026-12-30

The site owner wants both study hubs to be identical in features, behavior and look. Only the content differs. This package did everything under "Requests" in `docs/status/MATCH-CLF.md` of the AIF-C01 repo. Nothing was changed in that repo.

## Done

| Part | Result |
|---|---|
| Rule for "Ready to book" | 85% in each domain over the last 3 mocks together. Before: in each of the 3 mocks |
| Review time in the plan | 40%: 30% daily and 10% mixed quiz. Before: 20% and 10%. The calculated target at 3 hours a week is now 355 days after the start, before 305 |
| Import | Can combine two devices, or replace |
| Damaged progress | Locked, so nothing overwrites it. It can be downloaded or repaired |
| Backup checks | Stricter: a wrong file changes nothing |
| Running mock with a damaged place | Repaired. Before, the page did not open |
| Plan dates | At most 5 years from today |
| Button names | The same as the visible text, for voice control |
| Today | Finished steps survive midnight |
| Content security policy | Only files of this site |
| Notice when the browser cannot save | On every page |
| Link check | Monthly, on day 1 at 10:17 India time. Opens an issue only for dead pages |
| Validate workflow | Runs the browser tests too |

Also matched, because the interface must be the same: AWS references with readable names on lessons, tasks, notes, cards, clues and the glossary (`site/js/core/references.js`, it replaces `sources.js`), search for the plural of short words such as VPCs, an offline copy that is written only when it is complete.

## Saved progress

Version 7. Older progress and backups are upgraded when they are read:

- A calculated target moves later, because reviews get more time.
- An exam date that the learner chose never moves. Hours that the site calculated for it grow, up to 80. Hours that the learner typed stay.
- Answers, reviews, scores, notes and storage names do not change.

## What stays different, and why

| This hub | AIF-C01 hub | Reason |
|---|---|---|
| Storage names start with `clfc02` | `aifc01` | Both sites share one browser storage |
| Version 7 of saved progress | Version 8 | Each hub has its own history of upgrades |
| References of a term: the page of the service, or a page about the term itself | Every page of the glossary entry | Some entries here cite a page about another service, see Requests |
| Monitor also reads issue comments of all owners, members, collaborators and bots | Only the owner and its own bot | Not visible on the site |

## Requests

Content files are not part of this package. These glossary terms need a better source:

| Term | Source now | Problem |
|---|---|---|
| AWS Direct Connect | Amazon Connect guide | Wrong service |
| Amazon Q Business | Amazon Q Developer guide | Other product |
| Tape Gateway | S3 File Gateway guide | Other gateway type |
| Amazon EC2 Auto Scaling | EC2 concepts | Too general |
| Trace (AWS X-Ray) | CodeBuild and CodePipeline guides | Not about X-Ray |
| Landing zone | CloudWatch, CloudTrail and Config guides | Not about landing zones |
| AWS Cost and Usage Report | Cost allocation tags | Not about the report |

## Not verified

- A real phone.
- A real dead link issue. The link check itself found no dead link on 2026-12-30: 700 of 702 links work, and the other 2 (calculator.aws, pearsonvue.com) could not be reached from the test computer.
