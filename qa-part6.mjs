/* Dependency-free Part 6 state-flow test. Small DOM harness; live layout is tested separately. */
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url));
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const key='toeicPart6Lab_v1',storage=new Map();
class Element{
 constructor(){this.classes=new Set();this.classList={toggle:(c,on)=>(on?this.classes.add(c):this.classes.delete(c)),contains:c=>this.classes.has(c)};this.style={};this.dataset={};this.attrs={};this.children=[];this.disabled=false;this.hidden=false;this.textContent='';this.innerHTML=''}
 setAttribute(k,v){this.attrs[k]=String(v)} replaceChildren(){this.children=[]} appendChild(e){this.children.push(e)} append(...elements){this.children.push(...elements)} focus(){} click(){if(!this.disabled)this.onclick?.()}
}
function boot(){
 const elements=new Map(),modeButtons=['quick','full'].map(mode=>{const b=new Element;b.dataset.mode=mode;return b}),events={};
 const el=s=>{if(!elements.has(s))elements.set(s,new Element);return elements.get(s)};
 const context={console,localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,String(v))},document:{querySelector:el,querySelectorAll:s=>s==='.opt'?el('#opts').children:s==='[data-mode]'?modeButtons:[],createElement:()=>new Element,addEventListener:(k,fn)=>events[k]=fn},navigator:{},confirm:()=>true,setInterval:()=>1,clearInterval:()=>{},scrollTo:()=>{},addEventListener:(k,fn)=>events[k]=fn};
 context.window=context;vm.createContext(context);
 vm.runInContext(read('part6-bank.js'),context);vm.runInContext(read('profile-core.js'),context);vm.runInContext(read('remediation-core.js'),context);vm.runInContext(read('part6-lab.js'),context);
 return {el,modeButtons,events,bank:context.HTPart6Bank};
}
const get=()=>JSON.parse(storage.get(key));
let h=boot();
const choose=i=>h.modeButtons[i].click();
const click=s=>h.el(s).click();
function correct(){const s=get().session,e=s.entries[Math.floor(s.index/4)],q=h.bank.packs.find(p=>p.id===e.id).questions[s.index%4];return e.orders[s.index%4].indexOf(q.a)}
function answer(right=true){let i=correct();if(!right)i=(i+1)%4;h.el('#opts').children[i].click();assert.match(h.el('#feedback').innerHTML,/Bonne réponse/);assert.match(h.el('#feedback').innerHTML,/Pourquoi les autres réponses/)}
choose(0);assert.equal(get().session.entries.length,1);const first=get().session.entries[0].id;answer(false);assert.equal(get().session.answers.length,1);const snapshot=get();h=boot();assert.equal(h.el('#counter').textContent,'Question 1 / 4');assert.ok(h.el('#opts').children.every(x=>x.disabled));h.el('#opts').children[0].click();assert.deepEqual(get(),snapshot);
click('#nextBtn');click('#pauseBtn');assert.equal(get().session.active,false);h=boot();click('#resumeBtn');assert.equal(h.el('#counter').textContent,'Question 2 / 4');
for(let i=1;i<4;i++){answer();click('#nextBtn')}
assert.equal(get().history[0].ok,3);assert.equal(get().session,null);assert.equal(get().completed[first],true);assert.match(h.el('#result').innerHTML,/3 \/ 4/);
click('#againBtn');assert.notEqual(get().session.entries[0].id,first);click('#pauseBtn');click('#resetBtn');assert.equal(Object.keys(get().completed).length,0);
choose(1);const entries=get().session.entries;assert.equal(entries.length,4);assert.equal(new Set(entries.map(e=>e.id)).size,4);for(const e of entries){assert.equal(new Set(e.orders.map((o,i)=>o.indexOf(h.bank.packs.find(p=>p.id===e.id).questions[i].a))).size,4)}
for(let i=0;i<16;i++){answer();click('#nextBtn')}assert.equal(get().history[0].ok,16);assert.equal(Object.keys(get().completed).length,4);click('#againBtn');assert.ok(get().session.entries.every(e=>!entries.some(x=>x.id===e.id)));
storage.set(key,'{"version":1,"session":{"bad":true},"stats":null}');h=boot();assert.equal(h.el('#loadWarning').hidden,false);choose(0);assert.ok(get().session);
// Migration: all old packs and stats remain; the new packs are selected and can be completed.
const legacyCompleted=Object.fromEntries(Array.from({length:12},(_,i)=>['P6-'+String(i+1).padStart(2,'0'),true]));
storage.set(key,JSON.stringify({version:1,completed:legacyCompleted,lastIds:['P6-01'],stats:{grammar:{ok:7,n:8}},history:[],session:null,errors:{'P6-01-1':2}}));
h=boot();assert.equal(h.el('#packProgress').textContent,'12 / 15');assert.equal(h.el('#packBar').attrs['aria-valuemax'],'15');
choose(1);const expanded=get();assert.deepEqual(expanded.completed,legacyCompleted);assert.equal(expanded.stats.grammar.n,8);assert.equal(expanded.errors['P6-01-1'],2);
for(const id of ['P6-13','P6-14','P6-15'])assert.ok(expanded.session.entries.some(e=>e.id===id));
for(const e of expanded.session.entries)assert.equal(new Set(e.orders.map((o,i)=>o.indexOf(h.bank.packs.find(p=>p.id===e.id).questions[i].a))).size,4);
for(let i=0;i<16;i++){answer();click('#nextBtn')}
assert.equal(Object.keys(get().completed).length,15);assert.equal(get().history[0].ok,16);
console.log('Part 6 QA: PASS — 4/16-question sessions, balanced choices, exact resume after reload, duplicate-credit guard, pause, scoring, error feedback, reset, no repeat, corrupted-state recovery.');
