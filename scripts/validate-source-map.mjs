import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const requireValue = (condition, message) => { if (!condition) throw new Error(message); };
const object = value => value !== null && typeof value === 'object' && !Array.isArray(value);
export function validatePattern(pattern) {
  requireValue(typeof pattern === 'string' && pattern.length > 0 && !/[!{}\[\]\\]/.test(pattern), 'Unsupported source pattern');
  requireValue(pattern.split('/').every(segment => segment && segment !== '.' && segment !== '..' && (!segment.includes('**') || segment === '**')), 'Invalid pattern segments');
}
export function validateSourceMap(map, articlePaths) {
  requireValue(object(map) && map.schemaVersion === 1 && Array.isArray(map.articles), 'Expected source-map schemaVersion 1');
  const seen = new Set();
  for (const entry of map.articles) {
    requireValue(object(entry), 'Invalid article entry');
    requireValue(typeof entry.article === 'string' && /^src\/content\/docs\/.+\.(md|mdx)$/.test(entry.article) && entry.article.split('/').every(p => p && p !== '..' && p !== '.') && !entry.article.includes('\\') && articlePaths.has(entry.article), 'Article must exist in pinned KB tree');
    requireValue(!seen.has(entry.article), 'Duplicate article'); seen.add(entry.article);
    requireValue(['verified','provisional','external-only'].includes(entry.status), 'Invalid status');
    requireValue(typeof entry.limitations === 'string' && entry.limitations.trim().length > 0, 'Missing limitations');
    requireValue(entry.accuracyReviewedAt === null || (typeof entry.accuracyReviewedAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry.accuracyReviewedAt) && Number.isFinite(Date.parse(entry.accuracyReviewedAt)) && new Date(entry.accuracyReviewedAt).toISOString().slice(0,10) === entry.accuracyReviewedAt), 'Invalid review date');
    requireValue(Array.isArray(entry.sources), 'Missing sources');
    requireValue(entry.status !== 'external-only' || entry.sources.length === 0, 'External-only must have no code sources');
    requireValue(entry.status !== 'verified' || (entry.sources.length > 0 && entry.accuracyReviewedAt !== null), 'Verified requires review evidence');
    const repositories = new Set();
    for (const source of entry.sources) {
      requireValue(object(source) && typeof source.repository === 'string' && /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(source.repository), 'Invalid repository');
      requireValue(!repositories.has(source.repository.toLowerCase()), 'Duplicate repository'); repositories.add(source.repository.toLowerCase());
      requireValue(Array.isArray(source.paths) && source.paths.length > 0, 'Missing source paths'); source.paths.forEach(validatePattern);
      requireValue(source.accuracyReviewedRevision === null || (typeof source.accuracyReviewedRevision === 'string' && /^[a-fA-F0-9]{40}$/.test(source.accuracyReviewedRevision)), 'Invalid immutable review revision');
      requireValue(entry.status !== 'verified' || source.accuracyReviewedRevision !== null, 'Verified requires every source revision');
    }
  }
  return map;
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const [file = 'maintenance/source-map.json', kbRoot = '.'] = process.argv.slice(2);
    const paths = new Set(execFileSync('git', ['-C', kbRoot, 'ls-files', '-z', '--', 'src/content/docs'], {encoding:'utf8'}).split('\0').filter(Boolean));
    const map = validateSourceMap(JSON.parse(readFileSync(file, 'utf8')), paths);
    console.log(`Valid v1 mapping structure: ${map.articles.length} entries. Article accuracy NOT verified.`);
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
