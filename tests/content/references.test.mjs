import test from 'node:test';
import assert from 'node:assert/strict';
import { realFiles } from '../helpers.mjs';

const LINK = /\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g;
const lessons = Object.entries(realFiles())
  .filter(([path]) => path.startsWith('lessons/'))
  .flatMap(([, file]) => file.items);
const linksIn = (text) => [...text.matchAll(LINK)].map(([, name, url]) => ({ name, url }));
const sections = (lesson) => ({
  steps: lesson.howItWorks.steps.map((step) => step.text),
  services: lesson.onAws.map((entry) => entry.what),
  tradeoffs: lesson.tradeoffs.map((entry) => entry.text),
});

test('every lesson links to an AWS page in its steps', () => {
  const without = lessons.filter((lesson) => sections(lesson).steps.flatMap(linksIn).length === 0);
  assert.deepEqual(without.map((lesson) => lesson.id), []);
});

test('every link in a lesson text is an AWS page with a readable name, and is in sourceUrls', () => {
  for (const lesson of lessons) {
    for (const { name, url } of Object.values(sections(lesson)).flat().flatMap(linksIn)) {
      assert.match(new URL(url).hostname, /^(docs\.)?aws\.amazon\.com$/, `${lesson.id}: ${url}`);
      assert.doesNotMatch(name, /^https?:/, `${lesson.id}: ${url} needs a name`);
      assert.ok(lesson.sourceUrls.includes(url), `${lesson.id}: ${url} is not in sourceUrls`);
    }
  }
});

test('texts that are copied into prompts and notes have no links', () => {
  for (const lesson of lessons) {
    const texts = [lesson.oneSentence, lesson.analogy, lesson.memoryHook, ...lesson.rememberThis];
    assert.deepEqual(texts.filter(Boolean).map(String).flatMap(linksIn), [], lesson.id);
  }
});
