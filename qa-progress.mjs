#!/usr/bin/env node
/* Homemade TOEIC Trainer — Progress Core contract QA v48. */
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const ROOT=path.dirname(fileURLToPath(import.meta.url));
const code=fs.readFileSync(path.join(ROOT,'progress-core.js'),'utf8');
class LocalStorage {
  constructor(){this.m=new Map()}
  getItem(k){k=String(k);return this.m.has(k)?this.m.get(k):null}
  setItem(k,v){this.m.set(String(k),String(v))}
  removeItem(k){this.m.delete(String(k))}
  clear(){this.m.clear()}
  key(i){return [...this.m.keys()][i]??null}
  get length(){return this.m.size}
}
const storage=new LocalStorage();
const sandbox={console,localStorage:storage};sandbox.window=sandbox;sandbox.globalThis=sandbox;
vm.createContext(sandbox);vm.runInContext(code,sandbox,{filename:'progress-core.js'});
const P=sandbox.HTProgress;if(!P||P.VERSION!==1)throw new Error('HTProgress v1 did not load');
const put=(k,v)=>storage.setItem(k,JSON.stringify(v));
const clear=()=>storage.clear();
const by=id=>P.activities().find(x=>x.id===id);
const eq=(a,b,m)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw new Error(`${m}: ${JSON.stringify(a)} != ${JSON.stringify(b)}`)};
const is=(v,m)=>{if(!v)throw new Error(m)};

// Untouched baseline.
clear();
let s=P.summary();eq(s.started,0,'empty started');eq(s.completed,0,'empty completed');eq(s.activities.length,24,'activity adapter count');

eq(by('remediation').status,'untouched','empty remediation status');
put('htoeic_error_attempts_v1',{version:1,attempts:[{id:'qa',source:'exam',at:'2027-01-01T00:00:00Z',durationMs:null,items:[]}]});
eq(by('remediation').done,1,'remediation attempt count');
is(P.snapshot().htoeic_error_attempts_v1,'remediation missing from snapshot');
clear();
// Exact resume state: a partially completed diagnostic is in progress, not completed.
put('ht_toeic_diagnostic_v3',{version:3,attempt:{index:7,completed:false},lastResult:null,history:[]});
eq(by('diagnostic').status,'in_progress','diagnostic resume status');eq(by('diagnostic').done,7,'diagnostic resume index');

// All clues collected does not mean the final deduction has been solved.
clear();
put('detectiveAcademy_v2',{started:true,completed:[0,1,2,3,4],finished:false,chestOpened:false});
eq(by('detective').status,'in_progress','detective final deduction pending');
put('toeicEscapeGame_v2',{started:true,completed:[0,1,2,3,4],finished:false});
eq(by('escape').status,'in_progress','escape final confirmation pending');

