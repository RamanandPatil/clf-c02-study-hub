// Sample AWS pages for the monitor tests. They have the same Markdown structure as
// the real pages (read on 2026-12-26), but the wording is our own.
import { readFileSync } from 'node:fs';
import { realFiles } from '../helpers.mjs';
import { samplePoints } from './sample-points.mjs';

export const syllabus = realFiles()['syllabus.json'];
const BASE = 'https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/';
const anchor = (name) => `<a name="${name}"></a>`;
const filler = 'This sample paragraph stands in for the introduction of the real page. '.repeat(8).trim();

const revisions = `
# Revisions

${filler}

**Topics**
+ [Change History](#clf-02-change-history)

## Change History
${anchor('clf-02-change-history')}

| Version | Publication date | 
| --- | --- | 
| 1.1 | August 28, 2026 | 
| 1.2 | September 24, 2026 | 
| 1.3 | October 29, 2026 | 

## Changes to in- and out-of-scope services

### Services removed from the out-of-scope list
+ Amazon Elastic Transcoder
`;

const guide = `
# AWS Certified Cloud Practitioner (CLF-C02)

${filler} ${filler} ${filler} ${filler} ${filler}

**Topics**
+ [Introduction](#cloud-practitioner-02-intro)

## Exam Content
${anchor('cloud-practitioner-02-exam-content')}

The exam has two kinds of questions:
+ Multiple choice: One right answer and three wrong answers
+ Multiple response: Two or more right answers in a list of five or more

A blank answer is wrong. The exam includes 50 questions that affect your score.

### Unscored Content
${anchor('cloud-practitioner-02-unscored-content')}

The exam includes 15 unscored questions, which are only a trial for AWS.

### Exam Results
${anchor('cloud-practitioner-02-exam-results')}

You get a scaled score of 100–1,000. The minimum passing score is 700.

## Content Outline

${syllabus.domains.map((d, i) => `+ [Content Domain ${i + 1}: ${d.title} (${d.weight}% of scored content)](cloud-practitioner-02-domain${i + 1}.md)`).join('\n')}
`;

// A fixed map that fits the sample points. The real one changes when the monitor saves a change of AWS.
export const objectiveMap = JSON.parse(readFileSync(new URL('sample-map.json', import.meta.url), 'utf8'));

const bullets = (points) => points.map((point) => `+ ${point}`).join('\n');
const domain = (d, i) => `
# Content Domain ${i + 1}: ${d.title}

Domain ${i + 1} is one part of the exam and represents ${d.weight}% of the scored content on the exam.

**Topics**
${d.tasks.map((t) => `+ [Task Statement ${t.id}: ${samplePoints[t.id].title}.](#cloud-practitioner-02-task${t.id})`).join('\n')}

${d.tasks.map((t) => `## Task Statement ${t.id}: ${samplePoints[t.id].title}.
${anchor(`cloud-practitioner-02-task${t.id}`)}

Knowledge of:
${bullets(samplePoints[t.id].knowledge)}

Skills in:
${bullets(samplePoints[t.id].skills)}
`).join('\n')}`;

const services = (title, groups) => `
# ${title}

${filler} ${filler}

**Topics**
${Object.keys(groups).map((g) => `+ [${g}](#x)`).join('\n')}

${Object.entries(groups).map(([g, names]) => `## ${g}\n${anchor(g)}\n${names.map((n) => `+ ${n.name ?? n}`).join('\n')}`).join('\n\n')}
`;

const page = (body) => `<!DOCTYPE html><html><head><title>Coming Soon to AWS Certification: Exam</title>
<script>var tracking = "Cloud Practitioner ${'x'.repeat(5000)}";</script></head><body>${body}<p>${filler}</p></body></html>`;

export const blogItem = (title, slug, body) => `<item><title>${title}</title><link>https://aws.amazon.com/blogs/training-and-certification/${slug}/</link>
<pubDate>Mon, 09 Nov 2026 21:10:30 +0000</pubDate><description>${body}</description></item>`;
export const feed = (...items) => `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Blog</title><description>${filler} ${filler}</description>${items.join('\n')}</channel></rss>`;

/** A fresh set of sample pages: { url: text }. */
export function samplePages() {
  const pages = {
    [`${BASE}clf-02-revisions.md`]: revisions,
    [`${BASE}cloud-practitioner-02.md`]: guide,
    [`${BASE}clf-02-in-scope-services.md`]: services('In-Scope AWS Services', Object.groupBy(syllabus.inScopeServices, (service) => service.category)),
    [`${BASE}clf-02-out-of-scope-services.md`]: services('Out-of-Scope AWS Services', {
      Analytics: ['AWS Clean Rooms', 'Amazon Kinesis'], Compute: ['AWS App Runner', 'AWS Serverless Application Repository'],
    }),
    [`${BASE}clf-technologies-concepts.md`]: `
# Technologies and Concepts

${filler} ${filler}

+ APIs
+ AWS shared responsibility model
+ Cost management
+ Elasticity
`,
    'https://aws.amazon.com/certification/certified-cloud-practitioner/':
      page('<h1>AWS Certified Cloud Practitioner</h1><p>AWS Certified Cloud&nbsp;Practitioner checks <b>basic</b> knowledge.</p><p>Exam price: 100 USD</p>'),
    'https://aws.amazon.com/certification/coming-soon/': page('<h1>News</h1><p>AWS Certified CloudOps Engineer is updated.</p>'),
    'https://aws.amazon.com/blogs/training-and-certification/feed/': feed(
      blogItem('New courses', 'new-courses', '&lt;p&gt;Nothing about that exam.&lt;/p&gt;'),
      blogItem('A learning path', 'learning-path', '&lt;p&gt;Then take the Cloud&amp;nbsp;Practitioner exam.&lt;/p&gt;')),
  };
  syllabus.domains.forEach((d, i) => { pages[`${BASE}cloud-practitioner-02-domain${i + 1}.md`] = domain(d, i); });
  return pages;
}

export const url = (name) => (name.startsWith('https') ? name : `${BASE}${name}.md`);

/** The page AWS shows for an address that does not exist. */
export const errorPage = `<!DOCTYPE html><html><head><title>404</title></head><body><h1>Page not found</h1><p>${filler}</p></body></html>`;
