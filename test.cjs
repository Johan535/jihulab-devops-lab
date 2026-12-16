const {transition,version,states}=require('./flow.js'),assert=require('node:assert/strict');
const visited=new Set();
function visit(s){if(visited.has(s))return;visited.add(s);
 for(const key of Object.keys(states[s][5])){
  const target=transition(s,key);
  if(target==='live')assert.equal(s,'main');
  if(target==='main')assert(['hold','review'].includes(s));
  visit(target);
 }}
visit('issue');assert.equal(visited.size,Object.keys(states).length);
assert.throws(()=>transition('fail','手动发布 v1.4.0'));
assert.equal(version('back'),'v1.3.0');assert.equal(version('ok'),'v1.4.0');console.log(visited.size,'个演练状态通过');
