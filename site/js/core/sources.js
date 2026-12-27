// A readable name for an AWS address, so that a list of sources says what each page is about.
// The name comes from the address alone. The full address is always shown next to it.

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
  dms: 'AWS DMS', privatelink: 'AWS PrivateLink', route53: 'Amazon Route 53', sagemaker: 'Amazon SageMaker AI', opensearchservice: 'OpenSearch Service',
};
/** Guides of one service that are about different products. The key is folder/guide. */
const GUIDES = {
  'amazonq/qdeveloper-ug': 'Amazon Q Developer', 'amazonq/qbusiness-ug': 'Amazon Q Business', 'fsx/WindowsGuide': 'Amazon FSx for Windows File Server', 'fsx/LustreGuide': 'Amazon FSx for Lustre',
  'fsx/ONTAPGuide': 'Amazon FSx for NetApp ONTAP', 'fsx/OpenZFSGuide': 'Amazon FSx for OpenZFS', 'elasticloadbalancing/application': 'Application Load Balancer', 'elasticloadbalancing/network': 'Network Load Balancer',
  'elasticloadbalancing/gateway': 'Gateway Load Balancer', 'storagegateway/vgw': 'AWS Storage Gateway, Volume Gateway', 'storagegateway/tgw': 'AWS Storage Gateway, Tape Gateway', 'outposts/server-userguide': 'AWS Outposts servers',
  'amplify/hosting': 'AWS Amplify Hosting', 'vpc/tgw': 'AWS Transit Gateway', 'vpc/peering': 'Amazon VPC peering', 'vpc/privatelink': 'AWS PrivateLink', 'AmazonRDS/AuroraUserGuide': 'Amazon Aurora', 'AmazonCloudWatch/logs': 'Amazon CloudWatch Logs',
};
/** Collections of many books: the book is one folder deeper. */
const SHELVES = { whitepapers: 'AWS whitepaper', 'prescriptive-guidance': 'AWS Prescriptive Guidance', 'decision-guides': 'AWS decision guide', wellarchitected: 'AWS Well-Architected' };

const CAPITALS = new Map(['AWS', 'EC2', 'S3', 'IAM', 'VPC', 'KMS', 'RDS', 'EBS', 'EFS', 'ECS', 'ECR', 'EKS', 'EMR', 'SNS', 'SQS', 'SES', 'ACM', 'API', 'CLI', 'SDK', 'SSL', 'TLS', 'MFA', 'VPN', 'NAT', 'ACL', 'DNS',
  'DDoS', 'SCPs', 'SaaS', 'WAF', 'IoT', 'AI', 'ML', 'FAQ', 'FAQs', 'SOC', 'PCI', 'HIPAA', 'GDPR', 'CLF', 'DAX', 'NoSQL', 'CloudTrail', 'CloudWatch', 'CloudFront', 'CloudFormation', 'EventBridge',
  'Amazon', 'Lambda', 'Fargate', 'Aurora', 'DynamoDB', 'Redshift', 'Athena', 'Glue', 'Lex', 'Polly', 'Macie', 'Inspector', 'Detective', 'Kinesis', 'Lightsail', 'Neptune'].map((word) => [word.toLowerCase(), word]));

/** 'UsingKMSEncryption' -> 'Using KMS encryption' */
function humanize(slug) {
  const words = slug.replace(/^CHAP_/, '').replace(/([a-z\d])([A-Z])/g, '$1 $2').replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .split(/[\s._-]+/).filter(Boolean).map((word) => CAPITALS.get(word.toLowerCase()) ?? word.toLowerCase());
  const text = words.join(' ').replace(/\bcloud (watch|trail|front|formation|shell|endure)\b/g, (_, end) => `Cloud${end[0].toUpperCase()}${end.slice(1)}`);
  return text.charAt(0).toUpperCase() + text.slice(1);
}
const book = (folder) => (Object.hasOwn(BOOKS, folder) ? BOOKS[folder] : humanize(folder));
const guide = (parts) => GUIDES[Object.keys(GUIDES).find((key) => { const [folder, name] = key.split('/'); return folder === parts[0] && parts.slice(1, -1).includes(name); })] ?? book(parts[0]);
const FIRST_PAGE = /^(what-?is|(.*[-_])?welcome|intro|(chap_)?introduction|overview|home|index)$/i;

/** 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html' -> 'AWS docs: Amazon S3, storage class intro' */
export function sourceName(address) {
  let url;
  try { url = new URL(address); } catch { return address; }
  const host = url.hostname.replace(/^www\./, '');
  const parts = url.pathname.split('/').filter(Boolean).map((part) => part.replace(/\.(html|md)$/, ''));
  const topic = (part) => { const text = humanize(part); return /^[A-Z][a-z]+( |$)/.test(text) && !CAPITALS.has(text.split(' ')[0].toLowerCase()) ? text.charAt(0).toLowerCase() + text.slice(1) : text; };
  if (host === 'docs.aws.amazon.com') {
    if (!parts.length) return 'AWS docs: start page';
    const [folder] = parts;
    const last = parts.at(-1);
    const page = parts.length < 2 ? '' : FIRST_PAGE.test(last) ? ', introduction' : `, ${topic(last)}`;
    if (Object.hasOwn(SHELVES, folder) && parts.length > 3) return `${SHELVES[folder]}: ${humanize(parts[2])}${page}`;
    return `AWS docs: ${guide(parts)}${page}`;
  }
  if (host === 'aws.amazon.com') {
    if (!parts.length) return 'AWS: start page';
    if (parts[0] === 'blogs' && parts.length > 2) return `AWS blog: ${humanize(parts.at(-1))}`;
    if (parts[0] === 'about-aws' && parts[1] === 'whats-new' && parts.length > 3) return `AWS news: ${humanize(parts.at(-1))}`;
    return `AWS: ${[book(parts[0]), ...parts.slice(1).map(topic)].join(', ')}`;
  }
  return `${host}${parts.length ? `: ${humanize(parts.at(-1))}` : ''}`;
}
