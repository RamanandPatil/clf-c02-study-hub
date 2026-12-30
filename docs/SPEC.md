# CLF-C02 STUDY HUB: SPECIFICATION

The full requirement for a study website for the **AWS Certified Cloud Practitioner (CLF-C02)** exam, built as a static site on GitHub Pages.

- In this file, "I" and "me" mean the owner of the repo, who is also the learner.
- Once this file is in the repo as `docs/SPEC.md`, the repo copy is the one that counts.
- Who builds what is in `docs/WORK_PLAN.md`.
- The site has the same pages, features and rules as my AIF-C01 Study Hub. Only the exam is different.

# APPROACH

| Option | Good | Bad |
|---|---|---|
| **A. Copy the AIF-C01 site code into a new repo and replace all content (proposed)** | Every feature exists and is tested. The AIF site is not touched | A later fix in shared code must be made in both repos |
| B. One repo and one site for both exams | A fix is made once | Needs a rebuild of a site I am using to study |
| C. Build everything again | A clean start | Repeats finished work |

**Source of the copy:** `https://github.com/RamanandPatil/aif-c01-study-hub` (public), commit `6d58504d0398f36d31e4ac056436ec76864fdd3f`, or a newer `main` if I say so.

**Not in this project:** a login, a backend, a shared site for both exams, and any change to the AIF-C01 repo.

**It has failed if** it teaches an outdated plan, service or name as current, copies an AIF question, or damages the progress saved by the AIF site.

# EXAM FACTS (AWS exam guide v1.3, published 29 October 2026)

Checked on the official AWS pages on 26 December 2026.

- 65 questions in 90 minutes: 50 scored and 15 unscored. The unscored ones are not identified.
- Scaled score from 100 to 1,000. The pass mark is 700.
- Only the overall score has to pass. There is no minimum per domain.
- No penalty for guessing, and a blank counts as wrong.
- Question types: multiple choice (1 correct of 4) and multiple response (2 or more correct of 5 or more).
- Foundational level, for people with up to 6 months of AWS exposure. Coding, designing architecture, troubleshooting, implementation, and load and performance testing are out of scope as job tasks.
- The exam costs 100 USD.
- The Italian and German versions retire after 31 December 2026. Other languages are not affected.
- AWS publishes guide changes about one month before they appear in the exam.
- On 26 December 2026 the AWS "coming soon" page did not mention a new version of this exam.

| Domain | Weight | Scored questions (approx.) | In a 65-question mock | In the diagnostic |
|---|---|---|---|---|
| D1 Cloud Concepts | 24% | 12 | 16 | 5 |
| D2 Security and Compliance | 30% | 15 | 19 | 6 |
| D3 Cloud Technology and Services | 34% | 17 | 22 | 7 |
| D4 Billing, Pricing, and Support | 12% | 6 | 8 | 2 |

# ACCURACY RULES

1. The official AWS pages (listed in the EXAM UPDATE MONITOR section) beat your own memory. If you can browse, open the revisions page first. If the version is newer than 1.3, tell me what changed and update the syllabus before building.
2. AWS services change often. Check features, names, limits and prices in AWS documentation before you write them. If you cannot check something, mark it `needs-review` in the data, and the site must show a visible "Verify" badge on it. Never guess silently.
3. Never invent a service, feature, limit, price or link.
4. Much older study material is out of date. Teach from the in-scope list below. If a service is not on it (for example AWS CodeDeploy, AWS CloudShell, AWS Transfer Family, the AWS Snow Family), label it **Legacy or unlisted** and give it one line. The official list is not exhaustive, so do not claim such a service can never appear.
5. Every question must be original. Never claim a question is from the real exam, and never use exam dumps.
6. Write all lessons and notes in your own words. Link to AWS pages instead of copying them.
7. If I challenge an answer, re-check it honestly. Fix the site if it was wrong. Hold your position, with reasons, if it was right.

## AWS changes that make older study material wrong

Found on AWS pages on 26 December 2026. Check each one again before you write about it. Teach the current name first, and give the older name because the exam guide or the exam may still use it.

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

