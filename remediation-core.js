(function(g){"use strict";
const key="htoeic_error_attempts_v1",profile=g.HTStudentProfile;
const lessons={
"listening-1":["Écoute le verbe d’action et le sujet avant de comparer les choix à la scène.","A worker is stacking the cartons.","Une action plausible ne suffit pas : elle doit être visible."],
"listening-2":["Repère le mot interrogatif, puis choisis une réponse qui répond à la fonction de la question.","When will the revised schedule be ready? — By Friday.","Une réponse grammaticale ne répond pas nécessairement à la question."],
"listening-3":["Identifie qui parle, leur relation et le sujet de la conversation avant de chercher un détail.","The callers are discussing a delayed delivery.","Ne confonds pas le sujet mentionné et l’objectif de l’échange."],
"listening-4":["Écoute l’objectif de l’annonce et note les consignes, dates et prochaines étapes.","Please collect your visitor badge at reception.","Une information secondaire ne remplace pas l’objectif principal."],
"listening-5":["Habitue-toi à plusieurs voix et accents disponibles, sans déduire une réponse d’un accent seul.","The meeting has been moved to Thursday.","Le contexte et les mots entendus restent la preuve; l’accent n’indique pas la réponse."],
"listening-6":["Découpe mentalement le message en groupes de sens et repère les mots porteurs.","The shipment / will arrive / before noon.","Ne traduis pas mot à mot au détriment du sens général."],
"listening-7":["Relie la forme sonore au mot connu à l’écrit; surveille les finales et syllabes réduites.","The invoice was issued on Tuesday.","Un mot familier peut changer de forme ou de prononciation en contexte."],
"listening-8":["Pendant la première écoute, retiens les noms, chiffres, changement et action attendue.","The 10:30 appointment is now in Room 204.","Évite de mémoriser chaque mot : retiens les informations utiles."],
"grammar-1":["Relie le temps verbal au repère et à l’ordre des événements.","By noon, the team will have completed the audit.","By noon situe une échéance future; la forme perfect exprime l’achèvement."],
"grammar-2":["Observe la place du blanc et sa fonction : nom, verbe, adjectif ou adverbe.","The technician responded promptly.","L’adverbe décrit ici la manière dont la personne a répondu."],
"grammar-3":["Apprends les prépositions avec leur nom, verbe ou adjectif associé.","The supplier is responsible for quality checks.","La préposition se mémorise avec responsible, pas isolément."],
"grammar-4":["Vérifie l’auxiliaire, la modalité et le sujet qui reçoit l’action.","All applications must be submitted by Friday.","Must be submitted combine obligation et voix passive."],
"grammar-5":["Vérifie le nom comptable, le nombre et l’antécédent avant de choisir un déterminant ou pronom.","Each applicant must attach a résumé.","Each appelle un nom singulier dans cette construction."],
"grammar-6":["Après certaines prépositions et expressions, utilise le gérondif; après d’autres verbes, l’infinitif.","The director considered relocating the office.","Apprends la construction du verbe qui précède le blanc."],
"grammar-7":["Repère le sujet réel et contrôle l’accord, l’ordre des mots et les compléments.","The list of available rooms is online.","Le sujet est list, non rooms."],
"grammar-8":["Identifie le rapport logique avant de choisir un connecteur : cause, contraste, conséquence ou ajout.","The venue was unavailable; therefore, the event was postponed.","Although introduit une proposition; despite est suivi d’un groupe nominal."],
"reading-1":["Lis le type de document, son auteur, son destinataire et son but avant les détails.","A revised invoice explains a change to the amount due.","Un courriel, un avis et une facture n’ont pas le même objectif."],
"reading-2":["Cherche les mots-clés dans le document, puis vérifie la phrase complète et ses conditions.","The notice states that reservations close at 5 p.m.","Ne choisis pas un résultat qui ne reprend qu’un mot-clé."],
"reading-3":["Distingue l’objectif global d’un document d’un détail isolé.","The email is primarily a request for a delivery estimate.","Le but se déduit de l’ensemble du message."],
"reading-4":["Pour une inférence, combine un indice explicite et une conclusion limitée.","The room is still locked, so the visitors are likely waiting outside.","Écarte les conclusions possibles mais non étayées."],
"reading-5":["Associe un synonyme ou une reformulation au sens dans cette phrase précise.","The order was delayed = the order did not arrive on schedule.","Un synonyme hors contexte peut modifier l’intention."],
"reading-6":["Lis la phrase avant et après le blanc; vérifie les reprises et la progression.","The site will reopen on Monday. This change gives staff time to inspect it.","La phrase insérée doit reprendre une idée déjà introduite."],
"reading-7":["Croise les documents avec le même nom, date et contrainte avant de conclure.","The email gives the date; the schedule confirms the available room.","Une seule source ne suffit pas quand la question relie deux documents."],
"vocab-1":["Apprends les mots RH dans des expressions professionnelles complètes.","The recruiter reviewed five applications.","Ne confonds pas candidate, applicant et recruiter."],
"vocab-2":["Relie les verbes de communication à leur complément professionnel habituel.","The chair postponed the meeting.","Postpone a meeting signifie le reporter."],
"vocab-3":["Repère le rôle du mot dans le parcours client, la vente ou le marketing.","The retailer issued a refund to the customer.","Retailer désigne le détaillant, pas le client."],
"vocab-4":["Vérifie les unités et les collocations financières avant de choisir un terme.","The bank charged a transaction fee.","Fee est un frais; fare concerne généralement un trajet."],
"vocab-5":["Apprends ensemble les expressions des réservations, trajets et hébergements.","The hotel confirmed the reservation.","Reservation n’est pas invoice ni receipt."],
"vocab-6":["Apprends les collocations et faux amis dans une phrase, avec leur construction.","We discussed the proposal in detail.","Discuss se construit directement avec son objet, sans about."],
"strategy-1":["Repère la consigne et le type de tâche propre à la partie avant de répondre.","Part 2 asks for the most appropriate response.","Une bonne méthode dépend de la tâche, pas d’une règle unique."],
"strategy-2":["Dans le Listening, lis les choix disponibles et anticipe le type d’information à repérer.","Who will contact the supplier?","Anticiper la catégorie d’information aide sans remplacer l’écoute."],
"strategy-3":["Écarte les choix qui contredisent un détail, changent l’acteur ou ajoutent une information absente.","The notice says Tuesday, not Thursday.","Un choix contenant un mot entendu peut rester un distracteur."],
"strategy-4":["Répartis les 75 minutes, avance si un item bloque et garde du temps pour les blancs.","I will check the remaining questions before submitting.","Ne passe pas trop de temps sur une question au détriment des suivantes."],
"strategy-5":["Travaille par groupes, garde un rythme régulier et utilise les pauses prévues par tes conditions d’étude.","The first section is complete; continue with the next task.","La concentration n’est pas déduite d’une seule réponse juste ou fausse."],
"strategy-6":["Si tu hésites, élimine les choix impossibles, sélectionne la meilleure option et poursuis.","I am not certain, so I will choose the best-supported option.","Une réponse laissée vide est comptée séparément d’une réponse fausse."]
};
const difficulty=profile?.DIFFICULTIES||[];
const competency=Object.fromEntries(difficulty.map(d=>[d.id,{...d,lesson:lessons[d.id],href:"adaptive-revision.html?competency="+encodeURIComponent(d.id)}]));
const adaptiveSkill={
"listening-1":["observation"],"listening-2":["response"],"listening-3":["detail","inference"],"listening-4":["detail","inference","numbers"],
"listening-5":["observation","response","detail","inference"],"listening-6":["response","detail","inference"],"listening-7":["observation","response","detail","inference"],"listening-8":["observation","response","detail","inference","numbers"],
"grammar-1":["tense"],"grammar-2":["forms"],"grammar-3":["forms","connectors"],"grammar-4":["tense","conditions"],"grammar-5":["forms"],"grammar-6":["forms"],"grammar-7":["forms","tense"],"grammar-8":["connectors"],
"reading-1":["detail","inference","cross","conditions","numbers","connectors","vocab"],"reading-2":["detail","numbers"],"reading-3":["inference"],"reading-4":["inference"],"reading-5":["vocab","detail"],"reading-6":["connectors"],"reading-7":["cross"],
"vocab-1":["vocab"],"vocab-2":["vocab"],"vocab-3":["vocab"],"vocab-4":["vocab","numbers"],"vocab-5":["vocab","numbers"],"vocab-6":["vocab"],
"strategy-1":["observation","response","detail","inference","forms","connectors"],"strategy-2":["observation","response","detail","inference"],"strategy-3":["observation","response","detail","inference","conditions","forms","tense","vocab","connectors","cross"],"strategy-4":["detail","inference","cross","conditions","numbers","connectors","vocab"],"strategy-5":["observation","response","detail","inference","numbers"],"strategy-6":["observation","response","detail","inference","forms","vocab"]
};
function p5Tag(q,id){
 const src=String(q.sourceSkill||q.originalSkill||q.skill||"").toLowerCase(),text=[q.stem,q.support,...(q.opts||[])].join(" ").toLowerCase(),opts=(q.opts||[]).map(x=>String(x).trim().toLowerCase());
 if(id==="grammar-1")return /tense|perfect|past|present|future|since|for|time|aspect/.test(src)||/\byesterday\b|\bsince\b|\bby the time\b|\bnext (?:week|month|year)\b|\bbefore (?:open|the meeting)\b/.test(text);
 if(id==="grammar-2")return /word form|word class|adject|adverb|noun|participle|family of words/.test(src)||opts.length>1&&opts.every(x=>/^[a-z-]+$/.test(x))&&new Set(opts.map(x=>x.replace(/(?:ly|ing|ed|s)$/,""))).size<opts.length;
 if(id==="grammar-3")return /\bpreposition\b|\bprep\b|\bagree with\b|\bcomply with\b|\bresponsible for\b|\bbetween vs among\b/.test(src)||opts.length>1&&opts.every(x=>/^(?:at|by|for|from|in|into|of|on|to|with|without|among|between|during|until|since|despite|because of)$/.test(x));
 if(id==="grammar-4")return /modal|passive|conditional|obligation|condition/.test(src)||/\bif\b|\bmust\b|\bshould\b|\bcan be\b|\bwill be\b/.test(text);
 if(id==="grammar-5")return /quantif|determiner|pronoun|article|each|every|much|many|few|little/.test(src)||opts.length>1&&opts.every(x=>/^(?:a|an|the|each|every|some|any|many|much|few|little|their|its|them|they|who|which|whose|one|another|other)$/.test(x));
 if(id==="grammar-6")return /gerund|infinitive|ing\b|complement verbal/.test(src)||opts.some(x=>/^to [a-z]+$/.test(x))&&opts.some(x=>/\b[a-z]+ing\b/.test(x));
 if(id==="grammar-7")return /agreement|syntax|subject-verb|relative|word order/.test(src);
 if(id==="grammar-8")return /connector|connective|contrast|consequence|addition|cause/.test(src);
 return false
}
function vocabTag(q){
 const text=[q.sourceSkill,q.stem,q.support,...(q.docs||[]).map(d=>d.text||d.html),...(q.opts||[])].join(" ").toLowerCase();
 if(/recruit|applicant|candidate|human resources|personnel|résumé|resume/.test(text))return "vocab-1";
 if(/meeting|communication|conference|schedule|agenda|colleague|presentation/.test(text))return "vocab-2";
 if(/customer|client|marketing|retail|sales|product|refund|advertis/.test(text))return "vocab-3";
 if(/bank|finance|financial|invoice|payment|budget|fee|transaction|account/.test(text))return "vocab-4";
 if(/hotel|flight|airport|train|travel|reservation|passenger|accommodation/.test(text))return "vocab-5";
 return "vocab-6"
}
function tagsFor(q,source="exam"){
 const part=Number(q.part),tags=new Set(),skill=String(source==="guided"?(g.GuidedSkills?.topic(q.n,q.bankVersion||2)||""):q.skill||"").toLowerCase();
 if(part>=1&&part<=4){
   tags.add("listening-"+part);
   if(part===1)tags.add("listening-1");
   if(part===3||part===4)tags.add("listening-8");
   return [...tags]
 }
 if(part===5||part===6){
   const text=[q.stem,q.support,...(q.opts||[])].join(" ").toLowerCase();
   if(part===6)tags.add("reading-1");
   if(part===5){
     const broad=skill||q.sourceSkill;
     if(broad==="tense")tags.add("grammar-1");
     if(broad==="conditions")tags.add("grammar-4");
     if(broad==="connectors")tags.add("grammar-8");
     if(broad==="vocab")tags.add(vocabTag(q));
     for(let i=1;i<=8;i++)if(p5Tag(q,"grammar-"+i))tags.add("grammar-"+i);
     if(broad==="forms"&&![...tags].some(x=>/^grammar-[2-7]$/.test(x)))tags.add("grammar-7");
     if(![...tags].some(x=>x.startsWith("grammar-")||x.startsWith("vocab-")))tags.add("grammar-7");
   }else{
     if(skill==="connector"||skill==="connectors"){tags.add("grammar-8");if(/sentence for blank|choose the sentence/.test(text))tags.add("reading-6")}
     if(skill==="vocabulary"||skill==="vocab"){tags.add(vocabTag(q));tags.add("reading-5")}
     if(skill==="sentence")tags.add("reading-6");
     if(skill==="grammar"||skill==="forms"){for(let i=1;i<=8;i++)if(p5Tag(q,"grammar-"+i))tags.add("grammar-"+i);if(!tags.size)tags.add("grammar-7")}
     if(skill==="tense")tags.add("grammar-1");
     if(!tags.size)tags.add("grammar-7");
   }
   return [...tags]
 }
 if(part===7){
   tags.add("reading-1");
   if(skill==="detail"||skill==="numbers"||skill==="conditions")tags.add("reading-2");
   if(skill==="inference")tags.add("reading-4");
   if(skill==="vocab")tags.add("reading-5");
   if(skill==="connectors")tags.add("reading-6");
   if(skill==="purpose")tags.add("reading-3");
   if(skill==="cross")tags.add("reading-7");
   if(/why|purpose|intend|imply|suggest|most likely|probably/.test(String(q.stem).toLowerCase()))tags.add("reading-3");
   if(/where.*sentence|insert|best place/.test(String(q.stem).toLowerCase()))tags.add("reading-6");
   if(skill==="vocab"||/word .*closest in meaning|synonym|mean in the email/.test(String(q.stem).toLowerCase()))tags.add("vocab-6");
   return [...tags]
 }
 return []
}
function practiceMatches(id,q){
 if(q.target)return q.target===id;
 const part=Number(q.part),skill=q.skill,allowed=adaptiveSkill[id]||[];
 if(id==="listening-1")return part===1&&skill==="observation";
 if(id==="listening-2")return part===2&&skill==="response";
 if(id==="listening-3")return part===3&&["detail","inference"].includes(skill);
 if(id==="listening-4")return part===4&&["detail","inference","numbers"].includes(skill);
 if(id.startsWith("listening-"))return part<=4&&allowed.includes(skill);
 if(id.startsWith("grammar-"))return [5,6].includes(part)&&allowed.includes(skill)&&p5Tag(q,id);
 if(id.startsWith("reading-"))return part>=6&&part<=7&&(id==="reading-1"||id==="reading-2"&&["detail","numbers"].includes(skill)||id==="reading-3"&&["inference","purpose"].includes(skill)||id==="reading-4"&&skill==="inference"||id==="reading-5"&&skill==="vocab"||id==="reading-6"&&part===7&&skill==="connectors"||id==="reading-7"&&skill==="cross");
 if(id.startsWith("vocab-"))return [5,6,7].includes(part)&&allowed.includes(skill)&&vocabTag(q)===id;
 if(id==="strategy-1")return allowed.includes(skill);
 if(id==="strategy-2")return part<=4&&allowed.includes(skill);
 if(id==="strategy-3")return allowed.includes(skill);
 if(id==="strategy-4")return part===7&&allowed.includes(skill);
 if(id==="strategy-5")return part<=4&&allowed.includes(skill);
 if(id==="strategy-6")return allowed.includes(skill);
 return false
}
function pool(id){
 const A=g.HTAdaptive;if(!A||!competency[id])return [];
 const dedicated=A.items.filter(q=>q.target===id);
 const candidates=(dedicated.length?dedicated:A.items.filter(q=>practiceMatches(id,q))).sort((a,b)=>a.id.localeCompare(b.id)),out=[],groups=new Set();
 for(const q of candidates){if(groups.has(q.group))continue;groups.add(q.group);out.push(q)}
 return out
}
function select(id,count=5){return pool(id).slice(0,count).map(q=>q.id)}
function read(){try{const x=JSON.parse(localStorage.getItem(key)||"null");return x&&x.version===1&&Array.isArray(x.attempts)?x:{version:1,attempts:[]}}catch(e){return {version:1,attempts:[]}}}
function write(data){try{localStorage.setItem(key,JSON.stringify(data));return true}catch(e){return false}}
function unpack(item){return Array.isArray(item)?{questionId:item[0],skills:item[1],selected:item[2],correct:item[3],assisted:item[4],omitted:item[5],distractorTag:item[6],fresh:item[7]}:item}
function record(id,source,questions,answers,assisted=[],durationMs=null,attemptId=null,fresh=[],targetSkill=null){
 if(typeof id!=="string"||!["guided","exam","practice","simulation","diagnostic"].includes(source)||!Array.isArray(questions)||!Array.isArray(answers)||questions.length!==answers.length)return false;
 const db=read(),stamp=attemptId||source+"-"+Date.now()+"-"+Math.random().toString(36).slice(2,9);if(db.attempts.some(x=>x.id===stamp))return true;
 const items=questions.map((q,i)=>{const omitted=!Number.isInteger(answers[i]),skills=q.target&&source==="practice"?[q.target]:tagsFor(q,source);if(omitted)skills.push("strategy-6");if(source==="practice"&&competency[targetSkill]&&!skills.includes(targetSkill))skills.push(targetSkill);return [String(q.id||q.n||i+1),skills,omitted?null:answers[i],!omitted&&Number.isInteger(q.answer)&&answers[i]===q.answer,assisted.includes(i),omitted,q.distractorTags?.[answers[i]]||null,fresh.includes(i)]});
 db.attempts.push({id:stamp,source,at:new Date().toISOString(),durationMs:Number.isFinite(durationMs)&&durationMs>=0?Math.round(durationMs):null,items});
 db.attempts=db.attempts.slice(-80);return write(db)
}
function summary(questions,answers,source,assisted=[]){
 const rows=Object.fromEntries(Object.keys(competency).map(id=>[id,{id,total:0,correct:0,errors:0,unanswered:0,assisted:0,distractors:[],questions:[],assistedQuestions:[]}]));
 questions.forEach((q,i)=>{const chosen=answers[i],omitted=!Number.isInteger(chosen),tags=tagsFor(q,source);if(omitted)tags.push("strategy-6");for(const id of tags){const r=rows[id];if(!r)continue;const assist=assisted.includes(i);r.total++;if(omitted){r.unanswered++;r.questions.push({questionId:q.id||q.n,selected:null,correctAnswer:q.answer,assisted:assist,omitted:true,distractorTag:null})}else if(chosen===q.answer)r.correct++;else{r.errors++;r.questions.push({questionId:q.id||q.n,selected:chosen,correctAnswer:q.answer,assisted:assist,omitted:false,distractorTag:q.distractorTags?.[chosen]||null})}if(assist){r.assisted++;r.assistedQuestions.push(q.id||q.n)}}});
 return Object.values(rows).map(r=>({...r,ratio:r.total?r.correct/r.total:0,lesson:competency[r.id].lesson,href:competency[r.id].href})).sort((a,b)=>b.errors-a.errors||b.unanswered-a.unanswered||b.assisted-a.assisted||a.ratio-b.ratio)
}
function stats(id){
 const exams=[],practice=[];for(const a of read().attempts){const matched=a.items.map(unpack).filter(x=>x.skills.includes(id));if(!matched.length)continue;if(a.source==="practice")practice.push({total:matched.length,correct:matched.filter(x=>x.correct&&!x.assisted&&x.fresh).length,fresh:matched.filter(x=>x.fresh&&!x.assisted).length,assisted:matched.filter(x=>x.assisted).length});else exams.push({total:matched.length,errors:matched.filter(x=>!x.omitted&&!x.correct).length,unanswered:matched.filter(x=>x.omitted).length,assisted:matched.filter(x=>x.assisted).length})}
 const A=g.HTAdaptive,old=A&&(()=>{try{return JSON.parse(localStorage.getItem(A.key)||"null")}catch(e){return null}})();
 for(const a of old?.history||[]){const matched=a.ids.map((qid,i)=>({q:A.byId[qid],answer:a.answers[i],assisted:a.assisted[i]})).filter(x=>x.q&&!x.q.target&&practiceMatches(id,x.q));if(!matched.length)continue;practice.push({total:matched.length,correct:matched.filter(x=>x.answer===x.q.answer&&!x.assisted).length,fresh:0,assisted:matched.filter(x=>x.assisted).length});}
 return {exams,practice}
}
function stateFor(id){
 if(!competency[id])return "not-evaluated";
 if((profile?.read().selected||[]).includes(id))return "priority";
 const {exams,practice}=stats(id),passed=practice.filter(x=>x.fresh>=5&&x.correct/x.fresh>=.8&&!x.assisted).length;
 if(passed>=2&&!id.startsWith("strategy-"))return "mastered";
 const n=exams.reduce((t,x)=>t+x.total,0),errors=exams.reduce((t,x)=>t+x.errors,0),aids=exams.reduce((t,x)=>t+x.assisted,0),omitted=exams.reduce((t,x)=>t+x.unanswered,0);
 if(n>=3&&errors>=2&&errors/n>=.4)return "priority";
 if(errors||aids||omitted||practice.length)return "consolidate";
 return "not-evaluated"
}
function recordPractice(id,questions,answers,fresh,assisted=[],attemptId=null){
 const match=questions.map((q,i)=>({q,i})).filter(({q})=>practiceMatches(id,q));
 if(!match.length)return false;
 return record("adaptive-"+id,"practice",match.map(x=>x.q),match.map(x=>answers[x.i]),match.map((x,j)=>assisted.includes(x.i)?j:-1).filter(x=>x>=0),null,attemptId||"practice-"+id+"-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),match.map((x,j)=>fresh.includes(x.i)?j:-1).filter(x=>x>=0),id)
}
function audit(){
 return Object.values(competency).map(c=>{const qs=pool(c.id),clips=[],A=g.HTAdaptive;for(const skill of adaptiveSkill[c.id]||[]){for(const [video,time] of A?.topics[skill]?.clips||[]){const v=g.HTVideoLibrary?.videos.find(x=>x.id===video),clip=v?.clips.find(x=>x.t===time);if(v&&clip&&!clips.some(x=>x.id===video&&x.t===time))clips.push({id:video,t:time,label:clip.label,lang:v.lang})}}
 return {...c,exerciseCount:qs.length,lessonCount:1,testCount:qs.length>=5?(qs[0]?.target?Math.floor(qs.length/5):1):0,videoClips:clips,gameCount:0,coverage:qs.length>=5?"lesson-and-five-item-test":"lesson-only"}
 })
}
function appendReport(parent,questions,answers,source,assisted=[]){
 const report=summary(questions,answers,source,assisted),flagged=report.filter(x=>x.errors||x.assisted||x.unanswered),section=document.createElement("section"),title=document.createElement("h2"),intro=document.createElement("p");title.textContent="Analyse et révision personnalisées";intro.textContent="Les erreurs, réponses assistées et omissions sont séparées. Un résultat isolé indique une piste à confirmer, pas une difficulté durable; deux séries inédites réussies sans aide sont nécessaires pour confirmer une maîtrise.";section.append(title,intro);
 if(!flagged.length){const p=document.createElement("p");p.textContent="Aucune erreur, assistance ou omission observée dans cette activité. Les compétences non évaluées restent distinctes.";section.append(p)}
 for(const r of flagged.slice(0,6)){const c=competency[r.id],article=document.createElement("article"),h=document.createElement("h3"),p=document.createElement("p"),a=document.createElement("a");h.textContent=c.label;p.textContent=r.errors+" erreur(s) constatée(s) sur "+r.total+" question(s) · "+r.assisted+" assistée(s) · "+r.unanswered+" sans réponse. "+(r.errors===1?"Erreur unique à confirmer.":r.errors>1?"Plusieurs erreurs observées, à vérifier par la pratique.":"");a.textContent="Ouvrir la leçon et le mini-test ciblés →";a.href=c.href;article.append(h,p,a);section.append(article)}
 const details=document.createElement("details"),summaryNode=document.createElement("summary");summaryNode.textContent="Voir les 35 compétences, y compris celles non évaluées";details.append(summaryNode);for(const r of report){const c=competency[r.id],p=document.createElement("p");p.textContent=c.label+" — "+(r.total?r.correct+"/"+r.total+" correctes, "+r.errors+" erreurs, "+r.assisted+" assistée(s), "+r.unanswered+" sans réponse":"pas encore évaluée");details.append(p)}section.append(details);const journal=document.createElement("a");journal.textContent="Ouvrir mon carnet d’erreurs et mon calendrier de révision";journal.href="adaptive-revision.html?view=journal";section.append(journal);parent.append(section);return report
}
g.HTRemediation={key,competencies:competency,lessons,tagsFor,pool,select,summary,record,stateFor,stats,audit,recordPractice,appendReport,read};
})(typeof window==="undefined"?globalThis:window);
