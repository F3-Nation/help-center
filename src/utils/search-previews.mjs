// Prefer a compact passage matching the query over a frequently repeated heading term.
const tokens = text => text.toLocaleLowerCase().match(/[\p{L}\p{N}]+/gu) || [];
const escape = text => text.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function refineSearchPreviews(result, query) {
 const terms = [...new Set(tokens(query))];
 if (!terms.length || !result.content || !result.sub_results?.length) return;
 const words = result.content.split(/\s+/u);
 const phrase = tokens(query).join(' ');
 const candidates = result.sub_results.map(sub => {
  const start = sub.anchor?.location ?? 0;
  const end = result.anchors?.find(a => a.location > start && /^h[1-6]$/.test(a.element))?.location ?? words.length;
  const section = words.slice(start, end);
  let best = { score: -1, coverage: 0, text: '' };
  for (let i = 0; i < section.length; i++) {
   if (!tokens(section[i]).some(t => terms.includes(t))) continue;
   const snippet = section.slice(Math.max(0, i - 10), Math.max(0, i - 10) + 36).join(' ');
   const normalized = tokens(snippet);
   const coverage = terms.filter(t => normalized.includes(t)).length;
   const score = coverage * 100 + ((' ' + normalized.join(' ') + ' ').includes(' ' + phrase + ' ') ? 1000 : 0);
   if (score > best.score) best = { score, coverage, text: snippet };
  }
  return { sub, ...best };
 });
 const max = Math.max(...candidates.map(c => c.coverage));
 // Keep Pagefind’s own stemming/prefix previews when a literal query is incomplete.
 if (terms.length < 2 || max < terms.length) return;
 const selected = candidates.filter(c => c.coverage === max).sort((a,b) => b.score-a.score);
 for (const item of selected) {
  item.sub.plain_excerpt = item.text;
  item.sub.excerpt = item.text.split(/([\p{L}\p{N}]+)/u).map(t => terms.includes(t.toLocaleLowerCase()) ? `<mark>${escape(t)}</mark>` : escape(t)).join('');
 }
 result.sub_results = selected.map(c => c.sub);
 result.excerpt = selected[0].sub.excerpt;
 result.plain_excerpt = selected[0].text;
}