// Complete fixtures for every game adapter.
clear();
put('l1toeic.v1',{global:{n:42,ok:31},mywords:['invoice'],a11y:{dyslexia:true},target:785,dailyGoal:15});
put('ht_toeic_diagnostic_v3',{version:3,attempt:null,lastResult:{ok:18,n:24,listening:{ok:8,n:12},reading:{ok:10,n:12}},history:[]});
put('CORP_MYSTERIES_V2',{completed:{case001:{accuracy:90}},score:170});
put('HT_TOEIC_KINGDOM_V1',{trials:{crimson:{done:true},british:{done:true},knights:{done:true},badger:{done:true},magician:{done:true},wooooow:{done:true},bridge:{done:true},palace:{done:true}},bonusCleared:true});
put('HT_SURVIVAL_ISLAND_V1',{completed:[1,2,3,4,5,6,7,8],stats:{answered:96,correct:81},adventure:{active:false}});
put('zombieGrammarSurvival_v2',{completed:{time:{},place:{},movement:{},work:{}},bestCampaignScore:410,run:null});
put('detectiveAcademy_v2',{started:true,completed:[0,1,2,3,4],finished:true,chestOpened:true,totalScore:420,bestScore:420});
put('toeicEscapeGame_v2',{started:true,completed:[0,1,2,3,4],finished:true,totalScore:390,bestScore:390});
put('grammarTimeMachine_v2',{completed:{e1:true,e2:true,e3:true,e4:true,e5:true},totalAnswered:50,totalCorrect:44,active:null});
put('phrasalVerbCity_v2',{completed:{d1:true,d2:true,d3:true,d4:true,d5:true,d6:true,d7:true,d8:true,d9:true,d10:true},lifetimeAnswered:100,lifetimeCorrect:84,run:null});
put('modalGalaxyExplorer_v2',{completedPlanets:['ability','obligation','prohibition','advice','permission','possibility','deduction','pastmodals'],lifetimeAnswered:96,lifetimeCorrect:80,bestJourneyScore:710,active:null});
put('toeicSentenceBuilder_v1',{best:6,solved:15});
put('htt_pron',{pairs:{c:3,t:4},stress:{c:2,t:4}});
put('toeicPart7Lab_v1',{version:1,completed:{S1:true,S2:true,S3:true,D1:true,D2:true,D3:true,T1:true,T2:true,T3:true},stats:{detail:{ok:8,n:10},inference:{ok:6,n:8},'cross-document':{ok:11,n:12}},session:null,errors:{}});
eq(by('part7').status,'in_progress','legacy nine packs preserved but new packs outstanding');
eq(by('part7').done,9,'legacy nine packs retained');eq(by('part7').total,19,'expanded total');
const legacyP7=JSON.parse(storage.getItem('toeicPart7Lab_v1'));
put('toeicPart7Lab_v1',{...legacyP7,completed:{...legacyP7.completed,D4:true,T4:true,T5:true}});
eq(by('part7').done,12,'all 12 legacy packs retained');
eq(by('part7').status,'in_progress','new packs still outstanding');
put('toeicPart7Lab_v1',{...legacyP7,completed:{...legacyP7.completed,D4:true,T4:true,T5:true,S4:true,D5:true,T6:true}});
eq(by('part7').done,15,'all 15 original packs retained');eq(by('part7').status,'in_progress','four new single passages remain');
const v40P7=JSON.parse(storage.getItem('toeicPart7Lab_v1'));
put('toeicPart7Lab_v1',{...v40P7,completed:{...v40P7.completed,S5:true,S6:true,S7:true,S8:true,S9:true}});
eq(by('part7').done,19,'all 19 valid packs retained; unknown ID ignored');
put('toeicPart6Lab_v1',{version:1,completed:Object.fromEntries(Array.from({length:12},(_,i)=>['P6-'+String(i+1).padStart(2,'0'),true])),stats:{grammar:{ok:8,n:10},sentence:{ok:6,n:8}},session:null,errors:{}});
eq(by('part6').done,12,'12 original Part 6 packs retained');eq(by('part6').total,15,'expanded Part 6 total');eq(by('part6').status,'in_progress','new packs outstanding');
const legacyP6=JSON.parse(storage.getItem('toeicPart6Lab_v1'));
put('toeicPart6Lab_v1',{...legacyP6,completed:{...legacyP6.completed,'P6-13':true,'P6-14':true,'P6-15':true,'P6-16':true}});
eq(by('part6').done,15,'all 15 valid Part 6 packs retained, unknown ID ignored');
storage.setItem('ht_accent','en-GB');storage.setItem('htoeic_speed_v1','0.9');
s=P.summary();
for(const id of ['diagnostic','corporate','kingdom','survival','zombie','detective','escape','grammar','phrasal','modal','part7','part6'])eq(by(id).status,'complete',`${id} completed`);
for(const id of ['training','sentences','pronunciation'])eq(by(id).status,'in_progress',`${id} ongoing`);
eq(by('pronunciation').done,8,'pronunciation c/t schema');
eq(s.completed,12,'completed module count');eq(s.started,15,'started module count');

