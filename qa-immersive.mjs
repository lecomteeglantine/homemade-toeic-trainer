import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
const state=new Map(),storage={getItem:k=>state.get(k)??null,setItem:(k,v)=>state.set(k,String(v)),removeItem:k=>state.delete(k)};
const context=vm.createContext({localStorage:storage,console});for(const f of ["profile-core.js","remediation-core.js","immersive-missions-data.js","immersive-missions.js"])vm.runInContext(fs.readFileSync(f,"utf8"),context,{filename:f});
const {HTImmersiveMissions:M,HTImmersiveMissionCore:C,HTRemediation:R}=context;
assert.equal(Object.keys(M).length,9);let steps=0,audio=0;
const release=JSON.parse(fs.readFileSync("release.json","utf8"));
for(const [id,m] of Object.entries(M)){
 assert.equal(m.steps.length,3);assert.ok(fs.existsSync(m.image),m.image);assert.ok(m.win&&m.recover&&m.win!==m.recover);
 const html=fs.readFileSync(id+".html","utf8");assert.match(html,/immersive-missions\.css\?v=20270102-62/);assert.match(html,/immersive-missions-data\.js\?v=20270102-62/);assert.match(html,/immersive-missions\.js\?v=20270102-62/);assert.ok(m.steps[0].branches?.length===m.steps[0].options?.length);
 for(const s of m.steps){steps++;if(s.spoken)audio++;assert.ok(R.competencies[s.skill],s.skill);assert.ok(s.why);if(s.type==="choose"){assert.equal(new Set(s.options).size,s.options.length);assert.ok(C.evaluate(s,s.answer));assert.ok(!C.evaluate(s,(s.answer+1)%s.options.length))}if(s.type==="order"){assert.equal(new Set(s.answer).size,s.options.length);assert.ok(C.evaluate(s,s.answer));assert.ok(!C.evaluate(s,[...s.answer].reverse()));assert.ok(!C.evaluate(s,[]))}if(s.type==="write"){assert.ok(C.evaluate(s," "+s.answers[0].toUpperCase()+" "));assert.ok(!C.evaluate(s,"wrong answer"))}assert.ok(C.expected(s))}
 const results=m.steps.map((_,i)=>({correct:i!==1,assisted:i===0}));const stamp="side-"+id+"-test";assert.ok(C.writeRecord(id,m.steps,results,stamp));assert.ok(C.writeRecord(id,m.steps,results,stamp));const a=R.read().attempts.filter(x=>x.id===stamp);assert.equal(a.length,1);assert.equal(a[0].source,"practice");assert.equal(a[0].items.length,3);assert.equal(a[0].items[0][4],true);assert.equal(a[0].items[1][3],false);assert.ok(a[0].items.every(x=>x[7]===false));
 assert.ok(!C.writeRecord(id,m.steps,results.slice(0,1),"incomplete"));
}
assert.equal(steps,27);assert.equal(audio,3);assert.equal(release.immersiveMissions.steps,27);
assert.deepEqual([...state.keys()],["htoeic_error_attempts_v1"]);assert.ok(R.read().attempts.length===9);
console.log("IMMERSIVE QA PASS: nine distinct missions, 27 steps, three radio tasks, targeted evidence, replay deduplication, no fresh mastery or original-game writes.");
