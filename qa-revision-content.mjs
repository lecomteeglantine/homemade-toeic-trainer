#!/usr/bin/env node
import fs from "node:fs";
import vm from "node:vm";

const root=process.cwd(),store=new Map(),storage={
 getItem:key=>store.has(key)?store.get(key):null,
 setItem:(key,value)=>store.set(key,String(value)),
 removeItem:key=>store.delete(key)
};
const document={readyState:"loading",addEventListener(){}},window={localStorage:storage,document};
window.window=window;
const context={window,document,localStorage:storage,console,Date,Math,URLSearchParams,Set,Map,Array,Object,String,Number,RegExp};
vm.createContext(context);
const scripts=["progress-core.js","profile-core.js","guided-bank.js","guided-skills.js","toeic-bank.js","part6-bank.js","part7-bank.js","toeic-videos.js","adaptive-listening.js","revision-content.js","adaptive-core.js","remediation-core.js","exam-bank.js","exam-core.js"];
for(const file of scripts)vm.runInContext(fs.readFileSync(`${root}/${file}`,"utf8"),context,{filename:file});
const {HTStudentProfile:P,HTRemediation:R,HTAdaptive:A,HTProgress:G,HTExamBank:B,GuidedSkills:GS,HTExam:E}=window;
let checks=0;
function assert(value,message){if(!value)throw new Error(message);checks++}
const C=window.HTRevisionContent;
assert(Object.keys(C.lessons).length===35,"35 lessons");
assert(C.items.length===350&&new Set(C.items.map(q=>q.id)).size===350,"350 unique question IDs");
assert(A.items.filter(q=>!q.target).length===457,"Legacy bank unchanged");
for(const id of Object.keys(R.competencies)){
 const q=R.pool(id),l=C.lessons[id];
 assert(l.rule&&l.steps.length>=3&&l.examples.length>=2&&l.pitfall,id+" detailed lesson");
 assert(q.length===10&&q.every(x=>x.target===id&&x.skill===q[0].skill),id+" exact pool");
 assert(q.every(x=>new Set(x.opts).size===x.opts.length&&x.opts.every(Boolean)&&x.feedback.every(Boolean)),id+" choices");
 assert(q.every(x=>!x.image||fs.existsSync(x.image)),id+" image references");
 assert(q.every(x=>x.part>4||x.part===2||x.image||x.turns?.length),id+" listening support");
 const state=A.blank(),prior=JSON.stringify(state.skills),sets=[];
 for(let i=0;i<2;i++){
  assert(A.start(state,q[0].skill,A.today()+i,id),id+" start");
  const session=state.session,ids=session.ids.slice();sets.push(...ids);
  assert(ids.length===5&&ids.every(x=>A.byId[x].target===id),id+" precise selection");
  for(const x of ids)A.answer(state,A.byId[x].answer);
  const r=A.finish(state,A.today()+i);
  assert(r.fresh===5&&r.correct===5,id+" fresh answers");
  assert(R.recordPractice(id,ids.map(x=>A.byId[x]),r.answers,[0,1,2,3,4]),id+" evidence saved");
 }
 assert(new Set(sets).size===10,id+" two distinct sets");
 assert(JSON.stringify(state.skills)===prior,id+" broad progress unchanged");
 assert(G.validStoredValue(A.key,JSON.stringify(state)),id+" adaptive backup");
 assert(G.validStoredValue(R.key,storage.getItem(R.key)),id+" remediation backup");
 const evidence=R.read().attempts.at(-1);
 assert(evidence.items.every(x=>x[1].length===1&&x[1][0]===id),id+" only targeted evidence");
 assert(R.stateFor(id)===(id.startsWith("strategy-")?"consolidate":"mastered"),id+" interpretation");
}
assert(A.skills.every(k=>A.select(A.blank(),k).every(id=>!A.byId[id].target)),"general practice remains separate");
console.log("V58 dedicated content QA: "+checks+" assertions; 35 lessons and 350 targeted questions.");
