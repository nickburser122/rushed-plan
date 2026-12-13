export function runPortfolio(Engine){
const check=(v,msg)=>{if(!v)throw Error(msg)};
const file={app:'mashwar',v:1,data:{v:1,seed:7,live:true,set:{cap:2,cons:1,strictT:0,genS:0,team:{main:[2,2],con:[2,1]}},
days:[null,4,4,3,null,null,null].map((cap,i)=>({on:i>0&&i<6,cap})),
people:Array.from({length:10},(_,i)=>({id:'x'+(i+1),name:'M'+i,pool:+(i>=5),g:[2,3,5,8,9].includes(i)?'f':'m',on:true,off:i===7?[1,2,3]:[5,6].includes(i)?[1,2]:[],fav:i===8?'near':'any',target:i===8?1:null})),
places:[[1,2,1],[1,1,0],[2,1,0],[2,0,1],[3,0,2],[3,0,1],[5,null,null],[-1,null,null],[-1,2,1]].map(([day,c,a],i)=>({id:'x'+(20+i),name:'L'+i,type:i===8?'con':'main',dist:i<2||i===8?'far':i<6?'near':'mid',day,c,a})),
rules:[2,3,4,10,9,6].map((m,i)=>({t:'pin',a:'x'+m,b:'x'+(20+i),s:1}))}};
const opts={plans:1,timeBudgetMs:800,explain:false};
const r=Engine.solve(file,opts),p=r.plans[0];
check(r.achieved===9&&p.eval.hardCount===0,'nine visits');
check([...p.counts.values()].every(x=>x===2),'weekly cap');
for(const [i,m] of [2,3,4,10,9,6].entries())check(p.rows.some(x=>x.day===1+Math.floor(i/2)&&x.loc.id===20+i&&x.team.includes(m)),'pin '+m);
const s=Engine.fromMashwar(file);
s.gmaxOn=false;
s.members[8].vmode='exact';s.members[8].vmin=1;
const q=Engine.solve(s,opts).plans[0];
check(q.rows.length===9&&q.counts.get(9)===1&&!q.eval.hardCount,'exact target');
const b={v:3,days:Array.from({length:7},(_,i)=>({on:i<3})),members:[{id:1,pool:1,off:[]},{id:2,pool:1,off:[]}],locations:[0,1].map(i=>({id:30+i,type:'main',name:'site'+i,visits:1,maxExtra:1,allowedDays:i?[1,2]:[0,1],seats:{1:1,2:0},repeat:{people:'any',days:'separate'}})),rest:{rest:0,maxRun:1},extraVisits:1,useAllDays:true};
const z=Engine.solve(b,opts);
check(z.achieved===3&&z.plans[0].eval.hardCount===0,'extra covers third day');
return [r.status,r.achieved,q.rows.length,z.achieved];
}