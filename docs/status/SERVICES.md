# SERVICES

Status: complete. `site/data/services.json`. Facts checked on 2026-12-26 against exam guide version 1.3.

| Entries | Have | Minimum |
|---|---|---|
| In the exam guide's service list | 111 | 111 |
| Legacy or unlisted | 9 | 4 |

The first objective of each entry is the one that the spec gives for the service. A script compared all 111.

## Facts not verified

None. No item is marked `needs-review`.

## Services with a changed name or status

Every name in the list was compared with its AWS page and with the AWS lists of services in maintenance, sunset and shutdown.

| Service in the exam guide | State on 2026-12-26 |
|---|---|
| Amazon AppStream 2.0 | New name: Amazon WorkSpaces Applications |
| Amazon Connect | New name: Amazon Connect Customer. "Amazon Connect" is now the name of a family of products |
| Amazon Quick | Grew out of Amazon QuickSight. AWS pages now write "AWS Quick" |
| AWS Application Migration Service | New name: AWS Transform MGN. Agentless replication ends on 15 December 2027 |
| Amazon SageMaker AI | Renamed from Amazon SageMaker in December 2024. Several features are closed to new customers, for example Ground Truth, Clarify and Model Monitor |
| AWS Security Hub | Now two parts: Security Hub (all findings) and Security Hub CSPM (checks against standards) |
| Amazon Kinesis | Kinesis Data Firehose is now Amazon Data Firehose |
| AWS Application Discovery Service, AWS Migration Hub | Closed to new customers. Both retire on 31 March 2027. AWS recommends AWS Transform |
| Amazon WorkSpaces Secure Browser | Closed to new customers since 29 October 2026 |
| Amazon WorkSpaces | WorkSpaces Pools ends on 31 December 2027, the PCoIP protocol on 31 October 2027 |
| Amazon Q | Q Business is closed to new customers. The Q Developer IDE plugins end on 30 April 2027. The chat in the console is now "AWS assistant" |
| Amazon S3 Glacier | The storage classes are current. The older service with vaults takes no new customers |
| AWS Cost and Usage Reports | AWS recommends CUR 2.0 in AWS Data Exports |
| AWS Support | Developer, Business and Enterprise On-Ramp end on 1 January 2027 |
| AWS Directory Service | Simple AD is closed to new customers |
| AWS Storage Gateway | FSx File Gateway is closed to new customers |
| AWS CloudTrail | CloudTrail Lake is closed to new customers |
| AWS DMS | Fleet Advisor was shut down on 20 May 2026. The DMS guide still mentions it |
| AWS Systems Manager | Change Manager, Incident Manager and Application Manager are closed to new customers |
| AWS Service Catalog | AppRegistry is closed to new customers |
| Amazon Comprehend | Topic modeling, event detection and prompt safety classification are closed to new customers |

Smaller features on the AWS lists that the entries do not mention, because this exam does not need them: AWS Glue Ray jobs, Amazon SNS message data protection, Amazon Rekognition streaming events and batch image moderation, myApplications in the console, S3 Select, S3 Object Lambda, Amazon Cognito Sync, Amazon RDS Custom for Oracle.

| Legacy or unlisted | State on 2026-12-26 |
|---|---|
| AWS Snow Family | No new customers. Snowball Edge, Snowblade and Snowmobile are on the shutdown list |
| AWS OpsWorks | Shut down on 1 May 2024 |
| AWS CodeCommit | **Available again.** AWS stepped back from it in July 2024 and returned it to full availability on 24 November 2025 |
| AWS CodeDeploy | Current, and on the exam guide's out-of-scope list |
| AWS CloudShell, AWS Transfer Family | Current, and on the out-of-scope list |
| Elastic Load Balancing, AWS DataSync, AWS Transform | Current, and on neither list |

## Decisions

- The entry keeps the name of the exam guide. The text gives the current name.
- Five extra unlisted services were added, because the spec or the lessons name them: Elastic Load Balancing, AWS DataSync, AWS Transfer Family, AWS CloudShell, AWS Transform.
- For services that new customers cannot use, "Choose it when" starts with "In a question", and "Do not choose it when" gives what AWS recommends today.
- The Snow Family and OpsWorks have no real use any more, so "Choose it when" says "Never for new work".
- No entry was copied from the AIF-C01 site.

## Requests

Both done by AUDIT-SITE on 26 December 2026.

- **AUDIT-SITE:** `tests/extras/browser.mjs`, step "services: search and category", still uses the category `Security` and the number 6 of the AIF-C01 site. Here the category is `Security, Identity, and Compliance`, with 18 services.
- **AUDIT-SITE:** the same file opens `CMP-ai-services`, `LAB-01` and other IDs that REFERENCE will write.

## Next

Nothing. AUDIT-C checks this content. Check Application Discovery Service and Migration Hub again after 31 March 2027.
