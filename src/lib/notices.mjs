const instant = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString() === value.replace('Z','.000Z');
const day = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && instant(value+'T00:00:00Z');
export function validateNotices(records, articleIds) {
 if(!Array.isArray(records)) throw Error('Notices must be an array');
 const ids=new Set();
 for(const n of records){
  if(!n || ['id','subject','title','summary','article','owner'].some(k=>typeof n[k]!=='string'||!n[k].trim()))throw Error('Notice requires nonempty identity, text, article and owner');
  if(!/^[a-z0-9-]+$/.test(n.id)||ids.has(n.id))throw Error('Invalid or duplicate notice ID');
  ids.add(n.id);
  if(!['action-required','known-issue'].includes(n.severity)||!['active','resolved','withdrawn'].includes(n.status))throw Error('Invalid notice severity/status');
  if(!instant(n.startsAt)||!instant(n.expiresAt)||Date.parse(n.startsAt)>=Date.parse(n.expiresAt)||!day(n.reviewedAt))throw Error('Invalid notice review date or UTC display window');
  if(!/^(admin|pax|troubleshooting)\/[a-z0-9/-]+$/.test(n.article)||!articleIds.has(n.article))throw Error('Notice must link to an existing browsable article');
 }
 return records;
}
export function isNoticeActive(notice, now=Date.now()) {
 return notice.status==='active' && now>=Date.parse(notice.startsAt) && now<Date.parse(notice.expiresAt);
}
