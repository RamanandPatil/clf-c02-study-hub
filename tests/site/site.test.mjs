import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { DEFAULT_PAGE, GROUPS, PAGES } from '../../site/js/core/pages.js';
import { buildHash, parseHash } from '../../site/js/core/router.js';
import { sourceName } from '../../site/js/core/sources.js';
import { parseInline } from '../../site/js/core/ui.js';
import { realFiles } from '../helpers.mjs';

const site = new URL('../../site/', import.meta.url);
const read = (path) => readFile(new URL(path, site), 'utf8');

test('every page has a code file with render() and a style file', async () => {
  assert.equal(PAGES.length, 21);
  assert.equal(new Set(PAGES.map((page) => page.id)).size, PAGES.length);
  for (const page of PAGES) {
    const module = await import(new URL(`js/pages/${page.id}.js`, site));
    assert.equal(typeof module.render, 'function', page.id);
    await read(`css/pages/${page.id}.css`);
    assert.ok(page.group === null || GROUPS.includes(page.group), page.id);
  }
});

test('there are no page files that the menu does not know', async () => {
  const ids = PAGES.map((page) => page.id).sort();
  assert.deepEqual((await readdir(new URL('js/pages/', site))).map((name) => name.replace('.js', '')).sort(), ids);
  assert.deepEqual((await readdir(new URL('css/pages/', site))).map((name) => name.replace('.css', '')).sort(), ids);
});

test('hash routes', () => {
  assert.deepEqual(parseHash(''), { id: DEFAULT_PAGE, params: [], query: {} });
  assert.deepEqual(parseHash('#/'), { id: DEFAULT_PAGE, params: [], query: {} });
  assert.deepEqual(parseHash('#/learn/1.1.1?from=today'), { id: 'learn', params: ['1.1.1'], query: { from: 'today' } });
  assert.deepEqual(parseHash('#/search?q=a%3Fb%20%26c'), { id: 'search', params: [], query: { q: 'a?b &c' } });
  assert.equal(parseHash('#/%E0%A4%A').id, '%E0%A4%A');
  assert.deepEqual(parseHash(buildHash('learn', ['a/b'], { q: 'x&y' })), { id: 'learn', params: ['a/b'], query: { q: 'x&y' } });
});

test('index.html and css use relative links, so the sub-path works', async () => {
  const html = await read('index.html');
  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) assert.doesNotMatch(link, /^\//, link);
  assert.doesNotMatch(await read('css/base.css'), /url\(\s*['"]?\//);
  assert.match(html, /Not affiliated with or endorsed by AWS/);
});

test('sw.js has the build marker that deploy.yml replaces', async () => {
  assert.match(await read('sw.js'), /'__BUILD_ID__'/);
  assert.match(await readFile(new URL('../../.github/workflows/deploy.yml', import.meta.url), 'utf8'), /__BUILD_ID__/);
});

test('rich text: bold, code and safe links only', () => {
  assert.deepEqual(parseInline('a **b** `c` [d](https://e.com)'), [
    { type: 'text', text: 'a ' }, { type: 'bold', text: 'b' }, { type: 'text', text: ' ' },
    { type: 'code', text: 'c' }, { type: 'text', text: ' ' }, { type: 'link', text: 'd', href: 'https://e.com' },
  ]);
  for (const text of ['[x](javascript:alert(1))', '<b>x</b>', '2 * 3 ** 4']) assert.deepEqual(parseInline(text), [{ type: 'text', text }]);
});

test('no code can put HTML or an inline style into the page', async () => {
  const files = (await readdir(new URL('js/', site), { recursive: true })).filter((name) => name.endsWith('.js'));
  assert.ok(files.length > 25);
  for (const name of files) assert.doesNotMatch(await read(`js/${name}`), /innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\(|new Function|setAttribute\('style'/, name);
  const html = await read('index.html');
  assert.doesNotMatch(html, /unsafe-|\sstyle=|\son\w+=/);
  assert.match(html, /object-src 'none'; base-uri 'none'/);
});

test('index.html starts the download of every module that the first page needs', async () => {
  const wanted = new Set();
  const follow = async (path) => {
    if (wanted.has(path)) return;
    wanted.add(path);
    for (const [, target] of (await read(path)).matchAll(/^(?:import|\}) .*?from '(\.[^']+)';$/gm)) await follow(new URL(target, `http://x/${path}`).pathname.slice(1));
  };
  await follow('js/core/app.js');
  await follow('js/pages/quiz.js');
  wanted.delete('js/core/app.js');
  assert.deepEqual([...(await read('index.html')).matchAll(/rel="modulepreload" href="([^"]+)"/g)].map(([, path]) => path).sort(), [...wanted].sort());
});

test('a source has a name that people can read', () => {
  for (const [url, name] of [
    ['https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html', 'AWS docs: Amazon S3, storage class intro'],
    ['https://docs.aws.amazon.com/vpc/latest/tgw/what-is-transit-gateway.html', 'AWS docs: AWS Transit Gateway, what is transit gateway'],
    ['https://docs.aws.amazon.com/lambda/latest/dg/welcome.html', 'AWS docs: AWS Lambda, introduction'],
    ['https://docs.aws.amazon.com/whitepapers/latest/aws-overview/analytics.html', 'AWS whitepaper: AWS overview, analytics'],
    ['https://aws.amazon.com/premiumsupport/plans/', 'AWS: AWS Support, plans'],
    ['https://aws.amazon.com/', 'AWS: start page'],
    ['https://docs.aws.amazon.com/toString/latest/some-page.html', 'AWS docs: To string, some page'],
    ['https://example.com/a-page', 'example.com: A page'],
    ['not an address', 'not an address'],
  ]) assert.equal(sourceName(url), name);
});

test('every source of the content has a name, and few names are used twice', () => {
  const names = new Map();
  const walk = (value) => {
    if (!value || typeof value !== 'object') return;
    for (const url of value.sourceUrls ?? []) names.set(url, sourceName(url));
    Object.values(value).forEach(walk);
  };
  walk(realFiles());
  assert.ok(names.size > 600);
  for (const [url, name] of names) assert.match(name, /^AWS[^:]*: \S/, url);
  assert.ok(names.size - new Set(names.values()).size <= names.size / 50);
});
