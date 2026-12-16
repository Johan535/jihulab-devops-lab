const $=id=>document.getElementById(id);
let current,events;
function show(s,action){
 current=s;
 const [step,role,title,desc,trace,options]=states[s];
 events.push([new Date().toLocaleTimeString('zh-CN'),action,title,version(s),trace]);
 $('path').innerHTML=['议题','合并请求','流水线','预览','发布','验收'].map((v,i)=>{
 const done=i<step||i===step&&!Object.keys(options).length;
 const bad=i===step&&['fail','retry'].includes(s);
 return '<li class="'+(done?'done':bad?'bad':i===step?'now':'')+'"><i>'+(done?'✓':bad?'×':i+1)+'</i>'+v+'</li>';
 }).join('');
 for(const [id,val] of Object.entries({role,title,desc,trace,version:version(s),ref:'议题 #42'}))$(id).textContent=val;
 $('buttons').replaceChildren();
 const add=(text,fn)=>{let btn=document.createElement('button');btn.textContent=text;btn.onclick=fn;if(!$('buttons').children.length)btn.className='primary';$('buttons').append(btn)};
 for(const key of Object.keys(options))add(key,()=>show(transition(current,key),key));
 if(!Object.keys(options).length)add('保存验收记录',download);
 const row=document.createElement('li');row.textContent=action;$('log').append(row);$('log').scrollTop=$('log').scrollHeight;
}
function reset(){events=[];$('log').replaceChildren();show('issue','创建议题 #42')}
function download(){const a=document.createElement('a');a.download='验收记录.md';a.href=URL.createObjectURL(new Blob(['# 极狐 GitLab 发布演练 · 个人模拟记录\n\n'+events.map(([time,action,title,v,trace])=>'## '+time+'　'+action+'\n\n'+title+'　·　生产版本 '+v+'\n\n    '+trace.replaceAll('\n','\n    ')).join('\n\n')] ,{type:'text/markdown;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
$('reset').onclick=reset;$('export').onclick=download;reset();
