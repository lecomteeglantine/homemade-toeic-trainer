/* Release 39 — Part 6 runner. Store only canonical IDs, option permutations and answer indexes. */
(function(){
"use strict";
const KEY="toeicPart6Lab_v1",VERSION=1, BANK=window.HTPart6Bank;
const packList=BANK?.packs||[], byId=new Map(packList.map(p=>[p.id,p]));
const skills=["grammar","vocabulary","connector","sentence"];
const labels={grammar:"Formes grammaticales",vocabulary:"Vocabulaire en contexte",connector:"Connecteurs logiques",sentence:"Insertion de phrase"};
const levelNames={core:"Fondamentaux",standard:"Standard",stretch:"Approfondissement"};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const integer=(v,max=Number.MAX_SAFE_INTEGER)=>Number.isInteger(v)&&v>=0&&v<=max;
const object=v=>v&&typeof v==="object"&&!Array.isArray(v);
const empty=()=>({version:VERSION,completed:{},lastIds:[],stats:{},history:[],session:null,errors:{}});
const shuffle=a=>{const b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
let warn=false;
function validSession(s){
 if(!object(s)||!["quick","full"].includes(s.mode)||!Array.isArray(s.entries)||s.entries.length!==(s.mode==="full"?4:1)||!integer(s.index,s.entries.length*4-1)||!integer(s.elapsed)||typeof s.active!=="boolean")return false;
 if(new Set(s.entries.map(e=>e?.id)).size!==s.entries.length)return false;
 if(!s.entries.every(e=>object(e)&&byId.has(e.id)&&Array.isArray(e.orders)&&e.orders.length===4&&e.orders.every(o=>Array.isArray(o)&&o.length===4&&o.every(n=>integer(n,3))&&new Set(o).size===4)))return false;
 return Array.isArray(s.answers)&&[s.index,s.index+1].includes(s.answers.length)&&s.answers.every(n=>integer(n,3));
}
function load(){
 const base=empty();try{
  const raw=localStorage.getItem(KEY);if(raw===null)return base;
  const x=JSON.parse(raw);if(!object(x)||x.version!==VERSION){warn=true;return base}
  if(object(x.completed))for(const id of byId.keys())if(x.completed[id]===true)base.completed[id]=true;
  if(Array.isArray(x.lastIds))base.lastIds=[...new Set(x.lastIds.filter(id=>byId.has(id)))].slice(0,4);
  if(object(x.stats))for(const k of skills){const v=x.stats[k];if(object(v)&&integer(v.n)&&integer(v.ok,v.n))base.stats[k]={n:v.n,ok:v.ok};}
  if(Array.isArray(x.history))base.history=x.history.filter(r=>object(r)&&["quick","full"].includes(r.mode)&&integer(r.n,16)&&r.n===(r.mode==="full"?16:4)&&integer(r.ok,r.n)&&integer(r.elapsed)&&typeof r.when==="string"&&Number.isFinite(Date.parse(r.when))).slice(-12);
  if(object(x.errors))for(const p of packList)for(const q of p.questions)if(integer(x.errors[q.id])&&x.errors[q.id]>0)base.errors[q.id]=x.errors[q.id];
  if(x.session!==null){if(validSession(x.session))base.session=x.session;else warn=true}
 }catch(e){warn=true}
 return base;
}
let state=load(),clock=null,anchor=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true}catch(e){announce("Impossible d’enregistrer la progression sur cet appareil.");return false}}
function announce(t){$("#live").textContent=t}
function show(id){["menu","run","result"].forEach(x=>$("#"+x).classList.toggle("hidden",id!==x));window.scrollTo(0,0)}
function choose(mode){
 const count=mode==="full"?4:1;
 // Prefer unseen documents, then replay without using the previous session if possible.
 const eligible=shuffle(packList).sort((a,b)=>Number(state.lastIds.includes(a.id))-Number(state.lastIds.includes(b.id))||Number(!!state.completed[a.id])-Number(!!state.completed[b.id]));
 let selected=[];
 if(mode==="full")for(const level of ["core","standard","stretch"]){const pool=eligible.filter(p=>p.level===level);selected.push(pool[0])}
 for(const p of eligible)if(selected.length<count&&!selected.includes(p))selected.push(p);
 return shuffle(selected);
}
function prepare(pack){const targets=shuffle([0,1,2,3]);return{id:pack.id,orders:pack.questions.map((q,i)=>{const rest=shuffle([0,1,2,3].filter(n=>n!==q.a));rest.splice(targets[i],0,q.a);return rest})}}
function start(mode){
 if(packList.length!==15)return;
 if(state.session&&!confirm("Une session est en cours. Commencer une nouvelle session ?"))return;
 stopClock();const entries=choose(mode).map(prepare);state.lastIds=entries.map(e=>e.id);
 state.session={mode,entries,index:0,answers:[],elapsed:0,active:true};save();runClock();render();
}
function current(){const s=state.session;if(!s)return{};const pi=Math.floor(s.index/4),qi=s.index%4,e=s.entries[pi],p=byId.get(e?.id),q=p?.questions[qi];return{s,pi,qi,e,p,q,order:e?.orders[qi]}}
function fmt(ms){const n=Math.floor(ms/1000);return `${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`}
function elapsed(){return state.session?(state.session.elapsed+(anchor===null?0:Math.max(0,Date.now()-anchor))):0}
function runClock(){clearInterval(clock);anchor=Date.now();clock=setInterval(()=>{$("#timer").textContent=fmt(elapsed())},500)}
function stopClock(){if(state.session&&anchor!==null)state.session.elapsed=elapsed();anchor=null;clearInterval(clock);clock=null}
function persistClock(){if(state.session&&anchor!==null){state.session.elapsed=elapsed();anchor=Date.now()}save()}
function passageHtml(p,s,pi,qi){
 return p.body.split(/\n\n/).map(line=>"<p>"+esc(line).replace(/\[(1|2|3|4)\]/g,(_,n)=>{
  const j=Number(n)-1,idx=pi*4+j,known=s.answers.length>idx;
  return known?'<span class="blank filled">'+esc(p.questions[j].opts[p.questions[j].a])+'</span>':'<span class="blank '+(j===qi?'current':'')+'">['+n+'] ______</span>';
 }).replace(/\n/g,"<br>")+"</p>").join("");
}
function render(){
 const {s,pi,qi,e,p,q,order}=current();if(!q){show("menu");refreshMenu();return}
 show("run");const total=s.entries.length*4,pct=Math.round(s.answers.length/total*100),answered=s.answers.length>s.index;
 $("#counter").textContent="Question "+(s.index+1)+" / "+total;$("#timer").textContent=fmt(elapsed());$("#runProgress").setAttribute("aria-valuenow",pct);$("#runProgress i").style.width=pct+"%";
 $("#levelTag").textContent="Texte "+(pi+1)+" / "+s.entries.length+" · "+levelNames[p.level];$("#packTitle").textContent=p.title;$("#packKind").textContent=p.kind;$("#header").textContent=p.header;$("#passage").innerHTML=passageHtml(p,s,pi,qi);
 $("#skillPill").textContent=labels[q.skill];$("#packQuestion").textContent="Blank ["+(qi+1)+"]";$("#qtext").textContent=q.skill==="sentence"?"Choose the sentence that best completes blank ["+(qi+1)+"].":"Choose the best answer for blank ["+(qi+1)+"].";
 const opts=$("#opts");opts.replaceChildren();order.forEach((source,i)=>{const b=document.createElement("button");b.type="button";b.className="opt";b.dataset.i=i;b.disabled=answered;b.setAttribute("aria-pressed",answered&&s.answers[s.index]===i?"true":"false");b.innerHTML='<span class="key">'+String.fromCharCode(65+i)+'</span><span>'+esc(q.opts[source])+'</span>';b.onclick=()=>select(i);opts.appendChild(b)});
 $("#feedback").className="feedback";$("#feedback").innerHTML="";$("#nextBtn").disabled=!answered;$("#nextBtn").textContent=s.index===total-1?"Voir mon bilan":qi===3?"Texte suivant":"Question suivante";
 if(answered)paintFeedback();
 $("#questionCard").focus({preventScroll:true});announce("Question "+(s.index+1)+" sur "+total+" · "+labels[q.skill]);
}
function select(i){
 const {s,p,q,order,pi,qi}=current();if(!s||!q||!integer(i,3)||s.answers.length!==s.index)return;
 s.answers.push(i);const ok=order[i]===q.a;const st=state.stats[q.skill]||{ok:0,n:0};st.n++;if(ok)st.ok++;state.stats[q.skill]=st;
 if(ok)delete state.errors[q.id];else state.errors[q.id]=(state.errors[q.id]||0)+1;
 if(qi===3)state.completed[p.id]=true;
 persistClock();$("#passage").innerHTML=passageHtml(p,s,pi,qi);paintFeedback();$("#nextBtn").disabled=false;
 const pct=Math.round(s.answers.length/(s.entries.length*4)*100);$("#runProgress").setAttribute("aria-valuenow",pct);$("#runProgress i").style.width=pct+"%";
 announce(ok?"Bonne réponse.":"Réponse incorrecte.");
}
function paintFeedback(){
 const {s,q,order}=current(),sel=s.answers[s.index],correct=order.indexOf(q.a),ok=sel===correct;
 $$(".opt").forEach((b,i)=>{b.disabled=true;b.classList.toggle("correct",i===correct);b.classList.toggle("wrong",i===sel&&!ok);b.setAttribute("aria-pressed",i===sel?"true":"false")});
 const wrong=order.map((source,i)=>source===q.a?"":"<li><strong>"+String.fromCharCode(65+i)+". "+esc(q.opts[source])+"</strong> — "+esc(q.dx[source])+"</li>").join("");
 const fb=$("#feedback");fb.className="feedback show "+(ok?"good":"bad");fb.innerHTML="<h3>"+(ok?"✓ Bien vu":"✗ À revoir")+"</h3><p><strong>Bonne réponse : "+String.fromCharCode(65+correct)+". "+esc(q.opts[q.a])+"</strong></p><p>"+esc(q.why)+"</p><div class='why-others'><strong>Pourquoi les autres réponses ne conviennent pas :</strong><ul>"+wrong+"</ul></div>";
}
function next(){
 const {s}=current();if(!s||s.answers.length!==s.index+1)return;
 if(s.index===s.entries.length*4-1){finish();return}
 s.index++;persistClock();render();
}
function finish(){
 stopClock();const s=state.session;if(!s||s.answers.length!==s.entries.length*4)return;
 const records=s.entries.flatMap((e,pi)=>byId.get(e.id).questions.map((q,qi)=>({q,p:byId.get(e.id),selected:e.orders[qi][s.answers[pi*4+qi]],ok:e.orders[qi][s.answers[pi*4+qi]]===q.a})));
 const r={when:new Date().toISOString(),mode:s.mode,n:records.length,ok:records.filter(a=>a.ok).length,elapsed:s.elapsed};
 const questions=records.map(a=>({...a.q,part:6,answer:a.q.a,skill:a.q.skill==="connector"?"connectors":a.q.skill==="vocabulary"?"vocab":a.q.skill==="sentence"?"sentence":"forms",sourceDomain:"Part 6",sourceSkill:a.q.skill})),answers=records.map(a=>a.selected);
 if(!window.HTRemediation.record("part6","simulation",questions,answers,[],r.elapsed,"part6-"+r.when))announce("La session est terminée, mais l’analyse personnalisée n’a pas pu être sauvegardée.");
 state.history=state.history.concat(r).slice(-12);state.session=null;save();renderResult(r,records);window.HTRemediation.appendReport($("#result"),questions,answers,"simulation");
}
function renderResult(r,records){
 show("result");const rows=skills.map(k=>{const list=records.filter(a=>a.q.skill===k);return '<div class="skillrow"><span>'+esc(labels[k])+'</span><strong>'+list.filter(a=>a.ok).length+'/'+list.length+'</strong></div>'}).join("");
 const review=records.filter(a=>!a.ok).map(a=>'<details><summary>'+esc(a.p.title)+' · '+esc(labels[a.q.skill])+'</summary><p><strong>Ta réponse :</strong> '+esc(a.q.opts[a.selected])+'</p><p><strong>Bonne réponse :</strong> '+esc(a.q.opts[a.q.a])+'</p><p>'+esc(a.q.why)+'</p><p>'+esc(a.q.dx[a.selected])+'</p></details>').join("");
 $("#result").innerHTML='<article class="hero result-hero"><span class="tag">Bilan Part 6</span><h1>Session terminée</h1><div class="scorebig">'+r.ok+' / '+r.n+'</div><p>'+Math.round(r.ok/r.n*100)+'% · '+fmt(r.elapsed)+'</p><div class="actions" style="justify-content:center"><button class="btn" id="againBtn" type="button">Nouvelle session</button><button class="btn ghost" id="menuBtn" type="button">Retour au menu</button></div></article><div class="result-grid"><article class="card"><h2>Par compétence</h2>'+rows+'</article><article class="card review"><h2>Revoir mes erreurs</h2>'+(review||'<p>Aucune erreur lors de cette session.</p>')+'</article></div>';
 $("#againBtn").onclick=()=>start(r.mode);$("#menuBtn").onclick=()=>{show("menu");refreshMenu()};
}
function refreshMenu(){
 const done=Object.keys(state.completed).length,all=Object.values(state.stats).reduce((a,v)=>({n:a.n+v.n,ok:a.ok+v.ok}),{n:0,ok:0});
 $("#packProgress").textContent=done+" / "+packList.length;$("#packBar").setAttribute("aria-valuenow",done);$("#packBar").setAttribute("aria-valuemax",packList.length);$("#packBar i").style.width=Math.round(done/Math.max(1,packList.length)*100)+"%";$("#answeredTotal").textContent=all.n;$("#accuracyTotal").textContent=all.n?Math.round(all.ok/all.n*100)+"%":"—";
 $("#resumeBtn").disabled=!state.session;$("#loadWarning").hidden=!warn;$("#bankWarning").hidden=packList.length===15;
 $$("[data-mode]").forEach(b=>b.disabled=packList.length!==15);
 $("#skillStats").innerHTML=skills.map(k=>{const v=state.stats[k]||{n:0,ok:0};return '<div class="skillrow"><span>'+labels[k]+'</span><strong>'+(v.n?v.ok+'/'+v.n+' · '+Math.round(v.ok/v.n*100)+'%':'—')+'</strong></div>'}).join("");
 $("#history").innerHTML=state.history.length?state.history.slice().reverse().map(r=>'<div class="history-line"><span>'+esc(new Date(r.when).toLocaleDateString("fr-FR"))+' · '+(r.mode==="full"?"Complète":"Express")+'</span><strong>'+r.ok+'/'+r.n+' · '+fmt(r.elapsed)+'</strong></div>').join(""):'<p class="small">Aucune session terminée.</p>';
}
$$("[data-mode]").forEach(b=>b.onclick=()=>start(b.dataset.mode));$("#resumeBtn").onclick=()=>{if(state.session){state.session.active=true;save();runClock();render()}};
$("#pauseBtn").onclick=()=>{stopClock();state.session.active=false;save();show("menu");refreshMenu()};
$("#nextBtn").onclick=next;$("#resetBtn").onclick=()=>{if(confirm("Effacer uniquement la progression Part 6 sur cet appareil ?")){stopClock();state=empty();warn=false;save();show("menu");refreshMenu()}};
document.addEventListener("keydown",e=>{if($("#run").classList.contains("hidden")||e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key.toLowerCase(),i="abcd".indexOf(k)>=0&&k.length===1?"abcd".indexOf(k):["1","2","3","4"].indexOf(k);if(i>=0){const b=$$(".opt")[i];if(b&&!b.disabled){e.preventDefault();b.click()}}});
window.addEventListener("pagehide",()=>{if(state.session)persistClock()});
window.addEventListener("pageshow",e=>{if(e.persisted){stopClock();state=load();if(state.session?.active){runClock();render()}else{show("menu");refreshMenu()}}});
refreshMenu();if(state.session?.active&&packList.length===15){runClock();render()}
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
})();
