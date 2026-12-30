// The references of every page: readable names for source links, AWS pages apart from
// others, and the AWS page behind each term or service of a lesson. Content files hold
// only addresses, so a name comes from the address. It names the guide and the topic,
// and it is not always the exact title of the page.
import { domainOf } from './ids.js';
import { external, h } from './ui.js';

const GUIDE_URL = 'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02';

/** Guides whose folder name says little. Every other name is taken apart by humanize(). */
const BOOKS = {
  AWSEC2: 'Amazon EC2', AWSSimpleQueueService: 'Amazon SQS', AmazonElastiCache: 'Amazon ElastiCache', STS: 'AWS STS', SchemaConversionTool: 'AWS SCT',
  'abuse-signal': 'AWS Trust and Safety', accounts: 'AWS account management', acm: 'AWS Certificate Manager', amazondynamodb: 'Amazon DynamoDB',
  amazonglacier: 'Amazon S3 Glacier', amazonq: 'Amazon Q', apigateway: 'Amazon API Gateway', appstream2: 'WorkSpaces Applications (AppStream 2.0)',
  assistant: 'AWS documentation assistant', 'aws-certification': 'AWS Certification', awsaccountbilling: 'AWS Billing', awscloudtrail: 'AWS CloudTrail',
  awsconsolehelpdocs: 'AWS Management Console', awssupport: 'AWS Support', cdk: 'AWS CDK', cur: 'Cost and Usage Reports, Data Exports', directconnect: 'AWS Direct Connect',
  directoryservice: 'AWS Directory Service', documentdb: 'Amazon DocumentDB', drs: 'Elastic Disaster Recovery', elasticbeanstalk: 'AWS Elastic Beanstalk',
  elasticloadbalancing: 'Elastic Load Balancing', eventbridge: 'Amazon EventBridge', filegateway: 'AWS Storage Gateway, File Gateway', general: 'AWS General Reference',
  'govcloud-us': 'AWS GovCloud (US)', kinesisvideostreams: 'Kinesis Video Streams', lexv2: 'Amazon Lex', memorydb: 'Amazon MemoryDB', mgn: 'Application Migration Service',
  migrationhub: 'AWS Migration Hub', opensearch: 'OpenSearch', ram: 'AWS Resource Access Manager', savingsplans: 'Savings Plans', secretsmanager: 'AWS Secrets Manager',
  securityhub: 'AWS Security Hub', servicecatalog: 'AWS Service Catalog', servicequotas: 'Service Quotas', singlesignon: 'IAM Identity Center', storagegateway: 'AWS Storage Gateway',
  streams: 'Kinesis Data Streams', transfer: 'AWS Transfer Family', transform: 'AWS Transform', wellarchitected: 'AWS Well-Architected', 'workspaces-web': 'WorkSpaces Secure Browser',
  AmazonCloudFront: 'Amazon CloudFront', AmazonCloudWatch: 'Amazon CloudWatch', AWSCloudFormation: 'AWS CloudFormation', Route53: 'Amazon Route 53', fsx: 'Amazon FSx', outposts: 'AWS Outposts',
  vpc: 'Amazon VPC', lambda: 'AWS Lambda', ebs: 'Amazon EBS', efs: 'Amazon EFS', sns: 'Amazon SNS', waf: 'AWS WAF, AWS Shield', eks: 'Amazon EKS', rds: 'Amazon RDS', s3: 'Amazon S3', ec2: 'Amazon EC2',
  premiumsupport: 'AWS Support', autoscaling: 'Auto Scaling', aup: 'Acceptable use policy', q: 'Amazon Q', cloudhsm: 'AWS CloudHSM', cloudshell: 'AWS CloudShell',
  codebuild: 'AWS CodeBuild', codecommit: 'AWS CodeCommit', codedeploy: 'AWS CodeDeploy', codepipeline: 'AWS CodePipeline', controltower: 'AWS Control Tower',
  guardduty: 'Amazon GuardDuty', cloudformation: 'AWS CloudFormation', cloudfront: 'Amazon CloudFront', cloudwatch: 'Amazon CloudWatch', datasync: 'AWS DataSync',
  IAM: 'AWS IAM', amplify: 'AWS Amplify', 'api-gateway': 'Amazon API Gateway', 'application-discovery': 'AWS Application Discovery Service', appsync: 'AWS AppSync', artifact: 'AWS Artifact', athena: 'Amazon Athena',
  'audit-manager': 'AWS Audit Manager', 'aws-backup': 'AWS Backup', 'aws-cost-management': 'AWS Cost Management', backup: 'AWS Backup', batch: 'AWS Batch', bedrock: 'Amazon Bedrock', billingconductor: 'AWS Billing Conductor',
  'certificate-manager': 'AWS Certificate Manager', cli: 'AWS CLI', cloudtrail: 'AWS CloudTrail', cognito: 'Amazon Cognito', compliance: 'AWS compliance', comprehend: 'Amazon Comprehend', 'compute-optimizer': 'AWS Compute Optimizer', config: 'AWS Config',
  connect: 'Amazon Connect', 'cost-management': 'AWS Cost Management', detective: 'Amazon Detective', 'disaster-recovery': 'Elastic Disaster Recovery', ecs: 'Amazon ECS', elasticache: 'Amazon ElastiCache', emr: 'Amazon EMR', fargate: 'AWS Fargate',
  firehose: 'Amazon Data Firehose', free: 'AWS Free Tier', 'global-accelerator': 'AWS Global Accelerator', 'global-infrastructure': 'AWS global infrastructure', glue: 'AWS Glue', greengrass: 'AWS IoT Greengrass', health: 'AWS Health', inspector: 'Amazon Inspector',
  iot: 'AWS IoT Core', 'iot-core': 'AWS IoT Core', kinesis: 'Amazon Kinesis', kms: 'AWS KMS', 'license-manager': 'AWS License Manager', lightsail: 'Amazon Lightsail', 'local-zones': 'AWS Local Zones', macie: 'Amazon Macie', managedservices: 'AWS Managed Services',
  'managed-flink': 'Amazon Managed Service for Apache Flink', marketplace: 'AWS Marketplace', 'migration-evaluator': 'Migration Evaluator', neptune: 'Amazon Neptune', 'opensearch-service': 'Amazon OpenSearch Service', organizations: 'AWS Organizations',
  'partner-central': 'AWS Partner Central', partners: 'AWS Partners', polly: 'Amazon Polly', 'pricing-calculator': 'AWS Pricing Calculator', quick: 'Amazon Quick', redshift: 'Amazon Redshift', rekognition: 'Amazon Rekognition', scheduler: 'EventBridge Scheduler',
  sdkref: 'AWS SDKs and Tools', 'secrets-manager': 'AWS Secrets Manager', 'security-ir': 'AWS Security Incident Response', 'security-lake': 'Amazon Security Lake', ses: 'Amazon SES', shield: 'AWS Shield', snowball: 'AWS Snowball', sqs: 'Amazon SQS',
  'step-functions': 'AWS Step Functions', 'systems-manager': 'AWS Systems Manager', 'tag-editor': 'Tag Editor', textract: 'Amazon Textract', transcribe: 'Amazon Transcribe', translate: 'Amazon Translate', vpn: 'AWS VPN', workspaces: 'Amazon WorkSpaces', xray: 'AWS X-Ray',
  dms: 'AWS DMS', privatelink: 'AWS PrivateLink', route53: 'Amazon Route 53', sagemaker: 'Amazon SageMaker AI', opensearchservice: 'OpenSearch Service',
};
/** Guides of one service that are about different products. The key is folder/guide. */
const GUIDES = {
  'amazonq/qdeveloper-ug': 'Amazon Q Developer', 'amazonq/qbusiness-ug': 'Amazon Q Business', 'fsx/WindowsGuide': 'Amazon FSx for Windows File Server', 'fsx/LustreGuide': 'Amazon FSx for Lustre',
  'fsx/ONTAPGuide': 'Amazon FSx for NetApp ONTAP', 'fsx/OpenZFSGuide': 'Amazon FSx for OpenZFS', 'elasticloadbalancing/application': 'Application Load Balancer', 'elasticloadbalancing/network': 'Network Load Balancer',
  'elasticloadbalancing/gateway': 'Gateway Load Balancer', 'storagegateway/vgw': 'AWS Storage Gateway, Volume Gateway', 'storagegateway/tgw': 'AWS Storage Gateway, Tape Gateway', 'outposts/server-userguide': 'AWS Outposts servers',
  'amplify/hosting': 'AWS Amplify Hosting', 'vpc/tgw': 'AWS Transit Gateway', 'vpc/peering': 'Amazon VPC peering', 'vpc/privatelink': 'AWS PrivateLink', 'AmazonRDS/AuroraUserGuide': 'Amazon Aurora', 'AmazonCloudWatch/logs': 'Amazon CloudWatch Logs',
};
/** Pages whose address says too little, or says it badly. The key is the end of the address, without .html. */
const NAMES = {
  '/tgw/WhatIsStorageGateway': 'What is Tape Gateway?', '/how-control-tower-works': 'How AWS Control Tower works', '/xray-concepts': 'AWS X-Ray concepts', '/auto-scaling-benefits': 'Auto Scaling benefits for application architecture',
  '/IAM/latest/UserGuide/what-is-access-analyzer': 'What is IAM Access Analyzer?', '/IAM/latest/UserGuide/id': 'IAM identities', '/IAM/latest/UserGuide/id_credentials_temp': 'Temporary security credentials',
  '/IAM/latest/UserGuide/id_credentials_getting-report': 'Generate credential reports', '/plans/userguide/what-is-a-scaling-plan': 'What is a scaling plan?', '/ec2/userguide/what-is-amazon-ec2-auto-scaling': 'What is Amazon EC2 Auto Scaling?',
  '/instancetypes/ac': 'Accelerated computing instances', '/instancetypes/co': 'Compute optimized instances', '/instancetypes/gp': 'General purpose instances', '/instancetypes/mo': 'Memory optimized instances', '/instancetypes/so': 'Storage optimized instances',
  '/what-is-cur': 'What are AWS Cost and Usage Reports?', '/what-is-data-exports': 'What is AWS Data Exports?', '/admin-guide/what_is': 'What is AWS Directory Service?', '/what-is-securityhub': 'What is AWS Security Hub CSPM?',
  '/ce-what-is': 'What is AWS Cost Explorer?', '/ce-enable': 'Turn on Cost Explorer', '/ce-forecast': 'Forecasts in Cost Explorer', '/ce-rightsizing': 'Rightsizing in Cost Explorer', '/manage-ad': 'Cost Anomaly Detection', '/eb-what-is': 'What is Amazon EventBridge?',
  '/eb-saas': 'Events from SaaS partners', '/what-is-aws-waf': 'What are AWS WAF, AWS Shield and Firewall Manager?', '/fms-chapter': 'AWS Firewall Manager', '/fms-prereq': 'AWS Firewall Manager prerequisites', '/clientvpn-admin/what-is': 'What is AWS Client VPN?',
  '/s2svpn/VPC_VPN': 'What is AWS Site-to-Site VPN?', '/what-is-file-s3': 'What is Amazon S3 File Gateway?', '/what-is-file-fsxw': 'What is Amazon FSx File Gateway?', '/when-should-i-use-ate': 'When to use Athena', '/billing-what-is': 'What is AWS Billing and Cost Management?',
  '/gs-request-quota': 'Viewing service quotas', '/wellarchitected/latest/framework/cost06': 'Select the correct resource type, size and number', '/wellarchitected/latest/framework/cost10': 'Automate operations', '/CHAP_Task.CDC': 'Tasks for ongoing replication (CDC)', '/regions_az': 'Regions and Availability Zones',
  '/ebs-encryption': 'EBS encryption', '/orgs_introduction': 'What is AWS Organizations?', '/emr-what-is-emr': 'What is Amazon EMR?', '/aws-repost-a-reimagined-qa-experience-for-the-aws-community': 'AWS re:Post, a reimagined Q&A experience for the AWS community',
  '/aws-repost-community-question-answer-service': 'AWS re:Post, a community question and answer service', '/aws-re-post-includes-knowledge-center-articles': 'AWS re:Post includes Knowledge Center articles', '/userguide/howtogetcredentials': 'How to get credentials',
  '/userguide/permissionsetsconcept': 'Permission sets', '/USER_ReadRepl': 'Read replicas', '/USER_UpgradeDBInstance.Maintenance': 'Maintenance of a DB instance', '/US_AlarmAtThresholdEC2': 'CPU usage alarm for EC2', '/con-bill-blended-rates': 'Understanding consolidated bills',
  '/consolidatedbilling-other': 'Billing examples for specific services', '/consolidatedbilling-support': 'Consolidated billing: AWS Support charges', '/useconsolidatedbilling-effective': 'Effective billing date and volume discounts', '/support-plans-eos': 'End of support for older support plans',
  '/cloudformation-overview': 'How CloudFormation works', '/using-cfn-stack-drift': 'Drift of a stack', '/UserGuide/AMIs': 'Amazon Machine Images', '/latest/UserGuide/concepts': 'What is Amazon EC2?',
  '/HowCloudFrontWorks': 'How CloudFront delivers content', '/Concepts.MultiAZ': 'Multi-AZ deployments', '/MultiFactorAuthenticationDelete': 'MFA delete', '/id_credentials_mfa': 'Multi-factor authentication (MFA)',
  '/id_credentials_access-keys': 'Access keys', '/id_roles': 'IAM roles', '/UserGuide/best-practices': 'Security best practices in IAM', '/manage-acct-closing': 'Close an AWS account',
  '/control-access-billing': 'Access to the Billing and Cost Management console', '/cost-alloc-tags': 'Cost allocation tags', '/price-changes': 'Calling prices with the AWS Price List', '/how-sentiment': 'Sentiment',
  '/buyer-private-offers': 'Private offers', '/private-marketplace-current': 'Private marketplaces', '/orgs_getting-started_concepts': 'AWS Organizations: terms and concepts',
  '/savingsplans/latest/userguide/plan-types': 'Types of Savings Plans', '/privatelink/concepts': 'AWS PrivateLink concepts', '/s2svpn/how_it_works': 'How AWS Site-to-Site VPN works',
  '/your-cgw': 'Customer gateway devices', '/what-is/etl': 'What is: ETL', '/sdkref/latest/guide/overview': 'AWS SDKs and Tools', '/vgw/WhatIsStorageGateway': 'What is Volume Gateway?',
  '/wsp-pools-end-of-support': 'WorkSpaces Pools: end of support', '/cloudtrail-user-guide': 'What is AWS CloudTrail?', '/unleashing-the-power-of-the-cloud-with-the-aws-cloud-value-framework-cvf-cost-savings-2-7': 'The AWS Cloud Value Framework: cost savings',
};
/** Collections of many books: the book is one folder deeper. */
const SHELVES = { whitepapers: 'AWS whitepaper', 'prescriptive-guidance': 'AWS Prescriptive Guidance', 'decision-guides': 'AWS decision guide', wellarchitected: 'AWS Well-Architected' };

