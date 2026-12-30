import test from 'node:test';
import assert from 'node:assert/strict';
import { realFiles } from '../helpers.mjs';
import { describe, examGuideUrl, matchReferences, termReferences } from '../../site/js/core/references.js';

const files = realFiles();
const contentUrls = new Set();
(function collect(value) {
  if (Array.isArray(value)) value.forEach(collect);
  else if (value && typeof value === 'object') {
    for (const [key, inner] of Object.entries(value)) {
      if (key === 'sourceUrls') inner.forEach((url) => contentUrls.add(url));
      else collect(inner);
    }
  }
})(files);

const nameOf = (url) => { const { name, from } = describe(url); return `${name} | ${from}`; };

test('a link says which guide and which topic it opens', () => {
  const docs = 'https://docs.aws.amazon.com/';
  for (const [url, expected] of [
    [`${docs}AmazonS3/latest/userguide/storage-class-intro.html`, 'Storage class intro | Amazon S3 User Guide'],
    [`${docs}vpc/latest/tgw/what-is-transit-gateway.html`, 'What is AWS Transit Gateway? | AWS Transit Gateway documentation'],
    [`${docs}lambda/latest/dg/welcome.html`, 'What is AWS Lambda? | AWS Lambda Developer Guide'],
    [`${docs}securityhub/latest/userguide/what-is-securityhub.html`, 'What is AWS Security Hub CSPM? | AWS Security Hub User Guide'],
    [`${docs}whitepapers/latest/aws-overview/analytics.html`, 'Analytics | AWS whitepaper: AWS overview'],
    [`${docs}aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html`, 'Exam guide, domain 3 | AWS Certification'],
    [`${docs}aws-certification/latest/cloud-practitioner-02/clf-02-revisions.html`, 'Exam guide: Revisions | AWS Certification'],
    [`${docs}some-new-service/latest/ug/first-steps.html`, 'First steps | Some new service User Guide'],
    [`${docs}toString/latest/some-page.html`, 'Some page | To string documentation'],
    [docs, 'Start page | AWS documentation'],
    ['https://aws.amazon.com/what-is/iac/', 'What is: IaC | AWS explained'],
    ['https://aws.amazon.com/premiumsupport/plans/', 'AWS Support: Plans | AWS website'],
    ['https://aws.amazon.com/about-aws/whats-new/2024/02/some-news/', 'Some news | AWS news, 02/2024'],
    ['https://aws.amazon.com/', 'AWS website | aws.amazon.com'],
    ['https://example.com/a-page', 'A page | example.com'],
  ]) assert.equal(nameOf(url), expected);
});

test('only pages of AWS count as official', () => {
  for (const url of ['https://docs.aws.amazon.com/x', 'https://aws.amazon.com/polly/', 'https://skillbuilder.aws/category/exam-prep']) assert.equal(describe(url).aws, true, url);
  for (const url of ['https://www.nist.gov/a', 'https://advertising.amazon.com/blog/x', 'https://aws.amazon.com.example.org/a', 'https://example.org/docs.aws.amazon.com/', 'https://constructor/a']) assert.equal(describe(url).aws, false, url);
});

test('every source link in the content gets a name', () => {
  assert.ok(contentUrls.size > 600);
  for (const url of contentUrls) {
    const { name, from } = describe(url);
    assert.ok(name.length > 1 && from.length > 3, `${url}: ${name} | ${from}`);
    assert.doesNotMatch(`${name} ${from}`, /undefined|\.html|%|_|^\d+$/, url);
  }
});

test('the exam guide page fits the domain, and the content uses the same address', () => {
  assert.match(examGuideUrl('4.2.1'), /cloud-practitioner-02-domain4\.html$/);
  for (const domain of [1, 2, 3, 4]) assert.ok(contentUrls.has(examGuideUrl(`${domain}.1.1`)), domain);
});

