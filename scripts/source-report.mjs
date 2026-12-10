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
