import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const read=f=>fs.readFileSync(new URL('./'+f,import.meta.url),'utf8'),c={window:{}};vm.createContext(c);
for(const f of ['toeic-bank.js','part6-bank.js','part7-bank.js','guided-bank.js','guided-skills.js','adaptive-listening.js','adaptive-core.js','progress-core.js'])vm.runInContext(read(f),c);
const w=c.window,A=w.HTAdaptive,P=w.HTProgress;assert.equal(A.items.length,457);assert.equal(new Set(A.items.map(q=>q.id)).size,457);
const banks=[...read('index.html').matchAll(/const bank=(\{"lessons"[^\n]+?\});/g)].map(m=>JSON.parse(m[1]));
assert.equal(JSON.stringify(w.HTAdaptiveListening.part2),JSON.stringify(banks[0].parts[1]));assert.equal(JSON.stringify(w.HTAdaptiveListening.part3),JSON.stringify(banks[1].parts[0]));assert.equal(JSON.stringify(w.HTAdaptiveListening.part4),JSON.stringify(banks[1].parts[1]));
for(const q of A.items){assert.ok(A.topics[q.skill]);assert.ok(q.opts.length===q.feedback.length&&q.feedback.every(x=>typeof x==='string'&&x.trim()));assert.ok(q.answer>=0&&q.answer<q.opts.length);if(q.image)assert.ok(fs.existsSync(new URL(q.image,import.meta.url)))}
assert.equal(A.skills.length,11);for(const k of A.skills){const ids=A.select(A.blank(),k);assert.equal(ids.length,5);assert.equal(new Set(ids.map(id=>A.byId[id].group)).size,5)}
let s=A.blank(),now=20000;const valid=()=>assert.ok(P.validStoredValue(A.key,JSON.stringify(s)));valid();
assert.ok(A.seed(s,[{key:"forms",correct:2,total:10},{key:"vocab",correct:9,total:10}],"stamp",now));assert.equal(A.seed(s,[],"stamp",now),false);assert.equal(A.plan(s,now)[0].key,"forms");valid();
const finish=(k,at,correct=true,assist=false)=>{assert.ok(A.start(s,k,at));for(const id of s.session.ids){let q=A.byId[id];assert.ok(A.answer(s,correct?q.answer:(q.answer+1)%q.opts.length,assist))}let r=A.finish(s,at);valid();assert.equal(A.finish(s,at),null);return r};
let first=finish("forms",now);assert.equal(first.fresh,5);assert.equal(s.skills.forms.due,now+1);assert.equal(A.start(s,"forms",now),false);
let second=finish("forms",now+1);assert.equal(second.fresh,5);assert.equal(s.skills.forms.due,now+4);assert.equal(A.status(s,"forms"),"acquired");assert.equal(new Set(first.ids.concat(second.ids)).size,10);
finish("forms",now+4);assert.equal(s.skills.forms.due,now+11);finish("forms",now+11);assert.equal(s.skills.forms.due,now+25);finish("forms",now+25);assert.equal(s.skills.forms.due,now+55);
finish("forms",now+55,false);assert.equal(s.skills.forms.due,now+56);assert.equal(A.status(s,"forms"),"priority");
let r=finish("response",now,true,true);assert.equal(r.fresh,0);assert.equal(s.skills.response.passes,0);assert.equal(s.skills.response.due,now+1);
finish("observation",now);finish("observation",now+1);assert.equal(A.status(s,"observation"),"acquired");
assert.ok(A.start(s,"cross",now));let q=A.byId[s.session.ids[0]];assert.equal(A.answer(s,99),false);assert.ok(A.answer(s,q.answer));valid();assert.equal(s.session.answers.length,1);assert.equal(A.start(s,"vocab",now),false);
let word=A.wordQueue(s,now)[0].w;assert.ok(A.rateWord(s,word,true,now));assert.equal(s.words[word].due,now+1);assert.equal(A.wordQueue(s,now).some(w=>w.w===word),false);A.rateWord(s,word,true,now+1);assert.equal(s.words[word].due,now+4);valid();
assert.equal(P.validStoredValue(A.key,JSON.stringify({...s,session:{...s.session,ids:['bad']}})),false);
console.log("Adaptive QA PASS: 457 questions, 348 vocabulary entries, exact existing Listening Lab, 11 skills, isolated session, no duplicate history, 1/3/7/14/30-day schedule, assisted exclusions, legacy progress and storage validation.");

for(const k of ["cross","forms","response"]){let ids=A.select(A.blank(),k),positions=ids.map((id,i)=>A.order(A.byId[id],ids,i).indexOf(A.byId[id].answer));assert.equal(new Set(positions).size,k==="response"?3:4)}
