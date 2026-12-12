import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {validateSourceMap} from './validate-source-map.mjs';
import {advanceState,parseNameStatus,classifyChanges,matches} from './source-report.mjs';
const sha = value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value);
const hash = value => createHash('sha256').update(value).digest('hex');
const allowed = new Set(['F3-Nation/f3-nation','F3-Nation/help-center']);
export function git(root,...args) {return execFileSync('git',['-c','core.hooksPath=/dev/null','-C',root,...args],{encoding:'utf8',maxBuffer:128*1024*1024});}
export function scanRepository(root,base,head,map,repository) {
  if (!sha(base)||!sha(head)) throw new Error('Invalid pinned revision');
  git(root,'merge-base','--is-ancestor',base,head);
  const commits=git(root,'rev-list','--reverse',`${base}..${head}`).trim().split('\n').filter(Boolean);
  const candidates=[];
  for(const commit of commits) {
    // Every commit, not just the endpoint diff: retain changes subsequently reverted.
    const changes=parseNameStatus(git(root,'diff-tree','--root','--no-commit-id','-r','-m','--name-status','-z','-M',commit));
    for(const change of classifyChanges(map,repository,changes)) {
      candidates.push({id:hash(JSON.stringify([repository,commit,change.status,change.paths])),repository,revision:commit,...change});
    }
  }
  return {commits:commits.length,candidates};
}
export function validateState(state) {
  if(!state || state.schemaVersion!==1 || !state.repositories || typeof state.repositories!=='object' || Array.isArray(state.repositories) || !Array.isArray(state.candidates)) throw new Error('Missing/corrupt state: explicit bootstrap required');
  for(const [repository,checkpoint] of Object.entries(state.repositories)) {
    if(!allowed.has(repository)||!checkpoint||!sha(checkpoint.revision)) throw new Error('Invalid checkpoint');
  }
  if(state.mappingAssessments!==undefined && (!Array.isArray(state.mappingAssessments)||state.mappingAssessments.some(a=>!a||!/^[a-f0-9]{64}$/.test(a.mappingHash)||!sha(a.kbRevision)||typeof a.observedAt!=='string')))throw new Error('Invalid retained mapping assessments');
  const ids=new Set();
  for(const candidate of state.candidates) {if(!candidate || typeof candidate.id!=='string'||!candidate.id||!allowed.has(candidate.repository)||!sha(candidate.revision)||!Array.isArray(candidate.paths)||!candidate.paths.every(p=>typeof p==='string')||!Array.isArray(candidate.articles)||!['CANDIDATE','UNKNOWN'].includes(candidate.impact)||ids.has(candidate.id))throw new Error('Invalid/duplicate retained candidate');ids.add(candidate.id);}
  return state;
}
const escape = value => String(value).replace(/[\r\n]/g,' ').replace(/[&<>`]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','`':'&#96;'}[c]));
export function renderReport(report) {
  return `# KB source-change report\n\nObserved: ${report.observedAt}\nKB revision: ${report.kbRevision}\n\nCandidate impacts only; article accuracy and production deployment are NOT verified.\n\n${report.repositories.map(r=>`- ${r.repository}: ${r.base} → ${r.head}; ${r.commits} commits`).join('\n')}\n\n## Coverage gaps\n\n${report.gaps.map(g=>`- ${escape(g)}`).join('\n')||'- None detected by structural checks; this is not proof of complete source coverage.'}\n\n## Retained candidates (not automatically resolved)\n\n${report.candidates.map(c=>`- **${escape(c.impact)}** ${escape(c.repository)} @ ${escape(c.revision)}: ${escape((c.paths||[]).join(' → '))}; articles: ${escape((c.articles||[]).join(', ')||'unmapped / unknown')}`).join('\n')||'- No changed-path candidates in this scan. Unmapped and external coverage limitations still apply.'}\n`;
}
export async function run({kbRoot='.',state,expectedStateCommit,output='source-report-output',fetchRepository}) {
  validateState(state);
  if(!sha(expectedStateCommit)) throw new Error('Expected immutable state commit required');
  const kbRevision=git(kbRoot,'rev-parse','HEAD').trim();
  const paths=new Set(git(kbRoot,'ls-tree','-r','--name-only',kbRevision,'--','src/content/docs').trim().split('\n').filter(p=>/\.(md|mdx)$/.test(p)));
  const raw=git(kbRoot,'show',`${kbRevision}:maintenance/source-map.json`);
  const map=validateSourceMap(JSON.parse(raw),paths);
  const repositories=[...new Set(map.articles.flatMap(a=>a.sources.map(s=>s.repository)))].sort();
  if(!repositories.length) throw new Error('No mapped repositories; baseline required before scanning');
  let next=structuredClone(state);
  const report={schemaVersion:1,observedAt:new Date().toISOString(),kbRevision,mappingHash:hash(raw),repositories:[],gaps:[],candidates:[]};
  const mapped=new Set(map.articles.map(a=>a.article));
  for(const path of paths) if(!mapped.has(path))report.gaps.push(`Unmapped article: ${path}`);
  for(const a of map.articles)if(a.status!=='verified')report.gaps.push(`${a.status} accuracy coverage: ${a.article}`);
  for(const repository of repositories) {
    if(!allowed.has(repository))throw new Error('Repository not approved for this report');
    const base=state.repositories[repository]?.revision;
    if(!sha(base))throw new Error(`Missing checkpoint for ${repository}; explicit bootstrap required`);
    const {root,head}=await fetchRepository(repository);
    const sourcePaths=git(root,'ls-tree','-r','--name-only','-z',head).split('\0').filter(Boolean);
    for(const a of map.articles)for(const source of a.sources)if(source.repository===repository)for(const pattern of source.paths)if(!sourcePaths.some(path=>matches(pattern,path)))report.gaps.push(`No current source path matches ${repository}:${pattern} for ${a.article}`);
    const result=scanRepository(root,base,head,map,repository);
    report.repositories.push({repository,base,head,commits:result.commits});
    next=advanceState(next,{complete:true,repository,revision:head,kbRevision,candidates:result.candidates});
  }
  const assessments=structuredClone(state.mappingAssessments||[]);
  if(state.mappingHash!==report.mappingHash && !assessments.some(a=>a.mappingHash===report.mappingHash))assessments.push({mappingHash:report.mappingHash,kbRevision,observedAt:report.observedAt});
  next.mappingAssessments=assessments;
  for(const assessment of assessments)report.gaps.push(`Unresolved mapping assessment: ${assessment.mappingHash} at KB ${assessment.kbRevision}. Maintainer baseline/re-mapping triage required; changed-path scans do not retroactively verify new mappings.`);
  next.mappingHash=report.mappingHash;
  next.observedAt=report.observedAt;
  report.candidates=next.candidates;
  mkdirSync(output,{recursive:true});
  const packet={schemaVersion:1,expectedStateCommit,state:next,report};
  writeFileSync(join(output,'packet.json'),JSON.stringify(packet,null,2)+'\n');
  writeFileSync(join(output,'report.md'),renderReport(report));
  return packet;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
 const temporary=mkdtempSync(join(tmpdir(),'kb-source-report-'));
 try {
  const [stateFile,expectedStateCommit,output='source-report-output']=process.argv.slice(2);
  if(!stateFile)throw new Error('Usage: node scripts/run-source-report.mjs STATE_JSON EXPECTED_STATE_COMMIT [OUTPUT]');
  await run({state:JSON.parse(readFileSync(stateFile,'utf8')),expectedStateCommit,output,fetchRepository:async repository=>{
   const root=join(temporary,repository.split('/')[1]);mkdirSync(root);
   git(root,'init','--bare');
   git(root,'-c','credential.helper=','fetch','--no-tags',`https://github.com/${repository}.git`,'refs/heads/main');
   return {root,head:git(root,'rev-parse','FETCH_HEAD').trim()};
  }});
 } catch(error){console.error(error.message);process.exitCode=1;} finally{rmSync(temporary,{recursive:true,force:true});}
}
