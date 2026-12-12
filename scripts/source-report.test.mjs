import test from 'node:test';
import assert from 'node:assert/strict';
import { advanceState, matches } from './source-report.mjs';

test('glob contract includes zero segments and excludes sibling segments', () => {
  assert.equal(matches('src/**/a?.ts', 'src/a1.ts'), true);
  assert.equal(matches('src/*.ts', 'src/nested/a.ts'), false);
  assert.throws(() => matches('!src/**', 'src/a.ts'));
});

test('star matches zero or more non-slash characters', () => {
  assert.equal(matches('src/foo*.ts', 'src/foo.ts'), true);
  assert.equal(matches('src/foo*.ts', 'src/foobar.ts'), true);
  assert.equal(matches('src/foo*.ts', 'src/foo/bar.ts'), false);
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

test('rename impacts both old and new mappings; unmapped remains unknown', async () => {
  const { classifyChanges } = await import('./source-report.mjs');
  const map = {articles:[{article:'old.md',sources:[{repository:'F3-Nation/f3-nation',paths:['old/**']}]},{article:'new.md',sources:[{repository:'F3-Nation/f3-nation',paths:['new/**']}]}]};
  const result = classifyChanges(map, 'F3-Nation/f3-nation', [{status:'R100',paths:['old/a.ts','new/a.ts']},{status:'D',paths:['other.ts']}]);
  assert.deepEqual(result[0].articles,['new.md','old.md']);
  assert.equal(result[1].impact,'UNKNOWN');
});

test('truncated rename and unsupported diff status fail closed', async () => {
  const { parseNameStatus } = await import('./source-report.mjs');
  assert.throws(()=>parseNameStatus('R100\0old.ts\0'));
  assert.throws(()=>parseNameStatus('X\0file.ts\0'));
  assert.deepEqual(parseNameStatus('D\0gone.ts\0'),[{status:'D',paths:['gone.ts']}]);
});