// Listening progress counts distinct valid questions, retries and latest accuracy per Part.
put('toeicListeningLab_v1',{version:1,items:{'P1-01':{attempts:3,lastCorrect:true},'P1-02':{attempts:1,lastCorrect:false},'P1-99':{attempts:9,lastCorrect:true},'P4-18':{attempts:1,lastCorrect:true}}});
eq(by('listening1').done,2,'distinct listening questions');eq(by('listening1').answered,4,'listening retries');eq(by('listening1').correct,1,'last answer accuracy');eq(by('listening4').total,30,'visual questions included');eq(by('listening4').done,1,'visual answer saved');
eq(by('listening2').status,'untouched','separate part state');
const oldP2State=JSON.parse(storage.getItem('toeicListeningLab_v1'));
put('toeicListeningLab_v1',{version:1,items:{...oldP2State.items,...Object.fromEntries(Array.from({length:12},(_,i)=>['P2-'+String(i+1).padStart(2,'0'),{attempts:1,lastCorrect:true}]))}});
eq(by('listening2').done,12,'12 original Part 2 answers preserved');eq(by('listening2').total,27,'new Part 2 total');eq(by('listening2').status,'in_progress','15 new questions outstanding');
put('toeicListeningLab_v1',{version:1,items:{...oldP2State.items,...Object.fromEntries(Array.from({length:28},(_,i)=>['P2-'+String(i+1).padStart(2,'0'),{attempts:1,lastCorrect:true}]))}});
eq(by('listening2').done,27,'all 27 valid Part 2 IDs, invalid ID ignored');eq(by('listening2').status,'complete','new and old Part 2 completed');
put('toeicListeningLab_v1',oldP2State);
const baseListening=JSON.parse(storage.getItem('toeicListeningLab_v1'));
put('toeicListeningLab_v1',{version:1,items:{...baseListening.items,'P3-19':{attempts:1,lastCorrect:true},'P4-24':{attempts:2,lastCorrect:false},'P4-25':{attempts:1,lastCorrect:true},'P4-31':{attempts:1,lastCorrect:true},'P3-30':{attempts:1,lastCorrect:true}}});
eq(by('listening3').done,2,'old review and new Part 3 IDs accepted');eq(by('listening3').total,30,'expanded Part 3 total');
eq(by('listening4').done,3,'old and new Part 4 IDs preserved, invalid ID ignored');
put('toeicListeningLab_v1',{version:1,items:Object.fromEntries(Array.from({length:18},(_,i)=>['P3-'+String(i+1).padStart(2,'0'),{attempts:1,lastCorrect:true}]))});
eq(by('listening3').done,18,'original 18 preserved');eq(by('listening3').status,'in_progress','new questions remain');
put('toeicListeningLab_v1',baseListening);
const listeningSnapshot=P.snapshot();is(Object.prototype.hasOwnProperty.call(listeningSnapshot,'toeicListeningLab_v1'),'snapshot omitted listening state');
put('toeicListeningLab_v1',{version:1,items:Object.fromEntries(Array.from({length:8},(_,i)=>['P1-'+String(i+1).padStart(2,'0'),{attempts:1,lastCorrect:true}]))});
eq(by('listening1').status,'complete','all Part 1 questions attempted');
storage.setItem('toeicListeningLab_v1',listeningSnapshot.toeicListeningLab_v1);eq(by('listening1').done,2,'restored listening state');

// Snapshot is a whitelist, not the whole GitHub Pages origin.
storage.setItem('foreign-site-secret','leave-me-alone');
const snap=P.snapshot();is(!Object.prototype.hasOwnProperty.call(snap,'foreign-site-secret'),'snapshot leaked an unrelated localStorage key');is(Object.prototype.hasOwnProperty.call(snap,'modalGalaxyExplorer_v2'),'snapshot omitted TOEIC state');is(Object.prototype.hasOwnProperty.call(snap,'toeicPart7Lab_v1'),'snapshot omitted Part 7 state');is(Object.prototype.hasOwnProperty.call(snap,'toeicPart6Lab_v1'),'snapshot omitted Part 6 state');

