import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {git,scanRepository,run} from './run-source-report.mjs';
import {persist} from './persist-source-report.mjs';
function fixture(){const root=mkdtempSync(join(tmpdir(),'kb-watch-test-'));git(root,'init');git(root,'config','user.email','fixture@example.invalid');git(root,'config','user.name','Fixture');writeFileSync(join(root,'a.txt'),'old');git(root,'add','.');git(root,'commit','-m','base');return root;}
test('scan catches reverted changes and renames; unrelated paths remain unknown',()=>{const root=fixture();try{const base=git(root,'rev-parse','HEAD').trim();writeFileSync(join(root,'a.txt'),'new');git(root,'commit','-am','change');git(root,'revert','--no-edit','HEAD');git(root,'mv','a.txt','b.txt');git(root,'commit','-m','rename');const head=git(root,'rev-parse','HEAD').trim();const map={articles:[{article:'a.md',sources:[{repository:'F3-Nation/f3-nation',paths:['a.txt']}]}]};const result=scanRepository(root,base,head,map,'F3-Nation/f3-nation');assert.equal(result.commits,3);assert.equal(result.candidates.length,3);assert.deepEqual(result.candidates.at(-1).paths,['a.txt','b.txt']);assert.equal(result.candidates[0].impact,'CANDIDATE');assert.throws(()=>scanRepository(root,head,base,map,'F3-Nation/f3-nation'));}finally{rmSync(root,{recursive:true,force:true});}});
function packet(){return {schemaVersion:1,expectedStateCommit:'a'.repeat(40),state:{schemaVersion:1,repositories:{},candidates:[]},report:{schemaVersion:1,observedAt:'2026-12-10',kbRevision:'b'.repeat(40),repositories:[],gaps:[],candidates:[]}};}
test('persistence refuses concurrent state before any write',async()=>{const calls=[];await assert.rejects(persist(packet(),async(method,path)=>{calls.push(method);return {object:{sha:'c'.repeat(40)}};}),/concurrently/);assert.deepEqual(calls,['GET']);});
test('report and state share one tree/commit, non-force reference update last',async()=>{const calls=[];await persist(packet(),async(method,path,body)=>{calls.push({method,path,body});if(path.includes('/ref/'))return {object:{sha:'a'.repeat(40)}};if(method==='GET')return {tree:{sha:'d'.repeat(40)}};return {sha:'e'.repeat(40)};});assert.equal(calls[2].body.tree.length,3);assert.deepEqual(calls[3].body.parents,['a'.repeat(40)]);assert.deepEqual(calls.at(-1).body,{sha:'e'.repeat(40),force:false});});
test('failed tree storage never attempts checkpoint update',async()=>{const calls=[];await assert.rejects(persist(packet(),async(method,path)=>{calls.push(method);if(path.includes('/ref/'))return {object:{sha:'a'.repeat(40)}};if(method==='GET')return {tree:{sha:'d'.repeat(40)}};throw new Error('storage failure');}));assert.equal(calls.includes('PATCH'),false);});

test('complete local scan reports gaps, preserves unresolved candidates and never edits mapping',async()=>{
 const root=fixture(); const source=fixture();
 try{
  const {mkdirSync,readFileSync,existsSync}=await import('node:fs');
  mkdirSync(join(root,'src/content/docs/pax'),{recursive:true});mkdirSync(join(root,'maintenance'));
  writeFileSync(join(root,'src/content/docs/pax/a.md'),'---\ntitle: A\n---\nA');
  writeFileSync(join(root,'src/content/docs/pax/unmapped.md'),'Unknown');
  const map={schemaVersion:1,articles:[{article:'src/content/docs/pax/a.md',status:'provisional',sources:[{repository:'F3-Nation/f3-nation',paths:['a.txt'],accuracyReviewedRevision:null}],accuracyReviewedAt:null,limitations:'Mapping only.'}]};
  const original=JSON.stringify(map);writeFileSync(join(root,'maintenance/source-map.json'),original);git(root,'add','.');git(root,'commit','-m','mapping');
  const base=git(source,'rev-parse','HEAD').trim();writeFileSync(join(source,'a.txt'),'new');git(source,'commit','-am','change');const head=git(source,'rev-parse','HEAD').trim();
  const previous={schemaVersion:1,repositories:{'F3-Nation/f3-nation':{revision:base}},candidates:[{id:'retained',repository:'F3-Nation/f3-nation',revision:base,paths:['older.ts'],articles:[],impact:'UNKNOWN'}]};
  const options={kbRoot:root,state:previous,expectedStateCommit:'a'.repeat(40),output:join(root,'out'),fetchRepository:async()=>({root:source,head})};
  const result=await run(options);
  assert.equal(result.state.candidates.length,2);assert.equal(result.state.repositories['F3-Nation/f3-nation'].revision,head);
  assert.ok(result.report.gaps.some(g=>g.includes('unmapped.md')));
  assert.equal(readFileSync(join(root,'maintenance/source-map.json'),'utf8'),original);
  assert.equal(previous.repositories['F3-Nation/f3-nation'].revision,base);
  assert.equal(result.state.mappingAssessments.length,1);
  const repeated=await run({...options,state:result.state,output:join(root,'repeated')});
  assert.equal(repeated.state.mappingAssessments.length,1);
  assert.ok(repeated.report.gaps.some(g=>g.includes('Unresolved mapping assessment')));
  const triaged=await run({...options,state:{...repeated.state,mappingAssessments:[]},output:join(root,'triaged')});
  assert.equal(triaged.report.gaps.some(g=>g.includes('Unresolved mapping assessment')),false);
  await assert.rejects(run({...options,output:join(root,'failed'),fetchRepository:async()=>{throw new Error('read failed');}}));
  assert.equal(existsSync(join(root,'failed/packet.json')),false);
 }finally{rmSync(root,{recursive:true,force:true});rmSync(source,{recursive:true,force:true});}
});
