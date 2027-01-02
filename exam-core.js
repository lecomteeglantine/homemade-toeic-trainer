(function(g){'use strict';
const B=g.HTExamBank,key=B.key||'toeicExamMock_v1',topics=['observation','response','inference','detail','cross','conditions','forms','tense','vocab','connectors','numbers'];
const blank=(history=[])=>({version:1,phase:'idle',index:0,answers:Array(200).fill(null),played:[],faults:[],marked:[],playbackGroup:null,deadline:null,startedAt:null,finishedAt:null,history});
const range=p=>p==='listening'?[0,99]:[100,199];
function begin(s,now=Date.now()){let n=blank(s.history);n.phase='listening';n.deadline=now+2700000;n.startedAt=new Date(now).toISOString();return n}
function reading(s,now=Date.now()){if(s.phase!=='ready')return false;s.phase='reading';s.index=100;s.deadline=now+4500000;return true}
function endListening(s){if(s.phase!=='listening')return false;s.phase='ready';s.index=100;s.deadline=null;return true}
function score(answers){let counts=B.counts.map(()=>0),skills=Object.fromEntries(topics.map(k=>[k,{correct:0,total:0}]));for(const q of B.questions){let r=skills[q.skill];r.total++;if(answers[q.n-1]===q.answer){counts[q.part-1]++;r.correct++}}let l=counts.slice(0,4).reduce((a,b)=>a+b,0),r=counts.slice(4).reduce((a,b)=>a+b,0),scale=n=>Math.round((5+490*n/100)/5)*5;return {counts,l,r,listening:scale(l),reading:scale(r),score:scale(l)+scale(r),skills,omitted:answers.filter(a=>a===null).length}}
const audioGroups=B.groups.filter(x=>x.part<=4);
function finish(s,now=Date.now()){if(s.phase!=='reading')return false;s.phase='done';s.deadline=null;s.finishedAt=new Date(now).toISOString();const audioComplete=s.played.length===audioGroups.length&&s.faults.length===0;s.history=[...s.history,{at:s.finishedAt,...score(s.answers),audioComplete}].slice(-30);return true}
function tick(s,now=Date.now()){if(s.deadline!==null&&now>=s.deadline){if(s.phase==='listening')return endListening(s);if(s.phase==='reading')return finish(s,now)}return false}
function choose(s,i,a,now=Date.now()){if(tick(s,now)||!['listening','reading'].includes(s.phase))return false;let [lo,hi]=range(s.phase);if(i<lo||i>hi||!Number.isInteger(a)||a<0||a>=B.questions[i].opts.length)return false;if(s.phase==='listening'&&B.questions[i].group!==B.questions[s.index].group)return false;s.answers[i]=a;return true}
function move(s,i,now=Date.now()){if(tick(s,now)||!['listening','reading'].includes(s.phase))return false;let [lo,hi]=range(s.phase);if(i<lo||i>hi||!Number.isInteger(i)||s.phase==='listening'&&i<s.index)return false;s.index=i;return true}
function nextListening(s,now=Date.now()){if(tick(s,now)||s.phase!=='listening')return false;let current=B.questions[s.index],group=B.groups.find(x=>x.id===current.group),last=Math.max(...group.ids.map(id=>B.questions.find(q=>q.id===id).n));let next=B.groups.find(x=>x.part<=4&&B.questions.find(q=>q.id===x.ids[0]).n>last);if(!next)return false;s.index=B.questions.find(q=>q.id===next.ids[0]).n-1;return true}
function toggleMarked(s,i,now=Date.now()){if(tick(s,now)||s.phase!=='reading'||!Number.isInteger(i)||i<100||i>=200)return false;if(!Array.isArray(s.marked))s.marked=[];let index=s.marked.indexOf(i);if(index<0)s.marked.push(i);else s.marked.splice(index,1);return true}
function markPlayed(s,id,now=Date.now()){if(tick(s,now)||s.phase!=='listening'||B.questions[s.index].group!==id||s.played.includes(id))return false;s.played.push(id);s.playbackGroup=id;return true}
g.HTExam={key,blank,begin,reading,endListening,score,finish,tick,choose,move,nextListening,toggleMarked,markPlayed,range,audioGroups,topics};
})(typeof window==='undefined'?globalThis:window);