const CAPITALS = new Map(['AWS', 'EC2', 'S3', 'IAM', 'VPC', 'KMS', 'RDS', 'EBS', 'EFS', 'ECS', 'ECR', 'EKS', 'EMR', 'SNS', 'SQS', 'SES', 'ACM', 'API', 'CLI', 'SDK', 'SSL', 'TLS', 'MFA', 'VPN', 'NAT', 'ACL', 'DNS',
  'DDoS', 'SCPs', 'SaaS', 'WAF', 'IoT', 'AI', 'ML', 'FAQ', 'FAQs', 'SOC', 'PCI', 'HIPAA', 'GDPR', 'CLF', 'DAX', 'NoSQL', 'CloudTrail', 'CloudWatch', 'CloudFront', 'CloudFormation', 'EventBridge',
  'Amazon', 'Lambda', 'Fargate', 'Aurora', 'DynamoDB', 'Redshift', 'Athena', 'Glue', 'Lex', 'Polly', 'Macie', 'Inspector', 'Detective', 'Kinesis', 'Lightsail', 'Neptune', 'ElastiCache', 'OpenSearch', 'WorkSpaces', 'CodeCommit', 'SageMaker', 'GuardDuty', 'JumpStart', 'SnapStart',
  'ACLs', 'ARNs', 'BYOL', 'CFO', 'DB', 'FedRAMP', 'GPU', 'IaC', 'ISV', 'MSP', 'SQL', 'SRT', 'XSS', 'Oracle', 'Windows'].map((word) => [word.toLowerCase(), word]));