Before you write about any service, look for it in the AWS lists of services in [maintenance](https://docs.aws.amazon.com/general/latest/gr/maintenance_services.html), [sunset](https://docs.aws.amazon.com/general/latest/gr/sunset_services.html) and [shutdown](https://docs.aws.amazon.com/general/latest/gr/full_shutdown_services.html).

**Do not carry over from the AIF site:** GuardDuty, Security Hub, WAF and Cognito are out of scope there, but in scope here. Personalize and Data Exchange are the opposite.

# SYLLABUS

There are 97 objectives in 19 tasks. The IDs are for tracking only and are not official AWS numbers. Cover every line. Teach every term, not only the headline.

**How the IDs fit the AWS guide.** The guide lists "Knowledge of" and "Skills in" points that often overlap, so one objective here can cover several points. The code after each line shows which: `K2` is the 2nd "Knowledge of" point of that task, and `S1` the 1st "Skills in" point. Every AWS point belongs to exactly one objective. Terms after "also" are my additions from the in-scope list.

## D1 Cloud Concepts (24%)

**Task 1.1 Benefits of the AWS Cloud**
- 1.1.1 Value proposition of the AWS Cloud: what cloud computing is, pay as you go, the advantages over running your own data centre `K1`
- 1.1.2 Benefits of the global infrastructure: speed of deployment, global reach `S1`
- 1.1.3 High availability, elasticity and agility (also teach scalability and fault tolerance, and how they differ) `S2`

**Task 1.2 Design principles**
- 1.2.1 AWS Well-Architected Framework: what it is for, general design principles, the Well-Architected Tool `K1`
- 1.2.2 The six pillars: operational excellence, security, reliability, performance efficiency, cost optimization, sustainability `S1`
- 1.2.3 Telling the pillars apart in a scenario `S2`

**Task 1.3 Migration**
- 1.3.1 AWS Cloud Adoption Framework (AWS CAF): its perspectives and its benefits (reduced business risk, better ESG performance, more revenue, more operational efficiency) `S1`
- 1.3.2 Cloud adoption and migration strategies: rehost, replatform, refactor and the other "R" strategies, database replication `K1 S2`
- 1.3.3 Resources for the migration journey: Migration Evaluator, Application Discovery Service, Migration Hub, Application Migration Service `K2`

**Task 1.4 Cloud economics**
- 1.4.1 Aspects of cloud economics: fixed costs compared with variable costs `K1 S1`
- 1.4.2 Costs of on-premises environments, and the savings of moving `K2 S2`
- 1.4.3 Licensing strategies: Bring Your Own License (BYOL) and included licenses `S3`
- 1.4.4 Rightsizing `S4`
- 1.4.5 Benefits of automation `S5`
- 1.4.6 Economies of scale `S6`

## D2 Security and Compliance (30%)

**Task 2.1 Shared responsibility model**
- 2.1.1 The model and its components: security "of" the cloud and "in" the cloud `K1 S1`
- 2.1.2 What the customer is responsible for `S2`
- 2.1.3 What AWS is responsible for `S3`
- 2.1.4 What both share: patch management, configuration management, awareness and training `S4`
- 2.1.5 How responsibility shifts with the service: EC2, RDS, Lambda `S5`

**Task 2.2 Security, governance and compliance**
- 2.2.1 Compliance and governance concepts, and where to find compliance information: AWS Artifact `K1 S1`
- 2.2.2 Compliance needs by geographic location and industry `S2`
- 2.2.3 Benefits of cloud security, and how customers secure resources: Inspector, Security Hub, GuardDuty, Shield `K2 S3`
- 2.2.4 Encryption in transit and at rest, and the services for keys and certificates `S4`
- 2.2.5 Services for governance and compliance: CloudWatch (monitoring), CloudTrail and Config (auditing), access reports `S5`
- 2.2.6 Where to capture and find security logs `K3`
- 2.2.7 Compliance requirements that differ between AWS services `S6`

**Task 2.3 Access management**
- 2.3.1 IAM users, groups, roles, custom and managed policies, and least privilege `K1 K3 S3`
- 2.3.2 Why and how to protect the root user `K2 S5`
- 2.3.3 Tasks that only the root user can do `S4`
- 2.3.4 Access keys, password policies and credential storage: Secrets Manager, Systems Manager `S1`
- 2.3.5 Authentication methods: MFA, IAM Identity Center, cross-account IAM roles `S2`
- 2.3.6 IAM Identity Center and the types of identity management, including federated `K4 S6`

**Task 2.4 Security components and resources**
- 2.4.1 Security features and services: WAF, Firewall Manager, Shield, GuardDuty `K1 S1`
- 2.4.2 Third-party security products in AWS Marketplace `S2`
- 2.4.3 Where to find security information: Knowledge Center, Security Center, Security Blog `K2 S3`
- 2.4.4 Services that find security issues: Trusted Advisor `S4`

## D3 Cloud Technology and Services (34%)

**Task 3.1 Deploying and operating**
- 3.1.1 Ways to access AWS: console, CLI, SDKs, APIs, infrastructure as code `K2 S1`
- 3.1.2 Ways to provision and operate: one-time operations or repeatable processes `K1 S2`
- 3.1.3 Deployment models: cloud, hybrid, on-premises `K3 S3`

**Task 3.2 Global infrastructure**
- 3.2.1 Regions, Availability Zones and edge locations, and how they relate `K1 S1`
- 3.2.2 High availability with multiple Availability Zones, which share no single point of failure `K2 S2 S3`
- 3.2.3 When to use multiple Regions: disaster recovery, business continuity, low latency, data sovereignty `K3 S4`
- 3.2.4 Benefits of edge locations `K4`

**Task 3.3 Compute**
- 3.3.1 EC2 instance types: general purpose, compute, memory and storage optimized, accelerated computing `S1`
- 3.3.2 Containers: ECS, EKS, ECR `S2`
- 3.3.3 Serverless compute: Lambda, Fargate `S3`
- 3.3.4 Auto scaling and elasticity `S4`
- 3.3.5 Purposes of load balancers `S5`
- 3.3.6 Choosing between the compute services: EC2, Lightsail, Elastic Beanstalk, Batch, Outposts, containers, serverless `K1`

**Task 3.4 Databases**
- 3.4.1 A database on EC2 or a managed AWS database `K1 S1`
- 3.4.2 Relational databases: RDS, Aurora `S2`
- 3.4.3 NoSQL databases: DynamoDB (also DocumentDB and Neptune) `S3`
- 3.4.4 Memory-based databases: ElastiCache `S4`
- 3.4.5 Database migration: AWS DMS, AWS SCT `K2 S5`

**Task 3.5 Networking**
- 3.5.1 Parts of a VPC: subnets, gateways, route tables `S1`
- 3.5.2 Security in a VPC: network ACLs, security groups, Inspector `S2`
- 3.5.3 Purpose of Route 53 `S3`
- 3.5.4 Connecting to AWS: VPN, Direct Connect (also Transit Gateway and PrivateLink) `S4`
- 3.5.5 Other network services: CloudFront, Global Accelerator, API Gateway, and when to choose each `K1`

**Task 3.6 Storage**
- 3.6.1 Types of storage, and uses of object storage `K1 S1`
- 3.6.2 Differences between the S3 storage classes `S2`
- 3.6.3 Block storage: EBS, instance store `S3`
- 3.6.4 File storage: EFS, FSx `S4`
- 3.6.5 Cached file systems: Storage Gateway `S5`
- 3.6.6 Lifecycle policies `S6`
- 3.6.7 AWS Backup (also Elastic Disaster Recovery) `S7`

**Task 3.7 AI/ML and analytics**
- 3.7.1 Ready-made AI services and their tasks: Lex, Comprehend, Polly, Rekognition, Textract, Transcribe, Translate `S1`
- 3.7.2 The AWS AI/ML range: when to use SageMaker AI, Amazon Q or a ready-made service `K1`
- 3.7.3 Services that query, search and show data: Athena, Redshift, OpenSearch Service, Quick `S2`
- 3.7.4 Services that collect and process data: Kinesis, Glue, EMR `K2`

**Task 3.8 Other service categories**
- 3.8.1 Messages, alerts and notifications: EventBridge, SNS, SQS (also Step Functions) `K1 S1`
- 3.8.2 Business applications: Connect, SES `K2 S2`
- 3.8.3 Customer enablement: choosing the right business support assistance `K3 S3`
- 3.8.4 Developer tools: CodeBuild, CodePipeline, X-Ray `K4 S4`
- 3.8.5 End-user computing: AppStream 2.0, WorkSpaces, WorkSpaces Secure Browser `K5 S5`
- 3.8.6 Frontend web and mobile: Amplify `K6 S6`
- 3.8.7 IoT: IoT Core `K7 S7`

## D4 Billing, Pricing, and Support (12%)

**Task 4.1 Pricing models**
- 4.1.1 Compute purchasing options: On-Demand, Reserved and Spot Instances, Savings Plans, Dedicated Hosts, Dedicated Instances, Capacity Reservations `K1 S1`
- 4.1.2 Reserved Instance flexibility `S2`
- 4.1.3 Reserved Instances in AWS Organizations `S3`
- 4.1.4 Data transfer costs: incoming, outgoing, between Regions, inside a Region `S4`
- 4.1.5 Pricing of storage options and tiers `K2 S5`

**Task 4.2 Billing, budgets and cost management**
- 4.2.1 AWS Budgets and Cost Explorer `S1`
- 4.2.2 Pricing information and AWS Pricing Calculator `K2 S2`
- 4.2.3 AWS Organizations: consolidated billing and allocation of costs `K3 S3`
- 4.2.4 Cost allocation tags and billing reports: AWS Cost and Usage Report `K4 S4`
- 4.2.5 Billing support and information `K1`

**Task 4.3 Technical resources and support**
- 4.3.1 Official documentation, whitepapers and blogs `K1 S1`
- 4.3.2 Technical resources: Prescriptive Guidance, Knowledge Center, re:Post `S2`
- 4.3.3 Support plans and options, and the AWS Support Center `K2 K4 S3`
- 4.3.4 Trusted Advisor, AWS Health Dashboard and the AWS Health API `S4`
- 4.3.5 AWS Trust and Safety team: reporting abuse `S5`
- 4.3.6 Role of AWS Partners: Partner Network, independent software vendors, system integrators `K3 S6`
- 4.3.7 Benefits of being an AWS Partner: training and certification, events, volume discounts `S7`
- 4.3.8 What AWS Marketplace offers: cost management, governance, entitlement `S8`
- 4.3.9 Technical help from AWS: Professional Services, solutions architects `S9`

## In-scope AWS services

The official list has 111 entries. I must be able to say what each one does in one line, and when to choose it. The number is the objective that teaches it first. Use the full AWS names in the data.

- **Analytics:** Athena (3.7.3), EMR (3.7.4), Glue (3.7.4), Kinesis (3.7.4), OpenSearch Service (3.7.3), Quick (3.7.3), Redshift (3.7.3)
- **Application integration:** EventBridge (3.8.1), SNS (3.8.1), SQS (3.8.1), Step Functions (3.8.1)
- **Business applications:** Connect (3.8.2), SES (3.8.2)
- **Cloud financial management:** Budgets (4.2.1), Cost and Usage Reports (4.2.4), Cost Explorer (4.2.1), Marketplace (4.3.8)
- **Compute:** Batch (3.3.6), EC2 (3.3.1), Elastic Beanstalk (3.3.6), Lightsail (3.3.6), Outposts (3.1.3)
- **Containers:** ECR (3.3.2), ECS (3.3.2), EKS (3.3.2)
- **Customer enablement:** AWS Support (4.3.3)
- **Database:** Aurora (3.4.2), DocumentDB (3.4.3), DynamoDB (3.4.3), ElastiCache (3.4.4), Neptune (3.4.3), RDS (3.4.2)
- **Developer tools:** AWS CLI (3.1.1), CodeBuild (3.8.4), CodePipeline (3.8.4), X-Ray (3.8.4)
- **End-user computing:** AppStream 2.0 (3.8.5), WorkSpaces (3.8.5), WorkSpaces Secure Browser (3.8.5)
- **Frontend web and mobile:** Amplify (3.8.6)
- **IoT:** IoT Core (3.8.7)
- **Machine learning:** Comprehend (3.7.1), Lex (3.7.1), Polly (3.7.1), Amazon Q (3.7.2), Rekognition (3.7.1), SageMaker AI (3.7.2), Textract (3.7.1), Transcribe (3.7.1), Translate (3.7.1)
- **Management and governance:** Auto Scaling (3.3.4), CloudFormation (3.1.2), CloudTrail (2.2.5), CloudWatch (2.2.5), Compute Optimizer (1.4.4), Config (2.2.5), Control Tower (2.2.5), Health Dashboard (4.3.4), License Manager (1.4.3), Management Console (3.1.1), Organizations (4.2.3), Service Catalog (3.1.2), Service Quotas (3.1.2), Systems Manager (2.3.4), Trusted Advisor (4.3.4), Well-Architected Tool (1.2.1)
- **Migration and transfer:** Application Discovery Service (1.3.3), Application Migration Service (1.3.3), DMS (3.4.5), Migration Evaluator (1.3.3), Migration Hub (1.3.3), SCT (3.4.5)
- **Networking and content delivery:** API Gateway (3.5.5), CloudFront (3.5.5), Direct Connect (3.5.4), Global Accelerator (3.5.5), PrivateLink (3.5.4), Route 53 (3.5.3), Transit Gateway (3.5.4), VPC (3.5.1), AWS VPN (3.5.4), Site-to-Site VPN (3.5.4), Client VPN (3.5.4)
- **Security, identity and compliance:** Artifact (2.2.1), Certificate Manager (ACM) (2.2.4), CloudHSM (2.2.4), Cognito (2.3.6), Detective (2.4.1), Directory Service (2.3.6), Firewall Manager (2.4.1), GuardDuty (2.4.1), IAM (2.3.1), IAM Identity Center (2.3.6), Inspector (2.2.3), KMS (2.2.4), Macie (2.4.1), Resource Access Manager (RAM) (2.2.5), Secrets Manager (2.3.4), Security Hub (2.2.3), Shield (2.4.1), WAF (2.4.1)
- **Serverless:** Fargate (3.3.3), Lambda (3.3.3)
- **Storage:** Backup (3.6.7), EBS (3.6.3), EFS (3.6.4), Elastic Disaster Recovery (3.6.7), FSx (3.6.4), S3 (3.6.1), S3 Glacier (3.6.2), Storage Gateway (3.6.5)

AWS also lists technologies and concepts that can appear. Most are in the objectives above. Teach the rest in the objective they fit: AWS SDKs, AWS Compliance, AWS solutions architects.

## Commonly confused sets

Drill these often:

- Region / Availability Zone / edge location
- High availability / fault tolerance / elasticity / scalability / agility
- The six Well-Architected pillars
- The migration strategies ("R" strategies)
- Fixed cost / variable cost, and capital expense / operating expense
- Customer / AWS / shared responsibility
- Cloud / hybrid / on-premises deployment
- IAM user / group / role / policy
- Root user / IAM user / IAM Identity Center user
- IAM Identity Center / Cognito / Directory Service
- Security group / network ACL
- GuardDuty / Inspector / Macie / Detective / Security Hub
- WAF / Shield / Firewall Manager
- CloudTrail / CloudWatch / Config
- Artifact / Trusted Advisor / Health Dashboard / Well-Architected Tool
- KMS / CloudHSM / Certificate Manager / Secrets Manager
- Organizations / Control Tower / Resource Access Manager / Service Catalog
- EC2 / Lambda / Fargate / ECS / EKS
- Elastic Beanstalk / CloudFormation / Lightsail
- Object / block / file storage: S3, EBS, instance store, EFS, FSx
- The S3 storage classes
- Storage Gateway / Backup / Elastic Disaster Recovery
- RDS / Aurora / DynamoDB / ElastiCache / DocumentDB / Neptune / Redshift
- DMS / SCT / Application Migration Service
- Site-to-Site VPN / Client VPN / Direct Connect / Transit Gateway / PrivateLink
- CloudFront / Global Accelerator / Route 53
- SQS / SNS / EventBridge / Step Functions
- Athena / Glue / EMR / Kinesis / Quick
- Comprehend / Lex / Polly / Rekognition / Textract / Transcribe / Translate
- On-Demand / Reserved Instances / Savings Plans / Spot
- Dedicated Host / Dedicated Instance / Capacity Reservation
- Budgets / Cost Explorer / Pricing Calculator / Cost and Usage Report
- Basic / Business Support+ / Enterprise Support / Unified Operations
- Knowledge Center / re:Post / Prescriptive Guidance / Professional Services

# WEBSITE REQUIREMENTS

## Technology

- A static site only: HTML, CSS and plain JavaScript modules. No framework, no backend, no database, no login, no paid service.
- Content lives in JSON files, separate from the code, so content updates never touch the app code.
- Node.js is used only for scripts: validation, tests and the exam monitor. Avoid third-party packages unless there is a strong reason.
- The site runs under a sub-path (`/<repo-name>/`). Use relative URLs and hash routing (`#/learn/1.1.1`), so refreshing a page never gives a 404.
- Load content one task at a time, not all at once.
- Never put API keys, tokens or personal data in the repo or the site. A GitHub Pages site is public.
- **Both study sites share one browser storage**, because both run on `ramanandpatil.github.io`. This site must use its own names everywhere: `clfc02.progress` for saved progress and `clfc02-` for the offline cache. It must never read, change or delete a name that starts with `aifc01`.
- Add a footer: "Independent study project. Not affiliated with or endorsed by AWS." Do not use AWS logos.

## Repo structure

```
/
├── README.md                     setup, how to use, how to update
├── CLAUDE.md                     short rules every thread loads automatically
├── package.json                  all commands: serve, test, validate, status, monitor
├── docs/
│   ├── SPEC.md                   this file
│   ├── WORK_PLAN.md              the work packages
│   ├── CONTENT_SCHEMA.md         exact data format, with one full example of each
│   └── status/<PACKAGE>.md       one progress file per work package
├── site/                         ONLY this folder is published
│   ├── index.html
│   ├── manifest.webmanifest   sw.js   icons/
│   ├── css/base.css              shared look (colours, type, buttons, cards)
│   ├── css/pages/<page>.css      one file per page
│   ├── js/core/                  router, data loader, progress store, UI helpers
│   ├── js/pages/<page>.js        one file per page
│   └── data/
│       ├── syllabus.json         domains, tasks, 97 objectives
│       ├── lessons/<task>.json       e.g. 1.1.json
│       ├── flashcards/<task>.json
│       ├── questions/<task>.json     practice questions only
│       ├── mocks/mock-1.json ... mock-6.json
│       ├── pretests/pretest-1.json, pretest-2.json
│       ├── domain-tests/domain-1.json ... domain-4.json
│       ├── diagnostic.json
│       ├── services.json  comparisons.json  glossary.json
│       ├── cheatsheets.json  mnemonics.json  labs.json  beyond.json
│       ├── changelog.json        exam and content changes, newest first
│       ├── review-flags.json     objectives affected by an exam change
│       └── monitor-status.json   written by the monitor
├── monitor/
│   ├── sources.json              pages to watch
│   ├── objective-map.json        AWS point -> objective ID
│   └── snapshots/                last known text of each page
├── scripts/
│   ├── check-exam-updates.mjs
│   ├── validate-content.mjs
│   └── status.mjs                prints content counts against the minimum
├── tests/<area>/
└── .github/workflows/
    ├── deploy.yml
    ├── validate.yml
    ├── exam-monitor.yml
    └── link-check.yml            opens every outside link, monthly and by hand
```

## Built for parallel work

Several threads work on this repo at the same time, so the structure must prevent merge conflicts. The copied code already works this way. Keep it:

- One task, one file. Content files are found by name (`lessons/1.1.json`), so no shared list has to be edited when content is added.
- Every page is already registered in the router and menu. Content threads never touch page files.
- Pages load only when opened. A page with no content yet shows "Coming soon" and never breaks the site.
- Each lesson file has `"complete": true` or `false` for its task. Minimum amounts are enforced only when it is `true`.
- Fixed ID patterns: lesson `L-1.1.1`, lesson check `C-1.1.1-01`, card `F-1.1.1-01`, practice question `Q-1.1.1-01`, diagnostic `DG-01`, mock `M1-Q01`, free test `P1-Q01`, domain test `T1-Q01`.
- The offline cache version is created from the commit ID during deploy, so nobody edits it by hand.

## Pages and features

| Page | What it must do |
|---|---|
| **Today** (home) | Days to exam, reviews due now, next lesson, weakest objectives, readiness bar, date of the last AWS check. One big "Start today's session" button. |
| **Diagnostic** | 20 questions weighted like the exam. Gives a starting score per domain and builds the study plan. |
| **Plan** | Week-by-week plan from my exam date and weekly hours. Rebuilds when I change either one. Warns me if it is not realistic. It keeps 40% of the time for reviews: 30% daily and 10% for the weekly mixed quiz. Besides lessons it has comparisons, optional labs, domain tests and a weekly mixed quiz. Mocks after number 4 are a reserve. |
| **Learn** | Domain > task > objective. Full lessons in the LESSON FORMAT, with a 3-question check at the end. |
| **Notes** | Short revision notes per task, with my own notes box (saved on the device). |
| **Flashcards** | Flip cards with Again / Hard / Good / Easy. Filter by domain, task or weak areas. Export to Anki as CSV. |
| **Quiz** | Choose topic, number of questions, difficulty, and practice mode (feedback after each) or exam mode (feedback at the end). |
| **Mock exam** | 65 questions, 90-minute timer, flag for review, question navigator, answers can be changed, auto-submit at time out, safe if I refresh the page. |
| **Compare** | Comparison tables for every set in "Commonly confused sets", each with the deciding clue and 3 test questions. |
| **Services** | Every in-scope service: one-line purpose, when to use, when not to use, similar services, exam clue words. Search and filter. |
| **Cheat sheets** | One printable page per domain (4), plus one for the whole exam. Print styles included. |
| **Memory** | Mnemonics, and a "clue word to answer" trainer. |
| **Mistakes** | Every wrong or guessed answer with its fix. Retest with a different question on the same objective. |
| **Labs** | Short hands-on exercises with a cost warning and clean-up steps. |
| **Beyond** | Deeper topics, labelled **[BEYOND EXAM]**. Never used in mocks or readiness scores. |
| **Progress** | Mastery map of all 97 objectives, scores over time, mock history, study streak, readiness gate checklist. |
| **Updates** | Exam guide version, date of the last check, detected changes, affected objectives, link to the GitHub issue. |
| **Final 48 hours** | Top traps, all cheat sheets, my weakest cards, exam-day checklist. |
| **Settings** | Exam date, weekly hours, theme, export / import / reset progress. |
| **Search** | One search box over lessons, services, glossary and cards. |

Every page must also have:

- A design that works first on a 380-pixel phone, then on tablet and desktop. Tap targets of at least 44 pixels.
- Light and dark theme, full keyboard use, visible focus, good contrast, and correct or wrong shown by text and icon as well as colour.
- Useful empty, loading and error states. A broken data file shows a clear message, never a blank page.
- A clean, calm study look. Readable body text of at least 16 pixels.

The AIF site also grew these after its first specification. Keep them: a "Glossary and search" entry in the menu with all terms from A to Z, and the exam-day checklist in Final 48 hours.

## Progress saving

- Save progress in the browser (`localStorage`), with a version number and safe upgrades when the format changes.
- Tell me clearly on the Settings page that progress stays on that one device and browser, and is lost if I clear browser data.
- **Export / Import** as a JSON file, so I can move between phone and laptop and keep backups. An import can combine the two devices or replace the progress on this one. Remind me to export every 7 days.
- Track progress by stable content ID, so content updates never wipe my history. Never reuse an ID for different content.

## Working with Claude from the site

A static site has no AI inside it. So add these buttons, which copy a ready-made prompt to the clipboard for me to paste into this project:

- **Explain differently** and **Go deeper** on every lesson
- **Grade my explanation** (teach-back): I type my explanation, and it copies my text plus the objective and marking rules
- **Challenge this answer** on every question
- **Copy progress for Claude**: scores by domain, weak objectives, mistakes, reviews due and mock history, as a short text block

## Offline use

Make it installable on a phone and usable offline after the first visit. Fetch content from the network first and fall back to the cache, so I never study old content when I am online. Change the cache version on each deploy.

# CONTENT REQUIREMENTS

## Minimum amounts

| Content | Minimum |
|---|---|
| Lessons | 97 (one per objective) |
| Flashcards | 4 per objective (388 or more) |
| Practice questions | 5 per objective (485 or more) |
| Mock exams | 6 x 65 = 390, never used anywhere else on the site. Mocks 5 and 6 are a reserve |
| Diagnostic questions | 20 (5 / 6 / 7 / 2 by domain), never used anywhere else |
| Service pages | Every in-scope service (111) |
| Comparisons | Every set in "Commonly confused sets" (34) |
| Cheat sheets | 4 domain sheets and 1 full sheet |

Quality comes before quantity. Finish one task statement at a time. Do not lower the standard to finish faster.

**Using AIF content.** Questions, lessons, cards and mocks from the AIF site are never copied. Service, glossary and lab entries for something in both exams (for example S3, IAM or KMS) may be the starting draft. Rewrite them for this exam, link them to the new objectives, and check every fact again.

## Data on every content item

`id`, `objectiveIds`, `status` (`verified` or `needs-review`), `sourceUrls`, `lastVerified` (date), `guideVersion`.

Questions also have: `type`, `difficulty`, `stem`, `options` (each with its own explanation), `correct`, `clue`.

## Lesson format

1. **In one sentence:** the idea in plain words
2. **Why it matters:** the business or engineering problem it solves
3. **How it works:** step by step, with a small diagram or example
4. **Analogy:** tied to backend or distributed systems when it genuinely helps
5. **On AWS:** which services apply, and when to choose each
6. **Tradeoffs:** cost, speed, accuracy, risk
7. **Exam lens:** clue words in questions, and the common traps
8. **Memory hook:** one mnemonic, image or short story
9. **Remember this:** at most 5 bullets
10. **Check:** 3 questions. The lesson is complete only at 80% or higher, which means all 3 correct. If I miss one, show a different explanation, then draw new questions from the practice set for the same objective.

## Flashcard rules

- One fact per card. Front: a question or a scenario. Back: 25 words or fewer.
- Mix definitions, "which service", "what is the difference" and scenarios.

## Question rules

- Mix: 30% recall, 50% short business scenario, 20% tricky comparison.
- About 80% multiple choice and 20% multiple response. State how many to choose.
- All options plausible and similar in length. The correct option must not be the longest one by habit.
- Shuffle options on screen. Explanations must never mention an option by its letter.
- Use exam-style qualifiers such as MOST cost-effective, LEAST operational overhead, BEST meets the requirement.
- Solve each question yourself before you save it. Rewrite it if more than one answer could be defended.
- After I answer, show: the correct answer, why it is right, why each other option is wrong, the clue in the question, and a link to the lesson.
- Ask how confident I was (Sure / Unsure / Guess). A correct guess counts as weak.
- Multiple response is all or nothing.

## Mock rules

- Each mock follows the mock column in the domain table: 16 / 19 / 22 / 8.
- Mixed order. Do not show the domain during the exam. No feedback until the end.
- Results: raw score, percentage by domain, time used, every question explained, my mistake pattern (knowledge gap, misread, confused services), next three actions.
- Raw percentages only. AWS does not publish how raw marks become the scaled score, so do not convert.
- Only the first attempt of each mock counts towards readiness.

## Official AWS tests, and our free versions

- AWS has three tests on AWS Skill Builder: a free question set (20 questions), a pretest and a practice exam (65 questions each, with a paid subscription). The plan has the question set after the last lesson, the pretest before the last mock, and the practice exam after it.
- The learner types in the results on Progress. A pretest that is 10 or more points below the last three mocks gives a warning. A passed practice exam ticks "Passed an outside practice exam". The other two never do.
- This site has its own free version of the two paid tests (`pretests/`), on the Mock exam page. They always show the disclaimer: not an official AWS test, built by the site owner with the help of AI, no guarantee.
- "I will not buy the subscription" puts the free versions in the plan. They never count as an outside exam or as a mock for the readiness gate, because the same authors wrote them. So the plan then also asks for a full practice exam from another source, and does the same after a failed official practice exam.

## Memory system

- **Recall first:** each daily session starts with 5 questions on older topics.
- **Spaced review:** review after 1, 3, 7, 14 and 30 days. A wrong answer sends the item back to day 1. Shorten the gaps if the exam is close. "Hard" repeats the current gap, and "Easy" skips one step.
- **Mixing:** after the first week, mix topics in every quiz.
- **Mastery:** an objective is mastered when the lesson is complete, its last 5 answers are at least 90% correct with no guesses, and it has passed a review 7 or more days later.

## Readiness gate (shown on the Progress page)

Show "Ready to book" only when all of these are true:

- 3 new full mocks in a row at 90% or higher
- No domain below 85% when those 3 mocks are added together
- Every objective taught and tested at least once
- Every item in Mistakes answered correctly on a later retest
- I have ticked "Passed an outside practice exam", ideally the official one on AWS Skill Builder, because questions written by an AI can share its blind spots. A passed official practice exam ticks it
- No unread exam change that affects my exam date

If something is missing, show exactly what.

**Level before it: "On track".** The page shows three levels: Learning, On track, Ready to book. "On track" needs:

- The last 2 new mocks at 80% or higher
- Every domain at 70% or higher in those two mocks together, because one mock has only 8 questions on Domain 4

These numbers are targets of this site. AWS does not publish how raw marks become the scaled score.

## Honest scores (shown on the Progress page)

- **New and repeated questions apart.** The first answer to a question is the main score. A repeat may only test the memory of the question.
- **Confidence report.** How often Sure, Unsure and Guess were right, from first answers only. A verdict appears after 20 answers.
- **Sure, but wrong.** Topics with an answer that was sure and wrong, until a retest fixes it. They come first.
- **Before and now.** The diagnostic score of each domain next to the last 20 first answers after it.

**Domain tests** (page Domain tests): 20 questions for each domain that are used nowhere else. Today suggests a test when all lessons of the domain are complete, and it can be opened earlier. No clock, answers at the end, and Sure, Unsure or Guess is asked. The first try is the score. 80% or more: solid, go on. Less: repeat the missed topics first.

**Mini-mock** (on the Mock exam page): 20 practice questions in 28 minutes, split 5 / 6 / 7 / 2, never seen ones first. It never uses a question of a full mock and never counts towards readiness.

**Pace** (in every mock report): the time on screen of each question, and the questions that took longer than 2 minutes.

# EXAM UPDATE MONITOR

This has two layers. A script **detects** changes, for free and without AI. Claude then **updates** the content, and I approve it.

## Layer 1: the script (GitHub Actions)

**Schedule:** Monday, Wednesday and Friday at 09:43 India time. GitHub uses UTC, so the cron is `13 4 * * 1,3,5` (half an hour after the AIF monitor). Also add `workflow_dispatch`, so I can run it by hand at any time.

**Main sources.** AWS publishes a clean Markdown version of each guide page, so use `.md` rather than `.html`. Base: `https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/`

- `clf-02-revisions.md` (version number and list of changes: the most important page)
- `cloud-practitioner-02.md` (exam facts and weightings)
- `cloud-practitioner-02-domain1.md` to `cloud-practitioner-02-domain4.md` (objectives)
- `clf-02-in-scope-services.md` and `clf-02-out-of-scope-services.md`
- `clf-technologies-concepts.md` (new here: the AIF guide has no such page in the monitor)

**Extra sources.** These pages change often for unrelated reasons, so report only items that mention "Cloud Practitioner", "CLF-C02" or "CLF-C03":

- `https://aws.amazon.com/certification/certified-cloud-practitioner/`
- `https://aws.amazon.com/certification/coming-soon/`
- `https://aws.amazon.com/blogs/training-and-certification/feed/` (RSS)

All of these opened without an error on 26 December 2026.

**What must change in the copied monitor:**

- The exam names and codes. The alarm for a new exam code must react to CLF-C03 and later, not to CLF-C02, which is the current one. The AIF pattern `C0[2-9]` would raise a false alarm.
- The domain pages have "Knowledge of" and "Skills in" lists, not "Objectives". The words that prove a page is real must fit.
- The exam format is under the heading "Exam Content", not "Response types".
- **`monitor/objective-map.json` must be written before the first run**, from the `K` and `S` codes in the syllabus. The AIF monitor assumes one objective for each AWS point, in the same order, and would give the wrong IDs here. An entry lists the points in page order, "Knowledge of" first. For task 1.4 it is: `1.4.1, 1.4.2, 1.4.1, 1.4.2, 1.4.3, 1.4.4, 1.4.5, 1.4.6`.
- Because of that, the map does not repair itself after AWS adds a point. The gap stays `null` until Claude fills it during `check-updates`. Write this in the status file and in `CLAUDE.md`.

Test every URL on the first run and tell me if any of them fails.

**What `check-exam-updates.mjs` must do:**

1. Download each page with a timeout, 3 retries and a clear user agent.
2. Check the page is real before comparing: status 200, sensible length, and expected words present. An error page or an empty page is a **failed check**, never a "change" and never "no change".
3. Remove noise (extra spaces, anchor tags, tracking text), then compare with the saved snapshot.
4. If something changed, download it again after a short wait and confirm it.
5. Give the change a level:
   - **High:** new guide version, new exam code, changed weightings, changed objectives, exam format, pass mark or retirement date
   - **Medium:** service added to or removed from a list
   - **Low:** wording only
6. List the affected objective IDs.
7. Open one GitHub issue with the label `exam-update`, assigned to me so GitHub notifies me. Include the level, a plain summary, the before and after text, the affected objectives, the source link, and the likely date it reaches the exam (about one month after publication). If an open issue already covers it, add a comment instead of a duplicate.
8. Only after the issue is saved: update the snapshot, `changelog.json` and `monitor-status.json`, and add the affected objectives to `review-flags.json`. The site shows a "Verify" badge on those objectives. The script never edits lesson or question files.
9. On every run, save the time of the last run and the last successful check, even when nothing changed.
10. If a main source fails 3 runs in a row, open one issue labelled `monitor-broken`.
11. Support `--dry-run`: show the results and change nothing.

On the first run, save the snapshots as the starting point and do not raise a change issue.

**Traps you must handle:**

- GitHub switches off scheduled workflows in a public repo after 60 days without activity. Saving the status file on each run creates a regular commit, which should prevent this. As a safety net, the site shows an amber warning if the last successful check is more than 7 days old.
- A commit made with the built-in `GITHUB_TOKEN` does **not** start the deploy workflow. After the monitor commits, it must start `deploy.yml` itself through `workflow_dispatch`.
- Give each workflow only the permissions it needs. The monitor needs `contents: write`, `issues: write` and `actions: write`.
- Use a concurrency group, so two runs cannot clash. Pull the latest changes before pushing.
- Create the labels if they do not exist.
- If I protect the `main` branch, the monitor's commit may be blocked. Explain this in the README.

## Layer 2: Claude updates the content

When I type `check-updates`:

1. Read the open `exam-update` issues, or open the official pages yourself if you cannot see the issues.
2. Tell me in plain words: what changed, whether it affects my exam date, and what I must study again.
3. Update the syllabus, `monitor/objective-map.json`, lessons, cards, questions, services and cheat sheets that are affected. Keep old IDs and retire removed content, so my history stays safe.
4. If the exam code changes (for example to CLF-C03), stop and ask me before changing anything. Keep the current version available until I decide.
5. Clear the matching entries in `review-flags.json`.
6. Run the validation, open a PR, and link the issue. I review and merge.

The text for the optional weekly Claude check is in `WORK_PLAN.md`.

# DEPLOY AND QUALITY CHECKS

**`deploy.yml`:** runs on push to `main` and on `workflow_dispatch`. It validates first, then publishes only the `site/` folder with the official GitHub Pages actions. Look up the current major version of each action before you write it. As of December 2026 they are `checkout@v7`, `setup-node@v7`, `configure-pages@v6`, `upload-pages-artifact@v5` and `deploy-pages@v5`. If validation fails, nothing is published and the old site stays live.

**`validate.yml`:** runs on every PR. `validate-content.mjs` must fail when:

- A JSON file is broken or a required field is missing
- An ID is duplicated, or points to an objective that does not exist
- A task marked `"complete": true` is below the minimum amounts
- A question has the wrong number of correct answers, a missing explanation, or duplicate text
- A mock does not match 16 / 19 / 22 / 8, or reuses a question from elsewhere
- An in-scope service has no service entry

It must also print a table of content counts by domain, and warn when the correct option is too often the longest one.

**Tests** (built-in Node test runner): spaced-review dates, scoring, multiple-response marking, readiness gate, progress import and upgrade, and the monitor. Also test that every AWS point is in `objective-map.json`, that every objective has at least one point, and that progress saved by the AIF site is never touched. Test the monitor with saved sample pages for: no change, new version, changed objective, service added, error page, empty page.

**Setup steps to put in the README, written for a first-time user:**

1. Create the repo and make it **public**. GitHub Pages needs a public repo on the free plan.
2. Settings > Pages > Source: **GitHub Actions**.
3. Merge the first PR and open the live URL.
4. Actions > Exam monitor > **Run workflow**, to save the starting snapshots.
5. Actions > Link check > **Run workflow**, and read the list of links that do not work.
6. Watch the repo, or check my GitHub notification settings, so I receive the issue alerts.
