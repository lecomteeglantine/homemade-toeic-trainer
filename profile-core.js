(function(g){
  "use strict";
  var KEY="toeicStudentProfile_v1";
  var DEFAULT={version:1,firstName:"",lastName:"",lastScore:null,targetScore:800,selected:[],unknown:false};
  var CATEGORIES=[
    {id:"listening",title:"Listening — Parts 1 à 4",items:[
      "Associer une description orale à une photographie",
      "Comprendre une question et choisir la réponse appropriée",
      "Suivre une conversation entre plusieurs personnes",
      "Comprendre une annonce ou un monologue",
      "Comprendre les différents accents anglophones",
      "Comprendre un débit de parole rapide",
      "Reconnaître à l’oral des mots connus à l’écrit",
      "Repérer et mémoriser les informations importantes dès la première écoute"
    ]},
    {id:"grammar",title:"Grammaire — Parts 5 et 6",items:[
      "Choisir le temps verbal approprié",
      "Distinguer les noms, verbes, adjectifs et adverbes",
      "Choisir la bonne préposition",
      "Maîtriser les auxiliaires, les modaux et la voix passive",
      "Choisir le bon déterminant, pronom ou quantifieur",
      "Choisir entre un infinitif et une forme en -ing",
      "Maîtriser la syntaxe et les accords",
      "Choisir les connecteurs logiques appropriés"
    ]},
    {id:"reading",title:"Reading — Parts 6 et 7",items:[
      "Comprendre les documents professionnels",
      "Repérer rapidement une information précise",
      "Comprendre l’objectif général d’un document",
      "Comprendre les informations implicites",
      "Reconnaître les synonymes et les reformulations",
      "Choisir la phrase à insérer dans un texte",
      "Croiser les informations de plusieurs documents"
    ]},
    {id:"vocab",title:"Vocabulaire spécifique au TOEIC",items:[
      "Entreprise, recrutement et ressources humaines",
      "Réunions, communication et organisation professionnelle",
      "Commerce, marketing et service clientèle",
      "Finances, banques et transactions",
      "Voyages, transports et hôtellerie",
      "Faux amis, mots fréquemment confondus et collocations"
    ]},
    {id:"strategy",title:"Stratégies d’examen",items:[
      "Comprendre le format et les consignes des sept parties",
      "Anticiper les questions du Listening",
      "Identifier et éliminer les réponses pièges",
      "Gérer son temps pendant le Reading",
      "Maintenir sa concentration pendant l’intégralité de l’examen",
      "Savoir réagir lorsqu’on ne connaît pas une réponse"
    ]}
  ];
  var RESOURCES={
    "listening": [
      ["index.html?part=1","Listening — Part 1"],["prononciation-ecoute.html","Pronunciation Academy"],
      ["survival-island-listening.html","Survival Island Listening"],["guided-toeic.html","TOEIC blanc guidé"]
    ],
    "grammar": [
      ["index.html?part=5","Leçons TOEIC — Part 5"],["part6-text.html","Part 6 Text Completion Lab"],
      ["grammar-time-machine.html","Grammar Time Machine"],["modal-galaxy-explorer.html","Modal Galaxy Explorer"]
    ],
    "reading": [
      ["part7-reading.html","Part 7 Reading Lab"],["part6-text.html","Part 6 Text Completion Lab"],
      ["index.html?part=7","Leçons TOEIC — Part 7"],["exam-toeic.html","TOEIC blanc 1 — conditions d’examen"],["exam-toeic-2.html","TOEIC blanc 2 — conditions d’examen"]
    ],
    "vocab": [
      ["index.html","My Words et vocabulaire"],      ["flashcards.html","Mes flashcards"],
      ["phrasal-verb-city.html","Phrasal Verb City"],["prononciation-ecoute.html","Vidéos TOEIC et Pronunciation"]
    ],
    "strategy": [
      ["diagnostic-toeic.html","Mini-diagnostic A/B/C"],["guided-toeic.html","TOEIC blanc guidé"],
      ["exam-toeic.html","TOEIC blanc 1 — conditions d’examen"],["exam-toeic-2.html","TOEIC blanc 2 — conditions d’examen"],["adaptive-revision.html","Parcours adaptatif"]
    ]
  };
  var DIFFICULTIES=[];
  CATEGORIES.forEach(function(c){c.items.forEach(function(text,i){DIFFICULTIES.push({id:c.id+"-"+(i+1),category:c.id,label:text,resources:RESOURCES[c.id]})})});
  function read(){try{var v=JSON.parse(localStorage.getItem(KEY)||"null");if(!v||v.version!==1)return clone();return v}catch(e){return clone()}}
  function clone(){return JSON.parse(JSON.stringify(DEFAULT))}
  function save(p){p.version=1;try{localStorage.setItem(KEY,JSON.stringify(p));try{var root=JSON.parse(localStorage.getItem("l1toeic.v1")||"{}");if(!root||typeof root!="object"||Array.isArray(root))root={};root.target=p.targetScore;localStorage.setItem("l1toeic.v1",JSON.stringify(root))}catch(e){}return true}catch(e){return false}}
  function setProfile(data){var p=read();["firstName","lastName","lastScore","targetScore","selected","unknown"].forEach(function(k){if(Object.prototype.hasOwnProperty.call(data,k))p[k]=data[k]});p.firstName=String(p.firstName||"").trim().slice(0,60);p.lastName=String(p.lastName||"").trim().slice(0,80);if(p.lastScore!==null&&p.lastScore!==""){p.lastScore=Number(p.lastScore);if(!Number.isInteger(p.lastScore)||p.lastScore<10||p.lastScore>990)p.lastScore=null}else p.lastScore=null;p.targetScore=Number(p.targetScore);if(!Number.isInteger(p.targetScore)||p.targetScore<10||p.targetScore>990)p.targetScore=800;p.selected=Array.isArray(p.selected)?p.selected.filter(function(id){return DIFFICULTIES.some(function(d){return d.id===id})}).filter(function(id,i,a){return a.indexOf(id)===i}):[];p.unknown=!!p.unknown;save(p);return p}
  function getState(id){
    var d=DIFFICULTIES.find(function(x){return x.id===id});if(!d)return "not-evaluated";
    if(g.HTRemediation&&g.HTRemediation.competencies[id])return g.HTRemediation.stateFor(id);
    try{
      var adaptive=JSON.parse(localStorage.getItem("toeicAdaptive_v1")||"null");
      var selected=(read().selected||[]).includes(id);
      if(selected)return "priority";
      if(adaptive&&adaptive.skills){
        var levelMap={observation:"listening",response:"listening",inference:"listening",detail:"reading",cross:"reading",conditions:"grammar",forms:"grammar",tense:"grammar",vocab:"vocab",connectors:"grammar",numbers:"vocab"};
        var matching=Object.keys(adaptive.skills).filter(function(k){return levelMap[k]===d.category});
        var measured=matching.some(function(k){return adaptive.skills[k].attempts>0||adaptive.skills[k].passes>0});
        if(!measured)return "not-evaluated";
        var avg=matching.reduce(function(n,k){return n+(adaptive.skills[k].passes>=2&&adaptive.skills[k].level>=2?1:0)},0)/Math.max(1,matching.length);
        if(avg>=.8)return "mastered";
        if(avg>=.4)return "consolidate";
        return "priority";
      }
    }catch(e){}
    return "not-evaluated";
  }
  var ERROR_KEY="htoeic_error_skills_v1";
  function recordError(activity,skill,correct){
    if(!skill||typeof correct!="boolean")return false;
    var list=readErrors();
    list.push({at:new Date().toISOString(),activity:String(activity||""),skill:String(skill),correct:correct});
    try{localStorage.setItem(ERROR_KEY,JSON.stringify(list.slice(-500)));return true}catch(e){return false}
  }
  function readErrors(){try{var x=JSON.parse(localStorage.getItem(ERROR_KEY)||"[]");return Array.isArray(x)?x:[]}catch(e){return []}}
  function snapshot(){return {profile:read(),difficulties:DIFFICULTIES,errors:readErrors()}}
  g.HTStudentProfile={KEY,ERROR_KEY,CATEGORIES,DIFFICULTIES,RESOURCES,read,save,setProfile,getState,recordError,readErrors,snapshot};
})(typeof window==="undefined"?globalThis:window);