/** Short forms in addresses. */
const FULL = { asg: 'Auto Scaling group', mgmt: 'management', repost: 're:Post', ri: 'Reserved Instances', sqli: 'SQL injection' };

/** 'UsingKMSEncryption' -> 'Using KMS encryption' */
function humanize(slug) {
  const words = slug.replace(/^(CHAP|USER|id|orgs)_/, '').replace(/([a-z\d])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .split(/[\s._-]+/).filter(Boolean).map((word) => FULL[word.toLowerCase()] ?? CAPITALS.get(word.toLowerCase()) ?? word.toLowerCase());
  const text = words.join(' ').replace(/\bcloud (watch|trail|front|formation|shell|endure)\b/g, (_, end) => `Cloud${end[0].toUpperCase()}${end.slice(1)}`);
  return text.charAt(0).toUpperCase() + text.slice(1);
}
/** The service or subject of a folder. */
const book = (folder) => (Object.hasOwn(BOOKS, folder) ? BOOKS[folder] : humanize(folder));
const guide = (parts) => GUIDES[Object.keys(GUIDES).find((key) => { const [folder, name] = key.split('/'); return folder === parts[0] && parts.slice(1, -1).includes(name); })] ?? book(parts[0]);
const FIRST_PAGE = /^((.*[-_])?welcome|intro|(chap_)?introduction|home|index)$|^what-?is|[a-z]WhatIs/i;

/** 'latest/userguide' -> 'User Guide'. The folder before the page says what kind of guide it is. */
const guideKind = (folder = '') => (/^(user-?guide|ug|user|.*UserGuide|aboutv2)$/i.test(folder) ? 'User Guide'
  : /^(.*developer-?guide|dg|dev|devguide)$/i.test(folder) ? 'Developer Guide'
    : /^(admin-?guide|adminguide)$/i.test(folder) ? 'Administration Guide' : 'documentation');

function docsName(parts) {
  if (!parts.length) return { name: 'Start page', from: 'AWS documentation' };
  const [folder] = parts;
  const last = parts.at(-1);
  if (folder === 'aws-certification') {
    if (parts[2] !== 'cloud-practitioner-02') return { name: `Exam guide of another exam: ${humanize(parts[2] ?? last)}`, from: 'AWS Certification' };
    const domain = last.match(/domain(\d)/)?.[1];
    const topic = last.replace(/^clf-02-/, '');
    return { name: domain ? `Exam guide, domain ${domain}` : topic !== last ? `Exam guide: ${humanize(topic)}` : 'Exam guide', from: 'AWS Certification' };
  }
  if (folder === 'wellarchitected' && parts[2] === 'userguide') return { name: FIRST_PAGE.test(last) ? 'Introduction' : humanize(last), from: 'AWS Well-Architected Tool User Guide' };
  if (folder === 'decision-guides') return { name: humanize(last), from: SHELVES[folder] };
  if (Object.hasOwn(SHELVES, folder) && parts.length > 3) return { name: FIRST_PAGE.test(last) && !/^what-is-./.test(last) ? 'Introduction' : humanize(last), from: `${SHELVES[folder]}: ${humanize(parts[2])}` };
  const subject = guide(parts);
  const from = subject.startsWith('AWS documentation') ? subject : `${subject} ${guideKind(parts.at(-2))}`;
  return { name: FIRST_PAGE.test(last) ? `What is ${subject}?` : humanize(last), from };
}

function siteName(parts) {
  if (!parts.length) return { name: 'AWS website', from: 'aws.amazon.com' };
  const [first, second] = parts;
  const last = humanize(parts.at(-1));
  if (first === 'what-is' && second) return { name: `What is: ${humanize(second)}`, from: 'AWS explained' };
  if (first === 'blogs' && parts.length > 2) return { name: last, from: 'AWS blog' };
  if (first === 'about-aws' && second === 'whats-new') return { name: last, from: parts.length > 4 ? `AWS news, ${parts.slice(-3, -1).reverse().join('/')}` : 'AWS news' };
  if (first === 'certification') return { name: last, from: 'AWS Certification' };
  return { name: [book(first), ...parts.slice(1).map(humanize)].join(': '), from: 'AWS website' };
}

/**
 * @param {string} address an https link
 * @returns {{ url: string, name: string, from: string, aws: boolean }}
 */
export function describe(address) {
  const end = address.replace(/(\.html|\/)$/, '');
  const known = Object.keys(NAMES).find((key) => end.endsWith(key));
  return known ? { ...fromAddress(address), name: NAMES[known] } : fromAddress(address);
}

function fromAddress(address) {
  const url = new URL(address);
  const parts = url.pathname.split('/').filter(Boolean).map((part) => decodeURIComponent(part).replace(/\.(html|md|pdf)$/, ''));
  if (url.hostname === 'docs.aws.amazon.com') return { url: address, aws: true, ...docsName(parts) };
  if (url.hostname === 'aws.amazon.com') return { url: address, aws: true, ...siteName(parts) };
  const aws = url.hostname === 'skillbuilder.aws';
  return { url: address, aws, name: parts.length ? humanize(parts.at(-1)) : 'Home page', from: aws ? 'AWS Skill Builder' : url.hostname.replace('www.', '') };
}

/** The page of the exam guide for the domain of an objective or task. */
export const examGuideUrl = (id) => `${GUIDE_URL}/cloud-practitioner-02-domain${domainOf(id)}.html`;

// --- Page parts --------------------------------------------------------------------------

const entry = ({ url, name, from }, topics) => h('li', {},
  external(url, topics && h('strong', {}, `${topics}: `), name),
  h('small', {}, from));

/** The lists only, AWS pages first. */
export function sourceGroups(urls, level = 'h3') {
  const all = [...new Set(urls)].map(describe);
  const [aws, other] = [all.filter((source) => source.aws), all.filter((source) => !source.aws)];
  return [
    aws.length > 0 && h('ul', {}, aws.map((source) => entry(source))),
    other.length > 0 && [h(level, { class: 'sources-other' }, 'Other sources, not from AWS'), h('ul', {}, other.map((source) => entry(source)))],
  ].flat().filter(Boolean);
}

/** The closed list at the end of an item. Null when there is no source. */
export function sourceList(urls) {
  const count = new Set(urls).size;
  if (!count) return null;
  const allAws = urls.every((url) => describe(url).aws);
  return h('details', { class: 'sources' }, h('summary', {}, `${allAws ? 'Official AWS references' : 'References'} (${count})`), sourceGroups(urls, 'p'));
}

// --- References for one section of a lesson ------------------------------------------------

const plainName = (name) => name.replace(/\[.*?\]|\(.*?\)/g, '').toLowerCase().replace(/^\s*(aws|amazon) /, '').replace(/[^a-z0-9]+/g, ' ').trim();
const inBrackets = (name) => name.replace(/\[.*?\]/g, '').match(/\(([^)]*)\)/)?.[1] ?? '';
const isShortForm = (text) => /[A-Z]\S*[A-Z]/.test(text);

