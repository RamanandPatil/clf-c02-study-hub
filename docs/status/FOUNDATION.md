# FOUNDATION

Status: done on 26 December 2026. Pushed to `main` directly, as Ramanand asked.

## Done

- Site code, scripts, monitor, tests and workflows copied from `RamanandPatil/aif-c01-study-hub`, commit `6d58504d0398f36d31e4ac056436ec76864fdd3f`. No content was copied.
- Exam name, sub-path, storage names, page titles, copied prompts and file names changed.
- `syllabus.json`: 4 domains, 19 tasks, 97 objectives, 111 services, 34 confused sets. `monitor/objective-map.json`: 135 AWS points.
- Empty starting versions of all other data files.
- Sample objective 1.1.1: lesson, 3 check questions, 4 cards, 5 questions. All facts were read on the linked AWS pages.
- New examples in `CONTENT_SCHEMA.md`. A test checks that they are valid.

## Problems found in the copied code, and fixed

| Problem | Fix |
|---|---|
| The readiness check always expected 5 domains, so "Ready to book" was impossible | It takes the domains from the syllabus |
| Task 4.3 has 9 objectives, so the mastery map was wider than a phone | The bubbles wrap to a second row |
| The monitor did not find the exam format, because this guide has it under "Exam Content" | That heading is read too |
| Several AWS points can belong to one objective, and only the last text was kept | All texts are kept |
| Each file from the saved copy doubled the wait before the next connection check. With more data files, "No connection" could stay for up to 60 seconds after the connection was back | Only a new try makes the wait longer |
| The default study plan was made for 69 lessons | 241 days at 3 hours a week. A test checks it against the plan |

## Decisions

- The page "Technologies and concepts" is a monitor source. It replaces the fifth domain page, so there are still 12 sources.
- A new exam code means `CLF-C03` or later for the alarm in the monitor.
- Tests use the examples of `CONTENT_SCHEMA.md` where content is not written yet.

## Words from the AIF-C01 site that stay, and why

- `docs/SPEC.md`, `docs/WORK_PLAN.md`: they explain where the code comes from. The text is unchanged.
- `README.md`, `CLAUDE.md`, this file, `scripts/smoke.mjs`, `tests/site/storage.test.mjs`: they name the other site because both share one browser storage.

## AWS service changes that break older study material

Read on AWS pages on 26 December 2026. Check again before you write about one of them.

| Topic | What is true now | Source |
|---|---|---|
| Support plans | The plans are Basic, Business Support+, Enterprise Support and Unified Operations. Developer, Business and Enterprise On-Ramp end on 1 January 2027 (they stay only in AWS GovCloud) | [AWS Support](https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.md) |
| Free Tier | New accounts get up to 200 USD in credits. The free account plan ends after 6 months or when the credits are used | [Free Tier](https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/free-tier.html) |
| AWS Migration Hub, Application Discovery Service | In scope, but closed to new customers. Both retire on 31 March 2027. AWS recommends AWS Transform | [Migration Hub](https://docs.aws.amazon.com/migrationhub/latest/ug/migrationhub-availability-change.md) |
| AWS Snow Family | Snowball Edge, Snowblade and Snowmobile are listed as fully shut down, and are not in the exam list. Older courses teach them a lot | [Shutdown list](https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html) |
| Amazon AppStream 2.0 | Now named Amazon WorkSpaces Applications. The exam guide uses the old name | [Product guide](https://docs.aws.amazon.com/appstream2/latest/developerguide/what-is-appstream.html) |
| Amazon WorkSpaces Secure Browser | In scope, but in maintenance: closed to new customers | [Maintenance list](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html) |
| AWS Security Hub | The checks and findings service that courses call Security Hub is now AWS Security Hub CSPM | [Security Hub](https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html) |
| Amazon Q | In scope. Amazon Q Business is closed to new customers, and the Q Developer IDE plugins end on 30 April 2027 | [Q Business](https://docs.aws.amazon.com/amazonq/latest/qbusiness-ug/what-is.html) |
| Amazon S3 Glacier | The S3 Glacier storage classes are current. The older service with vaults takes no new customers | [Glacier](https://docs.aws.amazon.com/amazonglacier/latest/dev/introduction.html) |
| Cost and Usage Reports | Still in scope. AWS now calls them "legacy" and offers AWS Data Exports | [CUR](https://docs.aws.amazon.com/cur/latest/userguide/what-is-cur.html) |
| Application Migration Service | An AWS list calls it "AWS Transform MGN". Check the current name | [Sunset list](https://docs.aws.amazon.com/general/latest/gr/sunset_services.html) |

## Not finished: tests that need content

`npm test`, `validate`, `status` and `smoke` pass. So does `tests/exam/browser.mjs`. These longer browser tests still have steps that fail, because they open content that is not written yet:

| Test | Steps that fail now | Content they need |
|---|---|---|
| `tests/engine/browser.mjs` | 4: diagnostic (2), plan opened from the diagnostic, retest of a mistake made in the diagnostic | `diagnostic.json` |
| `tests/extras/browser.mjs` | 7: labs, cheat sheets, compare, glossary, memory, services, search | SERVICES, REFERENCE |
| `tests/site/browser.mjs` | 4: quiz, flashcard, memory, mock exam | CONTENT, REFERENCE, MOCKS |
| `tests/site/flows.mjs` | 2: content update, running mock on Today | CONTENT, MOCKS |

AUDIT-SITE must make all of them pass. Update the content IDs in them when the content exists.

## For MONITOR

- The first run on GitHub saves the starting snapshots. A dry run read all 12 pages without a problem.
- When AWS adds a point to a task that has more points than objectives, the map gets `null` for it. After you add the objective to the syllabus, also put its ID in `monitor/objective-map.json` by hand.
