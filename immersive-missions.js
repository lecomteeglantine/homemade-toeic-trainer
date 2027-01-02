/* V62: optional branching missions. Never mutates the original game state. */
(function(g){
"use strict";
const all=g.HTImmersiveMissions||{};
const normalize=s=>String(s??"").trim().toLowerCase().replace(/\s+/g," ");
function evaluate(step,value){
 if(step.type==="choose")return Number.isInteger(value)&&value===step.answer;
 if(step.type==="order")return Array.isArray(value)&&value.length===step.answer.length&&value.every((x,i)=>x===step.answer[i]);
 if(step.type==="write")return step.answers.some(x=>normalize(x)===normalize(value));
 return false;
}
function expected(step){
 if(step.type==="choose")return step.options[step.answer];
 if(step.type==="order")return step.answer.map(i=>step.options[i]).join(" ");
 return step.answers[0];
}
function evidence(id,steps,results){
 return {questions:results.map((r,i)=>({id:"SIDE-"+id+"-"+(i+1),target:steps[i].skill,answer:0})),answers:results.map(r=>r.correct?0:1),assisted:results.flatMap((r,i)=>r.assisted?[i]:[])};
}
function writeRecord(id,steps,results,stamp){
 const R=g.HTRemediation;if(!R||results.length!==steps.length)return false;
 const e=evidence(id,steps,results);
 // Replays, open documents and scaffolded tasks do not qualify as fresh mastery tests.
 return R.record("side-"+id,"practice",e.questions,e.answers,e.assisted,null,stamp,[]);
}
g.HTImmersiveMissionCore={evaluate,expected,evidence,writeRecord};
if(typeof document==="undefined")return;
const id=location.pathname.split("/").pop().replace(/\.html$/,""),mission=all[id];
if(!mission)return;
const d=document;
const make=(tag,cls,content)=>{const n=d.createElement(tag);if(cls)n.className=cls;if(content!==undefined)n.textContent=content;return n};
const button=(label,cls,fn)=>{const b=make("button",cls,label);b.type="button";b.addEventListener("click",fn);return b};
let dialog,body,bar,closer,launch,results=[],index=0,stamp="",selected=[],assisted=false,readable=false,playing=false,utterance=null,playTimer=null,feedback=false,saved=false;
function stopAudio(){
 clearTimeout(playTimer);playTimer=null;
 if(utterance){utterance.onend=null;utterance.onerror=null;try{g.speechSynthesis?.cancel()}catch(e){}utterance=null}
 playing=false;
}
function start(opener){
 if(!dialog){dialog=make("dialog","ht-side-dialog");dialog.setAttribute("aria-labelledby","ht-side-title");dialog.style.setProperty("--side-accent",mission.accent);
  const top=make("div","ht-side-top"),identity=make("div","ht-side-identity"),role=make("div","ht-side-role",mission.role),heading=make("h2","ht-side-title",mission.title);heading.id="ht-side-title";identity.append(role,heading);
  closer=button("Close mission","ht-side-close",()=>dialog.close());top.append(identity,closer);
  bar=make("div","ht-side-progress");bar.setAttribute("aria-label","Mission progress");body=make("div","ht-side-body");body.lang="en";dialog.append(top,bar,body);d.body.append(dialog);
  dialog.addEventListener("close",()=>{stopAudio();launch?.focus()});
 }
 launch=opener;results=[];index=0;feedback=false;saved=false;stamp="side-"+id+"-"+Date.now()+"-"+Math.random().toString(36).slice(2,8);
 if(!dialog.open)dialog.showModal();renderBrief();
}
function progress(){
 bar.replaceChildren();
 for(let i=0;i<mission.steps.length;i++){const node=make("span","ht-side-pip"+(i<results.length?" done":i===index?" active":""));node.textContent=String(i+1);node.setAttribute("aria-label",i<results.length?"Completed step "+(i+1):"Step "+(i+1));bar.append(node)}
 const t=make("span","ht-side-progress-text",results.length+" / "+mission.steps.length+" completed");bar.append(t);
}
function focusHeading(){body.querySelector("h3")?.focus({preventScroll:true});dialog.scrollTop=0}
function title(s){const h=make("h3","ht-side-heading",s);h.tabIndex=-1;body.append(h);return h}
function renderBrief(){
 body.replaceChildren();progress();
 const img=make("img","ht-side-hero");img.src=mission.image;img.alt="";img.addEventListener("error",()=>img.remove());body.append(img);
 title("Mission briefing");body.append(make("p","",mission.brief),make("p","ht-side-note","Three interactive steps. No timer. Your original campaign is unchanged. Completed missions are added to your revision journal; unfinished bonus missions are not saved."));
 body.append(button("Accept mission →","ht-side-primary",renderStep));focusHeading();
}
function renderStep(){
 stopAudio();feedback=false;selected=[];assisted=false;readable=false;
 body.replaceChildren();progress();const s=mission.steps[index];title("Step "+(index+1)+" — "+(s.spoken?"Radio dispatch":s.type==="order"?"Reconstruct the message":s.type==="write"?"Enter the missing detail":"Decide your next move"));
 const prompt=make("p","ht-side-prompt",s.prompt);body.append(prompt);
 if(s.docs){const list=make("div","ht-side-docs");for(const [name,content] of s.docs){const doc=make("details","ht-side-doc");doc.append(make("summary","",name),make("p","",content));list.append(doc)}body.append(list)}
 const controls=make("div","ht-side-controls");const message=make("p","ht-side-live");message.setAttribute("role","status");
 let value=null;
 const submit=button("Confirm decision","ht-side-primary",()=>{if(feedback||submit.disabled)return;feedback=true;stopAudio();const correct=evaluate(s,value);results.push({correct,assisted});renderFeedback(s,correct,value)});submit.disabled=true;
 const update=()=>{submit.disabled=feedback||(!!s.spoken&&!readable)||(s.type==="choose"?value===null:s.type==="write"?!normalize(value):selected.length!==s.options.length)};
 if(s.spoken){
  const radio=make("div","ht-side-radio"),speaker=make("strong","",s.speaker||"Radio dispatch"),play=button("▶ Listen","ht-side-secondary",()=>{
   if(playing||feedback)return;
   if(!g.speechSynthesis||!g.SpeechSynthesisUtterance){message.textContent="Audio unavailable. Open the transcript to continue.";return}
   if(readable)assisted=true;
   playing=true;play.disabled=true;const u=new g.SpeechSynthesisUtterance(s.spoken);utterance=u;u.lang="en-GB";u.rate=.95;
   const voices=g.speechSynthesis.getVoices();const v=voices.find(x=>/^en-GB/i.test(x.lang))||voices.find(x=>/^en/i.test(x.lang));if(v)u.voice=v;
   const finish=ok=>{if(utterance!==u)return;clearTimeout(playTimer);utterance=null;playing=false;play.disabled=false;if(ok){readable=true;message.textContent="Message received. You can answer now.";play.textContent="Listen again (assisted)"}else message.textContent="Audio unavailable. Open the transcript to continue.";update()};
   u.onend=()=>finish(true);u.onerror=()=>finish(false);message.textContent="Receiving radio message…";try{g.speechSynthesis.speak(u);playTimer=setTimeout(()=>{if(utterance===u){finish(false);try{g.speechSynthesis.cancel()}catch(e){}}},25000)}catch(e){finish(false)}
  }),transcript=button("Show transcript (assisted)","ht-side-secondary",()=>{stopAudio();play.disabled=false;assisted=true;readable=true;transcript.disabled=true;radio.append(make("p","ht-side-transcript",s.spoken));message.textContent="Transcript opened. This task will be marked assisted.";update()});radio.append(speaker,play,transcript);body.append(radio)
 }
 if(s.type==="choose"){const opts=make("div","ht-side-options");for(const [i,opt] of s.options.entries()){const b=button(opt,"ht-side-option",()=>{value=i;for(const x of opts.children)x.setAttribute("aria-pressed",String(x===b));update()});b.setAttribute("aria-pressed","false");opts.append(b)}controls.append(opts)}
 if(s.type==="write"){const label=make("label","ht-side-input-label","Your answer");const input=make("input","ht-side-input");input.type="text";input.maxLength=80;input.autocomplete="off";input.spellcheck=false;label.append(input);input.addEventListener("input",()=>{value=input.value;update()});input.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&!submit.disabled){ev.preventDefault();submit.click()}});controls.append(label)}
 if(s.type==="order"){
  const bank=make("div","ht-side-options"),sequence=make("ol","ht-side-sequence"),undo=button("Undo last fragment","ht-side-secondary",()=>{selected.pop();refresh()}),reset=button("Clear sequence","ht-side-secondary",()=>{selected=[];refresh()});
  const refresh=()=>{sequence.replaceChildren();for(const i of selected)sequence.append(make("li","",s.options[i]));if(!selected.length)sequence.append(make("li","ht-side-empty","Select fragments in the right order."));[...bank.children].forEach((b,i)=>b.disabled=selected.includes(i));undo.disabled=reset.disabled=!selected.length;value=[...selected];update()};
  s.options.forEach((opt,i)=>bank.append(button(opt,"ht-side-option",()=>{if(!selected.includes(i)){selected.push(i);refresh()}})));controls.append(sequence,bank,undo,reset);refresh();
 }
 body.append(controls,message,submit);update();focusHeading();
}
function renderFeedback(s,correct,value){
 body.replaceChildren();progress();title(correct?"Decision confirmed":"Course correction");
 const panel=make("div","ht-side-feedback "+(correct?"good":"repair"));panel.append(make("strong","",correct?"Correct":"Not quite"),make("p","",s.why));if(!correct)panel.append(make("p","","Correct response: "+expected(s)));body.append(panel);
 if(s.branches&&Number.isInteger(value))body.append(make("p","ht-side-story",s.branches[value]));
 body.append(button(index+1===mission.steps.length?"Open mission report →":"Continue the story →","ht-side-primary",()=>{index++;if(index===mission.steps.length)renderResult();else renderStep()}));focusHeading();
}
function renderResult(){
 body.replaceChildren();progress();const count=results.filter(r=>r.correct).length;
 title(count===results.length?"Mission accomplished":"Mission recovered");
 body.append(make("p","ht-side-story",count===results.length?mission.win:mission.recover),make("p","ht-side-result",count+" / "+results.length+" correct · "+results.filter(r=>r.assisted).length+" assisted"));
 saved=writeRecord(id,mission.steps,results,stamp)||saved;
 body.append(make("p","ht-side-note",saved?"Mission recorded in your revision journal. This is practice, not a TOEIC score or a mastery test.":"Unable to save this mission. Your targeted revision links remain available."));
 title("Your debrief");const missing=new Set();
 results.forEach((r,i)=>{const s=mission.steps[i],item=make("div","ht-side-debrief");item.append(make("strong","", "Step "+(i+1)+(r.correct?" · Correct":" · Review")+(r.assisted?" · Assisted":"")),make("p","",s.why));body.append(item);if(!r.correct||r.assisted)missing.add(s.skill)});
 if(!missing.size)body.append(make("p","","No errors or assistance in this mission. Continue practising with the original campaign."));
 else for(const skill of missing){const c=g.HTRemediation?.competencies[skill],a=make("a","ht-side-revision", (c?.label||skill)+" →");a.href="adaptive-revision.html?competency="+encodeURIComponent(skill);body.append(a)}
 const journal=make("a","ht-side-revision","Open my revision journal →");journal.href="adaptive-revision.html?view=journal";body.append(journal,button("Replay mission","ht-side-secondary",()=>start(launch)),button("Return to game","ht-side-primary",()=>dialog.close()));focusHeading();
}
function mount(){
 if(!g.HTMLDialogElement||!g.HTMLDialogElement.prototype.showModal)return;
 for(const selector of [mission.mount,mission.extraMount].filter(Boolean)){const host=d.querySelector(selector);if(!host||host.querySelector(".ht-side-launch"))continue;
 const b=button("New story mission · "+mission.title+" →","ht-side-launch",()=>start(b));b.style.setProperty("--side-accent",mission.accent);host.append(b)}
}
mount();
})(typeof window!=="undefined"?window:globalThis);
