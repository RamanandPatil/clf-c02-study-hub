// Shared by the tests.
import { readFileSync } from 'node:fs';
import { readData } from '../scripts/lib/content.mjs';

const real = await readData();
/** A fresh copy of the real data files, safe to change in a test. */
export const realFiles = () => structuredClone(real.files);
export const realReadErrors = real.errors;

const schema = readFileSync(new URL('../docs/CONTENT_SCHEMA.md', import.meta.url), 'utf8');
/** The examples of docs/CONTENT_SCHEMA.md: { path: file }. For tests that need content which may not be written yet. */
export const exampleFiles = () => Object.fromEntries([...schema.matchAll(/<!-- example: (\S+) -->\s*```json\r?\n([\s\S]*?)\r?\n```/g)].map(([, path, json]) => [path, JSON.parse(json)]));

export function memoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => { map.set(key, String(value)); },
    removeItem: (key) => { map.delete(key); },
  };
}

/** A valid question with a unique text. */
export function question(id, objectiveId, stem, overrides = {}) {
  return {
    id, objectiveIds: [objectiveId], status: 'verified', sourceUrls: ['https://docs.aws.amazon.com/'],
    lastVerified: '2026-12-25', guideVersion: '1.3', type: 'multiple-choice', style: 'recall', difficulty: 'easy', stem,
    options: ['a', 'b', 'c', 'd'].map((option) => ({ id: option, text: `Text ${option}`, explanation: `Reason ${option} is here.` })),
    correct: ['a'], clue: 'A clue.', ...overrides,
  };
}
