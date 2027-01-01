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
const scripts=["progress-core.js","profile-core.js","guided-bank.js","guided-skills.js","toeic-bank.js","part6-bank.js","part7-bank.js","toeic-videos.js","adaptive-listening.js","adaptive-core.js","remediation-core.js","exam-bank.js","exam-core.js"];
for(const file of scripts)vm.runInContext(fs.readFileSync(`${root}/${file}`,"utf8"),context,{filename:file});
const {HTStudentProfile:P,HTRemediation:R,HTAdaptive:A,HTProgress:G,HTExamBank:B,GuidedSkills:GS,HTExam:E}=window;
let checks=0;
function assert(value,message){if(!value)throw new Error(message);checks++}
assert(Object.keys(R.competencies).length===35,"All V56 difficulties need a V57 competency entry.");
const audit=R.audit();
assert(audit.length===35&&audit.every(x=>x.lessonCount===1&&x.exerciseCount>=5&&x.testCount===1),"Every difficulty must have a direct lesson and five audited practice questions.");
for(const item of audit){assert(item.href==="adaptive-revision.html?competency="+encodeURIComponent(item.id),"A remediation link must target its exact competency.");assert(new Set(R.select(item.id,5)).size===5,"Each targeted test needs five distinct questions: "+item.id);}
for(const [source,questions] of [["exam",B.questions],["guided",GS.select(2).questions]]){
 assert(questions.length===200,source+" mock must retain all 200 questions.");
 assert(questions.every(q=>R.tagsFor(q,source).length>0),source+" question missing competency metadata.");
 const report=R.summary(questions,questions.map(q=>q.answer),source);
 assert(report.length===35,source+" report must show all 35 evaluated/not-evaluated states.");
}
const first=B.questions.slice(0,4),answers=first.map(q=>q.answer);answers[0]=(answers[0]+1)%first[0].opts.length;answers[1]=null;
assert(R.record("qa-exam","exam",first,answers,[2],9000,"qa-v57-exam"),"Could not persist a synthetic isolated exam record.");
assert(R.record("qa-exam","exam",first,answers,[2],9000,"qa-v57-exam"),"Idempotent attempt recording failed.");
const listening=R.summary(first,answers,"exam",[2]).find(x=>x.id==="listening-1");
assert(listening.errors===1&&listening.unanswered===1&&listening.assisted===1,"Error, omission and assistance must remain separate.");
assert(R.stateFor("listening-1")==="consolidate","One observed error must not be declared mastery or a durable priority.");
const stored=storage.getItem(R.key);
assert(G.validStoredValue(R.key,stored),"Compact V57 evidence must pass backup validation.");
assert(JSON.parse(stored).attempts.length===1&&Array.isArray(JSON.parse(stored).attempts[0].items[0]),"V57 records must use the compact, lossless item representation.");
const candidates=R.pool("vocab-6"),firstSet=candidates.slice(0,5),secondSet=candidates.slice(5,10);
assert(firstSet.length===5&&secondSet.length===5&&new Set([...firstSet,...secondSet].map(x=>x.id)).size===10,"Mastery test needs two distinct unseen sets.");
assert(R.recordPractice("vocab-6",firstSet,firstSet.map(q=>q.answer),[0,1,2,3,4]),"First synthetic remediation set was not recorded.");
assert(R.stateFor("vocab-6")!=="mastered","A single successful set must not establish mastery.");
assert(R.recordPractice("vocab-6",secondSet,secondSet.map(q=>q.answer),[0,1,2,3,4]),"Second synthetic remediation set was not recorded.");
assert(R.stateFor("vocab-6")==="mastered","Two distinct unassisted 80%+ sets should confirm mastery.");
P.setProfile({firstName:"QA",targetScore:850});
assert(JSON.parse(storage.getItem(R.key)).attempts.length===3,"Editing a profile must preserve the analysis history.");
const snapshot=G.snapshot();
assert(snapshot[R.key]===storage.getItem(R.key)&&G.validStoredValue("toeicStudentProfile_v1",snapshot.toeicStudentProfile_v1),"Backup must preserve V57 evidence and V56 profile.");
assert(G.validStoredValue("toeicAdaptive_v1",JSON.stringify(A.blank())),"Existing adaptive-progress format must remain restorable.");
assert(G.validStoredValue("toeicExamMock_v1",JSON.stringify(E.blank())),"Existing exam-attempt format must remain restorable.");
assert(G.validStoredValue("toeicGuidedMock_v1",JSON.stringify({version:1,bankVersion:2,accent:"auto",active:false,index:0,answers:[],history:[],transcription:false,startedAt:null,finishedAt:null})),"A V56 guided save without V57 assistance metadata must remain restorable.");
assert(fs.readFileSync(`${root}/student-profile.html`,"utf8").includes("Aucun jeu évalué comme directement ciblé"),"Coverage inventory must not claim generic games as targeted remediation.");
// Exercise exact entry route selection, not just the abstract pool.
for(const item of audit){
 const skill=A.skills.find(k=>R.pool(item.id).filter(q=>q.skill===k).length>=5);
 assert(!!skill,"No accessible five-question series for "+item.id);
 const state=A.blank();
 assert(A.start(state,skill,A.today(),item.id)&&state.session.ids.length===5&&state.session.ids.every(id=>R.pool(item.id).some(q=>q.id===id)),"Targeted mini-test cannot start: "+item.id);
}
// Verify retention and backup compatibility with 80 real attempt records.
for(let i=0;i<80;i++)assert(R.record("qa-retention","exam",first,answers,[],null,"retention-"+i),"Retention write failed");
const retained=JSON.parse(storage.getItem(R.key)).attempts;
assert(retained.length===80&&retained[0].id==="retention-0"&&retained[79].id==="retention-79","80 most recent attempts must be retained");
assert(G.validStoredValue(R.key,storage.getItem(R.key)),"Full history must pass backup validation");
console.log(`V57 remediation QA: ${checks} assertions passed; 35 competencies have at least five distinct targeted questions.`);
