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
const scripts=["progress-core.js","profile-core.js","guided-bank.js","guided-skills.js","toeic-bank.js","part6-bank.js","part7-bank.js","toeic-videos.js","adaptive-listening.js","revision-content.js","adaptive-core.js","remediation-core.js","exam-bank.js","exam-core.js","review-planner.js","retrieval-content.js"];
for(const file of scripts)vm.runInContext(fs.readFileSync(`${root}/${file}`,"utf8"),context,{filename:file});
const {HTStudentProfile:P,HTRemediation:R,HTAdaptive:A,HTProgress:G,HTExamBank:B,GuidedSkills:GS,HTExam:E}=window;
let checks=0;
function assert(value,message){if(!value)throw new Error(message);checks++}
const V=window.HTReviewPlanner,day=V.today(),id="grammar-1",qs=R.pool(id);
const make=(offset,date,correct=5,fresh=true,assisted=false)=>({id:"test-"+offset+"-"+date,source:"practice",at:new Date(date*86400000).toISOString(),items:qs.slice(offset,offset+5).map((q,i)=>({questionId:q.id,skills:[id],selected:i<correct?q.answer:(q.answer+1)%q.opts.length,correct:i<correct,assisted,omitted:false,fresh}))});
const before=JSON.stringify([...store]);
assert(V.plan().length===35,"35 competencies");
const a=make(0,day-1),b=make(5,day);
let x=V.analyse(id,V.history([a]),day,[]);
assert(x.due===day&&!x.validated&&x.status==="consolidate","first series schedules +1");
x=V.analyse(id,V.history([a,make(5,day-1)]),day,[]);
assert(!x.validated&&x.due===day,"same-day series cannot certify or postpone");
x=V.analyse(id,V.history([a,b]),day,[]);
assert(x.validated&&x.due===day+3,"distinct-day disjoint series");
assert(!V.analyse(id,V.history([a,make(0,day)]),day,[]).validated,"overlap cannot certify");
assert(!V.analyse(id,V.history([a,make(5,day,5,true,true)]),day,[]).validated,"assistance prevents validation");
x=V.analyse(id,V.history([a,b,make(0,day+3,2,false)]),day+3,[]);
assert(x.status==="priority"&&!x.validated&&x.due===day+4,"weakness reopens");
const j=V.journal(V.history([make(0,day,3)]));
assert(j.length===2&&j.every(e=>e.kind==="error"&&e.question),"exact journal corrections");
const fake={...a,source:"guided",items:[{...a.items[0],correct:false,omitted:true,selected:null},{...a.items[1],assisted:true}]};
assert(V.journal(V.history([fake])).length===2&&V.journal(V.history([fake])).every(e=>!e.question),"legacy journal does not guess");
assert(V.analyse(id,V.history([fake]),day,[]).status==="priority","exam evidence");
assert(V.analyse(id,[],day,[id]).due===day,"selected difficulty");
assert(JSON.stringify([...store])===before,"read-only projection");
assert(Object.values(window.HTRetrievalContent.cards).flat().length===28,"28 production tasks");
assert(R.recordPractice(id,qs.slice(0,5),qs.slice(0,5).map(q=>q.answer),[0,1,2,3,4],[],"qa-idempotent"),"record");
assert(R.recordPractice(id,qs.slice(0,5),qs.slice(0,5).map(q=>q.answer),[0,1,2,3,4],[],"qa-idempotent")&&R.read().attempts.length===1,"no duplicate");
console.log("REVIEW QA PASS: "+checks+" checks");
