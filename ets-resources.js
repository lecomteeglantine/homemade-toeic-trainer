/* ETS Global official external resources — v49. No tracking or storage. */
(function(){
"use strict";
if(window.HTETSResources)return;
const PDF="https://www.fr.ets.org/pdfs/toeic/toeic-listening-reading-sample-test.pdf";
const pages=[4,6,7,9,12,13,14];
const format=["Format officiel du TOEIC Listening & Reading","Structure de l’épreuve et nombre de questions.","https://www.fr.ets.org/toeic/about/listening-reading.html"];
const projector=["TOEIC Level Projector","Mini-test Listening gratuit ; création d’un compte requise.","https://www.etsglobal.org/fr/fr/practice-test/toeic-level-projector"];
const scores=["Comprendre les scores TOEIC","Correspondances indicatives avec les niveaux du CECRL.","https://www.etsglobal.org/fr/fr/content/comprendre-les-scores-toeic"];
const sample=["Exemples officiels des sept parties","PDF gratuit : exemples sélectionnés, pas un test blanc intégral.",PDF];
const answers=["Corrigé officiel","Réponses des exemples officiels (PDF, page 32).",PDF+"#page=32"];
const prep=["Préparation officielle","Page ETS : ressources gratuites et offres payantes identifiées.","https://www.fr.ets.org/toeic/test-takers/prepare.html"];
const part=n=>["Exemples officiels · Part "+n,"PDF gratuit, page "+pages[n-1]+(n<=4?" ; transcription à partir de la page 26.":"."),PDF+"#page="+pages[n-1]];
const transcript=["Transcriptions Listening","PDF officiel, page 26.",PDF+"#page=26"];
const forPart=n=>n<=4?[part(n),transcript,answers,projector]:[part(n),answers];
const targets=[
 ["#wi-h","Le TOEIC",[format,sample]],["#whatis h3","",null],
 ["#diag-h","Diagnostic",[projector,format]],["#dash-h","Progression",[scores]],
 ["#li-h","Listening",[part(1),part(2),part(3),part(4),projector]],
 ["#p12lab > h2","Parts 1 et 2",[part(1),part(2),transcript,answers,projector]],
 ["#p34lab > h2","Parts 3 et 4",[part(3),part(4),transcript,answers,projector]],
 ["#prac-h","Part 5",forPart(5)],["#ch-h","Simulations",[sample,answers,format]],
 ["#ed-h","Jour J",[format]],["#res-h","Ressources",[prep,sample,projector,scores]]
];
const pageTargets={"diagnostic-toeic.html":["Diagnostic",[projector,format]],"part6-text.html":["Part 6",forPart(6)],"part7-reading.html":["Part 7",forPart(7)]};
const globe='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>';
let panel,active;
function node(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el}
function init(){
 const style=node("style");style.textContent=`
 .ht-ets-anchor{display:inline-flex;vertical-align:middle;margin:.2em 0 .2em .4em;max-width:100%}
 .ht-ets-btn{display:inline-flex!important;align-items:center;gap:5px;border:1px solid #a6d2d7!important;border-radius:999px!important;background:#f0fafb!important;color:#166b80!important;padding:5px 9px!important;min-height:32px!important;cursor:pointer;font:700 .72rem/1.2 system-ui,sans-serif!important;white-space:nowrap;box-shadow:0 2px 8px #22324b12}
 .ht-ets-btn svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}
 .ht-ets-btn:hover,.ht-ets-btn:focus-visible,.ht-ets-pop a:focus-visible,.ht-ets-close:focus-visible{outline:2px solid #166b80;outline-offset:2px}
 .ht-ets-pop{position:fixed;z-index:2147483001;box-sizing:border-box;width:min(390px,calc(100vw - 20px));max-height:72vh;overflow:auto;padding:12px;border:1px solid var(--line,#ece6da);border-radius:18px;background:var(--card,#fff);color:var(--ink,#22324b);box-shadow:0 22px 60px #22324b38;font:400 .82rem/1.45 system-ui,sans-serif;text-align:left}
 .ht-ets-pop[hidden]{display:none!important}.ht-ets-head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:8px}
 .ht-ets-close{flex:none;min-width:36px;min-height:36px;border:1px solid #a6d2d7;border-radius:50%;background:#f0fafb;color:#166b80;cursor:pointer;font-size:1.2rem}
 .ht-ets-item{padding:10px 8px;background:var(--bg,#fffdf8);border-top:1px solid var(--line,#ece6da);border-radius:8px}
 .ht-ets-item a{display:inline-block;font-weight:800;color:#166b80;text-decoration:underline;text-underline-offset:2px;overflow-wrap:anywhere;padding:4px 0}
 .ht-ets-note{margin:3px 0;color:var(--ink-soft,#5a6b82);font-size:.77rem}
 @media(max-width:620px){.ht-ets-pop{left:8px!important;right:8px!important;top:auto!important;bottom:8px!important;width:auto!important;max-height:65vh!important}}
 `;document.head.append(style);
 panel=node("div","ht-ets-pop");panel.id="ht-ets-dialog";panel.hidden=true;panel.setAttribute("role","dialog");panel.setAttribute("aria-label","Ressources officielles ETS Global");document.body.append(panel);
 targets.forEach(([selector,label,links])=>document.querySelectorAll(selector).forEach(h=>{
   if(links){add(h,label,links);return;}
   const t=h.textContent.trim(),m=t.match(/^Partie ([1-7])\b/);if(m)add(h,"Part "+m[1],forPart(Number(m[1])));else if(/^Le score/.test(t))add(h,"Scores",[scores]);
 }));
 const file=location.pathname.split("/").pop(),target=pageTargets[file];if(target){const h=document.querySelector("h1");if(h)add(h,...target)}
 document.addEventListener("click",e=>{if(active&&!e.target.closest(".ht-ets-anchor,.ht-ets-pop"))close(false)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&active){e.preventDefault();close(true)}});
 window.addEventListener("resize",position);window.addEventListener("scroll",position,{passive:true});
}
function add(h,label,links){
 if(h.querySelector(".ht-ets-anchor")||h.closest("button,a"))return;
 const anchor=node("span","ht-ets-anchor"),b=node("button","ht-ets-btn");b.type="button";b.innerHTML=globe+"<span>ETS Global</span>";
 b.setAttribute("aria-label","Ressources officielles ETS Global — "+label);b.setAttribute("aria-expanded","false");b.setAttribute("aria-haspopup","dialog");b.setAttribute("aria-controls","ht-ets-dialog");anchor.append(b);h.append(anchor);
 b.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();if(active===b){close(true);return;}open(b,label,links)});
}
function open(b,label,links){
 if(active)close(false);active=b;b.setAttribute("aria-expanded","true");
 panel.replaceChildren();const head=node("div","ht-ets-head"),title=node("strong",null,"ETS Global · "+label),x=node("button","ht-ets-close","×");x.type="button";x.setAttribute("aria-label","Fermer les ressources ETS Global");x.onclick=()=>close(true);head.append(title,x);panel.append(head);
 for(const [name,note,url] of links){const item=node("div","ht-ets-item"),a=node("a",null,name+" ↗");a.href=url;a.target="_blank";a.rel="noopener noreferrer";item.append(a,node("p","ht-ets-note",note));panel.append(item)}
 panel.append(node("p","ht-ets-note","Liens externes vers ETS. Ce site pédagogique reste indépendant et non affilié à ETS Global."));panel.hidden=false;position();x.focus({preventScroll:true});
}
function close(focus){if(!active)return;const b=active;active=null;b.setAttribute("aria-expanded","false");panel.hidden=true;if(focus)b.focus({preventScroll:true})}
function position(){if(!active)return;if(!active.isConnected||!active.getClientRects().length){close(false);return}if(matchMedia("(max-width:620px)").matches)return;const b=active.getBoundingClientRect(),r=panel.getBoundingClientRect();panel.style.left=Math.max(10,Math.min(innerWidth-r.width-10,b.left+b.width/2-r.width/2))+"px";panel.style.top=Math.max(10,Math.min(innerHeight-r.height-10,b.bottom+r.height+8>innerHeight&&b.top>r.height+8?b.top-r.height-8:b.bottom+8))+"px"}
window.HTETSResources={version:1};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
