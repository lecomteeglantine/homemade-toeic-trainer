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
