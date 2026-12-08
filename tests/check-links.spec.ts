import { test } from '@playwright/test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
const checker = fileURLToPath(new URL('../scripts/check-links.mjs', import.meta.url));
async function check(files: Record<string, string>) {
  const cwd = await mkdtemp(join(tmpdir(), 'f3-link-test-'));
  try {
    await mkdir(join(cwd, 'dist'));
    for (const [name, html] of Object.entries(files)) {
      await writeFile(join(cwd, 'dist', name), html);
    }
    return spawnSync(process.execPath, [checker], { cwd, encoding: 'utf8' });
  } finally {
    await rm(cwd, { recursive: true });
  }
}
test('empty output fails rather than reporting successful validation', async () => {
  const result = await check({});
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /No HTML files/);
});
test('reader anchors cannot borrow an id from another article', async () => {
  const result = await check({
    'index.html': '<section data-href="/a.html"><section><p>Nested content</p></section><a href="#helpful-links">Help</a></section><section data-href="/b.html"><h2 id="helpful-links">Help</h2></section>',
    'a.html': '<p>No helpful links heading</p>',
    'b.html': '<h2 id="helpful-links">Help</h2>',
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /missing anchor/);
});
test('anchors in nested reader sections resolve within their own article', async () => {
  const result = await check({
    'index.html': '<section data-href="/a.html"><section><p>Nested content</p></section><a href="#helpful-links">Help</a><h2 id="helpful-links">Help</h2></section>',
    'a.html': '<p>Standalone rendering can use different generated tab ids.</p>',
  });
  assert.equal(result.status, 0, result.stderr);
});
