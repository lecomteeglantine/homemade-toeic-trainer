import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const c=vm.createContext({});vm.runInContext(fs.readFileSync(new URL('./guided-bank.js',import.meta.url),'utf8'),c);const {questions:q,groups:g}=c.GuidedTOEICBank;
assert.equal(q.length,200);assert.equal(new Set(q.map(x=>x.id)).size,200);
const count=[6,25,39,30,30,16,54];for(let p=1;p<=7;p++)assert.equal(q.filter(x=>x.part===p).length,count[p-1]);
for(const [i,x] of q.entries()){assert.equal(x.n,i+1);assert.equal(x.opts.length,x.part===2?3:4);assert.equal(x.feedback.length,x.opts.length);assert.equal(new Set(x.opts).size,x.opts.length);assert.ok(x.answer>=0&&x.answer<x.opts.length);assert.ok(x.hint.trim()&&x.stem.trim()&&x.feedback.every(y=>y.trim()));assert.ok(g.find(a=>a.id===x.group&&a.ids.includes(x.id)&&a.part===x.part))}
assert.equal(g.filter(x=>x.part===1).length,6);for(const x of g.filter(x=>x.part===1))assert.ok(fs.statSync(new URL(x.image,import.meta.url)).size>1000);
for(let p of [3,4])assert.ok(g.filter(x=>x.part===p).every(x=>x.ids.length===3&&x.support));
for(let a=0;a<4;a++)assert.equal(q.slice(100).filter(x=>x.answer===a).length,25);
vm.runInContext(fs.readFileSync(new URL('./progress-core.js',import.meta.url),'utf8'),c);
const s={version:1,active:true,index:6,answers:[0,1,2,3,0,1,2],history:[],transcription:false};
assert.ok(c.HTProgress.validStoredValue('toeicGuidedMock_v1',JSON.stringify(s)));assert.equal(c.HTProgress.validStoredValue('toeicGuidedMock_v1',JSON.stringify({...s,answers:[0,1,2,3,0,1,3]})),false);
console.log('Guided QA PASS: 200 questions, 7 parts, 775 options, original photo assets, balanced reading answers, group and storage validation.');
vm.runInContext(fs.readFileSync(new URL('./guided-skills.js',import.meta.url),'utf8'),c);const skills=c.GuidedSkills, revised=skills.select(2),old=skills.select(1);
assert.equal(old.questions,q);assert.equal(revised.questions.length,200);assert.equal(skills.replacements.length,12);
for(let i=0;i<200;i++){const a=q[i],b=revised.questions[i];assert.equal(a.id,b.id);assert.equal(a.answer,b.answer);assert.equal(a.part,b.part);assert.equal(a.opts.length,b.opts.length);assert.equal(b.feedback.length,b.opts.length);assert.ok(b.feedback.every(x=>x.trim()));assert.ok(skills.topics[skills.topic(b.n,2)]);if(!skills.replacements.includes(a.n)&&!skills.improvedHints.includes(a.n))assert.equal(JSON.stringify(a),JSON.stringify(b))}
assert.ok(old.groups.find(x=>x.ids.includes("GUIDED-072")).support!==revised.groups.find(x=>x.ids.includes("GUIDED-072")).support);
assert.equal(old.questions[181].stem,"How much will Andrew's own breakfasts cost?");
const perfect=skills.report(revised.questions,revised.questions.map(x=>x.answer),2);assert.equal(perfect.length,11);assert.equal(perfect.reduce((n,x)=>n+x.correct,0),200);assert.ok(perfect.every(x=>x.errors.length===0));
const wrong=skills.report(revised.questions,revised.questions.map(x=>(x.answer+1)%x.opts.length),2);assert.equal(wrong.reduce((n,x)=>n+x.errors.length,0),200);assert.ok(wrong.every(x=>x.correct===0));
const m={...s,bankVersion:2,accent:'en-AU'};assert.ok(c.HTProgress.validStoredValue('toeicGuidedMock_v1',JSON.stringify(m)));assert.equal(c.HTProgress.validStoredValue('toeicGuidedMock_v1',JSON.stringify({...m,bankVersion:9})),false);
const video={window:{},document:{readyState:'loading',addEventListener(){}}};vm.runInNewContext(fs.readFileSync(new URL('./toeic-videos.js',import.meta.url),'utf8'),video);for(const t of Object.values(skills.topics))assert.ok(video.window.HTVideoLibrary.matches(t.video).length>0,t.label);
console.log("V51 QA PASS: 12 revised questions, 11 skills, original IDs/keys/legacy bank intact, targeted videos and accent storage.");