/**
 * The names that mean exactly this item: "RDS" for "Relational Database Service (RDS)".
 * Other words in brackets limit the meaning, as in "Bias (statistical)", so such an item has
 * no plain name, and a lesson that says only "Bias" gets no link to it.
 */
function namesOf(name) {
  const extra = inBrackets(name);
  if (!extra) return [plainName(name)];
  const brand = /^(AWS|Amazon) /; // "Amazon Simple Storage Service (Amazon S3)", but not "Versioning (Amazon S3)"
  return isShortForm(extra) || (brand.test(name) && brand.test(extra)) ? [plainName(name), plainName(extra)] : [];
}

// These pages describe many services. A page about one service is a better reference.
const isGeneral = (url) => /\/aws-overview\/|\/decision-guides\/|\/whats-new\/|\/blogs\//.test(url);

const wordsOf = (text) => plainName(text).split(' ').map((word) => word.replace(/s$/, ''));
/** True when the name of the page, or of its guide, has every word of one of these names. */
function isAbout(url, names) {
  const { name, from } = describe(url);
  const page = new Set(wordsOf(`${name} ${from}`));
  return names.some((text) => wordsOf(text).every((word) => page.has(word)));
}

/**
 * AWS pages for the names in a section. A page about the name itself comes first. Without one it is the
 * main page of the item, which explains the name under another title, such as "Rehost" on "Migration
 * strategies". One entry for each page, with the names it is for.
 * @param names  what the lesson calls them
 * @param items  glossary terms or services with sourceUrls
 * @param nameOf (item) => its name
 * @returns {{ url: string, names: string[] }[]}
 */
