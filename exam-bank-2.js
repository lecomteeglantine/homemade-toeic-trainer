/* V61 — independent original mock, form 2. Fictional people and organisations. */
(function(g){'use strict';
const questions=[],groups=[],counts=[6,25,39,30,30,16,54];
const keys=counts.map((n,p)=>{const a=Array.from({length:n},(_,i)=>i%(p===1?3:4));let seed=60187+p*7937;for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a});
function pack(part,title,support,rows,image='',visual=''){
 const group={id:'XG'+(groups.length+1),part,title,support,visual,image,audio:'',voice:part===1?'en-US':'',ids:[]};groups.push(group);
 for(const line of rows.trim().split('\n')){
  const [skill,stem,...rest]=line.trim().split('|'),why=rest.pop(),opts=rest;
  if(opts.length!==(part===2?3:4)||!why||new Set(opts).size!==opts.length)throw Error('Invalid row: '+stem);
  const k=questions.filter(q=>q.part===part).length,answer=keys[part-1][k],n=questions.length+1,correct=opts.shift();opts.splice(answer,0,correct);
  const feedback=opts.map((o,i)=>i===answer?why:'« '+o+' » ne répond pas à la consigne ici. '+why);
  const q={id:'EXAM2-'+String(n).padStart(3,'0'),n,part,group:group.id,skill,stem,opts,answer,feedback};questions.push(q);group.ids.push(q.id);
 }
}
const photo=(title,path,row)=>pack(1,title,'','observation|Which statement best describes the photograph?|'+row,'images/guided/'+path);
photo('Office desk','photo-1.jpg','A desk phone is next to the computer.|A phone is being installed on the ceiling.|The desk has been cleared of equipment.|The computer is being carried away.|Le téléphone et l’ordinateur sont posés sur le bureau ; aucun déplacement ni installation n’est visible.');
photo('Distribution warehouse','photo-2.jpg','Cardboard boxes are stacked in the storage area.|The packages are floating in water.|A customer is trying on a jacket.|The shelving is being dismantled.|On voit plusieurs cartons empilés dans un entrepôt ; ils ne sont pas manipulés.');
photo('Meeting room','photo-3.jpg','A sheet of paper is being held by a participant.|The participants are moving a sofa.|A man is washing the table.|The room is empty.|Le participant tient une feuille ; le passif progressif décrit une action visible.');
photo('Terminal','photo-4.jpg','Some wheeled suitcases are being pulled through a hall.|A suitcase is being lifted onto a shelf.|Passengers are sitting in a row of chairs.|The hall is filled with bicycles.|Les voyageurs tirent leurs valises dans un hall ; ils ne sont ni assis ni en train de les soulever.');
photo('Reception','photo-5.jpg','The reception counter separates two people.|A visitor is lying on a bed.|Several lamps are being packed into boxes.|The counter is being painted.|Deux personnes sont de part et d’autre du comptoir ; aucune peinture ni manutention.');
photo('Workshop','photo-6.jpg','Several tools can be seen behind the worker.|A worker is hanging curtains.|The workbench is being loaded onto a truck.|All the tools are on the floor.|Les outils sont visibles sur le mur derrière le travailleur, pas au sol.');
for(const row of `
Who is covering the reception desk this afternoon?|Nora from the accounts team.|The desk is made of oak.|At the other entrance.|Who demande une personne ; Nora assure le remplacement.
Could you send me the revised floor plan?|I'll attach it to my next email.|The floor was polished yesterday.|We plan to leave by six.|La réponse accepte l’envoi du document.
What time does the last shuttle leave?|At a quarter past eight.|It seats twelve passengers.|From the north entrance.|What time demande l’heure, pas capacité ni lieu.
Have the replacement cables arrived yet?|They're due tomorrow morning.|The original ones were faulty.|We replaced the chairs last year.|Due tomorrow répond indirectement : pas encore arrivés.
Why is the training room locked?|There's an assessment going on.|The keys are on the table.|It holds twenty people.|L’évaluation explique pourquoi la salle est fermée.
Would you mind taking notes during the call?|Of course, I'll bring my notebook.|The notes cost nothing.|It rang twice.|Of course accepte poliment la demande.
Which printer needs servicing?|The one next to the stairs.|The service was excellent.|It takes three minutes.|The one désigne précisément l’appareil.
How many visitors are we expecting?|About forty, including the speakers.|At the reception desk.|They visited last spring.|How many demande un nombre de personnes.
I'm afraid we're running low on envelopes.|I'll order another box.|The race starts at ten.|They are on the upper floor.|Running low signifie bientôt à court ; commander résout le problème.
Where can I pick up my access card?|At the security office.|It's valid for a year.|I'll be driving there.|Where demande le lieu de retrait.
Is the afternoon session compulsory?|Only for new members of staff.|It begins at two thirty.|The instructor works remotely.|La réponse précise pour qui la présence est obligatoire.
When did the supplier confirm the order?|Just before lunch today.|We ordered six printers.|The supplier is nearby.|When did demande quand la confirmation a eu lieu.
How long will the inspection take?|No more than half an hour.|On the second floor.|The inspector has a badge.|How long demande la durée.
Should we book the room for Friday instead?|Let's check everyone's availability first.|The book is in the cupboard.|The room has two windows.|La réponse propose une étape avant de décider.
Who's responsible for checking the figures?|Our financial analyst.|The figure is in the appendix.|They'll be ready at noon.|Who's responsible demande le responsable.
Did you manage to reach the venue?|Yes, the directions were very clear.|The manager is away today.|The venue seats eighty people.|Yes confirme l’arrivée au lieu demandé.
Would you prefer a digital or a printed receipt?|A digital copy, please.|The printer is out of ink.|The total is forty dollars.|La réponse choisit une des deux options.
What should I do with these outdated brochures?|Put them in the recycling bin.|They were printed last week.|The brochure is blue.|La réponse donne une consigne concernant les brochures.
How much does the annual membership cost?|Eighty euros, including the registration fee.|It starts in January.|There are eighty members.|How much demande un prix, pas un nombre de personnes.
The client has asked for a later appointment.|I'll move it to the afternoon.|The clock is slow.|The client works in Bristol.|La réponse propose de déplacer le rendez-vous.
Isn't the lift being inspected today?|That was moved to next Tuesday.|It's on the fourth floor.|Lift the box carefully.|La réponse corrige la date supposée.
Where did you save the photographs?|In the shared project folder.|I took them on Monday.|The camera was expensive.|Where did you save demande l’emplacement numérique.
Could we have another copy of the agenda?|I'll print one right away.|The copy shop is closed on Sundays.|We agreed yesterday.|La réponse accepte de fournir un exemplaire.
How soon can the engineer arrive?|Within the next hour.|She came last week.|The engineer has a new uniform.|How soon demande le délai avant l’arrivée.
Why don't we hold the briefing online?|Good idea; several colleagues are travelling.|The line is under the document.|The briefing lasted twenty minutes.|La réponse accepte la suggestion et en explique l’intérêt.
`.trim().split('\n')){
 const [stem,a,b,c,why]=row.split('|');pack(2,'Question–Response',stem,'response|'+[stem,a,b,c,why].join('|'));
}
const talk=(part,title,support,rows,visual='')=>pack(part,title,support,rows,'',visual);
talk(3,'Technical training',`Woman: The software training was moved from Tuesday to Thursday because our instructor is ill.
Man: I have a client call on Thursday morning. Is there another session?
Woman: Yes, the afternoon group begins at two. I can transfer your registration.
Man: Thanks. Please send me the updated joining instructions.`,`
detail|Why was the training rescheduled?|The instructor is ill.|The computers were stolen.|The venue is being decorated.|The registration fee increased.|La formatrice indique que l’instructeur est malade.
inference|Why does the man ask about another session?|He has a scheduling conflict.|He has already completed the course.|He dislikes the software.|He wants to train the instructor.|Son appel client est prévu jeudi matin.
detail|What will the woman probably do next?|Transfer his registration.|Cancel all the sessions.|Contact his client.|Send a refund.|Elle propose de transférer son inscription.
`);
talk(3,'A delayed order',`Man: This is Martin at Dales Supplies. Your order of twenty desk lamps is ready except for three white ones.
Woman: Could you send the seventeen available lamps now? The offices open tomorrow.
Man: Certainly. The remaining lamps should arrive on Friday.
Woman: Please use the loading entrance rather than the main reception.`,`
numbers|How many lamps can be sent immediately?|Seventeen.|Three.|Twenty.|Thirty.|Vingt commandées moins trois manquantes : dix-sept.
inference|Why does the woman need the available lamps soon?|New offices are opening.|She is returning them.|The shop closes permanently.|The lamps have the wrong colour.|Elle précise que les bureaux ouvrent demain.
detail|Where should the shipment be delivered?|The loading entrance.|The main reception.|The shop counter.|The car park exit.|Elle demande l’entrée de livraison, pas l’accueil.
`);
talk(3,'A hotel reservation',`Woman: I reserved a meeting room for Wednesday, with coffee for twelve people.
Man: I see that booking, but the projector is not included in your package.
Woman: In that case, could we rent one? We have a presentation after lunch.
Man: Yes. I'll add the equipment to your confirmation.`,`
detail|What has the woman already reserved?|A meeting room.|A projector.|A hotel bedroom.|A dinner table.|Elle a réservé une salle pour mercredi.
detail|What service does she request in addition?|Projector rental.|Breakfast service.|Airport transport.|Document printing.|Elle demande de louer un vidéoprojecteur.
inference|What is the man likely to send?|An amended confirmation.|A new menu.|A travel ticket.|A cancellation notice.|Il ajoute le matériel à la confirmation.
`);
talk(3,'Lost access card',`Man: I left my access card on the bus this morning.
Woman: You'll need to report it to security before I can issue a temporary one.
Man: Can I still get to my desk?
Woman: Yes, a colleague can accompany you upstairs while security disables the old card.`,`
detail|What problem does the man have?|He lost an access card.|His bus was cancelled.|His office is being moved.|He forgot his laptop password.|Il a laissé sa carte dans le bus.
conditions|What must he do before receiving a temporary card?|Report the loss to security.|Pay for a new bus ticket.|Visit the finance department.|Wait outside until tomorrow.|Condition : signalement au service de sécurité.
detail|How can he reach his desk meanwhile?|With a colleague.|By using the old card.|Through the loading bay alone.|By taking the bus again.|Une collègue peut l’accompagner à l’étage.
`);
talk(3,'Purchase approval',`Woman: The replacement monitor will cost 260 dollars. Our department can approve purchases up to 200 without permission.
Man: Then I'll send the request to the budget manager.
Woman: Please include the supplier's written quotation.
Man: I've already downloaded it, so the request should go out this morning.`,`
numbers|What is the approval limit without extra permission?|200 dollars.|260 dollars.|60 dollars.|460 dollars.|Le plafond annoncé est de 200 dollars.
conditions|Why is budget approval necessary?|The purchase exceeds the limit.|The supplier has not given a quotation.|The monitor is already paid for.|The department is closing.|260 dépasse le plafond de 200.
detail|What document should accompany the request?|A supplier quotation.|A delivery receipt.|An employee contract.|An annual report.|Elle demande un devis écrit.
`);
talk(3,'Catering change',`Man: We have twenty-five guests registered for the seminar lunch.
Woman: Two more people registered this morning, and one needs a meal without dairy.
Man: I'll update the order. The caterer needs final numbers by four.
Woman: Great; I'll email the dietary details straight away.`,`
numbers|How many guests are now registered?|Twenty-seven.|Twenty-five.|Twenty-six.|Twenty-eight.|25 + 2 = 27.
detail|What special requirement is mentioned?|A dairy-free meal.|A vegetarian dessert for everyone.|An earlier breakfast.|A larger dining room.|Une personne demande un repas sans produits laitiers.
detail|What will the woman send?|Dietary information.|The caterer's invoice.|A revised seminar venue.|A list of speakers.|Elle envoie les précisions alimentaires.
`);
talk(3,'Equipment collection',`Woman: The survey equipment is ready at the depot. Are you collecting it today?
Man: I planned to, but our van is being serviced. Can I collect it before nine tomorrow?
Woman: The depot opens at eight. Bring the dispatch reference and your identification.
Man: Perfect. I'll arrive when it opens.`,`
detail|Why can the man not collect the equipment today?|His van is being serviced.|The depot is closed.|The equipment is damaged.|His identification has expired.|Le véhicule est en maintenance.
numbers|When does he intend to arrive?|At eight tomorrow.|At nine today.|At midday tomorrow.|At closing time today.|Il arrivera à l’ouverture, huit heures.
conditions|What must he bring?|Identification and a reference.|A repair invoice and keys.|A replacement van.|A survey report.|Le dépôt demande la pièce d’identité et la référence.
`);
talk(3,'Publishing review',`Man: I've finished editing the guide, but the figures on page twelve still need checking.
Woman: I'll ask the research team to verify them. The printer needs the final file on Monday.
Man: Could you also check whether the glossary is complete?
Woman: Yes, I'll compare it with the list of technical terms.`,`
detail|What remains to be verified on page twelve?|The figures.|The photographs.|The page number.|The printer's details.|Les chiffres de la page douze doivent être contrôlés.
detail|When is the final file due?|Monday.|Tuesday.|Friday.|Today at noon.|L’imprimeur attend le fichier lundi.
inference|Why will the woman consult a list of terms?|To check glossary completeness.|To prepare a catering menu.|To find contact numbers.|To select a new printer.|La liste sert à vérifier que le glossaire contient les termes.
`);
talk(3,'Station information',`Woman: Excuse me, I need to be in Ashton before eleven.
Man: The ten o'clock direct train is cancelled. The nine thirty service is running, but you need to change at Melton.
Woman: How much time do I have to change?
Man: Twelve minutes; both trains use platform six.`,`
detail|What happened to the direct train?|It was cancelled.|It was moved to platform six.|It was sold out.|It was extended to Melton.|Le train direct est annulé.
detail|Where must the woman change trains?|Melton.|Ashton.|The airport.|At the ticket office.|Correspondance à Melton.
numbers|How much time is allowed for the connection?|Twelve minutes.|Thirty minutes.|Six minutes.|One hour.|Le personnel annonce douze minutes.
`);
talk(3,'Invoice correction',`Man: The invoice lists delivery twice, once under shipping and once under handling.
Woman: You're right; the handling fee was added by mistake. I'll remove it.
Man: Can we wait for the corrected invoice before paying?
Woman: Certainly. The payment deadline will also be extended by a week.`,`
detail|What error is on the invoice?|A charge was added by mistake.|The address is incorrect.|The date is missing.|The quantity is too low.|Les frais de manutention ont été ajoutés par erreur.
detail|What will the woman remove?|The handling fee.|The product charge.|The shipping address.|The customer account.|Elle indique précisément handling fee.
inference|What happens to the payment deadline?|It is postponed.|It is brought forward.|It remains unchanged.|Payment is cancelled entirely.|Elle prolonge l’échéance d’une semaine.
`);
talk(3,'Workshop timetable',`Woman: Which room is the safety workshop in? My invitation says Studio B.
Man: That was the original location. Check the revised timetable: the afternoon workshops moved to Studio D.
Woman: I'm attending the equipment session at three.
Man: Then you'll be in Studio D, on the ground floor.`,`
detail|What did the invitation originally show?|Studio B.|Studio D.|The ground floor reception.|The equipment store.|L’invitation initiale indique Studio B.
cross|Where should the woman go for the equipment session?|Studio D.|Studio B.|Studio A.|The main entrance.|Le tableau actualisé situe toutes les sessions d’après-midi en D.
inference|Why is the timetable useful?|It reflects a room change.|It lists staff salaries.|It gives a refund procedure.|It shows bus routes.|Le planning actualisé corrige l’ancien lieu.
`,'REVISED TIMETABLE\n09:00 Safety induction — Studio B\n13:00 Site procedures — Studio D\n15:00 Equipment — Studio D');
talk(3,'Staff rota',`Man: I can cover the reception desk until midday, but I need to leave for an appointment.
Woman: The rota says Maya starts at one. I'll ask the supervisor to cover the hour in between.
Man: That would be helpful. I'll leave a note about outstanding calls.
Woman: Please put it next to the telephone.`,`
numbers|How long is additional cover needed?|One hour.|Two hours.|Half a day.|The whole afternoon.|Entre midi et treize heures : une heure.
detail|Who will the woman ask to cover the gap?|The supervisor.|Maya.|The caller.|A client.|Elle demande au responsable de couvrir l’intervalle.
detail|Where should the note be left?|Next to the telephone.|Inside a locker.|On the supervisor's door.|At the appointment desk.|Consigne explicite : next to the telephone.
`,'RECEPTION ROTA\n09:00–12:00 Daniel\n13:00–17:00 Maya');
talk(3,'Conference printing',`Woman: The programmes need to be printed before the conference. Our original order was for sixty copies.
Man: The registration list now shows seventy-two people. Shall I order eighty copies?
Woman: Yes, that will leave a few spares. Use recycled paper, please.
Man: I'll ask the printer for a revised quotation.`,`
numbers|How many copies will the man request?|Eighty.|Sixty.|Seventy-two.|Twelve.|Le nouvel ordre proposé et accepté est de 80.
detail|What kind of paper is requested?|Recycled paper.|Glossy card.|Photographic paper.|Coloured envelopes.|Recycled paper est explicitement demandé.
inference|Why does the woman approve extra copies?|To have some spares.|To reduce the number of attendees.|To cancel the print order.|To change the conference date.|Elle veut disposer d’exemplaires de réserve.
`);
talk(4,'Building notice',`Good morning. The east entrance will be closed on Friday while the automatic doors are replaced. Please enter the building through the courtyard entrance. Reception will remain open at its usual hours. Deliveries scheduled for Friday should use the service entrance as normal. We expect the east entrance to reopen on Monday.`,`
detail|Why will the east entrance close?|The doors are being replaced.|The reception desk is moving.|A conference is taking place.|The courtyard is being cleaned.|Les portes automatiques seront remplacées.
detail|Where should staff enter on Friday?|Through the courtyard entrance.|Through the east entrance.|Through a window.|Through the delivery office.|L’annonce indique l’entrée de la cour.
detail|When is the east entrance expected to reopen?|Monday.|Friday morning.|Saturday evening.|Thursday.|Réouverture prévue lundi.
`);
talk(4,'Museum announcement',`Welcome to the Coastal Design Museum. Today's guided tour of the furniture exhibition begins at eleven thirty in the entrance hall. There is no extra charge for the tour, but places are limited to fifteen. Please reserve a place at the ticket counter before eleven fifteen. The café and shop are open throughout the day.`,`
detail|What is the announcement mainly about?|A guided exhibition tour.|A café menu change.|A furniture auction.|A staff recruitment drive.|L’annonce présente une visite guidée.
numbers|How many people can join the tour?|Fifteen.|Eleven.|Thirty.|Twenty-five.|Les places sont limitées à quinze.
conditions|What must visitors do before eleven fifteen?|Reserve a place.|Buy furniture.|Leave the museum.|Order lunch.|Ils doivent réserver au guichet avant 11 h 15.
`);
talk(4,'Appointment message',`Hello, this is Greenbank Dental Centre calling about your appointment next Wednesday. We have had to change the time from half past nine to eleven because the dentist has a training session. Please call us by Monday if the new time is inconvenient. There is no need to complete the registration form again.`,`
detail|Why is the appointment time changing?|The dentist has training.|The patient changed address.|The centre is closing.|A form is missing.|Le dentiste suit une formation.
numbers|What is the new appointment time?|Eleven o'clock.|Half past nine.|Half past eleven.|Nine o'clock.|Nouvel horaire : onze heures.
conditions|When should the listener call if unable to attend?|By Monday.|On Wednesday evening.|After the appointment.|Next Friday.|Le centre demande un appel au plus tard lundi.
`);
talk(4,'Customer service recording',`Thank you for calling Ember Electronics. For technical questions, press one. To check the status of an online order, press two. For items bought in a shop, please contact the shop directly. Our telephone team is available from eight until six on weekdays. You can also find product manuals on our website.`,`
detail|What should someone do to track an online order?|Press two.|Press one.|Visit a shop immediately.|Call after six.|L’option deux concerne le suivi d’une commande en ligne.
conditions|Who should customers contact about items bought in store?|The shop directly.|The website designer.|The delivery company.|The repair team only.|Les achats en magasin sont traités directement par le magasin.
detail|What is available on the website?|Product manuals.|Shop keys.|Staff contracts.|Delivery vehicles.|Le site propose des manuels de produits.
`);
talk(4,'Project briefing',`Before we start the installation, a reminder to everyone: the new inventory system will be unavailable between six and eight this evening. Please finish entering today's deliveries by five forty-five. The maintenance team will test the system before reopening it. If you have an urgent request during the interruption, record it on the paper form at reception.`,`
detail|What is the purpose of the briefing?|To announce a temporary system interruption.|To advertise a new product.|To cancel all deliveries.|To recruit a maintenance team.|Il annonce une interruption temporaire du système.
numbers|By what time should today's deliveries be entered?|Five forty-five.|Six thirty.|Eight o'clock.|Nine o'clock.|Saisie avant 17 h 45.
detail|What should staff do with urgent requests during the interruption?|Use a paper form.|Enter them in the unavailable system.|Ignore them until next week.|Call the customer directly.|Formulaire papier disponible à l’accueil.
`);
talk(4,'Weather and transport update',`This is a travel update for passengers heading to the Lakeside trade fair. Due to heavy rain, the shuttle buses will depart from the covered stop beside the railway station rather than the open car park. Services are running every twenty minutes as planned. Show your fair admission ticket to the driver; the shuttle is included in the ticket price.`,`
detail|Why is the shuttle departure point changing?|Heavy rain.|A railway strike.|A road accident.|A ticket price increase.|La pluie motive le déplacement de l’arrêt.
detail|Where is the new departure point?|The covered stop beside the station.|The open car park.|The fair's restaurant.|The main railway platform.|Le nouvel arrêt couvert se trouve près de la gare.
conditions|What must passengers show the driver?|Their fair admission ticket.|A hotel invoice.|A driving licence.|A separate shuttle receipt.|Le transport est inclus avec présentation du billet du salon.
`);
talk(4,'Staff development',`I'd like to remind staff that the professional development grants are open for applications. Each department can nominate up to three employees. A short statement explaining how the course relates to your work must accompany the application. Send both documents to the learning team by the last working day of March. Decisions will be announced in April.`,`
numbers|How many employees may each department nominate?|Up to three.|Exactly four.|Up to ten.|Only one.|Up to three indique un maximum de trois.
conditions|What must accompany the application?|A statement linking the course to work.|A passport photograph.|A hotel receipt.|A completed annual appraisal.|La candidature doit être accompagnée d’une justification professionnelle.
detail|When will decisions be announced?|In April.|Immediately on submission.|In February.|At the end of May.|L’annonce des décisions est prévue en avril.
`);
talk(4,'Product demonstration',`Welcome to today's demonstration of the Northline portable scanner. The basic model stores scans internally, while the Plus model can send them directly to a network folder. Both models run on rechargeable batteries and include a carrying case. Customers who place an order before the end of the demonstration receive a spare battery at no additional cost.`,`
detail|What feature distinguishes the Plus model?|It sends scans to a network folder.|It includes a carrying case.|It uses rechargeable batteries.|It scans paper only.|L’envoi direct vers un dossier réseau distingue le Plus.
detail|What is included with both models?|A carrying case.|A network subscription.|A spare battery in every order.|A desktop printer.|Les deux comprennent une housse de transport.
conditions|How can customers obtain a free spare battery?|Order before the demonstration ends.|Return an old scanner.|Buy the most expensive case.|Register next month.|L’offre est conditionnée à une commande avant la fin.
`);
talk(4,'Library update',`The Research Centre library has extended evening opening during the examination period. From Monday to Thursday, the study area will close at nine instead of seven. On Friday, closing remains at six. Please note that the help desk still closes at five each day. The self-service machines remain available until the study area closes.`,`
cross|At what time can a student use a self-service machine on Wednesday until?|Nine in the evening.|Five in the afternoon.|Six in the evening.|Seven in the evening.|Les machines suivent la fermeture de l’espace d’étude, neuf heures le mercredi.
detail|Which service keeps its usual daily closing time?|The help desk.|The study area on Wednesday.|All evening study spaces.|The self-service machines on Monday.|Le guichet ferme toujours à cinq heures.
numbers|How much later does the study area close on Thursday?|Two hours.|One hour.|Three hours.|Four hours.|De 19 h à 21 h : deux heures.
`,'STUDY AREA\nMon–Thu: 09:00–21:00\nFri: 09:00–18:00\nHelp desk: 09:00–17:00');
talk(4,'Delivery instructions',`This message is for exhibitors at the Spring Materials Fair. Suppliers with bulky items must use Gate C during the morning delivery window. Smaller parcels may be brought through Gate A until noon. After twelve, all vehicle access is suspended until the fair closes. If you expect a late delivery, speak to the logistics desk before your supplier arrives.`,`
detail|Who is the message intended for?|Fair exhibitors.|Train passengers.|Hotel guests.|Restaurant customers.|L’annonce s’adresse aux exposants.
cross|Which gate should a supplier with bulky items use at ten?|Gate C.|Gate A.|Gate B.|Any gate after noon.|Les objets encombrants passent par C le matin.
conditions|What should an exhibitor do about a late delivery?|Contact the logistics desk in advance.|Direct the driver to Gate A after noon.|Leave the parcel on public transport.|Cancel the entire fair booking.|Contacter le service logistique avant l’arrivée du fournisseur.
`,'DELIVERY ACCESS\nGate A: small parcels, 08:00–12:00\nGate C: bulky goods, 08:00–12:00\nNo vehicle access after 12:00');
for(const row of `
tense|By the time the auditor arrives tomorrow, we ___ the expense records.|will have checked|checked yesterday|had checked last year|are checking yesterday|By the time + échéance future indique une action achevée avant le repère : future perfect.
forms|The new scheduling system has improved operational ___.|efficiency|efficiently|efficient|efficiencies of|Le nom efficiency est complément de improved.
connectors|___ the heavy workload, the team completed the report on time.|Despite|Because|Although|Unless|Despite introduit un groupe nominal ; although exige une proposition.
vocab|All visitors must wear an identification ___ while on site.|badge|fare|receipt|quotation|Identification badge désigne le badge d’accès.
tense|The technical team ___ the devices since Monday.|has been testing|tested tomorrow|will test yesterday|had tested next week|Since relie le début passé à une activité qui se poursuit.
forms|The instructions were written ___ so that new staff could follow them.|clearly|clear|clarity|clearness|Un adverbe modifie written.
conditions|If your order arrives damaged, ___ the customer support team immediately.|contact|contacted|contacting|to contacting|L’impératif contact suit la proposition conditionnelle.
forms|Every applicant must provide ___ reference from a previous employer.|a|an|several|many|Reference est singulier et commence par une consonne.
vocab|The company will ___ the travel costs after receiving the receipts.|reimburse|recruit|renovate|relocate|Reimburse signifie rembourser des frais déjà payés.
connectors|The venue is fully booked; ___, we will need to find another location.|therefore|nevertheless|instead of|although|Therefore introduit une conséquence logique.
tense|While the receptionist ___ a call, another visitor arrived.|was answering|will answer|has answered tomorrow|answers next week|While marque une action passée en cours.
forms|The manager asked the assistant ___ the revised agenda.|to distribute|distributing|distributed|distribute|Ask someone to do something.
vocab|The instructions on the packaging are intended to prevent ___ during transport.|damage|salary|approval|attendance|Damage désigne les dégâts pouvant survenir durant le transport.
forms|Neither of these options ___ suitable for our requirements.|is|are being tomorrow|have|were being yesterday|Neither of + pluriel prend ici un verbe singulier.
connectors|The meeting will take place online ___ the offices reopen sooner than expected.|unless|because of|despite|whereas of|Unless introduit la condition d’exception.
tense|Our branch ___ to a larger building last summer.|moved|has moved tomorrow|will move yesterday|moves next year|Last summer indique un passé terminé.
forms|A ___ trained technician will install the equipment.|fully|full|fullness|fill|Fully est un adverbe modifiant trained.
vocab|The new brochure includes a comprehensive ___ of services.|list|lift|lease|loan|A list of services est une liste de prestations.
forms|The equipment must ___ before it is transported.|be secured|secure|securing|have securing|Must be + participe passé forme le passif.
connectors|We are looking for a candidate ___ can work independently.|who|which|whose|where|Who est le pronom relatif sujet pour une personne.
vocab|Please review the contract before making a final ___.|decision|delivery|display|deposit slip|Make a decision est la collocation attendue.
tense|The accounts department ___ the invoice yet.|has not received|did not receive tomorrow|will not receive yesterday|does not received|Yet dans ce bilan négatif appelle le present perfect.
forms|All the documents should be stored in a ___ location.|secure|securely|security of|securing of|Secure est l’adjectif qualifiant location.
connectors|Please submit the application ___ Friday at the latest.|by|since|during|throughout|By indique une échéance maximale.
vocab|The factory has increased its production ___ to meet rising demand.|capacity|receipt|invoice|itinerary|Production capacity = capacité de production.
forms|The report contains fewer errors than ___ previous version.|the|a many|those|these|The previous version désigne la version antérieure identifiable.
tense|When the manager entered the room, the presentation ___ already started.|had|has|will have|is|Le démarrage est antérieur à l’arrivée au passé.
forms|The company is considering ___ its distribution network.|expanding|to expand|expand|expanded|Consider + forme en -ing.
connectors|The report was accurate, ___ it did not include the latest figures.|but|so|because of|despite|But exprime l’opposition entre exactitude et manque de chiffres récents.
vocab|The event organiser requested a written ___ before confirming the booking.|quotation|vacancy|salary|aisle|Quotation désigne un devis préalable à la confirmation.
`.trim().split('\n'))pack(5,'Incomplete Sentences','',row);
talk(6,'Internal email',`To: All department heads
From: Facilities Team
Subject: Workspace inspection

On Tuesday, a contractor will inspect the ventilation units on the second floor. Please ensure that all equipment is moved away from the access panels before the inspection (131) ___. The contractor will need (132) ___ access to each office.

(133) ___, please notify the facilities team in advance. We can arrange an alternative appointment for individual rooms. (134) ___

Thank you for your cooperation.`,`
tense|Choose the best answer for blank (131).|begins|began|beginning|will begins|Après before avec repère futur, present simple begins.
forms|Choose the best answer for blank (132).|unrestricted|unrestrict|unrestriction|unrestricting of|Unrestricted est l’adjectif : accès sans restriction.
connectors|Choose the best answer for blank (133).|If your office will be unavailable|Although the building was cleaned|Because all panels are open|Unless everyone is present yesterday|La condition introduit le cas nécessitant un autre rendez-vous.
detail|Choose the best sentence for blank (134).|The inspection should take no more than fifteen minutes per room.|The catering menu contains three desserts.|The new uniforms were delivered yesterday.|Our holiday brochure is available online.|La phrase précise la durée des inspections par salle.
`);
talk(6,'Customer letter',`Dear Ms Rowan,

Thank you for contacting Alpine Stationery. We have checked your order and found that the incorrect notebooks were sent to you in error. We sincerely (135) ___ for the inconvenience.

A replacement shipment has been arranged and will leave our warehouse tomorrow. You will receive a tracking number (136) ___ it has been dispatched. Please use the prepaid label to return the incorrect items. (137) ___

A refund of the original delivery charge will be (138) ___ to your account within five working days.

Yours sincerely,
Customer Care`,`
vocab|Choose the best answer for blank (135).|apologise|appraise|approve|apply|Apologise for the inconvenience est la formule d’excuse.
connectors|Choose the best answer for blank (136).|once|although|unless|despite|Once introduit le moment suivant l’expédition.
detail|Choose the best sentence for blank (137).|You will not need to pay the return postage.|The annual meeting will take place in June.|The catalogue is printed in three colours.|Your office has two entrances.|L’étiquette prépayée signifie que les frais de retour sont couverts.
forms|Choose the best answer for blank (138).|credited|credit|crediting|creditor|Will be credited est un futur passif.
`);
talk(6,'Job advertisement',`SOUTHPOINT ANALYTICS — JUNIOR DATA ASSISTANT

We are seeking a reliable assistant to help our research team organise survey responses. Applicants should have strong numerical skills and be comfortable working (139) ___ with spreadsheets. Experience with survey software is desirable but not (140) ___.

The successful applicant will receive full training. (141) ___

Applications must reach our office by 18 May. Please include a short cover letter explaining (142) ___ you are interested in the position.`,`
forms|Choose the best answer for blank (139).|independently|independent|independence|independency|L’adverbe independently modifie working.
vocab|Choose the best answer for blank (140).|essential|available|portable|temporary|Desirable but not essential signifie souhaitable mais non indispensable.
detail|Choose the best sentence for blank (141).|A mentor will also provide support during the first month.|The printer has been disconnected.|The survey ended three years ago.|The café sells bread.|La phrase poursuit la description de l’accompagnement.
connectors|Choose the best answer for blank (142).|why|which|whose|where of|Why introduit une interrogation indirecte sur la motivation.
`);
talk(6,'Conference update',`Dear delegates,

The afternoon keynote speaker has had to cancel (143) ___ unforeseen circumstances. We have arranged for a specialist from the same field to give a presentation instead.

The revised programme is now available at the registration desk. Please note that the start time remains (144) ___. (145) ___

If you have already signed up for the afternoon discussion, your registration (146) ___ valid.

We look forward to welcoming you.`,`
connectors|Choose the best answer for blank (143).|due to|although|whereas|even though|Due to introduit la cause sous forme nominale.
forms|Choose the best answer for blank (144).|unchanged|unchanging of|unchange|unchangedly|Remains + adjectif unchanged.
detail|Choose the best sentence for blank (145).|All other sessions will take place as originally scheduled.|The registration desk sells train tickets.|The speaker bought a printer last week.|The venue is being demolished today.|La phrase confirme que le reste du programme ne change pas.
tense|Choose the best answer for blank (146).|remains|remaining|remain yesterday|has remain|Registration est singulier ; remains valid décrit l’état actuel.
`);
talk(7,'Notice — cycle parking',`To all staff: The bicycle shelter next to Building A will be closed from 7 to 9 June while its roof is repaired. Use the covered racks behind Building C during this period. Any bicycle left in the shelter after 6 June may be moved by the facilities team. The usual cycle access route will remain open.`,`
detail|Why is the bicycle shelter closing?|Its roof needs repairs.|A new access route is being built.|Building C is being demolished.|Bicycles are no longer permitted.|La fermeture est liée à la réparation du toit.
conditions|Where should staff leave bicycles on 8 June?|Behind Building C.|In Building A's shelter.|At the main reception desk.|On the usual access route.|Le 8 juin est compris dans la période de fermeture ; les racks derrière C sont prévus.
`);
talk(7,'Email — meeting room booking',`From: Chris Morton
To: Facilities
Subject: Room for 21 October

Could you reserve a room for the departmental review on 21 October, from 10:00 to 12:00? We expect fourteen people. The presentation will use a laptop with an HDMI connection. We do not need a refreshments service, as everyone will bring their own drinks. Please confirm the room number before Monday.`,`
numbers|How many people are expected?|Fourteen.|Ten.|Twelve.|Twenty-one.|Le courriel annonce fourteen people.
detail|What service is not required?|Refreshments.|A meeting room.|A confirmation.|Presentation equipment compatibility.|Les participants apportent leurs boissons.
`);
talk(7,'Advertisement — office furniture',`HARBOR OFFICE SOLUTIONS
Trade-in offer: exchange your old office chair for a £40 discount on any new ergonomic chair priced above £200. The old chair must be complete, but worn fabric is accepted. Offer ends 30 September and is available only in the showroom. Delivery charges are not included.`,`
conditions|Which purchase qualifies for the discount?|A £240 chair with a complete old chair traded in.|A £180 chair without a trade-in.|An online order for a £300 chair.|A £200 chair with missing parts traded in.|Il faut un prix supérieur à £200, un échange d’une chaise complète et un achat en magasin.
detail|What is excluded from the offer?|Delivery charges.|Chairs with worn fabric traded in.|New ergonomic chairs.|Showroom purchases.|Les frais de livraison ne sont pas inclus.
`);
talk(7,'Memo — confidential printing',`Effective from 1 July, all documents containing client details must be sent to a secure printing queue. Staff must enter their access code at the printer to release the job. Jobs not collected within two hours will be deleted automatically. Please do not share access codes with colleagues. General documents may still be printed through the ordinary queue.`,`
detail|What is the main purpose of the memo?|To announce a secure printing procedure.|To report a printer repair.|To invite staff to a training course.|To reduce paper size.|Le document décrit une procédure d’impression sécurisée.
conditions|What happens to uncollected jobs after two hours?|They are deleted.|They are printed automatically.|They are emailed to a colleague.|They are moved to the ordinary queue.|Le système supprime automatiquement les impressions non récupérées.
inference|Why are access codes required?|To prevent others retrieving confidential documents.|To calculate electricity costs.|To select the paper colour.|To order additional printers.|Le code permet de libérer un travail contenant des données confidentielles.
`);
talk(7,'Article — repair service',`Local company Brookfield Appliances has introduced a repair service for small household devices. Its technicians assess each device before providing a fixed-price quotation. Customers can accept the quotation or collect their device without proceeding. The assessment itself costs £15, which is deducted from the repair bill if the customer accepts. The company hopes the service will encourage customers to repair rather than replace products.`,`
detail|What has the company introduced?|A repair service.|A furniture manufacturing line.|A home delivery subscription.|A new recycling tax.|L’article annonce un service de réparation.
numbers|What does the initial assessment cost?|£15.|£50.|£150.|Nothing in every case.|L’évaluation coûte £15, déduits si réparation acceptée.
inference|What is the company's stated objective?|To encourage repair instead of replacement.|To sell more new devices at any cost.|To eliminate all quotations.|To stop customers collecting devices.|Le dernier énoncé précise l’objectif de réparation plutôt que remplacement.
`);
talk(7,'Email — stock transfer',`To: Store Managers
Subject: Stock transfer

The Riverside branch has received more desk organisers than it can display. Branches with fewer than ten units may request additional stock by Wednesday. Transfers will be arranged on Thursday using our regular delivery vehicle. Please indicate the exact quantity required; requests will be processed in order of receipt while stock lasts.`,`
conditions|Which branches may request additional stock?|Those with fewer than ten units.|Those with exactly ten or more units.|Only the Riverside branch.|Branches that do not sell desk organisers.|Le seuil est strictement inférieur à dix unités.
detail|When must requests be submitted?|By Wednesday.|On Thursday evening.|By the following Friday.|After the transfer.|La date limite est mercredi.
vocab|What does “while stock lasts” mean?|Until the available stock runs out.|Only after the items have been sold.|Until the vehicles are repaired.|As long as the branch is open.|L’offre est limitée aux stocks disponibles.
`);
talk(7,'Instructions — survey equipment',`Before using the digital thermometer, check that the battery indicator shows at least two bars. Insert the probe into the sample and wait until the reading stops changing. Record the value in the worksheet. Clean the probe with the supplied wipes before testing the next sample. If the device displays an error code, contact the laboratory coordinator rather than trying to reset it yourself.`,`
conditions|What must be checked before using the device?|The battery indicator.|The worksheet colour.|The room number.|The laboratory timetable.|Il faut vérifier la charge minimale.
detail|When should the temperature be recorded?|Once the reading stabilises.|Immediately before inserting the probe.|After the next sample is tested.|Only when an error appears.|Attendre que la valeur cesse de changer.
conditions|What should users do if an error code appears?|Contact the coordinator.|Reset the device themselves.|Continue testing all samples.|Replace the probe immediately.|La consigne interdit une réinitialisation autonome.
`);
talk(7,'Newsletter — mentoring scheme',`The Staff Learning Network is launching a mentoring scheme in September. Participants will be paired with colleagues from a different department. Mentors and participants will meet once a month for six months. Participation is voluntary and meetings may be held online or in person. Anyone interested should complete the online expression-of-interest form by 12 August. A matching questionnaire will then be sent to applicants.`,`
detail|Who will participants be paired with?|Colleagues from another department.|External recruitment agents.|Their own line managers only.|New customers.|Le dispositif repose sur des collègues d’un autre département.
numbers|How frequently will participants meet?|Once a month.|Once a week.|Twice a day.|Once in six months.|Once a month for six months.
detail|What will applicants receive after expressing interest?|A matching questionnaire.|A salary statement.|A travel voucher.|A permanent contract.|Le réseau enverra un questionnaire d’appariement.
`);
talk(7,'Notice — office relocation',`NORTHBRIDGE SERVICES

Our support team will move to 18 Hill Road on 4 November. From 1 to 3 November, telephone support will be unavailable, but urgent requests can still be submitted by email. [1] Existing customer appointments will take place at our current address until 31 October. [2] All appointments from 5 November will be held at the new office. [3] The address on your standing order does not need to be changed. [4]

Thank you for your patience during the move.`,`
detail|What will be unavailable from 1 to 3 November?|Telephone support.|Urgent email support.|All customer appointments permanently.|Standing orders.|Le support téléphonique est suspendu, mais les demandes urgentes par courriel restent possibles.
detail|When will the team move?|4 November.|31 October.|1 November.|5 November.|Date explicite du déménagement : 4 novembre.
conditions|Where will an appointment on 6 November take place?|At 18 Hill Road.|At the current office.|At a railway station.|Online only.|Les rendez-vous à partir du 5 novembre sont au nouveau bureau.
connectors|Where does the sentence “Non-urgent enquiries may take longer than usual to answer.” best fit?|[1]|[2]|[3]|[4]|[1] suit l’annonce de la disponibilité limitée du support et complète l’information concernant les demandes urgentes.
`);
talk(7,'Policy — training expenses',`TRAINING EXPENSES POLICY

Employees attending approved courses may reclaim public transport fares and accommodation costs. Accommodation is reimbursed up to £100 per night. Meals are reimbursed up to £25 per day when an overnight stay is necessary. First-class rail travel is not covered. Claims must be submitted within thirty days of the course ending, with itemised receipts. Personal entertainment costs are excluded.

Managers must approve course attendance before any travel is booked. The finance team may return incomplete claims for further information.`,`
detail|What is the policy primarily about?|Reimbursement for training-related expenses.|Recruitment of course instructors.|Allocation of annual leave.|Reservation of office meeting rooms.|Le règlement concerne le remboursement des frais de formation.
numbers|What is the maximum accommodation reimbursement for two nights?|£200.|£100.|£50.|£250.|£100 par nuit × 2 = £200.
conditions|Which expense is not covered?|First-class rail travel.|Standard public transport fares.|Eligible overnight accommodation.|Eligible meals during an overnight stay.|Le train en première classe est explicitement exclu.
conditions|What must employees obtain before booking travel?|Manager approval for the course.|A refund for accommodation.|A new staff badge.|The course completion certificate.|L’accord du responsable est exigé avant toute réservation.
`);
talk(7,'Two documents — equipment hire',`DOCUMENT 1 — PRICE LIST
Harbour Event Hire
Portable speaker: £45 per day
Wireless microphone: £20 per day
Projector: £65 per day
Collection: free from the depot.
Delivery within the city: £30 per order.
Deposits: £50 refundable per order.

DOCUMENT 2 — EMAIL
From: Amira Hassan
To: Event Hire
Subject: Order for 16 June
We need one portable speaker and two wireless microphones for a one-day event. Our venue is in the city, and we would prefer delivery. Please confirm the total including the refundable deposit. The projector is already available at the venue. We can return the equipment ourselves the following morning.`,`
numbers|What is the equipment hire charge before delivery and deposit?|£85.|£65.|£105.|£150.|£45 + £20 × 2 = £85.
numbers|What will the total initial payment be, including delivery and deposit?|£165.|£115.|£135.|£195.|£85 + £30 + £50 = £165.
detail|Which item does Amira not need to hire?|A projector.|A portable speaker.|A wireless microphone.|Two microphones.|Le vidéoprojecteur est déjà fourni par le lieu.
cross|How will the hired equipment arrive at the venue?|By the hire company's delivery service.|By collection at the depot.|Via an online download.|With the venue's permanent equipment.|Elle demande la livraison dans la ville.
inference|What will happen to the deposit if all conditions are met?|It will be refunded.|It will be charged every day.|It will pay for the projector.|It will be added to each microphone fee.|Le tarif indique refundable deposit.
`);
talk(7,'Two documents — course changes',`DOCUMENT 1 — COURSE SCHEDULE
City Professional Centre
9 September, 09:00: Writing effective reports — Room 4
9 September, 14:00: Presenting data — Room 2
10 September, 09:00: Project planning — Room 5
Participants should arrive 10 minutes before their session.

DOCUMENT 2 — MESSAGE
From: Course Administration
To: Participants
The Presenting data session has been moved from Room 2 to Room 6 because the projector in Room 2 is not working. Its date and time are unchanged. All other sessions remain as advertised. Please download the updated slides before attending. A printed copy can be collected at the information desk.`,`
cross|Where should a participant attend the afternoon session on 9 September?|Room 6.|Room 2.|Room 4.|Room 5.|Le message change le lieu de Presenting data de 2 à 6.
numbers|By what time should a participant arrive for that session?|13:50.|14:10.|09:00.|14:00 exactly.|La session débute à 14 h ; arrivée dix minutes avant.
detail|Why has the room changed?|A projector is not working.|The room is too expensive.|The instructor is absent.|The session has been cancelled.|Le matériel de projection de la salle 2 ne fonctionne pas.
detail|What should participants download?|Updated slides.|The original invoice.|The room booking form.|An attendance certificate.|L’administration demande de télécharger les diapositives actualisées.
cross|Which session takes place on 10 September?|Project planning.|Presenting data.|Writing effective reports.|An unlisted evening seminar.|Le premier document indique Project planning le 10 ; aucun changement annoncé.
`);
talk(7,'Three documents — office supplies',`DOCUMENT 1 — PURCHASE ORDER
Order 421, 3 April
12 archive boxes, £4 each
6 packs of labels, £3 each
2 staplers, £8 each
Delivery requested: 5 April
Buyer: Crest Research

DOCUMENT 2 — DELIVERY NOTE
Order 421 • 5 April
12 archive boxes
4 packs of labels
2 staplers
Remaining labels scheduled to follow on 8 April.
All delivered items accepted in good condition.

DOCUMENT 3 — EMAIL
From: Sam, Crest Research
To: Finance
Please pay the invoice only after the remaining items arrive. The supplier has confirmed that there is no extra delivery charge. We need six packs of labels for next week's filing project, so please let me know when the outstanding quantity is received.`,`
numbers|What is the total cost of the ordered items?|£82.|£76.|£72.|£90.|12×£4 + 6×£3 + 2×£8 = £82.
cross|How many packs of labels were missing on 5 April?|Two.|Four.|Six.|Twelve.|Six commandés, quatre livrés.
detail|When are the remaining labels expected?|8 April.|3 April.|5 April.|Next month.|Le bon de livraison annonce le 8 avril.
conditions|When should Finance pay the invoice?|After the outstanding items arrive.|Immediately on 3 April.|Before the first delivery.|Only after an extra delivery fee is paid.|Sam demande d’attendre la réception complète.
inference|Why are the remaining labels needed?|For a filing project.|To return damaged staplers.|To replace archive boxes.|To decorate the warehouse.|Le troisième document mentionne le projet de classement.
`);
talk(7,'Three documents — staff travel',`DOCUMENT 1 — TRAVEL OPTIONS
Northport to Elmsford, Tuesday
07:20–09:00 direct, £48
08:10–10:05 with one change, £34
09:00–10:45 direct, £45
All prices are for one-way standard travel.

DOCUMENT 2 — MEETING INVITATION
Elmsford Innovation Centre
Tuesday, 10:00–12:30
Please arrive by 09:45 for registration.
The venue is a 15-minute walk from Elmsford station.

DOCUMENT 3 — MESSAGE
From: Laura
To: Travel Desk
Please book the latest train that allows me to register in time. I do not need a first-class ticket. I'll arrange my own return travel after the meeting. Please send me the booking reference rather than a printed ticket.`,`
cross|Which outbound train should the travel desk book?|The 07:20 direct train.|The 08:10 train.|The 09:00 direct train.|Any of the three trains.|Il faut atteindre la gare au plus tard 09 h 30 pour marcher quinze minutes et s’inscrire à 09 h 45.
numbers|How much will the requested outbound ticket cost?|£48.|£34.|£45.|£96.|Le direct de 07 h 20 coûte £48 en aller simple.
detail|How will Laura get from the station to the venue according to the invitation?|By walking.|By taking a shuttle bus.|By hiring a car.|By flying.|Le lieu est à quinze minutes à pied.
detail|What does Laura ask the travel desk to send?|The booking reference.|A printed ticket.|A return travel pass.|The meeting minutes.|Elle demande la référence, pas un billet imprimé.
inference|Why is the 08:10 train unsuitable?|It arrives too late for registration.|It costs more than the direct train.|It is first class only.|It leaves after the meeting ends.|Arrivée 10 h 05, après la date limite d’inscription de 09 h 45.
`);
talk(7,'Three documents — seminar catering',`DOCUMENT 1 — CATERING MENU
Meadow Kitchen
Standard lunch box: £9
Vegetarian lunch box: £9
Gluten-free lunch box: £11
Tea service: £3 per person
Orders must be placed at least two working days in advance.
Delivery included on orders over £100.

DOCUMENT 2 — SEMINAR REGISTRATION
Friday 14 June
Confirmed attendees: 15
Dietary choices: 10 standard, 3 vegetarian, 2 gluten-free
All attendees require tea service.

DOCUMENT 3 — EMAIL
From: Event Coordinator
To: Meadow Kitchen
Please use the registered dietary choices exactly. Delivery is required by 11:30 on Friday. We have already arranged plates and cups, so there is no need to supply disposables. Please confirm the total price and delivery time by Wednesday.`,`
numbers|How much do the lunch boxes cost in total?|£139.|£135.|£141.|£150.|10×£9 + 3×£9 + 2×£11 = £139.
numbers|What is the total including tea service?|£184.|£139.|£169.|£229.|£139 + 15×£3 = £184.
cross|Why is delivery included?|The order exceeds £100.|All meals are vegetarian.|The coordinator provides cups.|Delivery is requested before noon.|Le seuil de livraison gratuite est dépassé.
detail|What should the caterer not supply?|Disposable plates and cups.|Tea.|Gluten-free lunch boxes.|Vegetarian lunches.|L’organisateur a déjà prévu les assiettes et les tasses.
conditions|By when must the caterer confirm price and delivery time?|Wednesday.|Friday at 11:30.|After the seminar.|Next Monday.|Le courriel exige une confirmation avant ou le mercredi.
`);
g.HTExamBank2={questions,groups,counts,version:1,form:2,key:'toeicExamMock_form2_v1'};if(!g.HTExamBank)g.HTExamBank=g.HTExamBank2;
})(typeof window==='undefined'?globalThis:window);
