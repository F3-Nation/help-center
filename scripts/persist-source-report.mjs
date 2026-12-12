import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {validateState,renderReport} from './run-source-report.mjs';
export const stateBranch='kb-report-state';
export async function persist(packet,request) {
 if(packet?.schemaVersion!==1||!/^[a-f0-9]{40}$/.test(packet.expectedStateCommit)||packet.report?.schemaVersion!==1)throw new Error('Invalid report packet');
 validateState(packet.state);
 if(JSON.stringify(packet.state.candidates)!==JSON.stringify(packet.report.candidates))throw new Error('Report/state mismatch');
 const ref=await request('GET',`git/ref/heads/${stateBranch}`);
 if(ref.object.sha!==packet.expectedStateCommit)throw new Error('State advanced concurrently; rescan instead of overwriting');
 const parent=await request('GET',`git/commits/${packet.expectedStateCommit}`);
 // Git stores report, unresolved candidates and checkpoints in one commit/ref update.
 const tree=await request('POST','git/trees',{base_tree:parent.tree.sha,tree:[
  {path:'state.json',mode:'100644',type:'blob',content:JSON.stringify(packet.state,null,2)+'\n'},
  {path:'report.json',mode:'100644',type:'blob',content:JSON.stringify(packet.report,null,2)+'\n'},
  {path:'report.md',mode:'100644',type:'blob',content:renderReport(packet.report)},
 ]});
 const commit=await request('POST','git/commits',{message:'chore: record KB source-change scan',tree:tree.sha,parents:[packet.expectedStateCommit]});
 // Never force: a competing sibling commit makes this update fail safely.
 await request('PATCH',`git/refs/heads/${stateBranch}`,{sha:commit.sha,force:false});
 return commit.sha;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href) {
 try {
  if(process.env.GITHUB_REPOSITORY!=='F3-Nation/help-center'||!process.env.GH_TOKEN)throw new Error('Only the help-center persistence job may write state');
  const request=async(method,path,body)=>{
   const response=await fetch(`https://api.github.com/repos/F3-Nation/help-center/${path}`,{method,signal:AbortSignal.timeout(30000),headers:{'Content-Type':'application/json',Authorization:`Bearer ${process.env.GH_TOKEN}`,Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},...(body?{body:JSON.stringify(body)}:{})});
   if(!response.ok)throw new Error(`State API ${method} failed (${response.status}); checkpoint not confirmed`);
   return response.json();
  };
  await persist(JSON.parse(readFileSync(process.argv[2],'utf8')),request);
 }catch(error){console.error(error.message);process.exitCode=1;}
}
