/* V59: read-only projection of the retained remediation history; no new storage key. */
(function(g){"use strict";
const intervals=[1,3,7,14,30],day=86400000,today=()=>Math.floor(Date.now()/day);
const labels={guided:"TOEIC guidé",exam:"TOEIC blanc",practice:"Mini-test ciblé",simulation:"Entraînement",diagnostic:"Mini-diagnostic"};
function unpack(i){return Array.isArray(i)?{questionId:i[0],skills:i[1],selected:i[2],correct:i[3],assisted:i[4],omitted:i[5],distractorTag:i[6],fresh:i[7]}:i}
function history(attempts=g.HTRemediation.read().attempts){
 return (Array.isArray(attempts)?attempts:[]).filter(a=>a&&Array.isArray(a.items)).map((a,index)=>({...a,index,date:Math.floor(Date.parse(a.at)/day),items:a.items.map(unpack).filter(x=>x&&Array.isArray(x.skills))})).filter(a=>Number.isFinite(a.date)).sort((a,b)=>a.date-b.date||Date.parse(a.at)-Date.parse(b.at)||a.index-b.index);
}
// Two non-overlapping unseen 80%+ sets on different dates, without assistance.
function analyse(id,attempts=history(),now=today(),selected=g.HTStudentProfile.read().selected||[]){
 let due=null,level=0,validated=false,first=null,last=null,practiceCount=0,examTotal=0,examErrors=0,examOmitted=0,examAssisted=0,observed=0,lastWeak=false;
 const timeline=[];
 for(const a of attempts){
  const matched=a.items.filter(x=>x.skills.includes(id));if(!matched.length)continue;
  if(a.source!=="practice"){
   const errors=matched.filter(x=>!x.correct&&!x.omitted).length,omitted=matched.filter(x=>x.omitted).length,assisted=matched.filter(x=>x.assisted).length;
   examTotal+=matched.length;examErrors+=errors;examOmitted+=omitted;examAssisted+=assisted;observed+=matched.length;
   if(errors||omitted||assisted){due=due===null?a.date:Math.min(due,a.date);if(matched.length>=3&&(errors+omitted)/matched.length>=.4){lastWeak=true;level=0;}}
   continue;
  }
  // Old broad practice must not certify a newly targeted competency.
  const qs=matched.filter(x=>g.HTAdaptive?.byId[x.questionId]?.target===id);
  if(!qs.length)continue;
  practiceCount++;observed+=qs.length;
  const total=qs.length,assisted=qs.filter(x=>x.assisted).length,correct=qs.filter(x=>x.correct&&!x.assisted).length,
    unseen=qs.filter(x=>x.fresh&&!x.assisted),unique=new Set(unseen.map(x=>x.questionId)),
    pass=total>=5&&!assisted&&correct/total>=.8,eligible=pass&&unique.size===5&&unseen.filter(x=>x.correct).length>=4;
  if(eligible){
   if(!first){first={date:a.date,ids:[...unique]};}
   else if(a.date>first.date&&[...unique].every(x=>!first.ids.includes(x)))validated=true;
  }
  if(pass){
   // Same-day repetitions do not postpone a scheduled review.
   if(due===null||a.date>=due||!last){due=a.date+intervals[Math.min(level,intervals.length-1)];level=Math.min(level+1,intervals.length);}
   lastWeak=false;
  }else{due=a.date+1;level=0;lastWeak=true;}
  last={date:a.date,total,correct,assisted,fresh:unseen.length};timeline.push({...last,pass,eligible});
 }
 const requested=selected.includes(id),strategy=id.startsWith("strategy-");
 const status=lastWeak?"priority":validated&&!strategy?"validated":practiceCount?"consolidate":examErrors||examOmitted||examAssisted||requested?"priority":observed?"observed":"not-evaluated";
 if(due===null&&(requested||examErrors||examOmitted||examAssisted))due=now;
 return {id,status,due,level,validated:validated&&!strategy&&!lastWeak,methodValidated:validated&&strategy&&!lastWeak,practiceCount,examTotal,examErrors,examOmitted,examAssisted,last,timeline,requested};
}
function plan(now=today(),attempts=history()){
 const chosen=g.HTStudentProfile.read().selected||[];
 const rank={priority:0,consolidate:1,validated:2,observed:3,"not-evaluated":4};
 return Object.values(g.HTRemediation.competencies).map(c=>({...analyse(c.id,attempts,now,chosen),label:c.label,href:c.href})).sort((a,b)=>Number(!(a.due!==null&&a.due<=now))-Number(!(b.due!==null&&b.due<=now))||rank[a.status]-rank[b.status]||(a.due??Infinity)-(b.due??Infinity)||a.label.localeCompare(b.label));
}
function journal(attempts=history()){
 const out=[];
 for(const a of [...attempts].reverse()){
  for(const [index,x] of a.items.entries()){
   if(x.correct&&!x.assisted&&!x.omitted)continue;
   const skills=[...new Set(x.skills)].filter(id=>g.HTRemediation.competencies[id]);
   if(!skills.length)continue;
   // Only reconstruct exact statements from stable banks. Legacy guided versions and mixed simulation banks are intentionally not guessed.
   const q=a.source==="practice"?g.HTAdaptive?.byId[x.questionId]:a.source==="exam"?g.HTExamBank?.questions.find(q=>q.id===x.questionId):null;
   const compatible=q&&q.opts?.length&&((x.omitted&&x.selected===null)||Number.isInteger(x.selected)&&x.selected>=0&&x.selected<q.opts.length&&x.correct===(x.selected===q.answer));
   out.push({key:a.id+":"+index,source:a.source,sourceLabel:labels[a.source]||a.source,date:a.date,questionId:x.questionId,skills,kind:x.omitted?"omitted":!x.correct?"error":"assisted",assisted:x.assisted,question:compatible?q:null,selected:x.selected});
  }
 }
 return out;
}
g.HTReviewPlanner={today,history,analyse,plan,journal,intervals};
})(typeof window==="undefined"?globalThis:window);
