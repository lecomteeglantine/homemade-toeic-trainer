/* V51 additions: keep V50 sessions on the exact original bank. */
(function(g){"use strict";
const base=g.GuidedTOEICBank;
const replacements={
72:["What do passengers NOT need to do?","Check the new gate number.","Speak to staff if they need help.","Request a replacement boarding pass.","Follow the updated boarding announcement.","Écoute la consigne portant sur les documents de voyage.","Le changement de porte doit être pris en compte.","Cette consigne vaut pour les personnes ayant besoin d’assistance.","La carte d’embarquement actuelle reste valable.","L’annonce actualisée doit être suivie."],
178:["What is stated about registration?","It is only possible on the morning of the course.","It costs £15 per course.","It is restricted to employees.","Its cost is already included in the course fees.","Repère la formulation qui précise ce que couvre le tarif.","Aucune restriction d’horaire de ce type.","£15 correspond à une réduction.","Aucune restriction de statut indiquée.","Prices include registration : inscription comprise."],
179:["Which pair of courses could NOT be attended in full on the same day?","Excel and Business Writing.","Negotiation and Project Planning.","Negotiation and Business Writing.","Excel and Negotiation.","Compare les heures de début et de fin de chaque paire, pas seulement la date.","Excel finit avant Writing.","Negotiation finit avant Project Planning.","Negotiation finit avant Writing.","Les créneaux commencent tous deux à 9 h."],
180:["What should HR still check before confirming Helen's request?","Whether the courses take place on 15 June.","Whether registration is included in the prices.","Whether places remain available on both courses.","Whether Helen is free in the morning.","Distingue les informations déjà fournies par les documents de celles qui restent à vérifier.","La date est donnée.","Le programme indique que l’inscription est comprise.","La demande ne confirme pas la disponibilité effective de places.","Helen est disponible toute la journée."],
182:["Which expense depends on the number of guests rather than the number of rooms?","Accommodation.","Breakfast.","Cancellation fees.","Room reservation.","Compare les unités de facturation per room et per person.","Le tarif est annoncé par chambre.","Le petit-déjeuner est facturé par personne.","Le délai détermine les conditions d’annulation.","La réservation concerne une chambre."],
183:["Which cancellation would satisfy the hotel's stated free-cancellation condition?","One made 24 hours before arrival.","One made 72 hours before arrival.","One made after check-in.","One made on the morning of arrival.","Interprète le délai limite avant l’arrivée, sans le confondre avec la durée du séjour.","Moins de 48 heures.","72 heures respectent le délai de 48 heures.","Après l’arrivée, le délai est dépassé.","Le matin même est trop tard."],
184:["What is stated about Andrew's colleague?","She will arrive after Andrew's check-in date.","She will stay for one extra night after Andrew leaves.","She will arrive on 8 November.","She has already cancelled her stay.","Compare les dates mentionnées par le client avec la confirmation initiale.","Andrew arrive le 8 et sa collègue le rejoint le 9.","Aucun séjour prolongé au-delà du 11.","Elle arrive le 9.","Aucune annulation annoncée."],
185:["Which part of the booking remains uncertain?","The original nightly rate.","The dates of the stay.","The price of an individual breakfast.","The effect of sharing on the accommodation charge.","Cherche l’élément auquel seul l’hôtel peut répondre.","£95 par chambre et par nuit est indiqué.","Dates confirmées.","£12 par personne est indiqué.","Andrew demande précisément cette confirmation."],
186:["What does the customer ask the supplier to establish?","Whether office furniture can be returned.","Whether the lamp can be repaired.","Whether the requested goods can be supplied within the required deadline and budget.","Whether a cabinet can be substituted for a desk.","Relie les contraintes du courriel aux informations attendues du fournisseur.","Aucune question de retour.","La lampe n’est pas signalée en panne.","Le message précise quantité, délai et budget.","Aucune substitution demandée."],
190:["What step is still necessary to secure Monday delivery?","Select express delivery and confirm the order.","Wait for the standard delivery on Wednesday.","Request a replacement for the out-of-stock items.","Reduce the order below the free-delivery threshold.","Distingue une proposition du fournisseur d'une commande effectivement confirmée.","Le fournisseur a proposé une option, mais la commande doit être confirmée.","Mercredi ne correspond pas au délai.","Tout est en stock.","La gratuité ne résout pas le problème de délai."],
193:["What additional expense does the manager authorise?","An upgrade to first-class rail travel.","A higher nightly hotel rate.","Breakfast within a daily limit.","A taxi from the station.","Repère l’information ajoutée par le courriel, qui ne figure pas dans la politique initiale.","La classe standard reste exigée.","Le plafond hôtelier reste inchangé.","Le courriel fixe un plafond de £10 par matinée.","Le taxi n’est pas mentionné."],
196:["What does Sophie's booking record establish?","Payment has already been completed.","She has asked to cancel.","The tickets were transferred to another person.","She has booked only standard tickets.","Identifie ce que le document de réservation confirme réellement.","Paid indique que la somme a été réglée.","L'annulation est annoncée par l’organisateur.","Aucun transfert indiqué.","Deux billets premium figurent aussi dans la réservation."]
};
const improvedHints={
 8:"Identifie le type de réponse attendu, puis vérifie qu'elle explique la situation actuelle.",
 13:"Écoute la construction interrogative et détermine si elle introduit une proposition ou demande une cause.",
 36:"Quelle expression indique que les places ne peuvent plus être réservées ?",
 39:"Repère les changements intervenus depuis la dernière facture et relie-les au montant.",
 51:"Note les deux exigences avant de consulter les différentes lignes du tableau.",
 62:"Interprète l’état des stocks, puis identifie l’objectif de l’échange.",
 71:"Compare la situation initialement annoncée et les consignes actualisées.",
 74:"Identifie le problème signalé avant d'écouter les solutions.",
 78:"Détermine si l’expérience antérieure modifie la règle commune.",
 82:"Distingue les prestations comprises dans le prix et celles qui seraient supplémentaires.",
 93:"Distingue les critères souhaitables des critères obligatoires.",
 107:"Analyse la structure après le blanc, puis le lien logique entre les deux informations.",
 115:"Relie les conditions énoncées à la validité de la garantie.",
 136:"Repère si les deux solutions s’additionnent ou s’excluent.",
 173:"Lis la réserve qui s'applique aux non-membres et détermine sa conséquence."
};
const revised=base.questions.map(q=>{let r=replacements[q.n];if(!r)return {...q,hint:improvedHints[q.n]||q.hint};return {...q,stem:r[0],opts:r.slice(1,5),hint:r[5],feedback:r.slice(6,10)}});
const groups=base.groups.map(x=>x.ids.includes("GUIDED-072")?{...x,support:x.support+" Your existing boarding passes remain valid."}:{...x});
// Each question is assessed against ONE primary competency; this is a pedagogical classification.
const topics={
 observation:{label:"Observation et description",advice:"Repère les personnes, les objets, les positions et les actions, puis élimine les phrases qui ajoutent un détail absent.",video:["part1"]},
 response:{label:"Intention et réponse appropriée",advice:"Identifie la fonction de la question (demande, offre, suggestion, information) avant de choisir une réponse.",video:["part2","modal-request","questions"]},
 inference:{label:"Déduction et anticipation",advice:"Identifie la situation, les intentions, les contraintes et la prochaine action plausible. Justifie-la par un indice précis.",video:["part3","part4","part7"]},
 detail:{label:"Informations explicites et chronologie",advice:"Repère les noms, lieux, dates, horaires, changements et négations ; distingue l’information annoncée de celle remplacée.",video:["part4","part7"]},
 cross:{label:"Croisement de documents",advice:"Associe la bonne personne, la bonne ligne du tableau et la contrainte du message ; vérifie les deux sources.",video:["part7"]},
 conditions:{label:"Conditions et exceptions",advice:"Repère les marqueurs de condition, restriction et obligation : provided that, unless, only, subject to.",video:["part7","conditionals"]},
 forms:{label:"Nature des mots et syntaxe",advice:"Identifie la fonction du blanc, puis l'accord et la forme grammaticale attendue.",video:["wordforms","adj-adv","part5"]},
 tense:{label:"Temps, modaux et voix passive",advice:"Repère le repère temporel, la chronologie, le sujet logique et le type de condition.",video:["present-perfect","past-perfect","passive","conditionals"]},
 vocab:{label:"Vocabulaire et collocations",advice:"Apprends les expressions en contexte (take into account, out of stock, eligible for) et leurs paraphrases.",video:["collocations","synonyms","vocab","phrasal"]},
 connectors:{label:"Connecteurs et cohérence",advice:"Identifie cause, conséquence, contraste et progression du texte ; relis aussi les phrases voisines.",video:["connectors","part6"]},
 numbers:{label:"Chiffres, tarifs et horaires",advice:"Repère l’unité et la quantité demandées, distingue les tarifs et les éventuelles réductions.",video:["part4","part7"]}
};
const clips={
 observation:[["SaV2m8jtaRI",30],["SaV2m8jtaRI",210]],
 response:[["p2SpFuqbZdM",240],["p2SpFuqbZdM",627],["p2SpFuqbZdM",150]],
 inference:[["lSl70xOol1c",263],["lSl70xOol1c",343],["lSl70xOol1c",562]],
 detail:[["lSl70xOol1c",444],["VApwME1ZD9c",225]],
 cross:[["HVD7h5VNT5A",251],["lFE3cAvGz94",8],["lSl70xOol1c",695]],
 conditions:[["kpt2DhHF8Ec",1046],["lFE3cAvGz94",296]],
 forms:[["kpt2DhHF8Ec",544],["ZAX_S_aswpo",573]],
 tense:[["kpt2DhHF8Ec",474],["_Ayml4kvIUw",289]],
 vocab:[["HVD7h5VNT5A",177],["HVD7h5VNT5A",96]],
 connectors:[["kpt2DhHF8Ec",1231],["e9g0g1ae5JI",2316]],
 numbers:[["C83SqqjNLdw",663],["C83SqqjNLdw",327]]
};
for(const [k,v] of Object.entries(clips))topics[k].clips=v;
const tagged={
 response:[7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],
 inference:[33,34,35,37,40,41,43,45,47,49,50,55,57,58,59,60,61,62,64,65,67,69,70,74,76,83,84,89,92,98,99,148,158,162,163,164,168,170,180,186,190,196,200],
 cross:[51,66,86,87,88,176,179,185,187,189,192,198],
 conditions:[46,72,73,78,79,81,82,90,93,96,97,152,155,160,165,166,167,173,174,178,182,183,193,195,197],
 forms:[102,105,110,111,113,118,120,122,124,125,138,139,142,143],
 tense:[103,106,109,117,121,127],
 vocab:[101,104,108,112,114,116,119,126,128,129,131,135,146],
 connectors:[107,115,123,130,132,133,134,136,137,140,141,144,145],
 numbers:[63,95,154,177,181,188,191,194,199]
};
const map=new Map();for(const [k,ns] of Object.entries(tagged))for(const n of ns){if(map.has(n))throw Error("Duplicate skill "+n);map.set(n,k)}
function topic(n,version){if(version===1&&[178,179,182,183,184,186,190,193,196].includes(n))return "numbers";if(version===1&&n===72)return "detail";return n<=6?"observation":map.get(n)||"detail"}
function report(questions,answers,version){const result={};for(let i=0;i<answers.length;i++){let q=questions[i],k=topic(q.n,version),r=result[k]||(result[k]={key:k,total:0,correct:0,errors:[],parts:{}});r.total++;if(q.answer===answers[i])r.correct++;else{r.errors.push(q.n);r.parts[q.part]=(r.parts[q.part]||0)+1}}return Object.values(result).map(x=>({...x,ratio:x.correct/x.total,...topics[x.key]})).sort((a,b)=>a.ratio-b.ratio||b.errors.length-a.errors.length)}
function select(bankVersion){return bankVersion===2?{questions:revised,groups}:base}
g.GuidedSkills={select,topic,topics,report,replacements:Object.keys(replacements).map(Number),improvedHints:Object.keys(improvedHints).map(Number)};
})(typeof window==="undefined"?globalThis:window);
