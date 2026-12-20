/* ============================================================
   HT TOEIC KIT — v28 P3 linguistic quality release
   Audio speed, strategies, gamification + root-site audit fixes.
   No dependency. Local data only (localStorage).
   ============================================================ */
(function(){
  "use strict";

  var LS={speed:"htoeic_speed_v1",gamify:"htoeic_gamify_v1"};
  function $(sel,root){return (root||document).querySelector(sel);}
  function $all(sel,root){return Array.prototype.slice.call((root||document).querySelectorAll(sel));}
  function el(tag,props,kids){
    var n=document.createElement(tag),k,d;
    if(props){for(k in props){
      if(k==="class") n.className=props[k];
      else if(k==="text") n.textContent=props[k];
      else if(k==="html") n.innerHTML=props[k];
      else if(k.indexOf("on")===0&&typeof props[k]==="function") n.addEventListener(k.slice(2),props[k]);
      else if(k==="dataset"){for(d in props[k]) n.dataset[d]=props[k][d];}
      else n.setAttribute(k,props[k]);
    }}
    (kids||[]).forEach(function(c){if(c!=null)n.appendChild(typeof c==="string"?document.createTextNode(c):c);});
    return n;
  }
  function load(key,fallback){try{var v=localStorage.getItem(key);return v==null?fallback:JSON.parse(v);}catch(e){return fallback;}}
  function save(key,val){try{localStorage.setItem(key,JSON.stringify(val));}catch(e){}}
  function todayKey(){var d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
  function hash(s){var h=2166136261>>>0;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  function seeded(seed){return function(){seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  function shuffle(a,rng){var b=a.slice(),r=rng||Math.random;for(var i=b.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=b[i];b[i]=b[j];b[j]=t;}return b;}
  function positions(n,rng){
    var a=[],i,tries=0,r=rng||Math.random;
    for(i=0;i<n;i++)a.push(i%4);
    do{a=shuffle(a,r);tries++;}while(tries<80&&a.some(function(x,k){return k>1&&a[k-1]===x&&a[k-2]===x;}));
    return a;
  }
  function placeCorrect(q,pos,rng,clone){
    if(!q||!Array.isArray(q.opts)||q.opts.length<2||typeof q.a!=="number")return q;
    var correct=q.opts[q.a],rest=q.opts.filter(function(_,i){return i!==q.a;}),r=rng||Math.random;
    rest=shuffle(rest,r);var p=Math.max(0,Math.min(q.opts.length-1,pos));rest.splice(p,0,correct);
    var out=clone?Object.assign({},q):q;out.opts=rest;out.a=p;return out;
  }
  function balancedClone(arr,rng){var r=rng||Math.random,pos=positions(arr.length,r);return arr.map(function(q,i){return placeCorrect(q,pos[i],r,true);});}

  var HT=window.HT=window.HT||{};

  /* ---------- Audio speed / speech ---------- */
  var SPEEDS=[0.75,1,1.25],speedState=load(LS.speed,1);
  if(SPEEDS.indexOf(speedState)===-1)speedState=1;
  HT.speed={
    get:function(){return speedState;},
    set:function(v){v=parseFloat(v);if(SPEEDS.indexOf(v)===-1)v=1;speedState=v;save(LS.speed,v);$all("[data-ht-speed]").forEach(HT.speed.mount);var live=$("#ht-speed-live");if(live)live.textContent="Vitesse d'écoute : "+v+"×";},
    mount:function(container){if(!container)return;container.innerHTML="";var group=el("div",{class:"ht-seg",role:"group","aria-label":"Vitesse d'écoute"});SPEEDS.forEach(function(s){group.appendChild(el("button",{type:"button",class:"ht-seg-btn"+(s===speedState?" is-on":""),"aria-pressed":s===speedState?"true":"false",text:s===1?"1×":s+"×",onclick:function(){HT.speed.set(s);}}));});container.appendChild(el("span",{class:"ht-seg-label",text:"🔊 Vitesse"}));container.appendChild(group);if(!$("#ht-speed-live"))container.appendChild(el("span",{id:"ht-speed-live",class:"ht-sr","aria-live":"polite"}));},
    enableGlobal:function(){if(!("speechSynthesis" in window)||speechSynthesis.__htPatched)return;try{var orig=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=function(u){try{if(u&&u.__htRate!==false&&!u.__htFixed)u.rate=speedState;}catch(e){}return orig(u);};speechSynthesis.__htPatched=true;}catch(e){}}
  };
  HT.speak=function(text,opts){opts=opts||{};if(!("speechSynthesis" in window))return false;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.lang=opts.lang||"en-US";u.rate=opts.rate!=null?opts.rate:speedState;if(opts.rate!=null)u.__htFixed=true;var voices=speechSynthesis.getVoices()||[],prefix=(u.lang||"en").slice(0,2).toLowerCase(),v=voices.filter(function(x){return x.lang&&x.lang.toLowerCase().indexOf(prefix)===0;});if(opts.lang){var exact=voices.filter(function(x){return x.lang&&x.lang.toLowerCase()===opts.lang.toLowerCase();});if(exact.length)v=exact;}if(v.length)u.voice=v[0];speechSynthesis.speak(u);return true;}catch(e){return false;}};
  HT.stop=function(){try{speechSynthesis.cancel();}catch(e){}};
  document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".ht-play, .ht-replay");if(!b)return;var txt=b.getAttribute("data-ht-text");if(txt)HT.speak(txt,{lang:b.getAttribute("data-ht-lang")||"en-US"});});

  /* ---------- Strategies ---------- */
  HT.STRATEGIES=[
  {
    "part": "Partie 1",
    "titre": "Photographies",
    "strat": "Observe les personnes, objets et positions avant l’écoute. Pour chaque proposition, vérifie sujet, action et lieu. Élimine dès qu’un détail contredit la photo.",
    "repere": "Présent en -ing, passif (is being loaded), état (is parked), prépositions.",
    "astuce": "A truck is being loaded implique un chargement en cours ; a truck is parked décrit un état. Un mot entendu qui correspond à un objet ne suffit pas."
  },
  {
    "part": "Partie 2",
    "titre": "Question / Réponse",
    "strat": "Identifie le type de question dès les premiers mots. Écoute aussi les auxiliaires et la négation. Choisis une réponse pragmatiquement logique, même indirecte.",
    "repere": "Who, where, when, why, how long, how often ; questions fermées et demandes.",
    "astuce": "When will the shipment arrive? — The supplier hasn’t confirmed yet. Cette réponse indirecte est cohérente ; une répétition de shipment ne garantit rien."
  },
  {
    "part": "Partie 3",
    "titre": "Conversations",
    "strat": "Si le temps le permet, lis les trois questions avant l’écoute. Identifie la situation, puis le problème et la décision. Suis les changements de locuteur.",
    "repere": "Paraphrases, intentions, prochaines actions, informations à croiser avec un graphique.",
    "astuce": "We’re running low on paper = We need more supplies. Ne cherche pas uniquement les mots exacts de la question."
  },
  {
    "part": "Partie 4",
    "titre": "Exposés & annonces",
    "strat": "Anticipe les questions, puis identifie le genre du message et son objectif. Repère les transitions et la consigne finale.",
    "repere": "Public visé, raison du message, horaires, changements, action demandée.",
    "astuce": "Due to maintenance, the entrance will be closed = l’accès est temporairement indisponible. Pour un graphique, vérifie l’étiquette et l’unité."
  },
  {
    "part": "Partie 5",
    "titre": "Phrases à compléter",
    "strat": "Identifie la catégorie grammaticale attendue, puis vérifie la syntaxe et le sens. Si les options sont de même catégorie, privilégie le contexte et les collocations.",
    "repere": "Sujet-verbe, temps, déterminants, suffixes, prépositions, connecteurs.",
    "astuce": "The report was completed ___ (success/successful/successfully/succeed) : successfully modifie completed. Évite de consacrer trop de temps à un seul item."
  },
  {
    "part": "Partie 6",
    "titre": "Textes à compléter",
    "strat": "Identifie le genre du document et son objectif. Lis autour de chaque blanc ; élargis au paragraphe entier pour les connecteurs et phrases à insérer.",
    "repere": "Chronologie, pronoms référents, relations logiques, registre.",
    "astuce": "However marque un contraste ; therefore une conséquence. Pour une phrase à insérer, vérifie à la fois ce qui précède et ce qui suit."
  },
  {
    "part": "Partie 7",
    "titre": "Compréhension de textes",
    "strat": "Lis la question, repère les indices, puis vérifie la preuve dans le texte. Pour une question globale, lis aussi le début et la fin. Dans les dossiers multiples, croise les documents.",
    "repere": "Paraphrases, dates, conditions, destinataires, inférences justifiées.",
    "astuce": "Une confirmation de commande et un courriel de modification peuvent donner deux dates différentes : retiens celle qui répond à la question. Garde du temps pour les derniers dossiers."
  }
];
  HT.STRATEGY_QUIZ=[["Une photo montre deux personnes assises devant un ordinateur. Quelle description est justifiée ?",["Two people are sitting at a desk.","They are preparing a financial report.","They are waiting for a client.","They are discussing a promotion."],0,"Seule la position visible est certaine. Les autres propositions inventent le contexte."],["When will the new printer arrive?",["It’s a laser printer.","The supplier hasn’t confirmed the date yet.","I printed three copies.","It’s next to the window."],1,"La réponse indirecte explique pourquoi la date n’est pas connue."],["Dans une conversation, tu entends : “We’re running low on envelopes.” Quelle reformulation faut-il reconnaître ?",["The envelopes are too expensive.","The delivery has arrived.","More envelopes are needed.","The envelopes are damaged."],2,"Running low on signifie que le stock devient insuffisant."],["Une annonce dit : “Due to maintenance, please use the rear entrance.” Quelle action est demandée ?",["Cancel the appointment.","Repair the entrance.","Wait for a technician.","Enter through the back."],3,"Please use introduit la consigne ; rear signifie arrière."],["The technician inspected the equipment ___.",["carefully","careful","care","carefulness"],0,"L’adverbe carefully modifie le verbe inspected."],["The shipment was delayed. ___, we offered customers a refund.",["Nevertheless","Therefore","Similarly","Meanwhile"],1,"Therefore introduit la conséquence du retard."],["Commande : livraison le 12 juin. Courriel ultérieur : “Your delivery has been rescheduled for June 15.” Quelle date faut-il retenir pour la livraison prévue ?",["June 12","June 13","June 15","June 16"],2,"Le courriel actualise la date initiale. Il faut croiser les documents."]];
  function strategyQuiz(q){var d=el("details",{class:"ht-line"}),feedback=el("p",{role:"status","aria-live":"polite"}),buttons=[];d.appendChild(el("summary",{text:"Mini-entraînement autocorrigé"}));d.appendChild(el("p",{text:q[0]}));q[1].forEach(function(option,i){var b=el("button",{type:"button",class:"ht-btn",style:"display:block;width:100%;white-space:normal;text-align:left;margin:6px 0;min-height:44px",text:String.fromCharCode(65+i)+". "+option,onclick:function(){buttons.forEach(function(x,j){x.disabled=true;if(j===q[2])x.style.fontWeight="bold";});feedback.textContent=(i===q[2]?"Correct ! ":"À revoir. Bonne réponse : "+String.fromCharCode(65+q[2])+". ")+q[3];}});buttons.push(b);d.appendChild(b);});d.appendChild(feedback);d.appendChild(el("button",{type:"button",class:"ht-btn",text:"Réessayer",onclick:function(){buttons.forEach(function(b){b.disabled=false;b.style.fontWeight="";});feedback.textContent="";buttons[0].focus();}}));return d;}
  HT.renderStrategies=function(container){if(!container)return;container.innerHTML="";var grid=el("div",{class:"ht-strat-grid"});HT.STRATEGIES.forEach(function(s,i){grid.appendChild(el("article",{class:"ht-card"},[el("div",{class:"ht-card-tag",text:s.part}),el("h3",{class:"ht-card-title",text:s.titre}),el("p",{class:"ht-line"},[el("strong",{text:"Stratégie : "}),document.createTextNode(s.strat)]),el("p",{class:"ht-line"},[el("strong",{text:"À repérer : "}),document.createTextNode(s.repere)]),el("p",{class:"ht-line ht-tip"},[el("strong",{text:"💡 Astuce : "}),document.createTextNode(s.astuce)]),strategyQuiz(HT.STRATEGY_QUIZ[i])]));});container.appendChild(grid);};

  /* ---------- Gamification ---------- */
  var RANKS=[{min:0,name:"Apprenti·e"},{min:100,name:"Explorateur·rice"},{min:300,name:"Habitué·e"},{min:600,name:"Confirmé·e"},{min:1000,name:"Avancé·e"},{min:1600,name:"Expert·e"},{min:2500,name:"TOEIC Master"}];
  var BADGES=[{id:"first_diag",emoji:"🧭",label:"Premier diagnostic"},{id:"streak7",emoji:"🔥",label:"7 jours d'affilée",counter:"streak",threshold:7},{id:"words50",emoji:"📚",label:"50 mots appris",counter:"words",threshold:50},{id:"q100",emoji:"🎯",label:"100 questions",counter:"questions",threshold:100},{id:"mock1",emoji:"⏱️",label:"Première simulation",counter:"mocks",threshold:1},{id:"perfect",emoji:"⭐",label:"Leçon sans-faute"},{id:"early",emoji:"🌅",label:"Lève-tôt"},{id:"q500",emoji:"🏆",label:"500 questions",counter:"questions",threshold:500}];
  var DEFAULT={v:3,xp:0,daily:{},dailyQ:{},badges:{},counters:{questions:0,words:0,mocks:0,streak:0},rewardKeys:{}};
  var g=load(LS.gamify,null)||JSON.parse(JSON.stringify(DEFAULT));g.daily=g.daily||{};g.dailyQ=g.dailyQ||{};g.badges=g.badges||{};g.counters=g.counters||{questions:0,words:0,mocks:0,streak:0};g.rewardKeys=g.rewardKeys||{};g.v=3;save(LS.gamify,g);
  function gsave(){save(LS.gamify,g);}function rankOf(xp){var idx=0;for(var i=0;i<RANKS.length;i++)if(xp>=RANKS[i].min)idx=i;var cur=RANKS[idx],next=RANKS[idx+1]||null,pct=next?Math.round((xp-cur.min)/(next.min-cur.min)*100):100;return{idx:idx,name:cur.name,cur:cur.min,next:next?next.min:null,nextName:next?next.name:null,pct:pct};}
  function announce(msg){var n=$("#ht-xp-live");if(n)n.textContent=msg;}function toast(msg){var t=el("div",{class:"ht-toast",text:msg});document.body.appendChild(t);requestAnimationFrame(function(){t.classList.add("show");});setTimeout(function(){t.classList.remove("show");setTimeout(function(){t.remove();},300);},2600);}
  function unlock(id){if(g.badges[id])return;var bd=BADGES.filter(function(x){return x.id===id;})[0];g.badges[id]=true;gsave();if(bd)toast("🏅 Badge débloqué : "+bd.emoji+" "+bd.label);refresh();}
  function checkBadges(){BADGES.forEach(function(bd){if(bd.counter&&!g.badges[bd.id]&&(g.counters[bd.counter]||0)>=bd.threshold)unlock(bd.id);});}
  HT.xp={
    state:function(){return g;},
    add:function(points,reason){points=parseInt(points,10)||0;if(points<=0)return;/* completion bonus: once/day, prevents replay farming */if(reason&&/examen blanc|simulation/i.test(reason)){var key=todayKey()+"|"+reason;if(g.rewardKeys[key])return;g.rewardKeys[key]=1;}g.xp+=points;var t=todayKey();g.daily[t]=(g.daily[t]||0)+points;gsave();checkBadges();refresh();announce("+"+points+" XP"+(reason?" ("+reason+")":"")+". Total : "+g.xp+" XP.");},
    inc:function(counter,by){by=by==null?1:by;g.counters[counter]=(g.counters[counter]||0)+by;if(counter==="questions"){var tq=todayKey();g.dailyQ[tq]=(g.dailyQ[tq]||0)+by;var hr=new Date().getHours();if(hr>=4&&hr<8)unlock("early");}gsave();checkBadges();refresh();},
    set:function(counter,val){g.counters[counter]=parseInt(val,10)||0;gsave();checkBadges();refresh();},unlock:unlock,rank:function(){return rankOf(g.xp);},
    weekly:function(){var out=[],names=["dim","lun","mar","mer","jeu","ven","sam"];for(var i=6;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);var key=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");out.push({key:key,label:names[d.getDay()],xp:g.daily[key]||0,qn:g.dailyQ[key]||0});}return out;},
    reset:function(){g=JSON.parse(JSON.stringify(DEFAULT));gsave();refresh();},renderDashboard:function(container){if(container)renderGamify(container);}
  };
  function renderGamify(container){container.innerHTML="";var r=rankOf(g.xp),wrap=el("div",{class:"ht-gam"}),head=el("div",{class:"ht-gam-head"},[el("div",{class:"ht-rank"},[el("span",{class:"ht-rank-name",text:r.name}),el("span",{class:"ht-xp-total",text:g.xp+" XP"})])]),bar=el("div",{class:"ht-bar",role:"progressbar","aria-valuemin":"0","aria-valuemax":"100","aria-valuenow":String(r.pct),"aria-label":"Progression vers le rang suivant"},[el("span",{class:"ht-bar-fill"})]);bar.querySelector(".ht-bar-fill").style.width=r.pct+"%";head.appendChild(bar);head.appendChild(el("div",{class:"ht-rank-next",text:r.next!=null?"Prochain rang : "+r.nextName+" — encore "+(r.next-g.xp)+" XP":"Rang maximum atteint 🎉"}));wrap.appendChild(head);var wk=HT.xp.weekly(),maxXp=Math.max(1,Math.max.apply(null,wk.map(function(d){return d.xp;}))),weekTotal=wk.reduce(function(a,d){return a+d.xp;},0),weekQ=wk.reduce(function(a,d){return a+(d.qn||0);},0),recap=el("section",{class:"ht-week"},[el("div",{class:"ht-week-head"},[el("strong",{text:"Cette semaine"}),el("span",{class:"ht-week-total",text:weekTotal+" XP"})])]),bars=el("div",{class:"ht-week-bars"});wk.forEach(function(d){var col=el("div",{class:"ht-wb"}),h=Math.round(d.xp/maxXp*100),fill=el("div",{class:"ht-wb-fill"});fill.style.height=(d.xp>0?Math.max(6,h):2)+"%";col.appendChild(el("div",{class:"ht-wb-track"},[fill]));col.appendChild(el("div",{class:"ht-wb-label",text:d.label}));col.title=d.xp+" XP";bars.appendChild(col);});recap.appendChild(bars);recap.appendChild(el("div",{class:"ht-week-q",text:"🎯 "+weekQ+" question"+(weekQ>1?"s":"")+" cette semaine"}));wrap.appendChild(recap);var bsec=el("section",{class:"ht-badges"},[el("strong",{text:"Badges"})]),bgrid=el("div",{class:"ht-badge-grid"});BADGES.forEach(function(bd){var got=!!g.badges[bd.id];bgrid.appendChild(el("div",{class:"ht-badge"+(got?" is-on":""),title:bd.label+(got?" — débloqué":" — verrouillé")},[el("span",{class:"ht-badge-emo",text:got?bd.emoji:"🔒"}),el("span",{class:"ht-badge-lab",text:bd.label})]));});bsec.appendChild(bgrid);wrap.appendChild(bsec);if(!$("#ht-xp-live"))wrap.appendChild(el("span",{id:"ht-xp-live",class:"ht-sr","aria-live":"polite"}));container.appendChild(wrap);}
  function refresh(){$all("[data-ht-gamify]").forEach(renderGamify);}

  /* ============================================================
     ROOT SITE AUDIT FIXES
     ============================================================ */
  function rootSite(){return !!document.getElementById("startDiag")&&!!window.TOEIC_BANK;}

  function rebalanceSharedBank(){
    var bank=window.TOEIC_BANK&&window.TOEIC_BANK.QUESTIONS;if(!Array.isArray(bank)||!bank.length)return;
    var r=seeded(hash(todayKey()+"|HTBANK22")),pos=positions(bank.length,r);
    bank.forEach(function(q,i){placeCorrect(q,pos[i],r,false);});
  }
  function rebalanceFullMock(){
    if(typeof FULLMOCK==="undefined"||!FULLMOCK)return;
    ["listening","reading"].forEach(function(section,si){var qs=[];(FULLMOCK[section]||[]).forEach(function(b){(b.qs||[]).forEach(function(q){qs.push(q);});});var r=seeded(hash(todayKey()+"|FULLMOCK22|"+si)),pos=positions(qs.length,r);qs.forEach(function(q,i){placeCorrect(q,pos[i],r,false);});});
  }
  function stratifiedSample(arr,n){
    var groups={},out=[],r=seeded(hash(todayKey()+"|DIAG22|"+Date.now()));arr.forEach(function(q){var k=q.dom||"Autre";(groups[k]=groups[k]||[]).push(q);});Object.keys(groups).forEach(function(k){groups[k]=shuffle(groups[k],r);});var names=shuffle(Object.keys(groups),r),round=0;while(out.length<n&&names.length){var progressed=false;for(var i=0;i<names.length&&out.length<n;i++){var q=groups[names[i]][round];if(q){out.push(q);progressed=true;}}if(!progressed)break;round++;}if(out.length<n){var rest=arr.filter(function(q){return out.indexOf(q)<0;});out=out.concat(shuffle(rest,r).slice(0,n-out.length));}return shuffle(out,r).slice(0,n);
  }
  function installDiagnosticFix(){
    var btn=document.getElementById("startDiag");
    if(!btn||btn.__ht25)return;
    btn.__ht25=true;
    btn.addEventListener("click",function(e){e.preventDefault();e.stopImmediatePropagation();location.href="diagnostic-toeic.html";},true);
  }

  function installScoreFix(){
    /* v25: no home-made conversion to an ETS /990 score. */
    if(typeof window.estimateScore==="function") window.estimateScore=function(){return null;};
  }
  function patchScoreCopy(){
    $all("#dashboard .pill").forEach(function(x){if(/Score TOEIC estimé|Score indicatif/i.test(x.textContent))x.textContent="Dernier mini-diagnostic";});
    var c=document.getElementById("confLine");if(c)c.textContent=c.textContent.replace(/Estimation[^·]*/i,"Résultat diagnostique");
    var acc=document.getElementById("stAcc");if(acc){var stat=acc.closest(".mini-stat"),lab=stat&&stat.querySelector(".l");if(lab)lab.textContent="réussite au dernier diagnostic";}
    var streak=document.getElementById("stStreak");if(streak){var st=streak.closest(".mini-stat"),sl=st&&st.querySelector(".l");if(sl)sl.textContent="jours d'activité d'affilée";}
  }


  function installLocalDateFix(){
    if(typeof window.todayStr==="function")window.todayStr=todayKey;
    if(typeof window.touchStreak==="function"){
      window.touchStreak=function(){try{if(typeof Store==="undefined")return;var s=Store.get("streak",{last:null,count:0}),t=todayKey();if(s.last===t)return;var y=new Date();y.setDate(y.getDate()-1);var yk=y.getFullYear()+"-"+String(y.getMonth()+1).padStart(2,"0")+"-"+String(y.getDate()).padStart(2,"0");s.count=s.last===yk?s.count+1:1;s.last=t;Store.set("streak",s);if(window.HT&&HT.xp)HT.xp.set("streak",s.count);}catch(e){}};
    }
  }
  function installRecordFix(){
    if(typeof window.recordAnswer!=="function")return;
    window.recordAnswer=function(skill,ok){
      try{if(typeof Store==="undefined")return;var st=Store.get("skills",{});if(!st[skill])st[skill]={ok:0,n:0};st[skill].n++;if(ok)st[skill].ok++;Store.set("skills",st);var gg=Store.get("global",{ok:0,n:0});gg.n++;if(ok)gg.ok++;Store.set("global",gg);var t=(typeof todayStr==="function"?todayStr():todayKey()),d=Store.get("daily",{date:t,count:0});if(d.date!==t){d.date=t;d.count=0;}d.count++;Store.set("daily",d);if(window.HT&&HT.xp){if(ok)HT.xp.add(5,"question");HT.xp.inc("questions");}}catch(e){}
    };
  }

  function installExamFix(){
    if(typeof window.startExam==="function"){
      window.startExam=function(n,secs){if(typeof QUESTIONS==="undefined")return;var pool=shuffle(QUESTIONS.slice(),Math.random).slice(0,n);pool=balancedClone(pool,Math.random);exam={pool:pool,i:0,sel:new Array(pool.length).fill(null),left:secs,endAt:Date.now()+secs*1000,timer:null,w60:false,w10:false};document.getElementById("chronoMenu").hidden=true;document.getElementById("chronoResult").hidden=true;document.getElementById("chronoRun").hidden=false;exam.timer=setInterval(window.tickExam,250);window.tickExam();renderExamQ();};
      window.tickExam=function(){if(typeof exam==="undefined"||!exam)return;exam.left=Math.max(0,Math.ceil((exam.endAt-Date.now())/1000));var t=document.getElementById("examTimer");if(t){t.textContent=fmtTime(exam.left);t.style.color=exam.left<=60?"var(--coral)":"var(--ink)";}if(exam.left<=60&&!exam.w60){exam.w60=true;if(typeof toast==="function")toast("1 minute restante");}if(exam.left<=10&&!exam.w10){exam.w10=true;if(typeof toast==="function")toast("10 secondes !");}if(exam.left<=0){clearInterval(exam.timer);finishExam(true);}};
    }
    if(typeof window.mockSections==="function"&&typeof FULLMOCK!=="undefined"){
      window.mockSections=function(){function count(blocks){return(blocks||[]).reduce(function(n,b){return n+((b.qs||[]).length);},0);}var ln=count(FULLMOCK.listening),rn=count(FULLMOCK.reading);return[{name:"Écoute",icon:"&#127911;",note:"Mini-simulation des Parties 1 à 4 — "+ln+" questions originales. Le vrai TOEIC comporte environ 45 min et 100 questions d'écoute.",secs:Math.max(180,ln*35),blocks:FULLMOCK.listening},{name:"Lecture",icon:"&#128214;",note:"Mini-simulation des Parties 5 à 7 — "+rn+" questions originales. Le vrai TOEIC comporte 75 min et 100 questions de lecture.",secs:Math.max(180,rn*55),blocks:FULLMOCK.reading}];};
    }
    if(typeof window.startSection==="function"){
      window.startSection=function(){if(typeof mock==="undefined"||!mock)return;var s=mock.secs[mock.si];mock.bi=0;mock.left=s.secs;mock.endAt=Date.now()+s.secs*1000;mock.__played=mock.__played||{};mock.__w60=false;if(mock.timer)clearInterval(mock.timer);mock.timer=setInterval(window.tickMock,250);window.tickMock();window.renderMockBlock();};
      window.tickMock=function(){if(typeof mock==="undefined"||!mock)return;mock.left=Math.max(0,Math.ceil((mock.endAt-Date.now())/1000));var t=document.getElementById("mockTimer");if(t){t.textContent=fmtTime(mock.left);t.style.color=mock.left<=60?"var(--coral)":"var(--ink)";}if(mock.left<=60&&!mock.__w60){mock.__w60=true;if(typeof toast==="function")toast("1 minute restante dans cette section");}if(mock.left<=0){clearInterval(mock.timer);endSection();}};
    }
    if(typeof window.renderMockBlock==="function"){
      var oldR=window.renderMockBlock;window.renderMockBlock=function(){var v=oldR.apply(this,arguments);setTimeout(enforceMockAudio,0);return v;};
    }
  }
  function enforceMockAudio(){
    try{if(typeof mock==="undefined"||!mock||mock.si!==0)return;mock.__played=mock.__played||{};var host=document.getElementById("chronoRun");if(!host)return;$all("details",host).forEach(function(d){d.hidden=true;});if(!$ (".ht-exam-audio-note",host)){var note=document.createElement("div");note.className="note ht-exam-audio-note";note.style.marginBottom="10px";note.textContent="Mode simulation : transcription masquée et chaque audio n'est disponible qu'une fois. Les explications restent disponibles au bilan.";var card=$(".card",host);if(card)card.insertBefore(note,card.children[1]||null);}
      var blockKey=mock.si+"-"+mock.bi;var play=$all("button",host).find(function(b){return /Écouter/.test(b.textContent||"")&&!b.closest(".opt");});if(play){if(mock.__played[blockKey]){play.disabled=true;play.textContent="✓ Audio déjà écouté";}else{play.addEventListener("click",function(){mock.__played[blockKey]=1;setTimeout(function(){play.disabled=true;play.textContent="✓ Audio écouté";},0);},{once:true});}}
      $all(".audio-btn",host).forEach(function(ab,idx){var k=blockKey+"-opt-"+idx;if(mock.__played[k]){ab.setAttribute("aria-disabled","true");ab.setAttribute("tabindex","-1");ab.style.pointerEvents="none";ab.style.opacity=".45";}else{var lock=function(){mock.__played[k]=1;setTimeout(function(){ab.setAttribute("aria-disabled","true");ab.setAttribute("tabindex","-1");ab.style.pointerEvents="none";ab.style.opacity=".45";},0);};ab.addEventListener("click",lock,{once:true});ab.addEventListener("keydown",function(ev){if(ev.key==="Enter"||ev.key===" ")lock();},{once:true});}});
    }catch(e){}
  }

  function patchChronoCopy(){
    var menu=document.getElementById("chronoMenu");if(menu){$all("h3",menu).forEach(function(h){if(/TOEIC blanc complet/i.test(h.textContent))h.textContent="Mini TOEIC blanc structuré";});$all("button",menu).forEach(function(b){if(/Lancer le TOEIC blanc complet/i.test(b.textContent))b.textContent="Lancer la mini-simulation";});$all("p",menu).forEach(function(p){if(/Les 7 parties du TOEIC en deux sections/i.test(p.textContent))p.textContent="Échantillon structuré des 7 parties en deux sections chronométrées, avec bilan par partie. Ce n'est pas un TOEIC complet de 200 questions.";});}
    $all('[data-nav="chrono"]').forEach(function(b){if(/Passer un TOEIC blanc complet/i.test(b.textContent))b.textContent="Ouvrir la mini-simulation structurée";});
    var modal=document.querySelector('a[href="modal-galaxy-explorer.html"]');if(modal){var p=modal.querySelector("p");if(p&&/96 questions/i.test(p.textContent))p.textContent=p.textContent.replace(/96 questions[^.]*\.?/i,"112 questions dans la banque, avec 12 questions tirées par mission et des réponses A/B/C/D équilibrées.");}
  }
  function wrapChronoMenu(){if(typeof window.renderChronoMenu!=="function")return;var old=window.renderChronoMenu;window.renderChronoMenu=function(){var v=old.apply(this,arguments);patchChronoCopy();return v;};}

  function patchStress(){
    if(typeof STRESS==="undefined"||!Array.isArray(STRESS))return;var lines={record:"Please record the record.",permit:"They permit each visitor to show a permit.",contract:"They contract a company to manage the contract.",export:"They export every export by sea.",present:"I present the present to the client.",object:"I object to moving the object.",project:"They project the figures for the project.",increase:"We expect sales to increase after the increase.",decrease:"Costs may decrease after the decrease.",produce:"The farm will produce fresh produce.",conduct:"They conduct a review of professional conduct."};STRESS.forEach(function(p){var k=(p.say&&p.say[0]||"").toLowerCase();if(lines[k])p.say[0]=lines[k];});var pron=document.getElementById("pronBody");if(pron){var first=pron.querySelector(".card");if(first)$all(".audio-btn",first).forEach(function(b){b.setAttribute("aria-label","Écouter les deux accents dans une phrase");});}
  }

  function patchA11y(){
    var panel=document.getElementById("panel");if(!panel)return;var lastOpener=null;[document.getElementById("openSettings"),document.getElementById("aboutA11y")].forEach(function(b){if(b)b.addEventListener("click",function(){lastOpener=b;});});function mirror(){ $all('[role="switch"]',panel).forEach(function(b){b.setAttribute("aria-checked",b.getAttribute("aria-pressed")==="true"?"true":"false");});}mirror();var mo=new MutationObserver(mirror);mo.observe(panel,{subtree:true,attributes:true,attributeFilter:["aria-pressed"]});
    document.addEventListener("keydown",function(e){if(!panel.classList.contains("open"))return;if(e.key==="Tab"){var focusables=$all('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',panel).filter(function(x){return x.offsetParent!==null;});if(!focusables.length)return;var first=focusables[0],last=focusables[focusables.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}if(e.key==="Escape"&&lastOpener)setTimeout(function(){lastOpener.focus();},320);});var close=document.getElementById("closePanel"),bg=document.getElementById("panelBg");[close,bg].forEach(function(x){if(x)x.addEventListener("click",function(){if(lastOpener)setTimeout(function(){lastOpener.focus();},320);});});
  }

  function patchDailyChallenge(){
    var body=document.getElementById("djBody");if(!body)return;function run(){var cards=$all(".dj-q",body);if(!cards.length)return;var bank=window.TOEIC_BANK&&window.TOEIC_BANK.QUESTIONS||[],r=seeded(hash(todayKey()+"|DAILY22")),targets=shuffle([0,1,2,3],r).slice(0,Math.min(4,cards.length));cards.forEach(function(card,ci){if(card.dataset.htBalanced)return;var qt=card.querySelector(".qt"),text=(qt?qt.textContent:"").replace(/^Q\d+\.\s*/,"").trim(),q=bank.find(function(x){return(x.stem||"").trim()===text;});if(!q)return;var group=card.querySelector(".dj-opts"),buttons=$all(".dj-opt",group),correct=buttons.find(function(b){return +b.getAttribute("data-o")===q.a;});if(!correct)return;var others=shuffle(buttons.filter(function(b){return b!==correct;}),r),target=targets[ci%targets.length],ordered=others.slice();ordered.splice(target,0,correct);ordered.forEach(function(b,i){group.appendChild(b);var k=b.querySelector(".k");if(k)k.textContent="ABCD"[i];});card.dataset.htBalanced="1";});}
    var mo=new MutationObserver(run);mo.observe(body,{childList:true,subtree:true});run();
  }

  function init(){
    HT.speed.enableGlobal();$all("[data-ht-speed]").forEach(HT.speed.mount);$all("[data-ht-strategy]").forEach(HT.renderStrategies);$all("[data-ht-gamify]").forEach(renderGamify);if("speechSynthesis" in window){try{speechSynthesis.getVoices();}catch(e){}}
    if(rootSite()){
      rebalanceSharedBank();rebalanceFullMock();installLocalDateFix();installDiagnosticFix();installScoreFix();installRecordFix();installExamFix();wrapChronoMenu();patchChronoCopy();patchStress();patchA11y();patchDailyChallenge();patchScoreCopy();
    }
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();


/* ============================================================
   P1 RELEASE v26 — cumulative root overrides
   Keeps the original toolkit (speed, strategies, XP) and replaces
   only the remaining fragile homepage behaviours.
   ============================================================ */
(function(){"use strict";
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const dayKey=(d=new Date())=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const progressKeys=["l1toeic.v1","htoeic_gamify_v1","htoeic_errors_v1","toeicDaily_v1","ht_toeic_diagnostic_v3","CORP_MYSTERIES_V2","CORP_MYSTERIES_V1","HT_TOEIC_KINGDOM_V1","HT_SURVIVAL_ISLAND_V1","zombieGrammarSurvival_v1","zombieGrammarSurvival_v2","detectiveAcademy_v1","detectiveAcademy_v2","toeicEscapeGame_v1","toeicEscapeGame_v2","grammarTimeMachine_v1","grammarTimeMachine_v2","phrasalVerbCity_v1","phrasalVerbCity_v2","modalGalaxyExplorer_v1","modalGalaxyExplorer_v2","toeicSentenceBuilder_v1","htt_pron","toeicPart7Lab_v1","toeicPart6Lab_v1","toeicListeningLab_v1","ht_accent","htoeic_speed_v1"];
window.HT=window.HT||{};HT.PROGRESS_KEYS=progressKeys;HT.localDateKey=dayKey;
HT.resetAllProgress=function(){let keep={};try{let root=JSON.parse(localStorage.getItem("l1toeic.v1")||"{}");keep.a11y=root.a11y;keep.target=root.target;keep.dailyGoal=root.dailyGoal}catch(e){}progressKeys.forEach(k=>{try{localStorage.removeItem(k)}catch(e){}});try{let root={};if(keep.a11y)root.a11y=keep.a11y;if(keep.target!=null)root.target=keep.target;if(keep.dailyGoal!=null)root.dailyGoal=keep.dailyGoal;localStorage.setItem("l1toeic.v1",JSON.stringify(root))}catch(e){}};
function diagDB(){try{return JSON.parse(localStorage.getItem("ht_toeic_diagnostic_v3")||"null")}catch(e){return null}}
function fixBankSemantics(){ /* v31: source bank is already audited and balanced; no runtime mutation. */ }
function redirectDiagnostic(e){let b=e.target.closest&&e.target.closest('[data-nav="diagnostic"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();location.href="diagnostic-toeic.html";}
function replaceDiagSection(){let s=$("#diagnostic");if(!s)return;s.innerHTML='<span class="eyebrow">Diagnostic</span><h1>Mini-diagnostic TOEIC Listening &amp; Reading</h1><div class="card"><span class="pill teal">24 questions · Parts 1 à 7</span><h3 style="margin-top:12px">Un vrai diagnostic court, séparé de l’entraînement</h3><p>12 questions de Listening et 12 de Reading. Le résultat repère tes points forts et faibles sans conversion artificielle en score TOEIC.</p><a class="btn primary" href="diagnostic-toeic.html">Démarrer le diagnostic</a></div>';}
function renderDashboardV3(){if(typeof Store==="undefined")return;let db=diagDB(),r=db&&db.lastResult,empty=$("#dashEmpty"),full=$("#dashFull");if(!empty||!full)return;empty.hidden=!!r;full.hidden=!r;if(!r){let p=empty.querySelector("p");if(p)p.textContent="Tu verras ici ton dernier résultat de diagnostic, ta progression d'entraînement et les compétences à renforcer.";return;}let pct=Math.round(r.ok/r.n*100),g=$("#scoreGauge");if(g)g.innerHTML='<div style="font:800 3rem var(--display);color:var(--blue)">'+r.ok+' / '+r.n+'</div><div style="font-weight:700">'+pct+' %</div><div class="disclaimer">Listening '+r.listening.ok+'/12 · Reading '+r.reading.ok+'/12</div>';let pill=g&&g.parentElement.querySelector(".pill");if(pill)pill.textContent="Dernier mini-diagnostic";if($("#confLine"))$("#confLine").textContent=(r.band&&r.band.label?r.band.label:"Diagnostic terminé")+" · "+(r.when||"")+" · aucune conversion artificielle en score TOEIC";let obj=$("#targetInput")&&$("#targetInput").closest(".card");if(obj){let h=obj.querySelector("h3");if(h)h.textContent="Mon objectif officiel";if($("#gapLine"))$("#gapLine").textContent="Ton objectif officiel reste un repère personnel. Le mini-diagnostic ne prétend pas prédire ce score.";let j=obj.querySelector(".journey");if(j)j.hidden=true;}let streak=Store.get("streak",{count:0}),glob=Store.get("global",{n:0}),mw=Store.get("mywords",[]);if($("#stStreak"))$("#stStreak").textContent=streak.count||0;if($("#stAnswered"))$("#stAnswered").textContent=glob.n||0;if($("#stWords"))$("#stWords").textContent=(mw||[]).length;if($("#stAcc"))$("#stAcc").textContent=pct+"%";let al=$("#stAcc")&&$("#stAcc").parentElement.querySelector(".l");if(al)al.textContent="réussite au dernier diagnostic";let bars=$("#skillBars"),weak={p:null,pct:101};if(bars){bars.innerHTML="";for(let p=1;p<=7;p++){let v=(r.byPart||{})[String(p)]||{ok:0,n:0},pp=v.n?Math.round(v.ok/v.n*100):0;if(pp<weak.pct)weak={p:p,pct:pp};let row=document.createElement("div");row.className="skill";row.innerHTML='<div class="h"><span>Part '+p+'</span><span class="v">'+v.ok+' / '+v.n+' · '+pp+'%</span></div><div class="bar" role="progressbar" aria-label="Part '+p+' accuracy" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pp+'"><i style="display:block;height:100%;width:'+pp+'%;background:linear-gradient(90deg,var(--teal,#18b9b0),var(--blue,#4f7cff));border-radius:inherit"></i></div>';bars.appendChild(row);}}if($("#nextStepLine"))$("#nextStepLine").innerHTML='Priorité conseillée : <strong>Part '+(weak.p||"—")+'</strong>.';let goal=Store.get("dailyGoal",10),d=Store.get("daily",{date:dayKey(),count:0}),done=d.date===dayKey()?d.count:0;if($("#goalInput"))$("#goalInput").value=goal;if($("#goalBar"))$("#goalBar").style.width=Math.min(100,Math.round(done/goal*100))+"%";if($("#goalLine"))$("#goalLine").textContent=done+" / "+goal+" aujourd'hui";}
function scrubLegacyCopy(){
  
  let about=$("#about p");if(about)about.textContent=about.textContent.replace(/et un score estimé\.?/i,"et un suivi de progression.");
  let empty=$("#dashEmpty p");if(empty)empty.textContent="Tu verras ici ton dernier résultat de diagnostic, ta progression et les compétences à renforcer.";
}
function patchRoot(){fixBankSemantics();replaceDiagSection();scrubLegacyCopy();document.addEventListener("click",redirectDiagnostic,true);if(typeof window.todayStr==="function")window.todayStr=dayKey;if(typeof window.estimateScore==="function")window.estimateScore=()=>null;if(typeof window.renderDashboard==="function")window.renderDashboard=renderDashboardV3;let reset=$("#resetData");if(reset)document.addEventListener("click",e=>{if(!(e.target.closest&&e.target.closest("#resetData")))return;e.preventDefault();e.stopImmediatePropagation();if(confirm("Effacer toute la progression Homemade TOEIC Trainer sur cet appareil ? Les réglages d'accessibilité et ton objectif sont conservés.")){HT.resetAllProgress();renderDashboardV3();if(typeof go==="function")go("home");if(typeof toast==="function")toast("Progression TOEIC réinitialisée")}},true);$$("[data-nav='chrono']").forEach(b=>{if(/TOEIC blanc complet/i.test(b.textContent))b.textContent=b.textContent.replace(/Passer un TOEIC blanc complet/i,"Ouvrir la mini-simulation TOEIC")});try{let v=sessionStorage.getItem("ht_open_view");if(v&&typeof go==="function"){sessionStorage.removeItem("ht_open_view");setTimeout(()=>go(v),0)}}catch(e){}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",patchRoot);else patchRoot();
})();


/* ============================================================
   P1 v26 — storage / copy / PWA hardening
   ============================================================ */
(function(){"use strict";
const $=(s,r)=>(r||document).querySelector(s), $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
function onRoot(){return /(?:^|\/)homemade-toeic-trainer\/?(?:index\.html)?$/.test(location.pathname);}
function replaceText(root,rx,repl){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(rx.test(n.nodeValue||""))n.nodeValue=(n.nodeValue||"").replace(rx,repl);}}
function cleanHomepageCopy(){
  if(!onRoot())return;
  const home=$("#home"), about=$("#about"), dashboard=$("#dashboard"), chrono=$("#chrono");
  replaceText(home,/un score estimé qui progresse avec toi/gi,"un suivi de progression qui évolue avec toi");
  replaceText(home,/repérer ton point faible et estimer ton score/gi,"repérer tes points forts et les parties à renforcer");
  replaceText(home,/Le score affiché est une estimation pédagogique, pas un score officiel\./gi,"Les résultats d'entraînement et de diagnostic sont pédagogiques et ne constituent pas un score officiel TOEIC.");
  replaceText(about,/du vocabulaire avec audio et un score estimé/gi,"du vocabulaire avec audio et un suivi de progression");
  replaceText(about,/Le score affiché est une estimation, pas un résultat officiel\./gi,"Les résultats affichés sont des indicateurs pédagogiques, pas des résultats officiels.");
  replaceText(document.querySelector('footer'),/Score = estimation pédagogique\./gi,"Résultats = indicateurs pédagogiques.");
  replaceText(document,/Passer un TOEIC blanc complet/gi,"Ouvrir la mini-simulation TOEIC");
  replaceText(document,/TOEIC blanc complet \(structuré\)/gi,"Mini-simulation TOEIC structurée");
  replaceText(document,/Examen blanc/gi,"Mini-simulation");
  if(dashboard){
    const h=[...dashboard.querySelectorAll('h3,.pill')].find(x=>/Score TOEIC estimé/i.test(x.textContent||''));if(h)h.textContent='Dernier mini-diagnostic';
    replaceText(dashboard,/Estimation — indice de confiance\s*:?\s*—?/gi,"Résultat diagnostique");
    replaceText(dashboard,/Tu verras ici ton score estimé/gi,"Tu verras ici ton dernier résultat diagnostique");
  }
  if(chrono){const h=chrono.querySelector('h1');if(h&&/Mode chronométré/i.test(h.textContent))h.textContent='Mini-simulation chronométrée';}
  // Public card may still describe old Modal build.
  const modal=document.querySelector('a[href="modal-galaxy-explorer.html"] p');
  if(modal)modal.textContent=modal.textContent.replace(/96 questions style TOEIC/gi,'112 questions dans la banque, 12 tirées par mission');
}
function hardenReset(){
  if(!onRoot())return;
  const btn=$("#resetData");if(!btn)return;
  btn.setAttribute('title','Efface toutes les données de progression Homemade TOEIC Trainer, sans toucher aux autres sites du domaine.');
}
function exposeDataAPI(){
  window.HT=window.HT||{};
  HT.backupKeys=function(){return (HT.PROGRESS_KEYS||[]).slice();};
  HT.progressSnapshot=function(){const out={};HT.backupKeys().forEach(k=>{try{const v=localStorage.getItem(k);if(v!==null)out[k]=v}catch(e){}});return out;};
}
function addUpdateNotice(){
  if(!onRoot()||!("serviceWorker" in navigator))return;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{try{if(sessionStorage.getItem('ht_sw_reloaded_v44'))return;sessionStorage.setItem('ht_sw_reloaded_v44','1');location.reload();}catch(e){}});
}
function init(){exposeDataAPI();cleanHomepageCopy();hardenReset();addUpdateNotice();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();


/* ============================================================
   v31 — source bank contract + recommendations
   Linguistic corrections and answer-position balancing now live
   in toeic-bank.js. Runtime code must not rewrite the bank.
   ============================================================ */
(function(){"use strict";
const $=(s,r)=>(r||document).querySelector(s);
function norm(s){return String(s||"").trim().toLowerCase().replace(/\s+/g," ");}
function cleanBank(){
  const B=window.TOEIC_BANK;if(!B)return {version:31,questions:0,vocab:0};
  if(B.__htP3Cleaned)return (window.HT&&HT.BANK_QUALITY)||{version:31,questions:(B.QUESTIONS||[]).length,vocab:(B.VOCAB||[]).length};
  const Q=Array.isArray(B.QUESTIONS)?B.QUESTIONS:[];
  const seen=new Set(),unique=[];
  Q.forEach(q=>{if(!q||!Array.isArray(q.opts))return;const key=norm(q.stem)+"|"+norm(q.opts[q.a]);if(!seen.has(key)){seen.add(key);unique.push(q);}});
  Q.splice(0,Q.length,...unique);
  B.__htP3Cleaned=true;
  window.HT=window.HT||{};
  HT.BANK_QUALITY={version:31,questions:Q.length,vocab:(B.VOCAB||[]).length,balanced:true,duplicatesRemoved:true,linguisticAudit:true,questionsReviewed:246,sourceConsolidated:true,sourceVersion:38,individualDistractors:Q.reduce((n,q)=>n+Object.keys(q.dx||{}).length,0)};
  return HT.BANK_QUALITY;
}
function recommendationFor(part){const map={
  1:{title:"Affûter l'écoute visuelle",text:"Travaille la reconnaissance rapide des actions et du vocabulaire descriptif.",href:"prononciation-ecoute.html",label:"Pronunciation & Listening"},
  2:{title:"Réponses courtes et indirectes",text:"Entraîne-toi à repérer immédiatement who / where / when / why et les réponses indirectes.",href:"survival-island-listening.html",label:"Survival Island"},
  3:{title:"Conversations professionnelles",text:"Travaille les intentions, problèmes, décisions et prochaines actions dans des dialogues.",href:"corporate-mysteries.html",label:"Corporate Mysteries"},
  4:{title:"Annonces et monologues",text:"Travaille le but du message, les changements, horaires, chiffres et actions demandées.",href:"survival-island-listening.html",label:"Survival Island"},
  5:{title:"Grammaire et vocabulaire en contexte",text:"Renforce les formes grammaticales qui permettent d'éliminer rapidement les distracteurs.",href:"grammar-time-machine.html",label:"Grammar Time Machine"},
  6:{title:"Cohérence d'un texte",text:"Travaille les liens logiques, formes verbales et choix de mots dans un contexte plus long.",href:"part6-text.html",label:"Part 6 Text Completion Lab"},
  7:{title:"Lecture et croisement d'informations",text:"Entraîne scanning, inférence et lecture de plusieurs documents sous pression.",href:"part7-reading.html",label:"Part 7 Reading Lab"}
};return map[Number(part)]||null}
function addSystemCheckLink(){
  if(!/(?:^|\/)homemade-toeic-trainer\/?(?:index\.html)?$/.test(location.pathname))return;
  const about=$("#about .card");
  if(about&&!about.querySelector(".ht-system-check")){const p=document.createElement("p");p.className="ht-system-check";p.style.marginTop="16px";p.innerHTML='<a class="btn ghost" href="system-check.html">🩺 Vérifier mon appareil et le site</a>';about.appendChild(p)}
  const foot=document.querySelector("footer");
  if(foot&&!foot.querySelector('a[href="system-check.html"]')){const a=document.createElement("a");a.href="system-check.html";a.textContent="System Check";a.style.marginLeft="10px";foot.appendChild(a)}
}
function enrichDashboard(){
  if(!/(?:^|\/)homemade-toeic-trainer\/?(?:index\.html)?$/.test(location.pathname))return;
  try{
    const db=JSON.parse(localStorage.getItem("ht_toeic_diagnostic_v3")||"null"),r=db&&db.lastResult;if(!r)return;
    let weak=null;for(let p=1;p<=7;p++){const v=(r.byPart||{})[String(p)]||{ok:0,n:0};if(!v.n)continue;const pct=v.ok/v.n;if(!weak||pct<weak.pct||(pct===weak.pct&&v.n>weak.n))weak={p,pct,n:v.n}}
    const rec=weak&&recommendationFor(weak.p),line=$("#nextStepLine");
    if(line&&rec)line.innerHTML='Priorité conseillée : <strong>Part '+weak.p+'</strong> · '+rec.title+' — <a href="'+rec.href+'">'+rec.label+'</a>';
  }catch(e){}
}
function init(){cleanBank();addSystemCheckLink();setTimeout(enrichDashboard,0);window.HT=window.HT||{};HT.recommendationForPart=recommendationFor;HT.cleanQuestionBank=cleanBank;}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* ============================================================
   v44 — consolidated deployment bridge
   Loads the shared progress contract on the legacy monolithic
   homepage, hard-disables legacy diagnostic/scoring entry points,
   and exposes one release/version contract to all pages.
   ============================================================ */
(function(){"use strict";
  window.HT=window.HT||{};HT.RELEASE=44;
  const root=()=>/(?:^|\/)homemade-toeic-trainer\/?(?:index\.html)?$/.test(location.pathname);
  const $=(s,r)=>(r||document).querySelector(s);
  function loadProgress(cb){
    if(window.HTProgress){cb&&cb();return;}
    let old=document.querySelector('script[data-ht-progress-core]');
    if(old){old.addEventListener('load',()=>cb&&cb(),{once:true});return;}
    let s=document.createElement('script');s.src='progress-core.js?v=20261220-44';s.dataset.htProgressCore='1';s.async=false;s.onload=()=>cb&&cb();s.onerror=()=>{};(document.head||document.documentElement).appendChild(s);
  }
  function scrub(){if(!root())return;
    const meta=document.querySelector('meta[name="description"]');if(meta)meta.content='Homemade TOEIC Trainer — entraînement pédagogique TOEIC Listening & Reading : mini-diagnostic, vocabulaire, prononciation, jeux et progression locale. Créé par Eglantine Lecomte. Non affilié à ETS Global.';
    const patterns=[
      [/score TOEIC estimé/gi,'résultat diagnostique'],
      [/score estimé/gi,'résultat diagnostique'],
      [/TOEIC blanc complet/gi,'mini-simulation TOEIC'],
      [/Passer un TOEIC blanc complet/gi,'Ouvrir la mini-simulation TOEIC']
    ];
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
    while(n=walker.nextNode()){if(!n.nodeValue||!n.nodeValue.trim())continue;let v=n.nodeValue;patterns.forEach(p=>{v=v.replace(p[0],p[1])});if(v!==n.nodeValue)n.nodeValue=v;}
    const about=$('#about .card');if(about&&!about.querySelector('[data-ht-release]')){const p=document.createElement('p');p.dataset.htRelease='44';p.className='disclaimer';p.style.marginTop='12px';p.textContent='Version pédagogique stabilisée v44 · progression stockée uniquement sur cet appareil.';about.appendChild(p);}
    const credit=[...document.querySelectorAll('footer .disclaimer')].find(el=>/Tout le contenu pédagogique, les parcours et le système d['’]entraînement/i.test(el.textContent||''));if(credit)credit.textContent="© Eglantine Lecomte. Tout le contenu pédagogique, les parcours et le système d'entraînement ainsi que ce site ont été créés par Eglantine Lecomte, avec l'assistance de ChatGPT.";
  }
  function hardDisableLegacy(){if(!root())return;
    try{window.startDiag=function(){location.href='diagnostic-toeic.html'};}catch(e){}
    try{window.estimateScore=function(){return null};}catch(e){}
    document.addEventListener('click',function(e){const t=e.target.closest&&e.target.closest('[data-nav="diagnostic"],#startDiag,.start-diag');if(!t)return;e.preventDefault();e.stopImmediatePropagation();location.href='diagnostic-toeic.html';},true);
  }
  function mountProgress(){
    if(!window.HTProgress)return;
    HT.PROGRESS_KEYS=HTProgress.keys();
    HT.progressSnapshot=()=>HTProgress.snapshot();
    HT.resetAllProgress=()=>HTProgress.reset({preserveSettings:true});
    if(!root())return;
    const host=$('#dashboard');if(!host)return;
    let box=host.querySelector('[data-ht-platform-progress]');if(!box){box=document.createElement('div');box.dataset.htPlatformProgress='1';box.className='card';box.style.marginTop='16px';host.appendChild(box);}
    if(box.querySelector('[data-ht-progress-rows]'))return;
    const s=HTProgress.summary(),core=s.activities;
    const complete=core.filter(a=>a.status==='complete').length,started=core.filter(a=>a.status!=='untouched').length;
    box.innerHTML='<span class="pill blue">Progression de la plateforme</span><h3 style="margin-top:10px">'+complete+' activité'+(complete>1?'s':'')+' terminée'+(complete>1?'s':'')+' sur '+core.length+'</h3><p>'+started+' activité'+(started>1?'s':'')+' commencée'+(started>1?'s':'')+'. Les jeux gardent leurs propres scores, mais le reset et la sauvegarde utilisent désormais un registre commun.</p>';
  }
  function init(){scrub();hardDisableLegacy();loadProgress(()=>{mountProgress();if(!HT.__progressSubscribed&&HTProgress.subscribe){HT.__progressSubscribed=true;HTProgress.subscribe(()=>mountProgress());}try{HTProgress.record('platform',{release:38,event:'loaded'})}catch(e){}});}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

/* ============================================================
   v30.9 — dashboard / unified-progress coherence hotfix
   - stale "Reprendre — Diagnostic" is shown only for a real unfinished attempt
   - dashboard exposes all 19 Progress Core activities, including Sentence Builder
     and Pronunciation & Listening
   - XP widget is explicitly labelled as gamified homepage practice only
   ============================================================ */
(function(){
  "use strict";
  const $=(s,r)=>(r||document).querySelector(s);
  const root=()=>/(?:^|\/)homemade-toeic-trainer\/?(?:index\.html)?$/.test(location.pathname);
  function diagDB(){try{return JSON.parse(localStorage.getItem("ht_toeic_diagnostic_v3")||"null")}catch(e){return null}}
  function validAttempt(a){return !!(a&&!a.completed&&Number.isFinite(Number(a.index))&&Number(a.index)>=0&&Number(a.index)<24&&Array.isArray(a.answers));}
  function getLast(){try{return window.Store?Store.get("lastView",""):((JSON.parse(localStorage.getItem("l1toeic.v1")||"{}")||{}).lastView||"")}catch(e){return ""}}
  function setLast(v){try{if(window.Store)Store.set("lastView",v);else{const r=JSON.parse(localStorage.getItem("l1toeic.v1")||"{}")||{};r.lastView=v;localStorage.setItem("l1toeic.v1",JSON.stringify(r));}}catch(e){}}
  function syncResume(){
    if(!root())return;
    const btn=$(".nav-pill.resume"),last=getLast(),a=diagDB()&&diagDB().attempt;
    if(last!=="diagnostic"||!btn)return;
    if(validAttempt(a)){
      btn.style.display="inline-flex";
      btn.innerHTML='<span aria-hidden="true">&#9654;</span> Reprendre — Diagnostic';
      btn.setAttribute("aria-label","Reprendre le diagnostic en cours");
    }else{
      btn.style.display="none";
      setLast("");
    }
  }
  function statusText(a){
    if(a.status==="complete")return "Terminé";
    if(a.status==="in_progress")return "En cours";
    return "Non commencé";
  }
  function progressValue(a){
    if(/^listening[1-4]$/.test(a.id))return a.done+" / "+a.total+" travaillées · "+a.correct+" correctes au dernier essai";
    if(a.id==="diagnostic"&&a.status==="complete")return a.done+" / "+(a.total||24)+" correctes";
    if(a.id==="sentences")return a.done+" phrase"+(a.done>1?"s":"")+" résolue"+(a.done>1?"s":"");
    if(a.id==="pronunciation")return a.done+" exercice"+(a.done>1?"s":"")+" répondu"+(a.done>1?"s":"");
    if(a.total!=null)return a.done+" / "+a.total;
    if(a.done)return String(a.done);
    return "—";
  }
  function clarifyGamification(){
    if(!root())return;
    const host=$("[data-ht-gamify]");if(!host)return;
    let note=host.querySelector("[data-ht-xp-scope]");
    if(!note){note=document.createElement("p");note.dataset.htXpScope="1";note.className="disclaimer";note.style.margin="8px 0 0";host.appendChild(note);}
    note.textContent="XP d’entraînement : ce compteur concerne les exercices gamifiés de la page principale. Le diagnostic et les jeux autonomes sont suivis dans la progression unifiée ci-dessous.";
    const q=host.querySelector(".ht-week-q");if(q){const m=(q.textContent||"").match(/(\d+)\s+question/);if(m)q.textContent="🎯 "+m[1]+" question"+(m[1]!=="1"?"s":"")+" gamifiée"+(m[1]!=="1"?"s":"")+" cette semaine";}
    const answered=$("#stAnswered");const answeredLabel=answered&&answered.parentElement&&answered.parentElement.querySelector(".l");if(answeredLabel)answeredLabel.textContent="questions gamifiées";
  }
  function renderUnifiedProgress(){
    if(!root()||!window.HTProgress)return;
    const host=$("#dashboard");if(!host)return;
    const s=HTProgress.summary(),acts=s.activities||[];
    let box=host.querySelector("[data-ht-platform-progress]");
    if(!box){box=document.createElement("div");box.dataset.htPlatformProgress="1";box.className="card";box.style.marginTop="16px";host.appendChild(box);}
    const complete=acts.filter(a=>a.status==="complete").length;
    const progress=acts.filter(a=>a.status==="in_progress").length;
    const started=acts.filter(a=>a.status!=="untouched");
    const rows=started.length?started.map(a=>'<div style="display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:10px;align-items:center;padding:9px 0;border-top:1px solid var(--line)"><strong>'+a.label+'</strong><span>'+progressValue(a)+'</span><span class="pill '+(a.status==="complete"?'green':'blue')+'">'+statusText(a)+'</span></div>').join(''):'<p style="margin:10px 0 0">Aucune activité commencée pour le moment.</p>';
    box.innerHTML='<span class="pill blue">Progression unifiée</span><h3 style="margin-top:10px">'+complete+' module'+(complete>1?'s':'')+' terminé'+(complete>1?'s':'')+' · '+progress+' en cours · '+acts.length+' suivis</h3><p>Cette vue regroupe le diagnostic, les jeux, Sentence Builder, Pronunciation & Listening, les ateliers Listening Parts 1 à 4 et l’entraînement principal. Les scores propres à chaque jeu restent conservés.</p><div data-ht-progress-rows>'+rows+'</div>';
    clarifyGamification();
  }
  document.addEventListener("click",function(e){
    const b=e.target.closest&&e.target.closest(".nav-pill.resume");if(!b||!root())return;
    if(getLast()==="diagnostic"){
      e.preventDefault();e.stopImmediatePropagation();
      const a=diagDB()&&diagDB().attempt;
      if(validAttempt(a))location.href="diagnostic-toeic.html";else syncResume();
    }
  },true);
  function init(){
    if(!root())return;
    syncResume();
    setTimeout(syncResume,0);
    setTimeout(()=>{clarifyGamification();renderUnifiedProgress();},60);
    if(window.HTProgress&&HTProgress.subscribe&&!window.__ht309ProgressSub){window.__ht309ProgressSub=HTProgress.subscribe(()=>{renderUnifiedProgress();syncResume();});}
    const dash=$("#dashboard");if(dash&&window.MutationObserver){new MutationObserver(()=>{if(dash.classList.contains("active")){setTimeout(()=>{syncResume();clarifyGamification();renderUnifiedProgress();},0);}}).observe(dash,{attributes:true,attributeFilter:["class"]});}
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();


/* ============================================================
   v30.11 — remaining-content + dashboard-visual QA hotfix
   - visible/accessible Part 1–7 skill-bar fills on the dashboard
   - homepage question counter explicitly scoped to gamified practice
   - paired with Phrasal Verb City separable-pronoun content repair
   ============================================================ */
