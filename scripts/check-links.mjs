import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, join, relative } from 'node:path';
const root = resolve('dist');
const base = '/help-center/';
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? walk(join(dir, entry.name)) : join(dir, entry.name)))).flat();
}
const failures = [];
for (const file of (await walk(root)).filter(file => file.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const pageUrl = new URL(base + relative(root, file).replace(/index\.html$/, ''), 'https://local.invalid');
    // Reader copies use the standalone article as their link base.
    const before = html.slice(0, match.index);
    const readerSections = [...before.matchAll(/<section[^>]*data-href="([^"]+)"/g)];
    const lastSection = readerSections.at(-1);
    const inReader = lastSection && before.lastIndexOf('</section>') < lastSection.index;
    const url = new URL(match[1].replace(/&amp;/g, '&'), inReader ? new URL(lastSection[1], pageUrl) : pageUrl);
    if (url.origin !== pageUrl.origin) continue;
    if (!url.pathname.startsWith(base)) {
      failures.push(`${file}: outside site base: ${match[1]}`);
      continue;
    }
    const path = resolve(root, decodeURIComponent(url.pathname.slice(base.length)));
    try {
      const info = await stat(path);
      const destination = info.isDirectory() ? join(path, 'index.html') : path;
      await stat(destination);
      if (url.hash && destination.endsWith('.html')) {
        const targetHtml = inReader && match[1].startsWith('#') ? html : await readFile(destination, 'utf8');
        const id = decodeURIComponent(url.hash.slice(1));
        if (![...targetHtml.matchAll(/id="([^"]+)"/g)].some(m => m[1] === id)) {
          failures.push(`${file}: missing anchor: ${match[1]}`);
        }
      }
    } catch {
      failures.push(`${file}: ${match[1]}`);
    }
  }
}
if (failures.length) throw new Error(failures.join('\n'));
process.stdout.write('Built internal links and media paths resolve.\n');
