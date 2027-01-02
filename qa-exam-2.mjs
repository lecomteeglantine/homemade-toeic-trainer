import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
const data=new Map(),storage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,String(v)),removeItem:k=>data.delete(k)};
function load(files){const c=vm.createContext({localStorage:storage,console});for(const f of files)vm.runInContext(fs.readFileSync(f,'utf8'),c,{filename:f});return c}
const a=load(['exam-bank.js','exam-core.js','progress-core.js']),b=load(['exam-bank-2.js','exam-core.js','progress-core.js','profile-core.js','remediation-core.js']);
const B=b.HTExamBank,E=b.HTExam,P=b.HTProgress;
assert.equal(a.HTExam.key,'toeicExamMock_v1');assert.equal(E.key,'toeicExamMock_form2_v1');
assert.equal(B.questions.length,200);assert.equal(new Set(B.questions.map(q=>q.id)).size,200);
assert.deepEqual(Array.from(B.counts),[6,25,39,30,30,16,54]);
assert.ok(B.questions.every((q,i)=>q.n===i+1&&q.id==='EXAM2-'+String(i+1).padStart(3,'0')&&E.topics.includes(q.skill)));
const original=new Set(a.HTExamBank.questions.map(q=>q.id));assert.ok(B.questions.every(q=>!original.has(q.id)));
const sig=q=>JSON.stringify([q.part,q.stem,q.opts[q.answer]]);
const old=new Set(a.HTExamBank.questions.map(sig));assert.ok(B.questions.every(q=>!old.has(sig(q))),'no repeated exact stem + answer from exam 1');
assert.equal(new Set(B.questions.map(sig)).size,200);
for(let p=1;p<=7;p++){let qs=B.questions.filter(q=>q.part===p),hist=Array(p===2?3:4).fill(0);assert.equal(qs.length,B.counts[p-1]);for(const q of qs){assert.equal(q.opts.length,hist.length);assert.equal(q.feedback.length,hist.length);assert.ok(q.feedback.every(x=>typeof x==='string'&&x.trim().length>8));assert.equal(new Set(q.opts).size,q.opts.length);assert.ok(q.opts.every(x=>x.trim()));assert.ok(Number.isInteger(q.answer)&&q.answer>=0&&q.answer<hist.length);hist[q.answer]++;}assert.ok(Math.max(...hist)-Math.min(...hist)<=1);}
assert.equal(E.audioGroups.length,54);for(const g of B.groups){assert.ok(g.ids.length);assert.ok(g.ids.every(id=>B.questions.some(q=>q.id===id&&q.group===g.id)));if(g.part===1)assert.ok(g.image&&fs.existsSync(g.image));if(g.part===3||g.part===4){assert.equal(g.ids.length,3);assert.ok(g.support.length>100)}if(g.part===6)assert.equal(g.ids.length,4);if(g.part===7)assert.ok(g.support.length>100);assert.equal(g.audio,'');}
assert.equal(B.groups.filter(g=>g.part===7&&g.ids.length===5).length,5);
const both=load(['exam-bank.js','exam-bank-2.js']);assert.equal(both.HTExamBank.questions[0].id,'EXAM-001');assert.equal(both.HTExamBank2.questions[0].id,'EXAM2-001');
let now=Date.now(),s1=a.HTExam.begin(a.HTExam.blank(),now),s2=E.begin(E.blank(),now);storage.setItem(a.HTExam.key,JSON.stringify(s1));
const oldState=storage.getItem(a.HTExam.key);
assert.equal(E.markPlayed(s2,B.groups[0].id,now),true);assert.equal(E.markPlayed(s2,B.groups[0].id,now),false);assert.equal(E.choose(s2,0,B.questions[0].answer,now),true);assert.equal(E.choose(s2,100,0,now),false);assert.equal(E.endListening(s2),true);s2.playbackGroup=null;assert.equal(E.reading(s2,now),true);
assert.equal(E.toggleMarked(s2,150,now),true);assert.equal(E.move(s2,150,now),true);assert.equal(E.choose(s2,150,B.questions[150].answer,now),true);assert.equal(E.finish(s2,now+1000),true);
assert.equal(E.score(s2.answers).l,1);assert.equal(E.score(s2.answers).r,1);assert.equal(E.score(B.questions.map(q=>q.answer)).score,990);assert.equal(E.score(Array(200).fill(null)).score,10);
assert.ok(P.validStoredValue(E.key,JSON.stringify(s2)));assert.ok(!P.validStoredValue(E.key,JSON.stringify({...s2,answers:[]})));storage.setItem(E.key,JSON.stringify(s2));
assert.equal(storage.getItem(a.HTExam.key),oldState);assert.equal(P.activities().find(x=>x.id==='exam').status,'in_progress');assert.equal(P.activities().find(x=>x.id==='exam2').status,'complete');
const R=b.HTRemediation,qs=B.questions.filter(q=>q.part>=5),answers=qs.map(q=>q.answer);answers[0]=null;
assert.ok(R.record('exam','exam',qs,answers,[],1000,'exam2-test'));assert.ok(R.record('exam','exam',qs,answers,[],1000,'exam2-test'));
const history=JSON.parse(storage.getItem('htoeic_error_attempts_v1'));assert.equal(history.attempts.length,1);assert.equal(history.attempts[0].items.length,100);assert.ok(history.attempts[0].items.every(i=>i[0].startsWith('EXAM2-')));assert.ok(R.summary(qs,answers,'exam').some(r=>r.unanswered>0&&r.href));
const snap=P.snapshot();assert.ok(snap[a.HTExam.key]&&snap[E.key]);assert.ok(P.restoreSnapshot(snap,storage).ok);assert.equal(storage.getItem(a.HTExam.key),oldState);assert.equal(storage.getItem(E.key),JSON.stringify(s2));
console.log('EXAM 2 QA PASS: 200 questions; unique bank; 575 distractors; separate saved attempts and restoration; remediation connected; balanced keys.');
