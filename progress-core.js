/* ============================================================
   Homemade TOEIC Trainer — Progress Core v1 (release v48)
   One read/write contract for all local progress. No server.
   ============================================================ */
(function(global){
  "use strict";
  var VERSION=1, EVENT_KEY="htoeic_progress_events_v1";
  var KEYS=[
    "l1toeic.v1","htoeic_gamify_v1","htoeic_errors_v1","toeicDaily_v1","ht_toeic_diagnostic_v3",
    "CORP_MYSTERIES_V2","CORP_MYSTERIES_V1","HT_TOEIC_KINGDOM_V1","HT_SURVIVAL_ISLAND_V1",
    "zombieGrammarSurvival_v2","zombieGrammarSurvival_v1","detectiveAcademy_v2","detectiveAcademy_v1",
    "toeicEscapeGame_v2","toeicEscapeGame_v1","grammarTimeMachine_v2","grammarTimeMachine_v1",
    "phrasalVerbCity_v2","phrasalVerbCity_v1","modalGalaxyExplorer_v2","modalGalaxyExplorer_v1",
    "toeicSentenceBuilder_v1","htt_pron","toeicPart7Lab_v1","toeicPart6Lab_v1","toeicListeningLab_v1","ht_accent","htoeic_speed_v1",    "toeicGuidedMock_v1","toeicAdaptive_v1","toeicExamMock_v1","toeicExamMock_form2_v1","toeicStudentProfile_v1","htoeic_error_skills_v1","htoeic_error_attempts_v1",EVENT_KEY
  ];
  function uniq(a){return Array.from(new Set(a));}
  function raw(key){try{return global.localStorage?global.localStorage.getItem(key):null}catch(e){return null}}
  function json(key){var v=raw(key);if(v==null)return null;try{return JSON.parse(v)}catch(e){return null}}
  function n(v){v=Number(v);return Number.isFinite(v)?Math.max(0,v):0}
  function arr(v){return Array.isArray(v)?v:[]}
  function obj(v){return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}
  function pct(ok,total){return total?Math.round(ok/total*100):0}
  function status(started,complete){return complete?"complete":started?"in_progress":"untouched"}
  function act(id,label,started,complete,done,total,extra){var out={id:id,label:label,status:status(started,complete),done:n(done),total:total==null?null:n(total)};if(out.total!=null)out.percent=pct(Math.min(out.done,out.total),out.total);if(extra)Object.assign(out,extra);return out}
  function rootActivity(){var s=obj(json("l1toeic.v1")),g=obj(s.global),answered=n(g.n),words=arr(s.mywords).length;return act("training","Homepage training",answered>0||words>0,false,answered,null,{answered:answered,words:words});}
  function diagnostic(){var s=obj(json("ht_toeic_diagnostic_v3")),r=s.lastResult,a=s.attempt,active=!!(a&&!a.completed&&Number.isInteger(a.index)&&a.index>=0&&a.index<24),complete=!!r&&!active;return act("diagnostic","Mini-diagnostic",!!r||active,complete,active?a.index:r?n(r.ok):0,r&&!active?n(r.n):24,{hasPreviousResult:!!r,previousScore:r?n(r.ok):null,previousTotal:r?n(r.n):null,activeAttempt:active,listening:r&&r.listening?r.listening:null,reading:r&&r.reading?r.reading:null});}
  function corporate(){var s=obj(json("CORP_MYSTERIES_V2")),done=Object.keys(obj(s.completed)).length;return act("corporate","Corporate Mysteries",done>0||n(s.score)>0,done>=1,done,1,{score:n(s.score)});}
  function kingdom(){var s=obj(json("HT_TOEIC_KINGDOM_V1")),tr=obj(s.trials),done=Object.values(tr).filter(function(x){return x&&x.done}).length;return act("kingdom","Successful TOEIC Kingdom",done>0||Object.keys(tr).length>0,done>=8,done,8,{bonus:!!s.bonusCleared});}
  function survival(){var s=obj(json("HT_SURVIVAL_ISLAND_V1")),done=uniq(arr(s.completed)).length,started=done>0||!!obj(s.adventure).active||n(obj(s.stats).answered)>0;return act("survival","Survival Island",started,done>=8,done,8,{answered:n(obj(s.stats).answered),correct:n(obj(s.stats).correct)});}
  function zombie(){var s=obj(json("zombieGrammarSurvival_v2")||json("zombieGrammarSurvival_v1")),done=Object.keys(obj(s.completed)).length;return act("zombie","Zombie Grammar Survival",done>0||!!s.run||!!s.lastResult,done>=4,done,4,{bestScore:n(s.bestCampaignScore||s.bestScore)});}
  function detective(){var s=obj(json("detectiveAcademy_v2")||json("detectiveAcademy_v1")),done=uniq(arr(s.completed)).length,complete=!!s.finished||!!s.chestOpened;return act("detective","Detective Academy",!!s.started||done>0,complete,done,5,{score:n(s.totalScore),best:n(s.bestScore)});}
  function escape(){var s=obj(json("toeicEscapeGame_v2")||json("toeicEscapeGame_v1")),done=uniq(arr(s.completed)).length,complete=!!s.finished;return act("escape","Escape Game TOEIC",!!s.started||done>0,complete,done,5,{score:n(s.totalScore),best:n(s.bestScore)});}
  function grammar(){var s=obj(json("grammarTimeMachine_v2")||json("grammarTimeMachine_v1")),done=Object.keys(obj(s.completed)).length;return act("grammar","Grammar Time Machine",done>0||!!s.active,done>=5,done,5,{answered:n(s.totalAnswered),correct:n(s.totalCorrect)});}
  function phrasal(){var s=obj(json("phrasalVerbCity_v2")||json("phrasalVerbCity_v1")),done=Object.keys(obj(s.completed)).length;return act("phrasal","Phrasal Verb City",done>0||!!s.run,done>=10,done,10,{answered:n(s.lifetimeAnswered),correct:n(s.lifetimeCorrect)});}
  function modal(){var s=obj(json("modalGalaxyExplorer_v2")||json("modalGalaxyExplorer_v1")),done=uniq(arr(s.completedPlanets)).length;return act("modal","Modal Galaxy Explorer",done>0||!!s.active,done>=8,done,8,{answered:n(s.lifetimeAnswered),correct:n(s.lifetimeCorrect),best:n(s.bestJourneyScore)});}
  function sentence(){var s=obj(json("toeicSentenceBuilder_v1")),solved=n(s.solved);return act("sentences","Sentence Builder",solved>0,false,solved,null,{bestStreak:n(s.best)});}
  function pron(){var s=obj(json("htt_pron")),answered=0,correct=0;Object.keys(s).forEach(function(k){var v=s[k];if(v&&typeof v==="object"){answered+=n(v.t||v.n||v.answered);correct+=n(v.c||v.ok||v.correct)}});return act("pronunciation","Pronunciation & Listening",answered>0,false,answered,null,{correct:correct});}
  function part7(){var s=obj(json("toeicPart7Lab_v1")),done=Object.keys(obj(s.completed)).filter(function(k){return /^(?:S[1-8]|D[1-5]|T[1-6])$/.test(k)&&s.completed[k]===true}).length,stats=obj(s.stats),answered=0,correct=0;Object.keys(stats).forEach(function(k){var v=obj(stats[k]);answered+=n(v.n);correct+=n(v.ok)});return act("part7","Part 7 Reading Lab",done>0||answered>0||!!s.session,done>=19,done,19,{answered:answered,correct:correct,errors:Object.keys(obj(s.errors)).length});}
  function part6(){var s=obj(json("toeicPart6Lab_v1")),done=Object.keys(obj(s.completed)).filter(function(k){return /^P6-(?:0[1-9]|1[0-5])$/.test(k)&&s.completed[k]===true}).length,stats=obj(s.stats),answered=0,correct=0;["grammar","vocabulary","connector","sentence"].forEach(function(k){var v=obj(stats[k]);answered+=n(v.n);correct+=Math.min(n(v.ok),n(v.n))});return act("part6","Part 6 Text Completion Lab",done>0||answered>0||!!s.session,done>=15,done,15,{answered:answered,correct:correct,errors:Object.keys(obj(s.errors)).length});}
  // Stable per-question IDs; retain total attempts and accuracy on the last answer.
  function listening(part){var totals=[8,27,30,30],total=totals[part-1],s=obj(json("toeicListeningLab_v1")),items=s.version===1?obj(s.items):{},done=0,correct=0,answered=0;for(var i=1;i<=total;i++){var x=items["P"+part+"-"+String(i).padStart(2,"0")];if(!x||!Number.isInteger(x.attempts)||x.attempts<1||typeof x.lastCorrect!=="boolean")continue;done++;answered+=x.attempts;if(x.lastCorrect)correct++;}return act("listening"+part,"Listening Part "+part,done>0,done===total,done,total,{answered:answered,correct:correct});}
  function guided(){var s=obj(json("toeicGuidedMock_v1")),done=arr(s.answers).length;return act("guided","TOEIC blanc guidé",!!s.active,done===200,done,200,{attempts:arr(s.history).length});}
  function adaptive(){var s=obj(json("toeicAdaptive_v1")),done=Object.values(obj(s.skills)).filter(function(x){return x.passes>=2&&x.level>=2}).length;return act("adaptive","Parcours de révision personnalisé",!!s.session||arr(s.history).length>0||Object.keys(obj(s.words)).length>0,done===11,done,11,{attempts:arr(s.history).length,words:Object.keys(obj(s.words)).length});}
  function exam(){var s=obj(json("toeicExamMock_v1")),done=arr(s.answers).filter(function(a){return a!==null}).length;return act("exam","TOEIC blanc — conditions d’examen",s.phase&&s.phase!=="idle",s.phase==="done",done,200,{attempts:arr(s.history).length});}
  function remediation(){var s=obj(json("htoeic_error_attempts_v1")),done=arr(s.attempts).length;return act("remediation","Analyse des erreurs et révision",done>0,done>0,done,null,{attempts:done});}
  function exam2(){var s=obj(json("toeicExamMock_form2_v1")),done=arr(s.answers).filter(function(a){return a!==null}).length;return act("exam2","TOEIC blanc 2 — conditions d’examen",s.phase&&s.phase!=="idle",s.phase==="done",done,200,{attempts:arr(s.history).length});}
  var ADAPTERS=[rootActivity,diagnostic,corporate,kingdom,survival,zombie,detective,escape,grammar,phrasal,modal,sentence,pron,part7,part6,function(){return listening(1)},function(){return listening(2)},function(){return listening(3)},function(){return listening(4)},guided,adaptive,exam,exam2,remediation];
  function activities(){return ADAPTERS.map(function(fn){try{return fn()}catch(e){return {id:"unknown",label:"Unknown",status:"untouched",done:0,total:null,error:true}}});}
  function events(){var e=json(EVENT_KEY);return Array.isArray(e)?e:[]}
  var recording=false,lastSig={},listeners=[];
  function notify(key){listeners.slice().forEach(function(fn){try{fn(key,summary())}catch(e){}})}
  function subscribe(fn){if(typeof fn!=="function")return function(){};listeners.push(fn);return function(){listeners=listeners.filter(function(x){return x!==fn})}}
  function writeEvents(list){if(!global.localStorage)return;try{recording=true;global.localStorage.setItem(EVENT_KEY,JSON.stringify(list.slice(-80)))}catch(e){}finally{recording=false}}
  function record(activity,detail){if(!activity)return;var list=events(),ev={at:new Date().toISOString(),activity:String(activity),detail:detail||null};list.push(ev);writeEvents(list);return ev}
  function summary(){var a=activities(),started=a.filter(function(x){return x.status!=="untouched"}),completed=a.filter(function(x){return x.status==="complete"});return {version:VERSION,started:started.length,completed:completed.length,activities:a,lastEvent:events().slice(-1)[0]||null};}
  function snapshot(){var out={};KEYS.forEach(function(k){var v=raw(k);if(v!==null)out[k]=v});return out}
  function isRecord(v){return v!==null&&typeof v==="object"&&!Array.isArray(v)}
  function validStoredValue(k,v){
    if(KEYS.indexOf(k)<0||typeof v!=="string")return false;
    if(k==="ht_accent")return /^en-(?:US|GB|AU|CA)$/.test(v);
    var x;try{x=JSON.parse(v)}catch(e){return false}
    if(k==="htoeic_speed_v1")return typeof x==="number"&&Number.isFinite(x)&&x>0&&x<=2;
    if(k===EVENT_KEY)return Array.isArray(x)&&x.every(function(e){return isRecord(e)&&typeof e.activity==="string"&&typeof e.at==="string"});
    if(k==="htoeic_error_skills_v1")return Array.isArray(x)&&x.length<=500&&x.every(function(e){return isRecord(e)&&typeof e.at==="string"&&typeof e.activity==="string"&&typeof e.skill==="string"&&typeof e.correct==="boolean"});
    if(k==="htoeic_error_attempts_v1"){
      function evidenceItem(i){
        if(Array.isArray(i)){
          if(i.length!==8)return false;
          i={questionId:i[0],skills:i[1],selected:i[2],correct:i[3],assisted:i[4],omitted:i[5],distractorTag:i[6],fresh:i[7]};
        }
        return isRecord(i)&&typeof i.questionId==="string"&&i.questionId.length<=80&&Array.isArray(i.skills)&&i.skills.length<=8&&i.skills.every(function(k){return /^(?:listening|grammar|reading|vocab|strategy)-[1-8]$/.test(k)})&&(i.selected===null||Number.isInteger(i.selected)&&i.selected>=0&&i.selected<4)&&typeof i.correct==="boolean"&&typeof i.assisted==="boolean"&&typeof i.omitted==="boolean"&&i.omitted===(i.selected===null)&&(!i.omitted||!i.correct)&&(i.distractorTag===null||typeof i.distractorTag==="string")&&typeof i.fresh==="boolean";
      }
      return isRecord(x)&&x.version===1&&Array.isArray(x.attempts)&&x.attempts.length<=80&&x.attempts.every(function(a){return isRecord(a)&&typeof a.id==="string"&&a.id.length<=200&&["guided","exam","practice","simulation","diagnostic"].includes(a.source)&&typeof a.at==="string"&&Number.isFinite(Date.parse(a.at))&&(a.durationMs===null||Number.isFinite(a.durationMs)&&a.durationMs>=0)&&Array.isArray(a.items)&&a.items.length<=200&&a.items.every(evidenceItem)});
    }
    if(!isRecord(x))return false;
    if(k==="l1toeic.v1"){
      if(x.a11y!=null&&!isRecord(x.a11y)||x.global!=null&&!isRecord(x.global)||x.mywords!=null&&!Array.isArray(x.mywords))return false;
    }
    if(k==="ht_toeic_diagnostic_v3"){
      if(![3,4].includes(x.version)||x.history!=null&&!Array.isArray(x.history))return false;
      if(x.attempt!=null){var a=x.attempt;if(!isRecord(a)||!Number.isInteger(a.index)||a.index<0||a.index>24||!Array.isArray(a.items)||a.items.length!==24||!Array.isArray(a.answers)||a.answers.length!==a.index||!a.items.every(function(i){return isRecord(i)&&typeof i.id==="string"&&Array.isArray(i.options)&&[3,4].includes(i.options.length)&&Number.isInteger(i.correct)&&i.correct>=0&&i.correct<i.options.length}))return false;}
      if(x.lastResult!=null){var r=x.lastResult;if(!isRecord(r)||r.n!==24||!Number.isInteger(r.ok)||r.ok<0||r.ok>24||!["listening","reading"].every(function(p){return isRecord(r[p])&&r[p].n===12&&Number.isInteger(r[p].ok)&&r[p].ok>=0&&r[p].ok<=12})||r.ok!==r.listening.ok+r.reading.ok)return false;}
    }
    if(k==="toeicPart7Lab_v1"||k==="toeicPart6Lab_v1"){if(x.version!==1||x.completed!=null&&!isRecord(x.completed)||x.stats!=null&&!isRecord(x.stats)||x.history!=null&&!Array.isArray(x.history)||x.session!=null&&!isRecord(x.session))return false;}
    if(k==="toeicExamMock_v1"||k==="toeicExamMock_form2_v1"){
      var phases=["idle","listening","ready","reading","done"],validDate=function(t){return typeof t==="string"&&Number.isFinite(Date.parse(t))},audio=function(a){return Array.isArray(a)&&a.length<=54&&new Set(a).size===a.length&&a.every(function(id){return /^XG(?:[1-9]|[1-4][0-9]|5[0-4])$/.test(id)})};
      return x.version===1&&phases.includes(x.phase)&&Number.isInteger(x.index)&&x.index>=0&&x.index<200&&(["idle","listening"].includes(x.phase)?x.index<100:x.index>=100)&&Array.isArray(x.answers)&&x.answers.length===200&&x.answers.every(function(a,i){return a===null||Number.isInteger(a)&&a>=0&&a<(i>=6&&i<31?3:4)})&&audio(x.played)&&audio(x.faults)&&x.faults.every(function(id){return x.played.includes(id)})&&(x.marked===undefined||Array.isArray(x.marked)&&new Set(x.marked).size===x.marked.length&&x.marked.every(function(i){return Number.isInteger(i)&&i>=100&&i<200}))&&(x.playbackGroup===undefined||x.playbackGroup===null||typeof x.playbackGroup==="string"&&x.played.includes(x.playbackGroup))&&(["listening","reading"].includes(x.phase)?Number.isFinite(x.deadline)&&x.deadline>0:x.deadline===null)&&(x.phase==="idle"?x.startedAt===null:validDate(x.startedAt))&&(x.phase==="done"?validDate(x.finishedAt):x.finishedAt===null)&&Array.isArray(x.history)&&x.history.length<=30&&x.history.every(function(h){return isRecord(h)&&validDate(h.at)&&Number.isInteger(h.score)&&h.score>=10&&h.score<=990&&Number.isInteger(h.l)&&h.l>=0&&h.l<=100&&Number.isInteger(h.r)&&h.r>=0&&h.r<=100&&typeof h.audioComplete==="boolean"});
    }
    if(k==="toeicAdaptive_v1"){
      var sk=["observation","response","inference","detail","cross","conditions","forms","tense","vocab","connectors","numbers"],day=function(n){return Number.isInteger(n)&&n>=0&&n<1000000},counter=function(n){return Number.isInteger(n)&&n>=0},metric=function(r){return isRecord(r)&&counter(r.total)&&counter(r.correct)&&r.correct<=r.total},id=function(i){return typeof i==="string"&&/^A-[A-Za-z0-9-]+$/.test(i)},rpt=function(r){return isRecord(r)&&sk.includes(r.skill)&&day(r.at)&&metric(r)&&counter(r.fresh)&&counter(r.freshCorrect)&&r.freshCorrect<=r.fresh&&r.fresh<=r.total&&counter(r.unassisted)&&r.unassisted<=r.total&&Array.isArray(r.ids)&&Array.isArray(r.answers)&&Array.isArray(r.assisted)&&r.ids.length===r.total&&r.answers.length===r.total&&r.assisted.length===r.total&&r.ids.every(id)&&r.answers.every(function(a){return counter(a)&&a<4})&&r.assisted.every(function(a){return typeof a==="boolean"})};
      if(x.version!==1||!Number.isInteger(x.target)||x.target<10||x.target>990||!isRecord(x.skills)||Object.keys(x.skills).length!==11||!sk.every(function(k){var t=x.skills[k];return isRecord(t)&&counter(t.level)&&t.level<=5&&(t.due===null||day(t.due))&&counter(t.attempts)&&counter(t.passes)&&(t.last===null||metric(t.last))&&(t.lastPractice==null||metric(t.lastPractice))})||!isRecord(x.seen)||!Object.entries(x.seen).every(function(a){return id(a[0])&&counter(a[1])})||!Array.isArray(x.history)||x.history.length>60||!x.history.every(rpt)||(x.last!==null&&!rpt(x.last))||!isRecord(x.words)||!Object.values(x.words).every(function(w){return isRecord(w)&&counter(w.level)&&w.level<=5&&day(w.due)}))return false;
      if(x.baseline!==null&&(!isRecord(x.baseline)||typeof x.baseline.stamp!=="string"||!isRecord(x.baseline.results)||!Object.entries(x.baseline.results).every(function(a){return sk.includes(a[0])&&metric(a[1])})))return false;
      if(x.session!==null){var a=x.session;if(!isRecord(a)||!sk.includes(a.skill)||!day(a.started)||!Array.isArray(a.ids)||a.ids.length<1||a.ids.length>5||!a.ids.every(id)||new Set(a.ids).size!==a.ids.length||!Array.isArray(a.answers)||a.answers.length>a.ids.length||!a.answers.every(function(i){return counter(i)&&i<4})||!Array.isArray(a.assisted)||a.assisted.length!==a.answers.length||!a.assisted.every(function(v){return typeof v==="boolean"})||!Array.isArray(a.fresh)||a.fresh.length!==a.ids.length||!a.fresh.every(function(v){return typeof v==="boolean"})||!Array.isArray(a.transcript)||!a.transcript.every(function(i){return counter(i)&&i<a.ids.length}))return false;}return true;
    }
    if(k==="toeicStudentProfile_v1")return x.version===1&&typeof x.firstName==="string"&&typeof x.lastName==="string"&&typeof x.unknown==="boolean"&&Array.isArray(x.selected)&&x.selected.every(function(id){return typeof id==="string"})&&(x.lastScore===null||Number.isInteger(x.lastScore)&&x.lastScore>=10&&x.lastScore<=990)&&Number.isInteger(x.targetScore)&&x.targetScore>=10&&x.targetScore<=990;
    if(k==="htoeic_error_skills_v1")return Array.isArray(x)&&x.length<=500&&x.every(function(e){return isRecord(e)&&typeof e.at==="string"&&typeof e.activity==="string"&&typeof e.skill==="string"&&typeof e.correct==="boolean"});
    if(k==="toeicGuidedMock_v1")return x.version===1&&(x.bankVersion==null||[1,2].includes(x.bankVersion))&&(x.accent==null||["auto","en-GB","en-US","en-CA","en-AU"].includes(x.accent))&&typeof x.active==="boolean"&&typeof x.transcription==="boolean"&&Number.isInteger(x.index)&&x.index>=0&&x.index<=200&&Array.isArray(x.answers)&&x.answers.length>=x.index&&x.answers.length<=Math.min(x.index+1,200)&&x.answers.every(function(a,i){return Number.isInteger(a)&&a>=0&&a<(i>=6&&i<31?3:4)})&&(x.assisted===undefined||Array.isArray(x.assisted)&&x.assisted.length<=x.answers.length&&x.assisted.every(function(a){return typeof a==="boolean"}))&&Array.isArray(x.history)&&x.history.length<=30&&x.history.every(function(h){return isRecord(h)&&typeof h.at==="string"&&Number.isFinite(h.score)&&h.score>=10&&h.score<=990&&Number.isInteger(h.l)&&h.l>=0&&h.l<=100&&Number.isInteger(h.r)&&h.r>=0&&h.r<=100});
    if(k==="toeicListeningLab_v1")return x.version===1&&isRecord(x.items)&&Object.values(x.items).every(function(i){return isRecord(i)&&Number.isInteger(i.attempts)&&i.attempts>0&&typeof i.lastCorrect==="boolean"});
    return true;
  }
  function restoreSnapshot(data,storage){
    storage=storage||global.localStorage;
    if(!isRecord(data)||!storage)return {ok:false,reason:"invalid"};
    var entries=Object.entries(data),before={},changed=[];
    if(!entries.length||entries.some(function(pair){return !validStoredValue(pair[0],pair[1])}))return {ok:false,reason:"invalid"};
    try{KEYS.forEach(function(k){before[k]=storage.getItem(k);});}catch(e){return {ok:false,reason:"unavailable"}}
    var oldRecording=recording;recording=true;
    try{
      // Remove only recognised keys. Keep an in-memory copy until every value is verified.
      KEYS.forEach(function(k){changed.push(k);storage.removeItem(k);});
      entries.forEach(function(pair){storage.setItem(pair[0],pair[1]);});
      KEYS.forEach(function(k){var expected=Object.prototype.hasOwnProperty.call(data,k)?data[k]:null;if(storage.getItem(k)!==expected)throw Error("verification");});
    }catch(e){
      var rollback=true;changed.forEach(function(k){try{storage.removeItem(k);}catch(err){/* verification below decides */}});
      changed.forEach(function(k){try{if(before[k]!==null)storage.setItem(k,before[k]);}catch(err){/* verification below decides */}});
      try{rollback=changed.every(function(k){return storage.getItem(k)===before[k]});}catch(err){rollback=false}
      return {ok:false,reason:rollback?"rolled_back":"rollback_failed"};
    }finally{recording=oldRecording;}
    lastSig={};notify("restore");return {ok:true,count:entries.length};
  }
  function reset(opts){opts=opts||{};var preserve=opts.preserveSettings!==false,keep={};if(preserve){var r=obj(json("l1toeic.v1"));keep.a11y=r.a11y;keep.target=r.target;keep.dailyGoal=r.dailyGoal;keep.accent=raw("ht_accent");keep.speed=raw("htoeic_speed_v1");keep.profile=raw("toeicStudentProfile_v1");}
    KEYS.forEach(function(k){try{global.localStorage&&global.localStorage.removeItem(k)}catch(e){}});
    if(preserve&&global.localStorage){var root={};if(keep.a11y)root.a11y=keep.a11y;if(keep.target!=null)root.target=keep.target;if(keep.dailyGoal!=null)root.dailyGoal=keep.dailyGoal;try{global.localStorage.setItem("l1toeic.v1",JSON.stringify(root));if(keep.accent!=null)global.localStorage.setItem("ht_accent",keep.accent);if(keep.speed!=null)global.localStorage.setItem("htoeic_speed_v1",keep.speed);if(keep.profile!=null)global.localStorage.setItem("toeicStudentProfile_v1",keep.profile)}catch(e){}}
    notify("reset");return true;
  }
  function activityForKey(key){var map={"l1toeic.v1":"training","ht_toeic_diagnostic_v3":"diagnostic","CORP_MYSTERIES_V2":"corporate","HT_TOEIC_KINGDOM_V1":"kingdom","HT_SURVIVAL_ISLAND_V1":"survival","zombieGrammarSurvival_v2":"zombie","detectiveAcademy_v2":"detective","toeicEscapeGame_v2":"escape","grammarTimeMachine_v2":"grammar","phrasalVerbCity_v2":"phrasal","modalGalaxyExplorer_v2":"modal","toeicSentenceBuilder_v1":"sentences","htt_pron":"pronunciation","toeicPart7Lab_v1":"part7","toeicPart6Lab_v1":"part6","toeicListeningLab_v1":"listening","toeicGuidedMock_v1":"guided","toeicAdaptive_v1":"adaptive","toeicExamMock_v1":"exam","toeicExamMock_form2_v1":"exam2"};return map[key]||null}
  function installMonitor(){if(!global.Storage||!global.Storage.prototype||global.Storage.prototype.__htProgressPatched)return false;var p=global.Storage.prototype,orig=p.setItem;try{p.setItem=function(k,v){var ret=orig.apply(this,arguments);if(!recording){var id=activityForKey(String(k));if(id){var a=id==="listening"?(function(){var list=[1,2,3,4].map(listening),done=list.reduce(function(n,x){return n+x.done},0);return act("listening","Listening Parts 1–4",done>0,done===95,done,95,{answered:list.reduce(function(n,x){return n+x.answered},0),correct:list.reduce(function(n,x){return n+x.correct},0)})})():activities().find(function(x){return x.id===id}),sig=a?JSON.stringify([a.status,a.done,a.total,a.score,a.best,a.answered,a.correct]):String(v).length;if(lastSig[id]!==sig){lastSig[id]=sig;record(id,{status:a&&a.status,done:a&&a.done,total:a&&a.total});notify(String(k));}}}return ret};p.__htProgressPatched=true;return true}catch(e){return false}}
  var api={VERSION:VERSION,EVENT_KEY:EVENT_KEY,keys:function(){return KEYS.slice()},readJSON:json,activities:activities,summary:summary,snapshot:snapshot,validStoredValue:validStoredValue,restoreSnapshot:restoreSnapshot,reset:reset,record:record,events:events,subscribe:subscribe,installMonitor:installMonitor};
  global.HTProgress=api;installMonitor();
})(typeof window!=="undefined"?window:globalThis);