test('a section links a name only to the item that means exactly this', () => {
  const page = (slug) => `https://aws.amazon.com/what-is/${slug}/`;
  const items = [
    { term: 'Retrieval Augmented Generation (RAG)', sourceUrls: [page('rag')] },
    { term: 'Bias (statistical)', sourceUrls: [page('bias')] },
    { term: 'Legacy model (Amazon Bedrock)', sourceUrls: [page('legacy')] },
    { term: 'Recall', sourceUrls: ['https://www.nist.gov/recall', page('metrics')] },
    { term: 'Precision', sourceUrls: [page('metrics')] },
    { term: 'ARPU', sourceUrls: ['https://www.appsflyer.com/glossary/arpu/'] },
    { term: 'AWS Key Management Service (AWS KMS)', sourceUrls: ['https://docs.aws.amazon.com/whitepapers/latest/aws-overview/security-services.html', page('kms')] },
  ];
  const match = (...names) => matchReferences(names, items, (item) => item.term);
  assert.deepEqual(match('RAG', 'Recall', 'Precision'), [{ url: page('rag'), names: ['RAG'] }, { url: page('metrics'), names: ['Recall', 'Precision'] }]);
  assert.deepEqual(match('Bias', 'Amazon Bedrock', 'ARPU', 'Unknown'), [], 'another meaning, no AWS page, or not known');
  assert.deepEqual(match('AWS KMS'), [{ url: page('kms'), names: ['AWS KMS'] }], 'a page about the service beats an overview');
  assert.deepEqual(match('Precision [BEYOND EXAM]')[0].url, page('metrics'));
});

test('a term gets the page of its service, then a page about the term, then the main page of the term', () => {
  const docs = 'https://docs.aws.amazon.com/';
  const services = [
    { name: 'AWS Direct Connect', sourceUrls: [`${docs}directconnect/latest/UserGuide/Welcome.html`] },
    { name: 'Amazon Simple Storage Service (Amazon S3)', sourceUrls: [`${docs}AmazonS3/latest/userguide/Welcome.html`] },
  ];
  const glossary = [
    { term: 'AWS Direct Connect', sourceUrls: [`${docs}connect/latest/adminguide/what-is-amazon-connect.html`] },
    { term: 'Versioning (Amazon S3)', sourceUrls: [`${docs}AmazonS3/latest/userguide/Versioning.html`] },
    { term: 'Security group', sourceUrls: [`${docs}vpc/latest/userguide/what-is-amazon-vpc.html`, `${docs}vpc/latest/userguide/vpc-security-groups.html`] },
    { term: 'Rehost', sourceUrls: [`${docs}prescriptive-guidance/latest/large-migration-guide/migration-strategies.html`] },
  ];
  assert.deepEqual(termReferences(['AWS Direct Connect', 'Amazon S3', 'Security group', 'Rehost', 'Versioning'], glossary, services), [
    { url: services[0].sourceUrls[0], names: ['AWS Direct Connect'] },
    { url: services[1].sourceUrls[0], names: ['Amazon S3'] },
    { url: glossary[2].sourceUrls[1], names: ['Security group'] },
    { url: glossary[3].sourceUrls[0], names: ['Rehost'] },
  ]);
});

test('glossary terms that once cited another product link to their own page', () => {
  const guides = {
    'AWS Direct Connect': '/directconnect/', 'Amazon Q Business': '/qbusiness-ug/', 'Tape Gateway': '/storagegateway/latest/tgw/', 'Amazon EC2 Auto Scaling': '/autoscaling/ec2/',
    'Trace (AWS X-Ray)': '/xray/', 'Landing zone': '/controltower/', 'AWS Cost and Usage Report': '/cur/',
  };
  for (const [name, guide] of Object.entries(guides)) {
    const { sourceUrls } = files['glossary.json'].items.find(({ term }) => term === name);
    assert.ok(sourceUrls.length && sourceUrls.every((url) => url.includes(guide)), name);
  }
});

test('glossary terms put the page that explains the term first', () => {
  const first = {
    'Volume Gateway': '/storagegateway/latest/vgw/', 'Virtual private gateway': '/vpn/latest/s2svpn/', 'Customer gateway device': '/vpn/latest/s2svpn/', 'MFA delete': '/AmazonS3/',
    'Transactional email': '/ses/', 'Marketing email': '/ses/', SMB: '/fsx/', 'Trust policy': '/id_roles', 'Private offer': '/buyer-private-offers', 'Data warehouse': '/what-is/data-warehouse/',
    'Business intelligence (BI)': '/what-is/business-intelligence/', 'Extract, transform, load (ETL)': '/what-is/etl/', Kubernetes: '/eks/', 'Virtual desktop': '/workspaces/',
  };
  for (const [name, part] of Object.entries(first)) {
    assert.ok(files['glossary.json'].items.find(({ term }) => term === name).sourceUrls[0].includes(part), name);
  }
});
