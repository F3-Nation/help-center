// Pure state transitions: callers persist the report and next state atomically.
export function matches(pattern, path) {
  if (typeof pattern !== 'string' || /[!{}\\]/.test(pattern) || pattern.startsWith('/') || pattern.split('/').includes('..')) throw new Error('Unsupported source glob');
  const parts = pattern.split('/');
  const expression = parts.map((part, index) => {
    if (part === '**') return index === parts.length - 1 ? '.*' : '(?:[^/]+/)*';
    return [...part].map(c => c === '*' ? '[^/]*' : c === '?' ? '[^/]' : c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + (index < parts.length - 1 ? '/' : '');
  }).join('');
  return new RegExp(`^${expression}$`).test(path);
}

export function advanceState(previous, scan) {
  if (!previous || previous.schemaVersion !== 1 || !previous.repositories || !Array.isArray(previous.candidates)) throw new Error('Missing or corrupt state; explicit bootstrap required');
  if (scan.complete !== true || !/^[a-f0-9]{40}$/.test(scan.revision) || !/^[a-f0-9]{40}$/.test(scan.kbRevision) || !Array.isArray(scan.candidates) || !/^[\w.-]+\/[\w.-]+$/.test(scan.repository)) throw new Error('Incomplete scan');
  const candidates = new Map(previous.candidates.map(candidate => [candidate.id, candidate]));
  for (const candidate of scan.candidates) {
    if (!candidate.id) throw new Error('Invalid candidate');
    if (!candidates.has(candidate.id)) candidates.set(candidate.id, candidate);
  }
  return {
    schemaVersion: 1,
    repositories: { ...previous.repositories, [scan.repository]: { revision: scan.revision, kbRevision: scan.kbRevision } },
    candidates: [...candidates.values()].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0),
  };
}

export function parseNameStatus(output) {
  if (output === '') return [];
  const fields = output.split('\0');
  if (fields.pop() !== '') throw new Error('Truncated diff');
  const changes = [];
  while (fields.length) {
    const status = fields.shift();
    if (!/^(A|M|D|T|R\d{1,3}|C\d{1,3})$/.test(status)) throw new Error('Unsupported diff status');
    const count = /^[RC]/.test(status) ? 2 : 1;
    const paths = fields.splice(0, count);
    if (paths.length !== count || paths.some(path => !path)) throw new Error('Truncated diff');
    changes.push({status,paths});
  }
  return changes;
}

export function classifyChanges(map, repository, changes) {
  return changes.map(change => {
    const articles = map.articles.filter(article => article.sources.some(source => source.repository === repository && source.paths.some(pattern => change.paths.some(path => matches(pattern,path))))).map(article => article.article).sort();
    return {...change, articles, impact: articles.length ? 'CANDIDATE' : 'UNKNOWN'};
  });
}
