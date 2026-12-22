(function(g){"use strict";
const key="toeicAdaptive_v1",topics=g.GuidedSkills.topics,skills=Object.keys(topics),items=[],byId={};
const add=x=>{if(byId[x.id])throw Error("Duplicate "+x.id);if(!topics[x.skill]||!x.opts?.length||x.answer<0||x.answer>=x.opts.length||x.feedback.length!==x.opts.length)throw Error("Invalid "+x.id);items.push(x);byId[x.id]=x};
const photoRows=[
 ["A","A woman is placing a document in a tray.","A telephone is hanging on the wall.","The window is covered by a curtain.","A chair is being carried away.","Elle range la feuille dans le bac.","Téléphone posé sur le bureau.","La fenêtre est dégagée.","La chaise reste en place."],
 ["B","The boxes are scattered across the floor.","Some boxes are stacked on a wooden pallet.","A man is driving the pallet truck.","The warehouse shelves are empty.","Ils sont regroupés.","Plusieurs cartons empilés sur une palette en bois.","Aucun homme visible.","Les rayonnages contiennent des marchandises."],
 ["C","The people are looking at a computer screen.","The whiteboard is covered with writing.","Some cups are on the meeting table.","The man on the right is reading a newspaper.","Les personnes regardent une feuille ou leur interlocuteur.","Le tableau est vide.","Des tasses sont posées sur la table.","Aucun journal visible."],
 ["D","The passengers are sitting on a bench.","The suitcases are lying on their sides.","Both travellers are wearing hats.","Light is coming through large windows.","Ils marchent.","Les valises sont debout.","Aucun chapeau visible.","De grandes baies vitrées laissent passer la lumière."],
 ["A","A suitcase is standing beside a customer.","The receptionist is carrying a suitcase.","A man is sitting at the counter.","A lamp has been placed on the floor.","La valise est verticale près du client.","Elle tient une carte, pas une valise.","Le client est debout.","La lampe est sur le comptoir."],
 ["B","The man is standing with his arms folded.","A metal component is being worked on at a bench.","The workbench is completely empty.","The tools on the wall are being painted.","Ses bras travaillent sur la pièce.","Il manipule une pièce métallique sur l'établi.","L'établi contient des outils.","Les outils sont suspendus, pas peints."]
];
photoRows.forEach((r,i)=>add({id:"A-P1-"+(i+1),skill:"observation",part:1,group:"photo-"+i,stem:"Choose the statement that best describes the photograph.",image:"images/guided/photo-"+(i+1)+".jpg",opts:r.slice(1,5),answer:"ABCD".indexOf(r[0]),feedback:r.slice(5,9),source:"Nouvelle question sur une photographie existante"}));
const a=g.HTAdaptiveListening;
a.part2.forEach(([stem,opts,answer,feedback],i)=>add({id:"A-P2-"+(i+1),skill:"response",part:2,group:"p2-"+i,stem,opts,answer,feedback,source:"Listening Lab"}));
// Explicit existing group prompts; choose skills from the type of information requested.
for(const [part,packs] of [[3,a.part3],[4,a.part4]])packs.forEach((p,i)=>p.questions.forEach(([stem,opts,answer,feedback],j)=>{
 const lower=stem.toLowerCase(),skill=/graphic|table|schedule.*shown/.test(lower)?"cross":/how much|how many|cost|what time|how long|which platform/.test(lower)?"numbers":/must|required|condition|eligible|allowed/.test(lower)?"conditions":/why|infer|suggest|imply|probably|purpose|most likely|intend|what does.*mean|what will.*do/.test(lower)?"inference":"detail";
 add({id:"A-P"+part+"-"+(i+1)+"-"+(j+1),skill,part,group:"p"+part+"-"+i,stem,opts,answer,feedback,turns:p.turns,graphic:p.graphic||null,source:"Listening Lab"})
}));
const generalSkill=q=>{
 const s=q.skill.toLowerCase();
 if(q.dom==="Stratégie")return null;
 if(/condition|unless|provided that|as long as|modal d.obligation/.test(s))return "conditions";
 if(q.dom==="Connecteurs")return "connectors";
 if(q.dom==="Grammaire")return /temps|perfect|prétérit|passi[fv]|modal|used to|discours rapporté|since vs for/.test(s)?"tense":"forms";
 return "vocab";
};
for(const q of g.TOEIC_BANK.QUESTIONS){const skill=generalSkill(q);if(!skill)continue;add({id:"A-G-"+q.id,skill,part:5,group:q.id,stem:q.stem,opts:q.opts,answer:q.a,feedback:q.opts.map((_,i)=>i===q.a?q.why:(q.dx[i]?.note||q.dx[i]||"")),source:"Banque générale"})}
for(const p of g.HTPart6Bank.packs)for(const [i,q] of p.questions.entries()){let skill=({connector:"connectors",sentence:"connectors",vocabulary:"vocab",grammar:null})[q.skill];if(!skill)continue;add({id:"A-6-"+q.id,skill,part:6,group:p.id,stem:"Choose the option for blank ["+(i+1)+"].",support:p.header+"\n\n"+p.body,opts:q.opts,answer:q.a,feedback:q.opts.map((_,i)=>i===q.a?q.why:(q.dx[i]?.note||q.dx[i]||"")),source:"Part 6 Text Completion Lab"})}
const conditionIds=new Set(["S1Q3","S3Q1","T1Q1","T1Q3","T2Q2","T4Q4","T5Q3","T5Q4","S6Q4","S7Q1"]);
const numberIds=new Set(["D2Q4","T1Q2","T2Q1","D4Q2","T4Q2","T5Q2","T6Q2"]);
for(const p of g.HTPart7Bank.packs)for(const q of p.questions){let skill=conditionIds.has(q.id)?"conditions":numberIds.has(q.id)?"numbers":({"cross-document":"cross",purpose:"inference",inference:"inference",detail:"detail",vocab:"vocab",reference:"detail",insertion:"connectors"})[q.skill];add({id:"A-7-"+q.id,skill,part:7,group:p.id,stem:q.q,docs:p.docs,opts:q.opts,answer:q.a,feedback:q.opts.map((_,i)=>i===q.a?q.why:(q.dx[i]?.note||q.dx[i]||"")),source:"Part 7 Reading Lab"})}
const day=86400000,spacings=[1,3,7,14,30], today=()=>Math.floor(Date.now()/day);
const newSkill=()=>({level:0,due:null,attempts:0,passes:0,last:null});
function blank(target=800){return {version:1,target,baseline:null,skills:Object.fromEntries(skills.map(k=>[k,newSkill()])),seen:{},history:[],session:null,last:null,words:{}}}
function seed(s,report,stamp,now=today()){if(s.baseline?.stamp===stamp)return false;s.baseline={stamp,results:Object.fromEntries(report.map(r=>[r.key,{correct:r.correct,total:r.total}]))};for(const r of report){const t=s.skills[r.key];if(t.attempts===0)t.due=now}return true}
function status(s,k){const t=s.skills[k];if(t.lastPractice?.total&&t.lastPractice.correct/t.lastPractice.total<.6)return "priority";if(t.last&&t.passes>=2&&t.level>=2)return "acquired";let r=t.last||s.baseline?.results[k];if(!r||!r.total)return "unknown";if(r.total<5)return "insufficient";let p=r.correct/r.total;return p<.6?"priority":p<.8?"consolidate":"maintain"}
function plan(s,now=today()){return skills.map(k=>({key:k,...s.skills[k],status:status(s,k),ratio:(()=>{let r=s.skills[k].last||s.baseline?.results[k];return r?.total?r.correct/r.total:null})()})).sort((a,b)=>{let due=x=>x.due==null||x.due<=now?0:1;let rank={priority:0,consolidate:1,unknown:2,insufficient:2,maintain:3,acquired:4};return due(a)-due(b)||rank[a.status]-rank[b.status]||(a.ratio??.5)-(b.ratio??.5)||(a.due??now)-(b.due??now)})}
function select(s,k,count=5){let candidates=items.filter(x=>x.skill===k).sort((a,b)=>(s.seen[a.id]||0)-(s.seen[b.id]||0));let selected=[],groups=new Set();for(const x of candidates){if(groups.has(x.group))continue;selected.push(x.id);groups.add(x.group);if(selected.length===count)break}return selected}
function order(q,ids,i){let hash=2166136261;for(const ch of ids.join("|"))hash=Math.imul(hash^ch.charCodeAt(0),16777619)>>>0;let targets=Array.from({length:q.opts.length},(_,j)=>j);for(let j=targets.length-1;j>0;j--){hash=(Math.imul(hash,1664525)+1013904223)>>>0;let k=hash%(j+1);[targets[j],targets[k]]=[targets[k],targets[j]]}let target=targets[i%targets.length],out=q.opts.map((_,j)=>j).filter(j=>j!==q.answer);out.splice(target,0,q.answer);return out}
function start(s,k,now=today()){if(s.session||!skills.includes(k)||(s.skills[k].due!=null&&s.skills[k].due>now))return false;let ids=select(s,k,k==="observation"?3:5);if(!ids.length)return false;s.session={skill:k,ids,answers:[],assisted:[],fresh:ids.map(id=>!s.seen[id]),transcript:[],started:now};return true}
function answer(s,choice,assisted=false){let a=s.session;if(!a||a.answers.length>=a.ids.length)return false;let x=byId[a.ids[a.answers.length]];if(!Number.isInteger(choice)||choice<0||choice>=x.opts.length)return false;a.answers.push(choice);a.assisted.push(!!assisted||a.transcript.includes(a.answers.length-1));return true}
function finish(s,now=today()){let a=s.session;if(!a||a.answers.length!==a.ids.length)return null;let t=s.skills[a.skill],correct=0,unassisted=0,fresh=0,freshCorrect=0;for(let i=0;i<a.ids.length;i++){let id=a.ids[i],ok=byId[id].answer===a.answers[i];s.seen[id]=(s.seen[id]||0)+1;if(ok)correct++;if(!a.assisted[i]){unassisted++;if(a.fresh[i]){fresh++;if(ok)freshCorrect++}}}
let r={at:now,skill:a.skill,total:a.ids.length,correct,unassisted,fresh,freshCorrect,ids:a.ids.slice(),answers:a.answers.slice(),assisted:a.assisted.slice()};t.attempts++;if(unassisted===a.ids.length)t.lastPractice={total:a.ids.length,correct};
// Only unseen, unassisted items count as evidence for progression. Repeated practice is not new validation.
if(fresh>=(a.skill==="observation"?3:5)){t.last={total:fresh,correct:freshCorrect};if(freshCorrect/fresh>=.8){t.passes++;t.due=now+spacings[Math.min(t.level,4)];t.level=Math.min(5,t.level+1)}else{t.passes=0;t.level=0;t.due=now+1}}else if(unassisted===a.ids.length&&correct/a.ids.length<.6){t.passes=0;t.level=0;t.due=now+1}else if(unassisted===a.ids.length&&correct/a.ids.length>=.8&&t.passes>=2){t.due=now+spacings[Math.min(t.level,4)];t.level=Math.min(5,t.level+1)}else t.due=now+1;
s.last=r;s.history=[...s.history,r].slice(-60);s.session=null;return r}
function wordQueue(s,now=today()){return g.TOEIC_BANK.VOCAB.filter(w=>!s.words[w.w]||s.words[w.w].due<=now).sort((a,b)=>(s.words[a.w]?.due??now)-(s.words[b.w]?.due??now))}
function rateWord(s,w,known,now=today()){if(!g.TOEIC_BANK.VOCAB.some(x=>x.w===w))return false;let x=s.words[w]||{level:0,due:now};x.level=known?Math.min(x.level+1,5):0;x.due=now+(known?spacings[x.level-1]:1);s.words[w]=x;return true}
g.HTAdaptive={key,topics,skills,items,byId,blank,seed,status,plan,select,order,start,answer,finish,wordQueue,rateWord,today,spacings};
})(typeof window==="undefined"?globalThis:window);