// Reset clears every known progress key while preserving user-facing settings and other sites.
P.reset({preserveSettings:true});
is(storage.getItem('foreign-site-secret')==='leave-me-alone','reset touched unrelated origin data');
is(storage.getItem('ht_accent')==='en-GB','reset lost accent setting');is(storage.getItem('htoeic_speed_v1')==='0.9','reset lost speed setting');
const root=JSON.parse(storage.getItem('l1toeic.v1')||'{}');eq(root.target,785,'reset lost score target');eq(root.dailyGoal,15,'reset lost daily goal');is(root.a11y?.dyslexia===true,'reset lost accessibility setting');
for(const k of P.keys().filter(k=>!['l1toeic.v1','ht_accent','htoeic_speed_v1'].includes(k)))is(storage.getItem(k)===null,`reset left ${k}`);
eq(P.summary().started,0,'reset did not return activities to untouched');

// Subscriber contract keeps same-page dashboards in sync.
let notifications=0;const unsub=P.subscribe(()=>notifications++);
put('toeicSentenceBuilder_v1',{best:1,solved:1});
// In the Node VM there is no browser Storage prototype, so notify is exercised by reset below.
P.reset({preserveSettings:true});is(notifications>=1,'progress subscribers were not notified');unsub();

// Event log is local, bounded and serialisable.
P.record('diagnostic',{status:'complete',done:24,total:24});
eq(P.events().length,1,'event recording');is(P.events()[0].activity==='diagnostic','event activity');
for(let i=0;i<100;i++)P.record('training',{i});is(P.events().length<=80,'event log is not bounded');

clear();
put('ht_toeic_diagnostic_v3',{version:4,attempt:{index:7,completed:false},lastResult:{ok:18,n:24,listening:{ok:8,n:12},reading:{ok:10,n:12}}});
eq(by('diagnostic').status,'in_progress','new attempt supersedes completion status');eq(by('diagnostic').done,7,'new attempt progress');eq(by('diagnostic').previousScore,18,'previous score retained');
clear();put('l1toeic.v1',{global:{n:21},a11y:{text:'large'}});put('toeicSentenceBuilder_v1',{solved:7});storage.setItem('foreign-site-secret','leave-me-alone');
const beforeRestore=P.snapshot();const bad=P.restoreSnapshot({'l1toeic.v1':'[]'});is(!bad.ok&&bad.reason==='invalid','invalid root rejected');eq(P.snapshot(),beforeRestore,'invalid backup modified existing storage');
const incoming={'l1toeic.v1':JSON.stringify({global:{n:81},a11y:{text:'normal'}}),'toeicSentenceBuilder_v1':JSON.stringify({solved:15})};
let failOnce=true;const failing={getItem:k=>storage.getItem(k),removeItem:k=>storage.removeItem(k),setItem:(k,v)=>{if(k==='toeicSentenceBuilder_v1'&&failOnce){failOnce=false;throw Error('quota')}storage.setItem(k,v)}};
const failure=P.restoreSnapshot(incoming,failing);is(!failure.ok&&failure.reason==='rolled_back','restore rollback status');eq(P.snapshot(),beforeRestore,'rollback did not restore original snapshot');
const success=P.restoreSnapshot(incoming);is(success.ok&&success.count===2,'restore success');eq(P.snapshot(),incoming,'restored snapshot differs');eq(storage.getItem('foreign-site-secret'),'leave-me-alone','restore touched unrelated key');
is(!P.validStoredValue('ht_toeic_diagnostic_v3',JSON.stringify({version:4,attempt:{index:1,items:Array(24).fill(null),answers:[]}})),'corrupt diagnostic accepted');

console.log('Progress Core QA v48: PASS — 24 adapters, resume, completion, snapshot, reset, event log and transactional restore validated.');
