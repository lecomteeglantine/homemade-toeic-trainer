/* Homemade TOEIC Trainer — free, transcript-checked TOEIC video references.
   Only paraphrased topics/timecodes are stored; videos remain on their authors' sites. */
(function(){
"use strict";
if(window.HTVideoLibrary)return;
const checked="18 décembre 2026";
const V=[
 {id:"1HMnDELvTag",title:"How to Pass TOEIC in 2023 – New Tips",channel:"E2 TOEIC",lang:"EN",clips:[
  {t:69,label:"Définir un score cible et faire un test de positionnement",keys:["goal","diagnostic","general"]},
  {t:253,label:"Créer des habitudes régulières de lecture et d’écoute",keys:["general","prep","listening","reading"]},
  {t:424,label:"Accentuation de phrase : rendre les mots importants plus perceptibles",keys:["sentence-stress"]},
  {t:476,label:"Analyser ses erreurs et comprendre leur origine",keys:["errors","prep"]},
  {t:786,label:"Pratique ciblée et utilisation active des nouveaux mots",keys:["prep","vocab"]},
  {t:854,label:"Arriver reposé le jour du test",keys:["exam"]}]},
 {id:"KC-rMeoYAks",title:"TOEIC Listening Overview",channel:"E2 TOEIC",lang:"EN",clips:[
  {t:11,label:"Présentation des quatre types de Listening",keys:["listening","general"]},
  {t:29,label:"Part 1 : observer l’image et identifier actions et objets",keys:["part1"]},
  {t:70,label:"Part 2 : choisir la réponse appropriée à l’oral",keys:["part2"]},
  {t:110,label:"Part 3 : préparer la compréhension du dialogue à partir des questions",keys:["part3"]},
  {t:134,label:"Part 4 : comprendre un exposé par un seul locuteur",keys:["part4"]}]},
 {id:"SaV2m8jtaRI",title:"TOEIC Listening Part 1: Photographs – Practise & Tips with Mark",channel:"E2 TOEIC",lang:"EN",clips:[
  {t:30,label:"Analyser la photo : personnes, actions et contexte",keys:["part1"]},
  {t:77,label:"Le présent continu dans les descriptions d’images",keys:["present"]},
  {t:210,label:"Éliminer les propositions qui déforment les détails visibles",keys:["part1"]}]},
 {id:"p2SpFuqbZdM",title:"Le TOEIC Partie 2 : Questions/Réponses – Déroulé, pièges, astuces",channel:"Fabinou",lang:"FR",clips:[
  {t:72,label:"Écouter le début de la question et éliminer les réponses incohérentes",keys:["part2"]},
  {t:150,label:"Pièges : répétitions de mots et ressemblances sonores",keys:["part2","sound-traps"]},
  {t:240,label:"Questions ouvertes : identifier le type d’information demandé",keys:["questions"]},
  {t:627,label:"Questions fermées et demandes polies",keys:["part2","questions","modal-request"]},
  {t:920,label:"Question tags et questions indirectes",keys:["tags"]}]},
 {id:"e7Zkm2Xaag8",title:"TOEIC Reading Overview",channel:"E2 TOEIC",lang:"EN",clips:[
  {t:21,label:"Part 5 : anticiper la nature du mot manquant",keys:["part5"]},
  {t:60,label:"Part 6 : mots, groupes de mots et phrases à insérer ; relire le texte",keys:["part6"]},
  {t:107,label:"Part 7 : comprendre les documents simples",keys:["part7"]},
  {t:175,label:"Identifier les synonymes et paraphrases",keys:["synonyms","part7"]}]},
 {id:"VApwME1ZD9c",title:"Le TOEIC Parties 5, 6 & 7 : Reading – Déroulé, astuces",channel:"Fabinou",lang:"FR",clips:[
  {t:16,label:"Part 5 : format et préparation grammaticale",keys:["part5"]},
  {t:67,label:"Part 6 : tenir compte du contexte du texte",keys:["part6"]},
  {t:129,label:"Part 7 : repérer les types de documents et leurs relations",keys:["part7"]},
  {t:225,label:"Lire les questions pour cibler les informations utiles",keys:["part7","reading"]},
  {t:313,label:"Gérer le temps et prioriser les questions",keys:["exam","reading"]}]},
 {id:"HVD7h5VNT5A",title:"TOEIC Reading Tips: Single and Multi Reading Comprehension",channel:"E2 TOEIC",lang:"EN",clips:[
  {t:33,label:"Repérer le but du document, l’auteur et le destinataire",keys:["part7"]},
  {t:96,label:"Éliminer les distracteurs sans se limiter aux mots identiques",keys:["part7","synonyms"]},
  {t:177,label:"Collocations et vocabulaire en contexte",keys:["collocations","synonyms"]},
  {t:251,label:"Stratégie sur deux documents liés",keys:["part7"]},
  {t:316,label:"Vocabulaire de la location de bureaux : lease, rénovation",keys:["lease","realestate"]}]},
 {id:"lFE3cAvGz94",title:"TOEIC Partie 7 : Ma méthode pour réussir les textes multiples",channel:"Rock That TOEIC",lang:"FR",clips:[
  {t:8,label:"Textes doubles et triples : retrouver les informations sans tout lire",keys:["part7","reading"]},
  {t:145,label:"Recherche de mots-clés et de synonymes sur un exemple",keys:["part7","synonyms"]},
  {t:296,label:"Questions négatives (NOT TRUE) : procéder par élimination",keys:["part7"]}]},
 {id:"KygNfQvAPgM",title:"Cours TOEIC #1 – Choisir entre les prépositions",channel:"",lang:"FR",clips:[
  {t:55,label:"In, on et at : lieux, adresses, villes et pays",keys:["prepositions-place"]},
  {t:81,label:"In, on et at : heures, jours, mois et années",keys:["prepositions-time"]},
  {t:150,label:"Trois questions corrigées sur les prépositions",keys:["prepositions-place","prepositions-time","part5"]}]},
 {id:"03zoG7XPM-I",title:"Grammaire TOEIC — 4 types de Phrasal Verbs",channel:"TOEIC avec Anahyse & Eleonore",lang:"FR",clips:[
  {t:41,label:"Types de verbes à particules : transitifs, séparables ou non, intransitifs et à trois mots",keys:["phrasal"]},
  {t:196,label:"Look forward to + -ing : expression fréquente dans les emails",keys:["look-forward","gerund","email"]},
  {t:252,label:"Sens de plusieurs verbes à particules en fonction de leur particule",keys:["phrasal","come-up"]}]},
 {id:"kpt2DhHF8Ec",title:"TOEIC Partie 1 & 5 : Arrête de tout lire !",channel:"Rock That TOEIC",lang:"FR",clips:[
  {t:48,label:"Part 1 : observer les éléments visibles et corriger les choix",keys:["part1"]},
  {t:474,label:"Passif progressif dans des descriptions de photographies",keys:["passive"]},
  {t:544,label:"Familles de mots : nom, verbe, adjectif et adverbe",keys:["part5","wordforms","adj-adv","adjective-order"]},
  {t:675,label:"Past perfect et repère temporel by the time",keys:["past-perfect"]},
  {t:727,label:"Neither…nor, either…or, both…and",keys:["determiners","parallel"]},
  {t:816,label:"Choix du pronom ou déterminant possessif",keys:["personal-pronouns","reflexive"]},
  {t:842,label:"Préposition associée à responsible",keys:["prepositions-work","collocations"]},
  {t:868,label:"For, since et during : distinguer durée et point de départ",keys:["prepositions-time","present-perfect"]},
  {t:930,label:"Comparatif : formes et intensificateurs",keys:["comparative"]},
  {t:959,label:"Look forward to suivi d’un gérondif",keys:["gerund","look-forward","email"]},
  {t:1046,label:"If dans une condition",keys:["conditionals"]},
  {t:1113,label:"Upon pour exprimer le moment",keys:["prepositions-time"]},
  {t:1202,label:"Prépositions de lieu : rechercher les associations utiles",keys:["prepositions-place"]},
  {t:1231,label:"Despite et although : distinguer les constructions",keys:["contrast","connectors"]},
  {t:1321,label:"Choisir entre adjectif et adverbe",keys:["adj-adv","wordforms"]},
  {t:1471,label:"Conditionnel passé dans une condition hypothétique",keys:["conditionals"]},
  {t:1658,label:"Connecteurs de contraste et de transition",keys:["contrast","connectors"]}]}
];
const norm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
const titleMap=new Map();
function alias(keys,...labels){labels.forEach(l=>titleMap.set(norm(l),keys.split(" ")));}
alias("general","Le TOEIC Listening & Reading, c'est quoi ?","L'essentiel en bref","La structure en un coup d'œil","Comprendre le TOEIC en 3 minutes","Stratégies par partie");
alias("goal","Choisir son objectif","Mon objectif");
alias("diagnostic","Faire le mini-diagnostic","Voyons où tu en es");
alias("prep","Comment t'entraîner ici ?");
alias("listening","Section Écoute (Listening) — partie par partie");
alias("reading","Section Lecture (Reading) — partie par partie");
alias("part1","Photographies","Partie 1 — Photographies","Partie 1 — Photographies (6 questions)");
alias("part2","Question / Réponse","Partie 2 — Question / Réponse","Partie 2 — Question / Réponse (25 questions)","Entraînement à l'écoute");
alias("part3","Conversations","Partie 3 — Conversations","Partie 3 — Conversations (39 questions)");
alias("part4","Exposés & annonces","Partie 4 — Exposés et annonces","Partie 4 — Exposés et annonces (30 questions)");
alias("part5","Phrases à compléter","Partie 5 — Phrases à compléter (30 questions)","Partie 5 — Phrases à compléter","Grammaire & conjugaison");
alias("part6","Textes à compléter","Partie 6 — Textes à compléter (16 questions)","Partie 6 — Textes à compléter","Part 6 Text Completion Lab");
alias("part7","Compréhension de textes","Partie 7 — Compréhension de textes (54 questions)","Partie 7 — Compréhension de textes","Part 7 Reading Lab","Successful TOEIC Kingdom");
alias("part3 part4","Corporate Mysteries");
alias("prepositions-place prepositions-time prepositions-work","Zombie Prepositions Survival");
alias("phrasal","Phrasal Verb City","Phrasal verbs");
alias("present past-perfect present-perfect","Grammar Time Machine");
alias("modal-request","Modal Galaxy Explorer");
alias("exam","Prêt·e pour le jour de l'examen","À retenir");
alias("connectors contrast","Connecteurs logiques");
alias("collocations","Collocations");
alias("synonyms","Synonymes & paraphrases");
alias("present","Présent simple vs présent continu");
alias("present-perfect","Present perfect : usages & marqueurs","Present perfect continuous");
alias("past-perfect","Past perfect");
alias("passive","La voix passive","Voix passive");
alias("gerund","Verbe + gérondif / verbe + infinitif");
alias("determiners","every / each / either / neither");
alias("personal-pronouns","Pronoms personnels & possessifs");
alias("reflexive","Pronoms réfléchis & démonstratifs");
alias("adjective-order","Place & ordre des adjectifs");
alias("comparative","Comparatifs & superlatifs");
alias("prepositions-time","Prépositions de temps");
alias("prepositions-place","Prépositions de lieu");
alias("prepositions-work","Prépositions du monde professionnel");
alias("contrast","Le contraste");
alias("conditionals","Les quatre conditionnels");
alias("questions","Yes/No, WH-, sujet vs objet");
alias("tags","Questions indirectes & question tags");
alias("parallel","Structures parallèles & corrélatives");
alias("wordforms","Familles de mots (verbe/nom/adjectif/adverbe)");
alias("adj-adv","Adjectif vs adverbe (le piège n°1)");
const wordMap=new Map([["look forward to",["look-forward"]],["come up with",["come-up"]],["lease",["lease"]]]);
const safeTitle=s=>String(s||"").replace(/\s+/g," ").trim();
const matches=keys=>V.map(v=>({v,clips:v.clips.filter(c=>c.keys.some(k=>keys.includes(k)))})).filter(x=>x.clips.length);
const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
const fmt=t=>Math.floor(t/60)+":"+String(t%60).padStart(2,"0");
const url=(v,c)=>"https://www.youtube.com/watch?v="+v.id+"&t="+c.t+"s";
let dialog=null,previous=null;
function line(v,c){const a=make("a","ht-video-link");a.href=url(v,c);a.target="_blank";a.rel="noopener noreferrer";a.append(make("span","ht-video-time",fmt(c.t)),make("span","ht-video-link-label",c.label+" ↗"));return a}
function card(v,clips){const box=make("article","ht-video-entry");const name=make("strong","ht-video-name",v.title);const meta=make("div","ht-video-meta",v.lang+(v.channel?" · "+v.channel:"")+" · Gratuit sur YouTube");box.append(name,meta);for(const c of clips)box.append(line(v,c));return box}
function open(topic,keys,trigger){const items=matches(keys);if(!items.length)return;if(!dialog){dialog=make("dialog","ht-video-dialog");dialog.setAttribute("aria-labelledby","ht-video-heading");const head=make("div","ht-video-head");const heading=make("h2","","");heading.id="ht-video-heading";const close=make("button","ht-video-close","×");close.type="button";close.setAttribute("aria-label","Fermer les vidéos");close.onclick=()=>dialog.close();head.append(heading,close);dialog.append(head,make("div","ht-video-body"),make("p","ht-video-note","Passages repérés dans les transcriptions publiques. Les liens ouvrent YouTube dans un nouvel onglet. Les méthodes proposées peuvent varier ; les consignes officielles du test priment."));document.body.append(dialog);dialog.addEventListener("close",()=>{const p=previous;previous=null;if(p?.isConnected)p.focus()});dialog.addEventListener("click",e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})}
 previous=trigger;dialog.querySelector("h2").textContent="Vidéos TOEIC · "+topic;const body=dialog.querySelector(".ht-video-body");body.replaceChildren(...items.map(x=>card(x.v,x.clips)));if(!dialog.open)dialog.showModal();dialog.querySelector(".ht-video-close").focus();
}
function button(topic,keys){if(!matches(keys).length)return null;const b=make("button","ht-video-btn");b.type="button";b.setAttribute("aria-haspopup","dialog");b.setAttribute("aria-label","Vidéos TOEIC : "+topic);b.title="Vidéos gratuites en lien avec "+topic;b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/></svg>';b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();open(topic,keys,b)});return b}
function decorate(el,keys,topic){if(!el||el.dataset.htVideo||!keys?.length)return;const b=button(topic,keys);if(!b)return;el.dataset.htVideo="1";if(el.classList.contains("gr-acc")){const row=make("div","ht-video-accordion-row");el.before(row);row.append(el,b);return}
 const clickable=el.closest("button,a");
 if(clickable){if(!clickable.classList.contains("card")||clickable.dataset.htVideoWrapped)return;clickable.dataset.htVideoWrapped="1";const wrap=make("div","ht-video-card-wrap");clickable.before(wrap);wrap.append(clickable,b);return}
 el.append(b);
}
function catalog(){const sec=document.getElementById("resources");if(!sec||document.getElementById("ht-video-library"))return;const block=make("div","card ht-video-catalog");block.id="ht-video-library";const heading=make("h3","","Vidéothèque TOEIC gratuite");const lead=make("p","ht-video-note","Vidéos explicitement consacrées au TOEIC, en français et en anglais. Le passage utile a été repéré dans la transcription ; clique sur son minutage pour y accéder.");const filters=make("div","ht-video-filters");const search=make("input");search.type="search";search.placeholder="Chercher une partie, une règle, un mot…";search.setAttribute("aria-label","Chercher dans les vidéos TOEIC");const lang=make("select");lang.setAttribute("aria-label","Langue des vidéos");for(const [v,t] of [["","Toutes les langues"],["FR","Français"],["EN","Anglais"]]){const o=make("option","",t);o.value=v;lang.append(o)}filters.append(search,lang);const count=make("p","ht-video-count");count.setAttribute("aria-live","polite");const grid=make("div","ht-video-grid");function render(){const q=norm(search.value),a=V.map(v=>({v,clips:v.clips.filter(c=>!q||norm([v.title,v.channel,c.label,c.keys.join(" ")].join(" ")).includes(q))})).filter(x=>x.clips.length&&(!lang.value||x.v.lang===lang.value));count.textContent=a.length+" / "+V.length+" vidéos référencées";grid.replaceChildren(...a.map(x=>card(x.v,x.clips)));if(!a.length)grid.append(make("p","ht-video-note","Aucune vidéo correspondant à ta recherche."))}search.addEventListener("input",render);lang.addEventListener("change",render);block.append(heading,lead,filters,count,grid,make("p","ht-video-note","Dernière vérification des transcriptions : "+checked+". Ce catalogue sera enrichi progressivement."));const lead0=sec.querySelector(".lead");(lead0||sec.firstElementChild).after(block);render()}
function scan(){catalog();
 const selectors="#whatis h1,#whatis h2,#whatis h3,#diagnostic h1,#dashboard h3,#home h3,#practice #pracMenu h3,#listening h1,#examday h1,#examday h3,#grammar .gr-acc";
 for(const e of document.querySelectorAll(selectors)){const topic=safeTitle(e.classList.contains("gr-acc")?e.querySelector("span")?.textContent:e.textContent);const keys=titleMap.get(norm(topic));if(keys)decorate(e,keys,topic)}
 for(const e of document.querySelectorAll("#vocab .word .w,#trapList .word .w")){const topic=safeTitle(e.textContent);decorate(e,wordMap.get(norm(topic)),topic)}
 const f=document.getElementById("vocFilters");
 if(f){const topic=safeTitle(f.querySelector("button[aria-pressed='true']")?.textContent);const keys=({"phrasal verbs":["phrasal"],"e mails":["email"],"immobilier locaux":["realestate"]})[norm(topic)];let b=document.getElementById("ht-video-vocab-theme");if(b&&b.dataset.topic!==topic){b.remove();b=null}if(keys&&!b){b=button(topic,keys);if(b){b.id="ht-video-vocab-theme";b.dataset.topic=topic;f.after(b)}}}
 const file=location.pathname.split("/").pop();const route={
 "part6-text.html":["part6"],"part7-reading.html":["part7"],"phrasal-verb-city.html":["phrasal"],"zombie-prepositions-survival.html":["prepositions-place","prepositions-time","prepositions-work"],"grammar-time-machine.html":["present","past-perfect","present-perfect"],"modal-galaxy-explorer.html":["modal-request"],"corporate-mysteries.html":["part3","part4"],"successful-toeic-kingdom.html":["part7"],"diagnostic-toeic.html":["diagnostic"]
 }[file];if(route){const h=document.querySelector("main h1, body h1");if(h)decorate(h,route,safeTitle(h.textContent))}
}
function style(){const s=make("style");s.textContent=`
.ht-video-btn{display:inline-flex!important;align-items:center;justify-content:center;vertical-align:middle;flex:0 0 auto;width:36px;height:36px;padding:6px;border:1px solid #d0a6a6;border-radius:10px;background:#fff2f2;color:#a82936;cursor:pointer;margin-inline-start:6px;line-height:1!important;transition:background .15s}.ht-video-btn:hover{background:#ffdfdf}.ht-video-btn:focus-visible,.ht-video-dialog button:focus-visible,.ht-video-link:focus-visible{outline:3px solid #4f7cff;outline-offset:3px}.ht-video-btn svg{width:22px;height:22px}.ht-video-accordion-row{display:flex;align-items:center;gap:6px}.ht-video-accordion-row>.gr-acc{flex:1;min-width:0}.ht-video-card-wrap{position:relative;display:flex;min-width:0;flex-direction:column;gap:3px}.ht-video-card-wrap>.card{width:100%;flex:1;min-width:0}.ht-video-card-wrap>.ht-video-btn{align-self:flex-end;margin-inline-end:2px}.ht-video-dialog{width:min(580px,calc(100vw - 28px));max-height:85dvh;border:1px solid #dfe5f5;border-radius:18px;padding:18px;color:#24324b;background:#fff;box-shadow:0 12px 50px #12203a44;overflow:auto;z-index:10000;box-sizing:border-box}.ht-video-dialog::backdrop{background:#14213980}.ht-video-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:12px}.ht-video-head h2{margin:0;font:700 1.15rem/1.35 system-ui;color:#24324b}.ht-video-close{font:700 1.5rem/1 system-ui;cursor:pointer;background:#edf0f7;color:#24324b;border:0;border-radius:9px;width:36px;height:36px;flex:none}.ht-video-entry{border:1px solid #dfe5f5;border-radius:12px;padding:12px;margin:0 0 10px;background:#fff;color:#24324b;min-width:0}.ht-video-name{display:block;color:#24324b;font-size:.95rem;line-height:1.35}.ht-video-meta{font-size:.77rem;color:#596782;margin:4px 0 7px}.ht-video-link{display:flex;align-items:baseline;gap:8px;color:#294da9!important;text-decoration:none!important;padding:6px 0;line-height:1.4;font-size:.86rem}.ht-video-link:hover .ht-video-link-label{text-decoration:underline}.ht-video-time{background:#eef1fb;border-radius:6px;padding:2px 6px;font-variant-numeric:tabular-nums;font-weight:700;flex:none;color:#294da9}.ht-video-link-label{overflow-wrap:anywhere}.ht-video-note{font-size:.87rem;color:var(--ink-soft,#596782);line-height:1.5;margin:6px 0}.ht-video-dialog .ht-video-note{color:#596782}.ht-video-catalog{margin:16px 0}.ht-video-catalog h3{margin:0 0 8px}.ht-video-filters{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}.ht-video-filters input,.ht-video-filters select{padding:10px;border:1px solid var(--line,#dfe5f5);border-radius:8px;background:var(--card,#fff);color:var(--ink,#24324b);font:inherit;min-height:44px}.ht-video-filters input{flex:1;min-width:160px}.ht-video-count{font-size:.85rem;font-weight:600}.ht-video-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:10px}.ht-video-grid .ht-video-entry{margin:0}@media(max-width:620px){.ht-video-btn{width:42px;height:42px}.ht-video-dialog{padding:13px}.ht-video-grid{grid-template-columns:1fr}}
 `;document.head.append(s)}
let pending=false;
function schedule(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;scan()})}
function init(){style();scan();const main=document.querySelector("main")||document.body;new MutationObserver(schedule).observe(main,{childList:true,subtree:true});}
window.HTVideoLibrary={version:1,checked,videoCount:V.length,videos:V,matches};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
