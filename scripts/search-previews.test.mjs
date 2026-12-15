import { test } from 'node:test';
import assert from 'node:assert/strict';
import { refineSearchPreviews } from '../src/utils/search-previews.mjs';

test('full phrase beats a repeated heading term and keeps its section URL', () => {
 const result = {content:'Q Q Q Q Take myself off Q now',anchors:[{element:'h2',location:0},{element:'h3',location:4}],sub_results:[{url:'#q',anchor:{location:0}},{url:'#remove',anchor:{location:4}}]};
 refineSearchPreviews(result,'take myself off q');
 assert.deepEqual(result.sub_results.map(s=>s.url),['#remove']);
 assert.match(result.excerpt, /<mark>myself<\/mark>/);
});

test('article text is escaped, not interpreted as HTML', () => {
 const result={content:'Use <script>alert(1)</script> for details',anchors:[],sub_results:[{url:'#safe'}]};
 refineSearchPreviews(result,'use details');
 assert.ok(result.excerpt.includes('&lt;script&gt;'));
 assert.ok(!result.excerpt.includes('<script>'));
});

test('unmatched or empty queries preserve default previews', () => {
 for(const query of ['', 'absent']){
  const result={content:'known text',excerpt:'original',sub_results:[{url:'#known',excerpt:'original'}]};
  const original=structuredClone(result); refineSearchPreviews(result,query);assert.deepEqual(result,original);
 }
});

test('stemmed and prefix matches retain native previews', () => {
 const result={content:'workout Q details',excerpt:'native stemmed preview',sub_results:[{url:'#workout',excerpt:'native stemmed preview'}]};
 const original=structuredClone(result);refineSearchPreviews(result,'workouts q');assert.deepEqual(result,original);
});
