#!/usr/bin/env node
import fs from "node:fs";
import vm from "node:vm";
import crypto from "node:crypto";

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
assert(C.items.length===1050&&new Set(C.items.map(q=>q.id)).size===1050,"1050 unique question IDs");
const hash=x=>crypto.createHash("sha256").update(JSON.stringify(x)).digest("hex");
assert(hash(C.items.slice(0,350))==="75fee1133694a89361243d18438adb6ca87f76ef8db7c4e569afb545b1776f23","all 350 legacy questions unchanged");
assert(hash(C.lessons)==="8b28bb5e8f3a4abec5956daa9876aea564da69d1a6ce962c3f475facf5c77c82","all 35 legacy lessons unchanged");
const signature=q=>JSON.stringify([q.target,q.stem,q.support,q.image,q.turns,q.opts[q.answer]]);
assert(new Set(C.items.map(signature)).size===1050,"no duplicated content within competency");
assert(C.items.slice(350).every(q=>q.feedback.length===q.opts.length&&q.feedback.every(t=>typeof t==="string"&&t.trim().length>8)&&q.opts.every(t=>typeof t==="string"&&t.trim())), "new choices and explanations valid");
assert(C.items.slice(350).filter(q=>q.target==="listening-1").length===20,"20 new photo prompts");
assert(C.items.slice(350).filter(q=>q.target==="listening-8").every(q=>q.onePlay),"new one-play practice");
assert(A.items.filter(q=>!q.target).length===457,"Legacy bank unchanged");
for(const id of Object.keys(R.competencies)){
 const q=R.pool(id),l=C.lessons[id];
 assert(l.rule&&l.steps.length>=3&&l.examples.length>=2&&l.pitfall,id+" detailed lesson");
 assert(q.length===30&&q.every(x=>x.target===id&&x.skill===q[0].skill),id+" exact pool");
 assert(q.every(x=>new Set(x.opts).size===x.opts.length&&x.opts.every(Boolean)&&x.feedback.every(Boolean)),id+" choices");
 assert(q.every(x=>!x.image||fs.existsSync(x.image)),id+" image references");
 assert(q.every(x=>x.part>4||x.part===2||x.image||x.turns?.length),id+" listening support");
 const state=A.blank(),prior=JSON.stringify(state.skills),sets=[];
 for(let i=0;i<6;i++){
  assert(A.start(state,q[0].skill,A.today()+i,id),id+" start");
  const session=state.session,ids=session.ids.slice();sets.push(...ids);
  assert(ids.length===5&&ids.every(x=>A.byId[x].target===id),id+" precise selection");
  for(const x of ids)A.answer(state,A.byId[x].answer);
  const r=A.finish(state,A.today()+i);
  assert(r.fresh===5&&r.correct===5,id+" fresh answers");
  assert(R.recordPractice(id,ids.map(x=>A.byId[x]),r.answers,[0,1,2,3,4]),id+" evidence saved");
 }
 assert(new Set(sets).size===30,id+" six distinct sets");
 assert(sets.slice(0,10).every(x=>Number(x.split("-").at(-1))<=10),id+" original series first");
 assert(sets.slice(10,20).every(x=>A.byId[x].difficulty==="intermediate"),id+" intermediate next");
 assert(sets.slice(20).every(x=>A.byId[x].difficulty==="advanced"),id+" advanced last");
 assert(A.start(state,q[0].skill,A.today()+7,id)&&state.session.fresh.every(x=>!x),id+" exhausted items are repeat practice only");
 assert(JSON.stringify(state.skills)===prior,id+" broad progress unchanged");
 assert(G.validStoredValue(A.key,JSON.stringify(state)),id+" adaptive backup");
 assert(G.validStoredValue(R.key,storage.getItem(R.key)),id+" remediation backup");
 const evidence=R.read().attempts.at(-1);
 assert(evidence.items.every(x=>x[1].length===1&&x[1][0]===id),id+" only targeted evidence");
 assert(R.stateFor(id)===(id.startsWith("strategy-")?"consolidate":"mastered"),id+" interpretation");
}
assert(A.skills.every(k=>A.select(A.blank(),k).every(id=>!A.byId[id].target)),"general practice remains separate");
console.log("V60 dedicated content QA: "+checks+" assertions; 35 lessons and 1050 targeted questions.");