assert.equal(skills.improvedHints.length,15);
for(const t of Object.values(skills.topics))for(const [id,time] of t.clips)assert.ok(video.window.HTVideoLibrary.videos.find(v=>v.id===id)?.clips.some(c=>c.t===time),t.label+" "+id+":"+time);
// Exercise the actual runner with a minimal DOM/storage test double; no browser or network.
const data=new Map(),storageKey="toeicGuidedMock_v1",read=f=>fs.readFileSync(new URL("./"+f,import.meta.url),"utf8");
class N{
 constructor(tag){this.tagName=tag;this.children=[];this.classList={add(){}};this.textContent="";this.disabled=false}
 append(n){this.children.push(n)}replaceChildren(){this.children=[]}setAttribute(){}addEventListener(e,fn){this[e]=fn}focus(){}
}
function frame(){const app=new N("div"),notice=new N("p"),all=n=>[n,...n.children.flatMap(all)],doc={createElement:t=>new N(t),getElementById:id=>id==="app"?app:id==="notice"?notice:all(app).find(n=>n.id===id)};
const ctx={document:doc,localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)},confirm:()=>true,addEventListener(){},scrollTo(){},HTVideoLibrary:video.window.HTVideoLibrary};
ctx.window=ctx;vm.createContext(ctx);for(const file of ["progress-core.js","guided-bank.js","guided-skills.js","profile-core.js","remediation-core.js","guided-runner.js"])vm.runInContext(read(file),ctx);
const find=t=>all(app).find(x=>x.textContent.startsWith(t)),click=t=>{let b=all(app).find(x=>x.tagName==="button"&&x.textContent.startsWith(t));assert.ok(b,t);assert.equal(b.disabled,false);b.click()};
return {ctx,all:()=>all(app),find,click}}
const get=()=>JSON.parse(data.get(storageKey));
// Original in-progress session on a revised item: keep the original prompt AND old answers.
data.set(storageKey,JSON.stringify({version:1,active:true,index:181,answers:Array(181).fill(0),history:[],transcription:false,startedAt:"2026-12-21T12:00:00Z",finishedAt:null}));
let f=frame();assert.ok(f.find("How much will Andrew's own breakfasts cost?"));f.click("B.");assert.equal(get().answers.length,182);f=frame();assert.ok(f.find("Bonne réponse !"));assert.equal(get().index,181);
f.click("Recommencer");assert.equal(get().bankVersion,2);assert.equal(get().answers.length,0);
const b=f.ctx.GuidedSkills.select(2).questions;for(let i=0;i<200;i++){f.click("ABCD"[(b[i].answer+1)%b[i].opts.length]+".");if(i===0){f=frame();assert.ok(f.find("Correction : réponse"))}f.click(i===199?"Voir mon bilan":"Question suivante")}
assert.equal(get().history.length,1);assert.equal(get().history[0].score,10);assert.ok(f.find("Bilan par compétence"));assert.ok(f.find("Analyse détaillée par compétence"));assert.ok(f.all().some(n=>n.href?.includes("adaptive-revision.html?competency=")));assert.equal(f.all().filter(n=>n.className==="skill-card").length,11);assert.ok(f.all().some(n=>n.href?.includes("youtube.com/watch")));
f=frame();assert.equal(get().history.length,1);assert.ok(f.find("Bilan par compétence"));f.click("Nouvelle tentative");for(let i=0;i<200;i++){f.click("ABCD"[b[i].answer]+".");f.click(i===199?"Voir mon bilan":"Question suivante")};assert.equal(get().history[1].score,990);assert.ok(f.find("Bravo ! Aucune erreur"));console.log("Runner PASS: legacy resume, fresh bank, 400 simulated answers, scores 10/990 and 990/990, unique history and targeted links.");