export function matchReferences(names, items, nameOf) {
  const known = new Map();
  for (const item of items) for (const name of namesOf(nameOf(item))) if (!known.has(name)) known.set(name, item);
  const pages = new Map();
  for (const name of names) {
    const item = known.get(plainName(name));
    const urls = (item?.sourceUrls ?? []).filter((url) => describe(url).aws);
    const own = urls.filter((candidate) => !isGeneral(candidate));
    const about = (candidate) => isAbout(candidate, [name, ...namesOf(nameOf(item))]);
    const url = own.find(about) ?? own[0] ?? urls[0];
    if (url) pages.set(url, [...new Set([...(pages.get(url) ?? []), name])]);
  }
  return [...pages].map(([url, list]) => ({ url, names: list }));
}

/** The pages for the terms of a lesson: first the page of a service with this name, then the glossary. */
export function termReferences(names, glossary, services) {
  const found = matchReferences(names, services, (item) => item.name);
  const done = new Set(found.flatMap((match) => match.names));
  return [...found, ...matchReferences(names.filter((name) => !done.has(name)), glossary, (item) => item.term)];
}

/** The closed list under one section of a lesson. Null when no page fits. */
export const sectionReferences = (title, matches) => (matches.length ? h('details', { class: 'sources' },
  h('summary', {}, `${title} (${matches.length})`),
  h('ul', {}, matches.map(({ url, names }) => entry(describe(url), names.join(', '))))) : null);
