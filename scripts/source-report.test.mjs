import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceState, matches } from './source-report.mjs';

test('glob contract includes zero segments and excludes sibling segments', () => {
  assert.equal(matches('src/**/a?.ts', 'src/a1.ts'), true);
  assert.equal(matches('src/*.ts', 'src/nested/a.ts'), false);
  assert.throws(() => matches('!src/**', 'src/a.ts'));
});

test('failed report cannot advance checkpoint or mutate previous state', () => {
  const previous = { schemaVersion: 1, repositories: {}, candidates: [] };
  assert.throws(() => advanceState(previous, { complete: false }));
  assert.deepEqual(previous.repositories, {});
});

test('successful scans retain unresolved candidates and deduplicate retries', () => {
  const previous = { schemaVersion: 1, repositories: {}, candidates: [{ id: 'old' }] };
  const scan = { complete: true, repository: 'F3-Nation/f3-nation', revision: 'a'.repeat(40), kbRevision: 'b'.repeat(40), candidates: [{ id: 'new' }] };
  const next = advanceState(previous, scan);
  assert.deepEqual(next.candidates.map(c => c.id), ['new', 'old']);
  assert.deepEqual(advanceState(next, scan), next);
  assert.deepEqual(previous.repositories, {});
});

test('missing and corrupt state fail closed', () => {
  for (const state of [null, {}, { schemaVersion: 2, repositories: {}, candidates: [] }]) {
    assert.throws(() => advanceState(state, { complete: true }));
  }
});
