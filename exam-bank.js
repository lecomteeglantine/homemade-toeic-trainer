/* Independent original mock; all names, businesses and documents are fictional. */
(function(g){'use strict';
const questions=[],groups=[];const counts=[6,25,39,30,30,16,54];
// Correct answer first in authoring format, then shuffle with a fixed, balanced per-part key.
const keys=counts.map((n,p)=>{const alphabet=p===1?'ABC':'ABCD';let a=Array.from({length:n},(_,i)=>alphabet[i%alphabet.length]),seed=197+p*7919;for(let i=a.length-1;i>0;i--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const j=seed%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a.join('')});
function pack(part,title,support,rows,visual='',image='',audio='',fixedAnswer='',voice=''){
 const group={id:'XG'+(groups.length+1),part,title,support,visual,image,audio,voice,ids:[]};groups.push(group);
 for(const row of rows.trim().split('\n')){
  const [skill,stem,...pairs]=row.split('|');const opts=[],feedback=[];for(const p of pairs){const [option,why]=p.split('~');opts.push(option);feedback.push(why)}
  const n=questions.length+1, k=questions.filter(q=>q.part===part).length, target=fixedAnswer?'ABCD'.indexOf(fixedAnswer):'ABCD'.indexOf(keys[part-1][k]);if(target<0||target>=opts.length)throw Error('Missing answer key '+part+' '+k);
  const order=fixedAnswer?opts.map((_,i)=>i):opts.map((_,i)=>i).slice(1);if(!fixedAnswer)order.splice(target,0,0);
  const q={id:'EXAM-'+String(n).padStart(3,'0'),n,part,group:group.id,skill,stem,opts:order.map(i=>opts[i]),answer:target,feedback:order.map(i=>feedback[i])};questions.push(q);group.ids.push(q.id)
 }
}
const photo=(title,row,answer,image)=>pack(1,title,'','observation|Which statement best describes the photograph?|'+row,'',image,'',answer,'en-US');
photo('Professional kitchen',`Some dishes are being washed.~Aucune vaisselle n’est lavée : les deux cuisiniers préparent des aliments, et aucun évier ni plonge n’est visible.|A man is chopping some vegetables.~C’est la bonne réponse : le cuisinier à gauche coupe des légumes sur une planche. “Chop” signifie couper en morceaux; “is chopping” décrit une action en cours au présent progressif.|The kitchen equipment is being repaired.~Aucun outil de réparation ni technicien n’apparaît; le matériel de cuisine est utilisé normalement.|Some plates are being carried to a table.~Aucune assiette n’est transportée vers une table; le second cuisinier verse un liquide dans un récipient. “Are being carried” est un passif progressif qui ne correspond pas à la scène.`,'B','images/toeic-part1-professional-kitchen.webp');
photo('Construction site',`A ladder is being carried.~Aucune échelle n’est transportée; les ouvriers travaillent sur un mur de briques.|Some workers are painting a wall.~Aucun pinceau ni rouleau n’est visible; ils posent des briques, ils ne peignent pas.|Some bricks are being laid.~C’est la bonne réponse : un ouvrier place du mortier et pose des briques. “Lay bricks” signifie poser des briques; “are being laid” est ici un passif progressif décrivant l’action en cours.|A window is being installed.~Aucune fenêtre n’est manipulée ou installée; l’ouverture du mur est encore en construction.`,'C','images/toeic-part1-construction-site.webp');
photo('Restaurant terrace',`Some chairs have been placed around tables.~C’est la bonne réponse : des chaises sont déjà disposées autour des tables. “Have been placed” est le present perfect passif; il décrit le résultat visible d’une action achevée.|Customers are being served.~La terrasse est vide : aucun client ni serveur n’est présent. “Are being served” décrit une action en cours, absente de la photo.|Some umbrellas are being opened.~Les parasols sont déjà déployés ou restent immobiles; personne n’est en train de les ouvrir.|The tables are being moved indoors.~Les tables sont installées dehors et personne ne les déplace. “Indoors” signifie à l’intérieur, contrairement à la scène.`,'A','images/toeic-part1-restaurant-terrace.webp');
photo('Clothing shop',`A woman is paying for some clothes.~La femme examine un vêtement sur un portant; elle n’est ni à une caisse ni en train de payer.|Some garments are being folded.~Aucun employé ne plie les vêtements; les articles restent sur leurs cintres.|A customer is trying on a hat.~La femme ne porte pas de chapeau et n’en essaie pas; elle tient un vêtement.|A woman is examining a garment.~C’est la bonne réponse : elle regarde et manipule un vêtement sur le portant. “Examine” signifie observer attentivement; “is examining” décrit cette action en cours.`,'D','images/toeic-part1-clothing-shop.webp');
photo('Cleaning a corridor',`A man is opening a door.~Aucune porte n’est en mouvement; le travailleur s’occupe du sol.|A man is mopping the floor.~C’est la bonne réponse : il tient un balai à franges et nettoie le sol mouillé. “Mop the floor” signifie laver le sol avec une serpillière; le présent progressif “is mopping” indique l’action en cours.|Some equipment is being stored in a cupboard.~Le seau et le matériel sont sortis pour le nettoyage; rien n’est rangé dans un placard.|A man is cleaning a window.~Il nettoie le sol, pas une fenêtre; aucune raclette ni surface vitrée n’est en cours de nettoyage.`,'B','images/toeic-part1-cleaning-corridor.webp');
photo('Warehouse',`Some boxes are being unpacked.~Les cartons sont fermés et empilés sur le diable; personne ne les déballe.|A man is operating a forklift.~Aucun chariot élévateur n’est conduit; l’homme pousse un diable à la main.|A man is pushing a hand truck loaded with boxes.~C’est la bonne réponse : l’homme pousse un diable chargé de cartons. “Hand truck” désigne ce chariot manuel à deux roues; “loaded with” signifie chargé de.|Some shelves are being assembled.~Les rayonnages sont déjà montés et portent des cartons; personne ne les assemble.`,'C','images/toeic-part1-warehouse.webp');
const p2=`Where should I leave these signed contracts?|On the legal assistant's desk.~Indique l’emplacement demandé.|They expire in June.~Date d’expiration, pas de lieu.|I haven't signed up yet.~Sign up signifie s’inscrire.
Wouldn't it be cheaper to hire a vehicle?|Not if we need it for a whole month.~Nuance la comparaison de prix par la durée.|The driver has just arrived.~Arrivée du chauffeur, pas le coût.|It's parked outside.~Lieu du véhicule, pas de comparaison.
I can't seem to access the shared folder.|Have you tried logging in again?~Propose une solution au problème.|The documents were printed yesterday.~Impression sans rapport avec l’accès.|I shared a taxi with Paul.~Shared a un autre emploi.
Who authorised the additional expenditure?|The finance director did.~Identifie la personne responsable.|About two hundred pounds.~Montant au lieu d’une personne.|Before the end of the quarter.~Date au lieu de l’auteur.
How often do you back up the client database?|Every evening after closing.~Fréquence quotidienne.|For about ten minutes.~Durée, pas fréquence.|The files are in the cloud.~Emplacement, pas fréquence.
Could you double-check the serial number?|Let me have a look at the label.~Accepte la vérification demandée.|There are twice as many units.~Double renvoie à la quantité, pas à la vérification.|I watched the whole series.~Series ne désigne pas le numéro de série.
The lift near the loading bay is out of order.|Use the one at the other end of the corridor.~Propose une solution de remplacement.|I ordered it online last week.~Order est employé au sens de commander.|The bay is quite deep.~Bay dans un autre sens.
Which of these samples should we send to the laboratory?|The one marked with a yellow sticker.~Désigne précisément l’échantillon.|It takes about a fortnight.~Durée sans choix.|The courier arrived early.~Arrivée du transporteur, pas de sélection.
Are the marketing materials ready for distribution?|The designer is making one final change.~La dernière modification montre qu’ils ne sont pas prêts.|Our market share increased.~Marketing et market ne répondent pas à la disponibilité.|The distribution centre has two entrances.~Lieu sans réponse sur l’état des supports.
What did Ms Patel think of the proposal?|She asked us to reconsider the budget.~Sa demande exprime une réserve.|It was proposed last Monday.~Date, non opinion.|She's at the branch office.~Lieu, non opinion.
How much storage space do we have left?|Roughly ten gigabytes.~Quantité disponible.|From nine until noon.~Plage horaire.|The storage cupboard is locked.~Autre sens de storage, sans quantité.
Do you want me to put you through to technical support?|Yes, I'd appreciate that.~Accepte le transfert proposé.|The bridge is under repair.~Through ne concerne pas un passage physique ici.|My subscription ends in August.~Abonnement sans réponse à l’offre.
Why did you choose the smaller venue?|We weren't expecting many attendees.~Justifie le choix par la fréquentation.|The venue is on King Street.~Lieu, pas cause.|The smaller one is blue.~Description sans lien avec le motif.
Is there somewhere I can charge my tablet?|There's a socket by the sofa.~Indique où brancher l’appareil.|We charge a flat fee.~Charge signifie facturer dans cette réponse.|The tablets should be taken with water.~Tablet signifie comprimé ici.
You haven't seen my visitor pass, have you?|Check the pocket of your jacket.~Suggestion pertinente pour retrouver le badge.|The inspection passed.~Pass est employé au sens de réussir.|Visitors must sign in.~Règle générale, ne permet pas de retrouver le badge.
Would Thursday morning suit your team?|We're all free after ten.~Confirme un créneau compatible.|The suits are at the dry cleaner's.~Suit signifie costume ici.|The team won on Friday.~Résultat sportif, pas disponibilité.
How did the installation go?|We got everything working before lunch.~Confirme le bon déroulement.|Go straight down the hallway.~Itinéraire et non bilan.|It was installed on the wall.~Emplacement, pas résultat.
When will the new fares come into effect?|At the start of next month.~Date d’entrée en vigueur.|They're slightly more expensive.~Comparaison de prix, pas date.|Fair weather is expected.~Homophonie fares/fair.
Can the samples be collected in person?|Certainly, just bring your order reference.~Autorise le retrait avec condition.|The collection contains five designs.~Collection au sens d’ensemble.|He works in personnel.~Service du personnel, pas retrait.
Shall we ask the client to extend the deadline?|Let's see how much we can finish today first.~Réponse indirecte à la suggestion.|The extension is 204.~Extension téléphonique, pas délai.|The client works in retail.~Secteur d’activité, pas décision.
Whereabouts is the exhibition stand going to be?|Just opposite the main escalators.~Emplacement précis.|We'll stand for two hours.~Stand au sens de rester debout.|The exhibits are insured.~Assurance, pas emplacement.
Didn't the technician replace the battery?|He only cleaned the contacts.~Rectifie l’action supposée.|The replacement costs £15.~Prix sans confirmer l’intervention.|The battery is rechargeable.~Caractéristique sans réponse sur l’action.
How far is the depot from here?|It's a ten-minute drive.~Distance exprimée par le temps du trajet.|It closes at ten.~Heure de fermeture.|We deposited the cash.~Deposit signifie déposer de l’argent.
Would you rather take the early shift?|I'd prefer to start at noon.~Exprime une préférence opposée.|The shift key is broken.~Shift désigne une touche du clavier.|We started the engine.~Action passée sans préférence.
There's a typo in the product catalogue.|I'll correct it before it goes to print.~Propose de corriger avant impression.|The product is out of stock.~Disponibilité produit, pas faute.|I typed for twenty minutes.~Durée de frappe, pas solution.`;
for(const [i,r] of p2.split('\n').entries()){let [stem,...opts]=r.split('|');pack(2,'Question–Response',stem,'response|'+stem+'|'+opts.join('|'),'','',i===0?'audio/TOEIC_Pilot_Part2_Signed_Contracts.mp3':'')}
const talk=(part,title,script,rows,visual='',audio='')=>pack(part,title,script,rows,visual,'',audio);
talk(3,'Fabric samples',`Woman: I'm calling from Arlen Interiors. Your fabric samples arrived, but the pale green one is missing.
Man: I'm sorry. It's temporarily unavailable. The mill is sending us another batch on Wednesday.
Woman: Our designer needs to make a decision on Thursday morning.
Man: I'll reserve a sample and arrange an overnight delivery. There's no charge for the postage in this case.
Woman: That should give us just enough time.`,`
detail|What is missing from the delivery?|A green fabric sample~Elle précise la couleur manquante.|A furniture leg~Aucune pièce de meuble.|A design catalogue~Aucun catalogue mentionné.|An invoice~Aucune facture.
inference|What is the woman's main concern?|Meeting a decision deadline~Le choix doit être fait jeudi matin.|Paying for a replacement~L’envoi est gratuit.|Changing the colour scheme~Elle veut recevoir l’échantillon prévu.|Finding a designer~Un designer travaille déjà sur le projet.
detail|What does the man offer to do?|Send the sample by overnight delivery~Il propose un envoi express.|Visit the design studio~Aucune visite proposée.|Refund the entire order~Aucun remboursement intégral.|Contact the designer directly~Il parle de l’expédition.`, '', 'audio/TOEIC_Pilot_Part3_Fabric_Samples.mp3');
talk(3,'A refurbished office',`Man: Have you seen the new break room? The contractors finished yesterday.
Woman: Yes, the cupboards look great. But the coffee machine won't fit under them.
Man: We could move it to the counter by the sink, but that space is reserved for the microwave.
Woman: Let's put it on the small table instead. I'll ask facilities to install a power socket there.
Man: Good idea. We can use the old machine until then.`,`
detail|What work has been completed?|Renovating a break room~Les travaux de la salle de pause sont terminés.|Replacing office computers~Aucun ordinateur mentionné.|Installing a lift~Aucun ascenseur.|Painting the reception desk~Pas de réception.
inference|Why is the woman proposing a change?|An appliance does not fit its intended space~La machine ne tient pas sous les placards.|The microwave is broken~Aucune panne signalée.|The room is too cold~Aucune température évoquée.|Staff dislike the coffee~Aucun avis sur le café.
detail|What will the woman request?|Installation of an electrical outlet~Elle demandera une prise électrique.|A smaller microwave~Le micro-ondes garde sa place.|Removal of the cupboards~Ils sont appréciés.|A new table~La petite table existe déjà.`);
talk(3,'A gallery opening',`Woman: The caterer says the delivery van can't reach the gallery before six. Our preview starts at half past six.
Man: That's cutting it rather fine. How about inviting the guests to view the paintings first?
Woman: Good idea. I'll move the drinks reception to seven and ask the volunteers to direct visitors upstairs.
Man: I'll update the notice at the entrance. We don't need to reprint the invitations.`,`
inference|What does the man mean by “That's cutting it rather fine”?|There is very little time to prepare~Il ne reste que trente minutes.|The catering portions are too small~Il parle du délai, pas des portions.|The paintings need trimming~Cutting est ici idiomatique.|The van is too large~Aucun problème de taille.
detail|What change will be made?|The drinks reception will start later~Elle le reporte à 19 h.|The preview will be cancelled~La visite reste prévue.|The gallery will close earlier~Aucune fermeture anticipée.|The invitations will be reprinted~Le contraire est indiqué.
detail|Who will update the entrance notice?|The man~Il dit I'll update.|The caterer~Il livre les boissons.|The volunteers~Ils orientent les visiteurs.|The guests~Ils sont accueillis.`);
talk(3,'A subscription',`Man: Our annual subscription to LedgerPro is due for renewal on Monday. We have fifteen licences, but only eleven people use the software.
Woman: Two more accountants are joining in February. We should keep thirteen.
Man: The supplier offers a discount for ten or more licences, so we won't lose that discount.
Woman: Perfect. Please ask them to amend the renewal invoice rather than cancelling the contract.`,`
numbers|How many licences will the company retain?|Thirteen~Onze utilisateurs plus deux recrues.|Eleven~Omet les deux recrues.|Fifteen~Nombre actuel, pas futur.|Ten~Seuil de réduction, pas le besoin.
detail|What is true of the discount?|The company will remain eligible~Treize dépasse le seuil de dix.|It is only for new customers~Aucune restriction de ce type.|It expires on Monday~C’est le renouvellement qui arrive lundi.|It requires fifteen licences~Le seuil est dix.
inference|What will the man probably do next?|Contact the supplier about the invoice~La femme le lui demande.|Cancel all licences~Elle demande de ne pas annuler.|Interview new accountants~Le recrutement est déjà prévu.|Purchase two more computers~Aucun matériel mentionné.`);
talk(3,'Train arrangements',`Woman: We have a meeting in Bellford at ten fifteen. Which train should we take?
Man: The 8:05 usually gets in at 9:23, but it's cancelled today. The 8:40 requires a change at Millway.
Woman: According to the timetable that gets us there at 9:58. The office is only five minutes from the station.
Man: All right. I'll book that service; the direct 9:10 arrives too late.`,`
detail|Why is the usual train unsuitable?|It has been cancelled~Le 8 h 05 est annulé.|It is fully booked~Aucune mention de places.|It arrives too early~L’annulation est le problème.|It stops at the wrong station~Pas de mauvaise destination.
cross|Look at the timetable. Which service will they take?|8:40~Le train avec changement arrive à 9 h 58.|8:05~Annulé.|9:10~Arrive après l’heure du rendez-vous.|9:30~Arrive bien trop tard.
inference|Why is the woman comfortable with the chosen arrival time?|The meeting location is nearby~Cinq minutes à pied suffisent.|The meeting has been postponed~Pas de report.|She knows the train driver~Aucune relation évoquée.|The office opens at noon~Le rendez-vous est à 10 h 15.`,`BELLFORD — DEPARTURES\n8:05 · direct · 9:23 CANCELLED\n8:40 · via Millway · 9:58\n9:10 · direct · 10:28\n9:30 · via Millway · 10:52`);
talk(3,'Equipment hire',`Man: I'd like to hire a projector for our seminar on Friday.
Woman: Certainly. Do you need speakers as well?
Man: The seminar room already has a sound system, but we'll need a long HDMI cable.
Woman: We include one that's two metres long. A five-metre cable costs three pounds extra.
Man: The lectern is right at the front and the screen is several metres away. I'll take the longer one.`,`
detail|What is the man arranging?|Equipment hire for a seminar~Il loue un projecteur.|An upgrade to a sound system~Le système existe déjà.|A new seminar room~La salle est prévue.|A television repair~Aucune réparation.
inference|Why does the man not need speakers?|The room has audio equipment~Le système audio est disponible.|Nobody will be speaking~Séminaire, sans preuve.|The speakers are too expensive~Pas de prix mentionné.|He is cancelling the seminar~Aucune annulation.
numbers|What extra expense does he agree to?|Three pounds for a cable~Le câble long coûte trois livres de plus.|Two pounds for speakers~Deux mètres, pas deux livres.|Five pounds for the cable~Cinq mètres, pas cinq livres.|No extra expense~Le câble long est payant.`);
talk(3,'Customer feedback',`Woman: The reviews of our new bicycle racks are generally positive, but several customers said the instructions were confusing.
Man: We'll need to revise the booklet before the next batch leaves the factory.
Woman: Could we put a QR code on the packaging that links to a short assembly guide?
Man: Yes, and for customers without smartphones, let's include diagrams showing each step. I'll ask the illustrator for an estimate today.`,`
detail|What problem have customers reported?|Unclear assembly instructions~Les instructions sont jugées confuses.|Broken bicycle wheels~Le produit est un support de vélos.|High delivery fees~Aucun tarif de livraison.|Poor quality packaging~Le QR code est une amélioration, pas une plainte.
inference|Why will diagrams be included?|To assist people without smartphones~C’est la raison explicitement donnée.|To advertise new bicycles~Objectif d’assemblage, pas publicité.|To replace the factory~Aucun lien.|To increase the number of reviews~Aucune stratégie d’avis.
detail|Who will the man contact?|An illustrator~Il demandera un devis à l’illustrateur.|A bicycle mechanic~Aucun mécanicien.|A packaging supplier~Pas de contact prévu.|A customer~Les avis existent déjà.`);
talk(3,'An interrupted appointment',`Man: This is Rowan from the dental equipment service. I'm due to inspect your steriliser this afternoon.
Woman: I'm afraid the clinic is fully booked until five. Could we move the appointment?
Man: Tomorrow morning is possible, but the inspection takes around an hour.
Woman: Our first patient isn't due until ten. If you arrive at eight thirty, that gives us enough time.
Man: I'll bring the paperwork and the calibration kit.`,`
detail|What is Rowan's occupation most likely?|An equipment service technician~Il inspecte et calibre l’appareil.|A receptionist~Il vient effectuer une inspection.|A dentist~Il intervient sur le matériel.|A patient~Il apporte un kit technique.
inference|Why does the woman request a different appointment?|The clinic has a full patient schedule~Elle annonce que la clinique est complète.|The steriliser has been replaced~Aucun remplacement.|The paperwork was lost~Le technicien apportera les documents.|The clinic is moving~Aucun déménagement.
numbers|When will the technician arrive?|8:30 tomorrow morning~Créneau proposé et accepté.|5:00 this afternoon~Fin des consultations aujourd’hui.|10:00 tomorrow~Heure du premier patient.|9:30 tomorrow~Heure approximative de fin, pas d’arrivée.`);
talk(3,'A printing quote',`Woman: We've received the quotation for 500 copies of the annual report. The coloured cover is more expensive than expected.
Man: We can save fifty pounds by printing the cover on standard paper rather than glossy paper.
Woman: Keep the colour, though. It needs to match the logo.
Man: Of course. I'll send a revised proof by email. Once you've approved it, we can start printing on Tuesday.`,`
detail|What is being discussed?|Production of an annual report~Devis pour 500 rapports.|A new company logo~Le logo existe déjà.|The cost of office rent~Aucun loyer.|An email subscription~Aucun abonnement.
detail|Which feature will be changed?|The type of paper used for the cover~Papier standard au lieu de brillant.|The colour of the logo~La couleur doit rester.|The number of copies~Toujours 500 exemplaires.|The report's title~Aucun changement de titre.
conditions|What must happen before printing begins?|The revised proof must be approved~Once you've approved it introduit la condition.|The logo must be redesigned~Il doit rester identique.|The invoice must be paid in cash~Aucune condition de paiement.|The report must be translated~Aucune traduction.`);
talk(3,'A staff rota',`Woman: Alex, could you cover the information desk during the lunch break on Friday?
Man: I've got a webinar from twelve until one. I could take over straight afterwards.
Woman: That would work. Nina can cover the first hour instead.
Man: Great. I'll exchange the afternoon stock check with her, so she doesn't have to do both jobs.`,`
detail|What is the woman organising?|Staff cover for an information desk~Elle cherche quelqu’un pour le créneau du déjeuner.|A webinar for new staff~Le webinaire est déjà prévu.|A stock delivery~Il s’agit d’un contrôle de stock.|A staff dinner~Aucun dîner.
cross|Look at the rota. Which slot will Alex cover?|13:00–14:00~Après le webinaire de midi à 13 h.|11:00–12:00~Avant le déjeuner.|12:00–13:00~Conflit avec le webinaire, Nina couvre.|14:00–15:00~Contrôle du stock, pas accueil.
inference|Why does Alex offer to exchange duties?|To avoid giving Nina two assignments~Il veut lui éviter deux tâches.|To attend a different webinar~Le webinaire reste fixé.|To leave work early~Aucun départ anticipé.|To count the stock alone at lunchtime~Ce n’est pas le créneau du contrôle.`,`Friday desk coverage\n11:00–12:00: Sam\n12:00–13:00: vacant\n13:00–14:00: vacant\n14:00–15:00: Jo\nAfternoon stock check: Nina`);
talk(3,'An online order',`Man: I ordered a set of archival boxes last week, but I received the wrong size.
Woman: Could you read the product code from the sticker?
Man: BX-42. The invoice says BX-24.
Woman: It looks as if the numbers were switched in the warehouse. I'll email you a prepaid return label. As soon as the carrier scans it, we'll dispatch the right size.
Man: Thanks. I need them for our records transfer next week.`,`
detail|What went wrong?|The customer received the wrong size~Le code et la taille diffèrent de la commande.|The boxes arrived damaged~Aucun dommage.|The delivery was lost~Elle est arrivée.|The customer ordered too many boxes~Le nombre n'est pas en cause.
conditions|When will the correct items be sent?|When the carrier scans the return label~As soon as indique la condition.|After the customer pays postage~L’étiquette est prépayée.|After the next records transfer~La commande est nécessaire avant.|When the customer visits the warehouse~Aucune visite prévue.
inference|What is the likely cause of the mistake?|Two digits were reversed~BX-42 au lieu de BX-24.|A duplicate invoice~Deux codes différents, pas deux factures.|An incorrect address~Le colis est arrivé.|A missing product sticker~Le code figure sur l’étiquette.`);
talk(3,'A theatre booking',`Woman: I'm organising a group outing for our apprentices. We need seats for twenty-four people.
Man: On Friday we only have twenty seats together. Saturday has plenty, but the group discount applies only to weekday performances.
Woman: In that case, let's split the group on Friday. Can you seat four of us in the row directly behind the others?
Man: Certainly. I'll hold both blocks until tomorrow lunchtime.`,`
numbers|How many tickets are required?|Twenty-four~Effectif du groupe.|Twenty~Places contiguës disponibles vendredi.|Four~Petit groupe derrière.|Twenty-eight~Aucun effectif de 28.
inference|Why does the woman prefer Friday?|The group can benefit from a discount~Réduction en semaine uniquement.|Saturday's show is cancelled~Places disponibles samedi.|The apprentices dislike theatre~Ils participent à une sortie.|Friday has more adjacent seats~Samedi a davantage de places.
detail|What does the man agree to do?|Hold two groups of seats temporarily~Il les réserve jusqu’au déjeuner du lendemain.|Issue a refund~Aucun paiement précédent.|Arrange the apprentices' transport~Pas de transport.|Move the performance to another day~Aucune modification de spectacle.`);
talk(3,'A repair workshop',`Man: The loading ramp inspection has revealed a worn hinge. We should stop using it until it's replaced.
Woman: Can we still receive today's delivery at the side entrance?
Man: Yes, but the side door is narrower. Large pallets will have to be unpacked outside.
Woman: I'll inform the delivery company and ask the warehouse team to be ready with smaller trolleys.
Man: I'll put a notice on the ramp now.`,`
detail|What has been discovered?|A worn part of the loading ramp~Une charnière est usée.|A broken delivery trolley~Aucun chariot cassé.|A blocked side entrance~La porte est accessible.|A damaged pallet~Aucun dommage mentionné.
inference|What problem could occur at the side entrance?|Some loads may be too wide~La porte est plus étroite.|The entrance is closed all day~Elle peut être utilisée.|The warehouse has no staff~Une équipe est disponible.|The carrier lacks an address~Pas de problème d’adresse.
detail|What will the man do immediately?|Post a notice on the ramp~Il annonce cette action maintenant.|Unpack the large pallets~L’équipe s’en chargera.|Telephone the delivery company~La femme s’en charge.|Order a new vehicle~Aucun véhicule demandé.`);
talk(4,'Library message',`Thank you for calling the Westbrook Business Library. Our reference collection is currently being moved to the first floor. Until Tuesday, access to printed directories will be by appointment only. Please request the title you need through our online form at least one working day before your visit. The study rooms and newspapers downstairs remain available as usual. If you have booked a meeting room, you do not need to make any changes to your booking.`,`
detail|What is being moved?|The reference collection~Les ouvrages de référence changent d’étage.|The meeting rooms~Aucun déplacement.|The newspaper collection~Accessible normalement.|The library entrance~Pas de changement.
conditions|What is required to consult printed directories?|An advance appointment through an online form~Rendez-vous demandé au moins un jour ouvré avant.|A new membership card~Aucune carte supplémentaire.|A fee paid at reception~Aucun paiement.|A telephone reservation on the same day~La demande est en ligne et anticipée.
detail|Which service remains unchanged?|The study rooms~Elles restent accessibles.|Access to printed directories~Accès temporairement sur rendez-vous.|The location of reference books~Ils sont déplacés.|The opening of the first floor collection~En cours de transfert.`, '', 'audio/TOEIC_Pilot_Part4_Library_Message.mp3');
talk(4,'Safety briefing',`Before using the new cutting machine, please check that the protective screen is locked into position. Even experienced operators must complete today's demonstration, as the controls differ from those on our older machine. Your access card will be activated only after a supervisor has signed your training record. If you notice an unusual noise or vibration during operation, use the emergency stop and contact maintenance. Do not attempt to adjust any internal components yourself.`,`
inference|What is the purpose of the talk?|To explain safe use of a new machine~Consignes pour écran, formation et arrêt.|To advertise a training company~Pas de publicité.|To recruit maintenance staff~Pas de recrutement.|To announce a factory closure~Pas de fermeture.
conditions|When is an access card activated?|After supervisor approval of the training record~Condition explicite.|As soon as the employee arrives~L’arrivée ne suffit pas.|Before the demonstration~La démonstration est obligatoire.|After buying a machine~Aucun achat individuel.
detail|What should operators do if the machine vibrates unusually?|Stop it and contact maintenance~Arrêt d’urgence puis signalement.|Open the protective screen~Ce serait contraire aux consignes.|Increase its speed~Aucune instruction de ce type.|Repair internal components themselves~Explicitement interdit.`);
talk(4,'A ferry announcement',`Passengers travelling on the island ferry this morning, please note a change to the boarding arrangements. Strong winds have made the usual berth unsuitable, so today's first departure will leave from berth C. The scheduled departure time of 9:20 is unchanged. Foot passengers should follow the blue signs from the ticket hall. Drivers must wait in lane two until a member of staff signals them to proceed. Please have your tickets ready for inspection.`,`
detail|Why have the boarding arrangements changed?|Because of strong winds~Le vent rend le quai habituel inadapté.|Because tickets are unavailable~Aucun problème de billets.|Because the ferry is being repaired~Pas de réparation.|Because the terminal is closed~Le hall fonctionne.
cross|Look at the boarding plan. Where should foot passengers go?|Berth C, via the blue route~Nouveau quai et chemin bleu.|Berth A, via the red route~Ancien emplacement.|Lane two~Réservée aux automobilistes.|Berth B, via the green route~Non utilisé pour ce ferry.
numbers|What time will the ferry depart?|9:20~Horaire inchangé.|9:02~Inversion des chiffres.|10:20~Aucun report d’une heure.|8:20~Aucun départ anticipé.`,`TERMINAL PLAN\nRed route → berth A\nGreen route → berth B\nBlue route → berth C\nVehicle lane 2 → wait for staff`);
talk(4,'A product launch',`We're pleased to announce that our refillable ink pens will be available from the beginning of April. This is our first range to use cartridges made from recycled material. For the launch weekend, customers who buy two pens can choose a packet of refills at no additional cost. Please note that this offer applies to purchases made in our own shops, not through independent retailers. Visit our website for a list of participating locations.`,`
detail|What is new about the product range?|It uses cartridges made from recycled material~Caractéristique annoncée.|It does not use ink~Ce sont des stylos à encre.|It comes in glass packaging~Aucun conditionnement en verre.|It is available only online~Les boutiques participent.
conditions|How can customers qualify for free refills?|Buy two pens in a company shop during launch weekend~Quantité, lieu et période requis.|Buy one pen from any retailer~Quantité et canal incorrects.|Order cartridges online in March~Hors période et achat différent.|Return an empty cartridge~Aucune reprise nécessaire.
detail|What information is on the website?|A list of participating shops~Le site liste les points de vente.|A list of recycling plants~Pas d’usines.|A guide to repairing pens~Pas de guide.|An employment application~Pas de recrutement.`);
talk(4,'A museum audio guide',`You're now in the pottery gallery. The vessels on your left were recovered during the restoration of a nineteenth-century warehouse. Although many looked identical at first, researchers discovered that the markings on their bases identified different workshops. In the next room you'll see examples from three of those workshops, displayed alongside modern reproductions. Please do not touch the originals; the reproductions on the demonstration table can be handled.`,`
detail|Where is the listener most likely?|In a museum~Galerie et objets exposés.|At a building site~Entrepôt restauré dans le passé.|In a pottery factory~Ateliers historiques évoqués.|At a shop checkout~Aucun achat.
inference|Why are the markings significant?|They indicate where the vessels were produced~Ils identifient les ateliers.|They show the original prices~Aucun prix.|They record visitors' names~Aucun visiteur.|They indicate the vessels are modern~Ce sont des objets anciens.
conditions|Which objects may visitors touch?|Modern reproductions on a demonstration table~Les copies sont manipulables.|All original vessels~Interdit.|Only objects on the left~Ce sont les originaux.|Any object with a marking~Marquage sans rapport avec l’autorisation.`);
talk(4,'A recruitment event',`Welcome to the Northgate careers evening. In the main hall, representatives from local firms will be available until eight o'clock. The interview skills workshop, originally planned for Room 4, has moved to Room 6 because more people registered than anticipated. The session begins at six forty-five. We ask those attending to bring a copy of their CV. There are also computers in the foyer for anyone who needs to print a document.`,`
detail|What kind of event is taking place?|A careers evening~Entreprises, entretiens et CV.|A product launch~Aucun nouveau produit.|A music performance~Aucune musique.|A general staff meeting~Public en recherche professionnelle.
inference|Why was the workshop relocated?|Registration exceeded expectations~Plus d’inscrits que prévu.|Room 4 has faulty computers~Aucune panne.|The trainer is arriving late~Aucun retard.|The main hall closes early~Ouvert jusqu’à 20 h.
detail|What should workshop attendees bring?|A copy of their CV~Demande explicite.|An interview recording~Aucun enregistrement.|A company brochure~Pas demandé.|An application fee~Aucun paiement.`);
talk(4,'A weekly update',`This week's sales figures are encouraging. Our home delivery service generated the largest increase, while orders collected from shops remained stable. The new website search function appears to have helped customers find specialist products more easily. Next month we'll test a loyalty voucher for customers who have not placed an order for at least six months. Before we launch it nationally, we'll run a small trial in our northern branches.`,`
detail|Which service showed the biggest increase?|Home delivery~Service à la croissance la plus forte.|Shop collection~Stable.|Telephone support~Non mentionné.|In-store repairs~Non mentionné.
inference|What may have improved access to specialist items?|A new search function~Fonction de recherche du site.|A discount for employees~Aucun rabais salarié.|Longer shop opening hours~Aucun horaire.|New warehouse locations~Aucun entrepôt.
conditions|Who is the loyalty voucher intended for?|Customers inactive for six months or more~Critère explicite de dernière commande.|Every first-time customer~Ils ne sont pas ciblés.|Customers collecting orders in shops~Aucun critère de retrait.|Staff in the northern branches~Les succursales testent l’offre, elles ne sont pas les bénéficiaires.`);
talk(4,'Hotel information',`Good morning. This is a reminder for guests staying at the Merrow Hotel during the marathon. Road closures begin at seven tomorrow, so taxis will be unable to stop outside our main entrance. The hotel shuttle will operate from the rear car park instead. It will depart every thirty minutes between six and nine. Please reserve a place tonight at reception if you need to reach the railway station before ten.`,`
detail|What is causing access restrictions?|A marathon~Fermetures de routes liées à la course.|Hotel renovations~Aucun travaux.|A railway strike~Aucune grève.|A taxi fare increase~Aucun tarif.
cross|Look at the shuttle schedule. Which departure is the last one before 8:00?|7:30~Dernier départ strictement avant 8 h.|8:00~Pas avant 8 h.|6:30~Plus tôt que 7 h 30.|9:00~Après 8 h.
conditions|What must guests needing the early station transfer do?|Reserve a seat at reception tonight~Réservation ce soir demandée.|Wait at the main entrance~Navette au parking arrière.|Buy a marathon ticket~Pas de billet de course.|Call a taxi after seven~Accès taxis bloqué.`,`HOTEL SHUTTLE\n6:00 · 6:30 · 7:00 · 7:30\n8:00 · 8:30 · 9:00\nBoarding: rear car park`);
talk(4,'A voicemail',`Hello, this is Saira calling from Fenwick Accounting. I've checked the documents you sent this morning, and everything is there except the statement for your business savings account. We have the current account statement already. Could you upload the missing document to our secure portal by Wednesday? That will give us enough time to prepare your quarterly report before Friday's review meeting. There's no need to send the other files again.`,`
detail|What document is missing?|A business savings account statement~Relevé du compte épargne professionnel.|A current account statement~Déjà reçu.|A quarterly report~Il sera préparé ensuite.|A meeting agenda~Aucun ordre du jour.
detail|How should the document be submitted?|Through a secure portal~Téléversement demandé.|By ordinary post~Pas d’envoi postal.|At Friday's meeting~Délai fixé au mercredi.|By text message~Pas de SMS.
inference|Why does Saira need it by Wednesday?|To allow time to prepare a report~Le rapport doit être prêt pour vendredi.|To close the savings account~Aucune clôture.|To postpone the review meeting~La réunion reste prévue.|To issue new passwords~Aucun mot de passe.`);
talk(4,'A recycling collection',`From next Monday, our office recycling service will accept used ink cartridges as well as paper and cardboard. Please bring cartridges to the blue collection point near the staff entrance. Unlike paper, which is collected daily, cartridges will be collected once a week on Thursday. Make sure each cartridge is placed in its original protective wrapper or a sealed bag. This prevents ink from leaking onto other materials during transport.`,`
detail|What new item will be accepted?|Used ink cartridges~Nouveau matériau collecté.|Fresh printer paper~Papier déjà accepté.|Glass bottles~Pas de verre.|Plastic food containers~Pas mentionné.
numbers|How often are cartridges collected?|Once a week~Chaque jeudi.|Every day~Fréquence du papier.|Every two weeks~Pas de quinzaine.|Once a month~Pas de collecte mensuelle.
inference|Why should cartridges be wrapped?|To prevent leaks~Évite les fuites d’encre.|To identify their owners~Pas d’identification.|To increase their value~Pas de revente évoquée.|To make them heavier~Aucun intérêt de poids.`);
const p5=`forms|The technician worked _____ to restore the equipment before opening time.|efficiently~Adverbe qui modifie worked.|efficient~Adjectif, ne modifie pas directement le verbe.|efficiency~Nom, syntaxe incorrecte.|efficiencies~Nom pluriel.
tense|By the time the delegates arrived, the organisers _____ the registration desks.|had set up~Past perfect pour l’action antérieure à arrived.|have set up~Present perfect incompatible avec le cadre passé.|will set up~Futur, ordre temporel incorrect.|are setting up~Présent progressif incompatible.
vocab|All visitors must _____ their badges at the security checkpoint.|display~Collocation display a badge, montrer.|deliver~Livrer, pas montrer.|dispose~Se débarrasser de, exige of.|declare~Déclarer, pas l’action physique attendue.
connectors|The invoice was paid on time _____ the billing address was incorrect.|although~Concession suivie d’une proposition.|because~Cause contraire au sens logique.|despite~Préposition qui ne prend pas directement une proposition conjuguée.|unless~Condition, incompatible avec le fait passé.
forms|The board is seeking a candidate with extensive _____ in logistics.|experience~Nom indénombrable après extensive.|experienced~Adjectif, manque le nom.|experiencing~Forme verbale, ne convient pas.|experientially~Adverbe.
tense|Each package _____ before it leaves the distribution centre.|is weighed~Passif au présent, processus régulier.|weighs~Actif transitif sans complément, colis ne se pèse pas lui-même.|has weigh~Participe passé incorrect.|will weighing~Futur mal formé.
vocab|Please _____ your expenses within ten working days of the trip.|claim~Claim expenses signifie demander remboursement.|achieve~Atteindre un objectif, pas réclamer des frais.|perform~Réaliser une tâche, pas des frais.|borrow~Emprunter, pas demander remboursement.
forms|A _____ of the two quotations revealed several differences.|comparison~Nom après a et avant of.|comparative~Adjectif sans nom (ou nom grammatical hors contexte).|compare~Verbe.|comparable~Adjectif.
conditions|You may exchange the item _____ you retain the original receipt.|provided that~Condition explicite.|even though~Concession, pas condition requise.|so that~But, ne convient pas.|as if~Comparaison hypothétique.
tense|We _____ for a response since the beginning of March.|have been waiting~Present perfect continuous avec since et action toujours en cours.|wait~Présent simple ne relie pas correctement passé et présent.|waited~Prétérit, action terminée sans borne.|are wait~Forme non grammaticale.
vocab|The firm intends to _____ its operations into two neighbouring regions.|expand~Expand operations signifie étendre les activités.|extendable~Adjectif, pas infinitif.|expose~Exposer à, pas étendre des activités.|exceed~Dépasser une limite, pas entrer dans une région.
forms|The new receptionist is responsible for _____ incoming calls.|handling~Gérondif après for.|handle~Base verbale après une préposition.|handled~Participe passé incorrect ici.|to handle~Infinitif après for incorrect ici.
connectors|The shipment was delayed; _____, the launch date remains unchanged.|nevertheless~Concession malgré le retard.|therefore~Conséquence, contraire au contraste.|similarly~Comparaison, pas contraste.|for instance~Introduit un exemple, pas une opposition.
tense|If the quotation is accepted today, production _____ next week.|will begin~First conditional, futur dans la principale.|would began~Modal suivi d’une base verbale, past form incorrecte.|had begun~Antériorité au passé incompatible.|begun~Participe sans auxiliaire.
forms|One of the proposed locations _____ suitable for the new laboratory.|is~Le sujet one est singulier.|being~Pas de verbe conjugué.|have been~Accord incorrect avec one.|are being~Accord pluriel incorrect avec one.
vocab|The manager asked the supplier to _____ the faulty units at no cost.|replace~Remplacer les unités défectueuses.|renew~Renouveler un contrat ou abonnement, pas les unités.|recruit~Recruter des personnes.|reimburse~Rembourser une personne ou une somme, pas les unités.
forms|The document must be stored in a _____ accessible folder.|readily~Adverbe readily modifie accessible.|readiness~Nom qui ne modifie pas l’adjectif accessible.|ready~Adjectif qui ne modifie pas accessible de cette manière.|read~Verbe/participe.
tense|The staff handbook _____ twice since it was introduced.|has been revised~Present perfect passif avec since.|has revised~Actif : le manuel ne révise pas lui-même.|was revising~Actif progressif au passé.|is revise~Forme incorrecte.
connectors|_____ the unexpected rise in costs, the budget remains adequate.|Despite~Préposition suivie du groupe nominal.|Although~Requiert une proposition conjuguée.|Because~Requiert of devant ce groupe nominal.|Whereas~Introduit une proposition.
vocab|Employees are encouraged to _____ any maintenance issues via the internal portal.|report~Signaler un problème.|remark~Remark on, ne prend pas ce complément de cette manière.|request~Demander quelque chose, pas signaler un problème.|reply~Reply to, et sens répondre.
forms|We received surprisingly _____ feedback about the new checkout system.|positive~Adjectif qui qualifie feedback.|positively~Adverbe, ne qualifie pas directement le nom.|positivity~Nom abstrait, syntaxe incorrecte.|posit~Verbe.
tense|Please ensure that the room _____ by 9 a.m. tomorrow.|is ready~Présent dans la subordonnée objet après ensure.|being ready~Pas de verbe conjugué.|ready~Adjectif sans verbe.|has ready~Auxiliaire incompatible.
vocab|The supplier has agreed to _____ the delivery fee for orders over £100.|waive~Waive a fee signifie renoncer à la facturer.|wave~Agiter, homophone.|weigh~Peser.|waste~Gaspiller, pas supprimer un tarif.
forms|The labels were printed _____ than we had anticipated.|more cheaply~Comparatif d’adverbe qui modifie printed.|most cheaply~Superlatif incompatible avec than.|cheapest~Superlatif adjectival.|more cheap~Adjectif au lieu de l’adverbe.
conditions|Visitors are not allowed into the archive _____ accompanied by a supervisor.|unless~Exception à l’interdiction : visiteur accompagné.|because~Cause syntaxiquement inadéquate.|during~Préposition qui exige un nom, pas ce participe.|so~Conséquence, pas exception.
tense|The courier said that he _____ the parcel the following morning.|would deliver~Futur rapporté après said.|will delivered~Modal suivi d’un prétérit incorrect.|has deliver~Participe incorrect.|delivering~Pas de verbe conjugué.
vocab|The workshop aims to _____ employees with the skills required for the new process.|equip~Equip someone with skills : doter.|submit~Soumettre un document, ne s’emploie pas avec employees with skills.|rent~Louer, ne convient pas.|fulfil~Fulfil une obligation, ne s’emploie pas avec employees with skills.
forms|The success of the scheme depends on the active _____ of local businesses.|participation~Nom après active et avant of.|participate~Verbe.|participating~Gérondif inadapté à cette structure avec of.|participatory~Adjectif.
connectors|The original venue became unavailable. _____, the organisers booked another hall.|As a result~Introduit la conséquence.|On the other hand~Opposition non motivée.|For example~Ce n’est pas un exemple de l’indisponibilité.|In spite of~Préposition, exige un complément.
vocab|Please keep a copy of the receipt for your own _____.|records~For your records : pour vos archives.|registering~Gérondif, non idiomatique.|recordings~Enregistrements audio/vidéo, pas justificatifs.|reports~Rapports, pas la locution usuelle.`;
for(const r of p5.split('\n'))pack(5,'Incomplete sentence','',r);
// remove potentially ambiguous near-synonym distractor
pack(6,'Email — an office move',`To: All staff
Subject: Temporary relocation

While the heating system is being replaced, the administration team will [1] work from the offices on the second floor. The work is expected to take three days, [2] the exact finishing date may depend on the availability of spare parts. [3] Please label any files you take upstairs so that they can be returned to the correct cupboards. We appreciate your [4] during this temporary arrangement.`,`
vocab|Choose the option for blank [1].|temporarily~Adverbe indiquant une situation limitée dans le temps.|permanently~Contradit la durée des travaux.|rarely~Fréquence, pas changement temporaire.|previously~Moment antérieur, travaux à venir.
connectors|Choose the option for blank [2].|although~Introduit une réserve sur la durée.|therefore~Conséquence illogique de la durée estimée.|so that~Introduit un but, pas une réserve.|since~Cause, ne justifie pas la durée estimée de manière cohérente.
connectors|Choose the sentence for blank [3].|Your telephone extensions will remain the same.~Information utile sur la relocalisation du service.|The heating system was manufactured overseas.~Détail sans lien pratique avec les consignes.|The cafeteria serves a vegetarian meal each Friday.~Sujet étranger au déménagement.|Our annual sales rose by six per cent.~Résultats commerciaux hors sujet.
forms|Choose the option for blank [4].|cooperation~Nom après your, désigne l’aide du personnel.|cooperate~Verbe.|cooperative~Adjectif sans nom.|cooperatively~Adverbe.`);
pack(6,'Notice — cycle parking',`NOTICE TO CYCLISTS

Additional cycle racks [1] installed next to the west entrance last week. Existing racks in the courtyard are still available, [2] they will be removed during resurfacing in May. Cyclists should use a sturdy lock and avoid leaving belongings in baskets. [3] Any bicycle left for more than seven consecutive days may be [4] to the facilities store.`,`
tense|Choose the option for blank [1].|were~Passif au prétérit, last week et sujet pluriel.|have~Manque been pour le passif, et date passée précise.|was~Accord singulier incorrect.|are~Présent avec last week incompatible.
connectors|Choose the option for blank [2].|but~Contraste entre disponibilité actuelle et suppression future.|nor~La première proposition n’est pas négative.|because~La suppression future n’explique pas la disponibilité actuelle.|thus~La suppression n’est pas une conséquence logique.
connectors|Choose the sentence for blank [3].|These spaces are intended for short-term parking only.~Annonce logique de la règle des sept jours.|The west entrance was painted green in 1984.~Détail historique hors sujet.|Bicycles were invented in the nineteenth century.~Généralité sans lien avec les règles.|The reception team is recruiting a new member.~Sujet différent.
vocab|Choose the option for blank [4].|transferred~Déplacé vers le local de stockage.|translated~Traduit, impossible pour un vélo.|transmitted~Transmis (signal ou information), pas déplacé physiquement dans ce contexte.|transformed~Transformé, ne correspond pas au déplacement.`);
pack(6,'Letter — replacement parts',`Dear Ms Howard,

Thank you for bringing the defect to our attention. Our quality team has [1] your photographs and confirmed that the damage occurred before dispatch. We will therefore send a replacement without [2] you any additional fees. [3] The faulty item does not need to be returned. You will receive a tracking number as soon as the replacement [4] our warehouse.

Yours sincerely,
Customer Services`,`
vocab|Choose the option for blank [1].|examined~Examined photographs : vérifié les preuves visuelles.|exclaimed~S’exclamer, pas examiner.|expanded~Agrandir ou développer, pas vérifier.|exchanged~Échanger, pas analyser.
forms|Choose the option for blank [2].|charging~Gérondif après without.|charge~Base verbale incorrecte.|charged~Participe passé incorrect ici.|to charge~Infinitif incompatible avec without.
connectors|Choose the sentence for blank [3].|Please keep the original packaging if possible.~Instruction liée au produit, à la suite du remplacement.|The swimming pool is open until nine.~Hors sujet.|Our staff meeting has been postponed.~Hors sujet pour le client.|We are looking for an experienced accountant.~Offre d’emploi hors sujet.
tense|Choose the option for blank [4].|leaves~Présent après as soon as pour un événement futur.|will leave~Futur non attendu dans cette subordonnée temporelle.|left~Prétérit incompatible avec le futur.|leaving~Pas de verbe conjugué.`);
pack(6,'Announcement — training registration',`Registration is now open for the autumn spreadsheet workshops. Places are offered on a first-come, first-served basis. [1], we recommend registering early. Staff who have already completed the introductory workshop are [2] to apply for the advanced course. [3] If you cannot attend after registering, please notify the training team so your place can be offered to someone else. Attendance certificates will be issued [4] the final session.`,`
connectors|Choose the option for blank [1].|Consequently~Conséquence logique du nombre de places limité.|Nonetheless~Concession, pas conséquence.|Conversely~Opposition absente.|Previously~Repère passé non pertinent.
vocab|Choose the option for blank [2].|eligible~Eligible to apply : autorisé à candidater.|capable~Capable of, pas to.|available~Disponible, pas critère d’admissibilité.|convenient~Pratique, ne qualifie pas les personnes ainsi.
connectors|Choose the sentence for blank [3].|Confirmation emails will be sent within two days of registration.~Suite logique de la procédure d’inscription.|The canteen has changed its sandwich supplier.~Hors sujet.|The photocopier is no longer under warranty.~Hors sujet.|Annual reports can be downloaded from the website.~Hors sujet.
vocab|Choose the option for blank [4].|after~Certificats délivrés après la formation.|across~Traversée, pas repère temporel adapté.|among~Parmi des éléments pluriels, pas session singulière.|towards~Vers, ne précise pas correctement la délivrance.`);
const read=(title,doc,rows)=>pack(7,title,doc,rows);
read('Notice — coworking space',`HARBOR WORKSPACE — Member notice

On 15 September, the quiet room on the second floor will reopen following acoustic improvements. Members may reserve a desk there for up to four hours per day using the member portal. Phone calls and video meetings must take place in the booths on the ground floor. Booths cannot be reserved, but members may use any unoccupied booth for up to 30 minutes. Please remove personal belongings when leaving a booth, even if you intend to return later. Day-pass visitors may use the communal area only. We will review the arrangements after six weeks.`,`
detail|What improvement has been made?|The quiet room has been soundproofed~Acoustic improvements concern sound insulation.|New booths have been installed~Les cabines existent déjà.|The communal area has been expanded~Aucun agrandissement.|More desks have been added to the ground floor~Aucun ajout mentionné.
conditions|Who can reserve a desk in the quiet room?|Members~Réservation via leur portail.|Day-pass visitors~Accès à l’espace commun uniquement.|Anyone using a booth~L’usage d’une cabine ne confère pas ce droit.|Members' guests without a pass~Aucun accès prévu.
numbers|How long can a booth be used at one time?|Thirty minutes~Durée maximale indiquée.|Four hours~Limite des bureaux de la salle calme.|Six weeks~Période avant réexamen des règles.|One day~Aucune réservation journalière de cabine.`);
read('Email — conference materials',`From: Grace Nolan
To: Conference planning team
Subject: Name badges

The printer has sent us a proof of the name badges. Before I approve it, could each department check the spelling of its delegates' names in the attached spreadsheet? Please correct the spreadsheet itself rather than emailing me separate lists. The closing date for changes is 3 May at noon. Badges for delegates who register after that date will be printed at the venue, using plain card instead of the branded design. I will arrange for the finished batch to be delivered directly to the conference centre on 10 May.`,`
inference|Why has Grace written the email?|To request verification before printing~Elle demande de vérifier les noms avant validation.|To cancel delegates' registrations~Aucune annulation.|To advertise the conference~Destiné à l’équipe interne.|To change the conference venue~Le centre reste prévu.
detail|How should staff submit corrections?|Edit the attached spreadsheet~Instruction explicite.|Email separate lists~Elle demande précisément de ne pas le faire.|Telephone the printer~Aucun appel demandé.|Wait until 10 May~Date de livraison, délai dépassé.
detail|What will late registrants receive?|Badges printed on plain card~Sans le design de marque.|No badges~Ils en recevront sur place.|Badges mailed to their homes~Impression au lieu de conférence.|Branded badges from the same batch~Leur inscription est postérieure à la clôture.`);
read('Advertisement — equipment rental',`NORTHFIELD TOOL HIRE

Need equipment for a short project? Our weekend package allows you to collect selected power tools from 4 p.m. on Friday and return them by 10 a.m. on Monday for a single two-day charge. Customers must present photo identification and a refundable deposit of £80. Protective equipment can be hired separately. Reservations are recommended, particularly during public holiday weekends. If Monday is a public holiday, the return deadline moves to 10 a.m. on Tuesday at no additional cost. The offer does not cover generators or industrial air compressors.`,`
conditions|Which powered equipment is explicitly excluded from the offer?|Generators~Explicitement exclus avec les compresseurs industriels.|Selected power tools~Ce sont les outils concernés.|Electric drills included in the selected range~Les outils sélectionnés sont concernés.|All equipment collected on Friday~C’est le début de l’offre.
numbers|When is the return deadline on a public holiday weekend with Monday off?|Tuesday at 10 a.m.~Exception prévue pour le lundi férié.|Monday at 10 a.m.~Délai normal.|Tuesday at 4 p.m.~16 h est l’heure de retrait vendredi.|Friday at 4 p.m.~Début du retrait.
vocab|The word “refundable” is closest in meaning to|Returnable~La caution peut être restituée.|Mandatory~Obligatoire, mais ne décrit pas sa restitution.|Non-transferable~Non cessible, autre notion.|Additional~Supplémentaire, pas remboursable.`);
read('Article — market redevelopment',`THE BELLFORD GAZETTE

The covered market in Bellford will undergo a major refurbishment this winter. Instead of closing entirely, the market authority has decided to move stalls into the adjacent car park in phases. The first phase will affect fruit and vegetable sellers, followed by clothing and craft traders. The permanent food court will remain open throughout the work because it has a separate entrance. Traders will not be charged rent for the days required to move their equipment. The authority expects the modernised building to reopen in April, subject to the completion of structural inspections.`,`
inference|Why will the market move stalls in phases?|To continue trading during refurbishment~La solution évite une fermeture totale.|To increase rents immediately~Les jours de déménagement sont gratuits.|To eliminate the food court~Il reste ouvert.|To replace fruit sellers with clothing shops~Il s’agit d’un ordre temporaire.
detail|Which area can remain open throughout the work?|The permanent food court~Entrée indépendante.|The entire covered market~Les étals déménagent.|The adjacent car park~Il accueille les étals, ce n’est pas l’espace inchangé.|The clothing section~Elle sera déplacée.
conditions|What could affect the April reopening date?|Completion of structural inspections~Subject to introduit la condition.|Payment of higher rents~Aucune hausse prévue.|A new public holiday~Non mentionné.|Recruitment of new traders~Non mentionné.`);
read('Instructions — expense claims',`TRAVEL EXPENSES

Submit claims through the employee portal within 20 calendar days of completing a business trip. Attach itemised receipts for transport and accommodation. A bank statement alone is not sufficient. For journeys made in a private car, enter the distance travelled and the purpose of the journey instead of uploading a fuel receipt. Claims above £300 require approval from both the line manager and the finance department. [1] Claims received after the deadline will be reviewed only if a written explanation is provided. [2] Reimbursements are normally included in the following month's salary payment. [3] Please contact Payroll if a payment is overdue. [4]`,`
detail|What must employees provide for private-car journeys?|Distance and purpose of the journey~Ces deux éléments remplacent le reçu carburant.|A fuel receipt~Pas nécessaire.|A hotel invoice regardless of the trip~Seulement pour hébergement effectivement payé.|A bank statement alone~Insuffisant.
conditions|What is required for a claim of £310?|Approval by two parties~Supérieur à £300 : manager et finances.|No approval~Le seuil est dépassé.|Only finance department approval~Il faut aussi le manager.|A written explanation in every case~Seulement pour retard de dépôt.
connectors|Where does the following sentence best belong? “This is an exception to the standard submission period.”|[2]~Renvoie à la disposition précédente sur les demandes tardives.|[1]~L’exception n’est pas encore présentée.|[3]~Le sujet vient de passer au paiement.|[4]~Le passage concerne les retards de paiement, pas le dépôt.`);
read('Email — product demonstration',`From: D. Rees, Westway Instruments
To: Research team, Anwick Testing
Subject: On-site demonstration

Following your enquiry about the portable moisture meter, I can arrange a demonstration at your laboratory on 8 or 12 June. Both sessions would last about 90 minutes. To make the demonstration useful, please provide three samples of the material you normally test. We will bring the equipment and a laptop for displaying the results. There is no obligation to purchase after the demonstration. Should you decide to order a meter within two weeks of the visit, we will include the carrying case free of charge.`,`
detail|What is the recipient asked to prepare?|Three material samples~Demande explicite.|A laptop~Le fournisseur l’apporte.|A carrying case~Offert sous condition.|An order before the visit~Aucun engagement préalable.
numbers|How long is the demonstration expected to take?|Ninety minutes~Durée indiquée.|Two weeks~Période de l’offre après visite.|Twelve days~Date possible, pas durée.|Three hours~Nombre d’échantillons, pas durée.
conditions|When will the carrying case be included free?|If a meter is ordered within two weeks of the visit~Condition d’achat et délai.|Whenever a demonstration is booked~Aucun achat obligatoire, mais le cadeau dépend de l’achat.|If three meters are ordered~Trois échantillons, pas trois appareils.|Only if the visit is on 8 June~Les deux dates sont possibles.`);
read('Text message exchange — catering',`09:15 Priya: The client has confirmed 42 people for tomorrow's workshop. Can you change the lunch order?
09:17 Tom: Yes. We ordered 36 standard lunches and six vegetarian lunches. That's already 42.
09:18 Priya: I've just noticed four of the attendees need gluten-free meals. They're not among the vegetarians.
09:20 Tom: I'll ask the caterer to replace four standard lunches with gluten-free ones.
09:22 Priya: Thanks. Keep the delivery at 12:15. We'll serve coffee in the meeting room rather than the foyer because the exhibition stands will still be there.
09:23 Tom: Understood. I'll update the arrangements sheet.`,`
numbers|How many standard lunches are needed after the change?|Thirty-two~36 moins 4 remplacés.|Thirty-six~Nombre initial.|Thirty-eight~Omet les six végétariens.|Forty-two~Total, pas repas standard.
detail|What will remain unchanged?|The delivery time~Maintenu à 12 h 15.|The number of standard lunches~Réduit de quatre.|The coffee location~Déplacé en salle de réunion.|The arrangements sheet~Tom la mettra à jour.
inference|Why will coffee be served in the meeting room?|Exhibition stands occupy the foyer~Cause explicitement donnée.|The caterer has requested it~Décision de Priya.|The client is arriving late~Aucun retard.|The foyer is being cleaned~Pas de nettoyage.`);
read('Website — return policy',`FIRBANK OFFICE SUPPLIES — Returns

Items purchased online may be returned within 30 days of delivery, provided they are unused and in resalable condition. Personalised products, including engraved desk signs, cannot be returned for a change of mind. This restriction does not apply to faulty items. To obtain a return reference, sign in to your account and select the relevant order. Customers are responsible for return postage unless the product was faulty or the wrong item was supplied. Refunds are issued to the original payment method within ten working days of receipt at our warehouse. We do not offer exchanges. Please return the original item and place a separate order if you need a different product.`,`
conditions|Which item cannot be returned simply because a customer changed their mind?|An engraved desk sign~Produit personnalisé explicitement exclu.|An unused ordinary stapler~Retournable dans les 30 jours.|A faulty customised product~Exception pour défaut.|An unused ordinary notebook~Produit standard retournable.
detail|How do customers obtain a return reference?|Select the order in their account~Procédure indiquée.|Call their bank~Remboursement par moyen initial, pas référence bancaire.|Visit the warehouse~Pas de déplacement demandé.|Place a new order first~Nécessaire seulement si remplacement souhaité.
conditions|When does Firbank cover return postage?|When an incorrect item was delivered~Exception explicite.|When a customer prefers another colour~Changement d’avis, frais client.|Whenever the item costs over £30~Aucun seuil monétaire.|When the customer orders again~Aucun lien avec les frais.
vocab|The word “resalable” is closest in meaning to|Suitable for sale again~Signifie pouvant être revendu.|Already discounted~Pas de réduction impliquée.|Made to order~Personnalisé, autre sens.|Temporarily unavailable~Indisponibilité, autre sens.`);
read('Memo — staff mentoring',`To: Department heads
From: People Development
Subject: New mentoring programme

From January, new staff may request a mentor from another department. Mentors will help them understand the organisation's procedures and identify useful contacts, but they will not conduct performance assessments. Each pair should arrange a 30-minute meeting every fortnight during the first three months of employment. [1] After that period, meetings may continue if both participants agree. [2] Department heads should nominate experienced staff who are willing to take on this role by 18 December. [3] We will run two briefing sessions for the nominated mentors in early January. [4] A short evaluation will be circulated to participants in April.`,`
detail|What is a mentor expected to help with?|Understanding procedures and finding contacts~Deux missions mentionnées.|Assessing employees' performance~Explicitement exclu.|Authorising annual leave~Non mentionné.|Preparing payroll statements~Non mentionné.
numbers|How frequently should pairs meet initially?|Every two weeks~Every fortnight.|Every week~Deux fois trop fréquent.|Every three months~Durée de la phase initiale.|Every day~Pas de rendez-vous quotidien.
detail|Who should nominate mentors?|Department heads~Destinataires de la demande.|New employees~Ils demandent un mentor, sans nomination.|Payroll staff~Non mentionnés.|External training providers~Non mentionnés.
connectors|Where does this sentence best belong? “These briefings will cover the boundaries of the mentor's role.”|[4]~These briefings reprend les deux sessions mentionnées juste avant.|[1]~Aucune séance d'information présentée.|[2]~Il s’agit des réunions des binômes.|[3]~La nomination précède l'annonce des sessions.`);
read('Double passage — venue hire',`DOCUMENT 1 — LINDEN CENTRE, HIRE OPTIONS
Oak Room: 24 seats, projector included, £120 per half day.
Beech Room: 40 seats, projector £25 extra, £160 per half day.
Elm Room: 60 seats, projector included, £210 per half day.
Tea and coffee: £4 per person. Orders must be confirmed three working days in advance.
A £50 deposit is due within 48 hours after confirmation. Weekday morning sessions run from 9:00 to 13:00.

DOCUMENT 2 — EMAIL
To: Linden Centre bookings
From: Nina Cole
We are organising a training session for 32 branch managers on Wednesday 16 March. We require a projector and morning refreshments for everyone. The Beech Room looks appropriate. Could you confirm availability from 9:00 and send a written quotation? We will arrange payment of the deposit as soon as the booking is confirmed. One colleague has a dietary requirement, which I will send to your catering team separately.`,`
cross|Why is the Oak Room unsuitable?|It cannot accommodate 32 people~Capacité de 24 contre 32 participants.|It lacks a projector~Projecteur inclus.|It cannot be hired in the morning~Créneau matin standard.|It costs more than the Beech Room~£120 contre £160.
numbers|What is the total charge for the room, projector and refreshments?|£313~£160 + £25 + 32 × £4.|£185~Salle et projecteur, sans boissons.|£288~Salle et boissons, sans projecteur.|£210~Tarif de la salle Elm.
detail|What information will Nina send separately?|A dietary requirement~Elle l’adresse au traiteur.|A list of projectors~Le choix est déjà fait.|A new session date~Aucun changement.|The deposit reference~Non mentionné.
conditions|When is the deposit due?|Within 48 hours of booking confirmation~Condition et délai de l’offre.|Three working days before the event~Délai pour les boissons.|At 13:00 on the event day~Heure de fin.|Only after the session~Trop tard.
inference|What is Nina waiting for before arranging the deposit?|Confirmation of the booking~Elle indique as soon as the booking is confirmed.|A dietary refund~Non mentionné.|Delivery of a projector~Pas de livraison préalable.|An invitation from the managers~Elle organise déjà la séance.`);
read('Double passage — delivery change',`DOCUMENT 1 — ORDER CONFIRMATION
Order 60834, Edden Design Studio
8 adjustable task lamps, item L-200, £45 each
Delivery: Thursday 7 July, 08:00–12:00
Address: 18 Market Lane, second-floor studio
Standard delivery is to the building entrance. Carrying items upstairs costs £20 and must be requested before dispatch. Changes to time slots are free until 16:00 on the preceding working day.

DOCUMENT 2 — MESSAGE
From: Daniel West, Edden Design Studio
Sent: Wednesday 6 July, 11:20
We have a client presentation in the studio on Thursday morning. Please change the delivery of order 60834 to the afternoon slot. I'd also like the lamps carried to the studio, as our lift is being serviced. Please confirm the revised total before dispatch. The delivery address and quantity remain the same.`,`
detail|What was ordered?|Eight task lamps~Ligne de commande.|Eight desks~Aucun bureau.|Twenty lift parts~Entretien du bâtiment, autre sujet.|Forty-five lamps~Prix unitaire, pas quantité.
cross|Why can Daniel change the time slot free of charge?|His message was sent before the deadline~Mercredi 11 h 20 avant 16 h.|He requests fewer lamps~Quantité inchangée.|The studio is on the second floor~Ce facteur motive le portage, pas la gratuité.|He has already paid for premium delivery~Aucun paiement premium.
numbers|What is the revised total for lamps and upstairs delivery?|£380~8 × £45 + £20.|£360~Prix sans portage.|£45~Prix unitaire.|£400~Ajoute £40 au lieu de £20.
inference|Why does Daniel request upstairs delivery?|The lift is unavailable~Entretien annoncé.|The address has changed~Adresse inchangée.|The lamps are faulty~Commande neuve, aucun défaut.|The supplier requires it~Service facultatif.
detail|What does Daniel want before dispatch?|Confirmation of the revised total~Demande explicite.|A smaller quantity~Quantité identique.|A different lamp model~Même article.|A new address label with another address~Adresse inchangée.`);
read('Triple passage — professional training',`DOCUMENT 1 — COURSE LIST
Briar Professional Learning, July
7 July: Excel Essentials, 09:00–12:00, £60.
14 July: Data Visualisation, 13:00–16:00, £85.
21 July: Project Scheduling, 09:00–16:00, £140.
28 July: Presentation Skills, 09:00–12:00, £75.
A 10% discount applies to organisations booking three or more places on the same course. Materials are included; lunch is included only with full-day courses.

DOCUMENT 2 — EMAIL
From: Ruth Miles, Operations
To: Training bookings
Please reserve three places on the 21 July course for our scheduling team. Two staff already completed Excel training last month. Our third colleague is new and will attend the same scheduling course so they can work together. Please invoice us using PO 4197.

DOCUMENT 3 — CONFIRMATION
Your three Project Scheduling places are confirmed. The course will take place in Suite 3 at Hill House rather than in our usual building. Please arrive 15 minutes early to sign in. The trainer will email a short preparatory exercise one week before the course. No laptop is needed.`,`
cross|Which course will Ruth's team attend?|Project Scheduling~21 juillet, confirmé dans les documents 2 et 3.|Excel Essentials~Deux employés l’ont déjà suivi.|Data Visualisation~14 juillet, non choisi.|Presentation Skills~28 juillet, non choisi.
numbers|How much will the three places cost after the discount?|£378~3 × £140 × 0,90.|£420~Sans remise.|£126~Prix d’une seule place après remise.|£345~Calcul basé sur un tarif erroné.
cross|What is included on the chosen course?|Lunch~Journée complète, contrairement aux demi-journées.|A laptop for each attendee to keep~Aucun ordinateur remis.|Transport to the training venue~Non mentionné.|An overnight stay~Non mentionné.
detail|Where should the team go?|Suite 3 at Hill House~Lieu modifié dans la confirmation.|The provider's usual building~Explicitement remplacé.|The operations department~Service de Ruth, pas lieu.|A virtual meeting~Formation sur place.
numbers|What time should the team arrive?|8:45~Début à 9 h, quinze minutes avant.|9:00~Heure de début, pas arrivée demandée.|13:00~Heure d’un autre cours.|8:15~Quarante-cinq minutes trop tôt.`);
read('Triple passage — stock management',`DOCUMENT 1 — STOCK REPORT, 4 October
Item T12, printer toner: 5 units. Reorder level: 8.
Item P14, A4 paper: 22 boxes. Reorder level: 15.
Item E09, envelopes: 3 packs. Reorder level: 6.
Purchasing rule: order when stock is below the reorder level. Order enough to restore stock to twice the reorder level.

DOCUMENT 2 — SUPPLIER EMAIL
Our toner T12 is currently backordered until 18 October. Compatible item T13 is available immediately at the same price and works with all printers listed for T12. Envelopes E09 can be dispatched today. Paper P14 is in stock. Orders placed before 14:00 will arrive the next working day.

DOCUMENT 3 — INTERNAL CHAT, 4 October, 10:30
Maya: We're printing the annual brochures next week, so please order the compatible toner instead of waiting. We won't need extra paper this month.
Colin: I'll order the quantities specified by the stock policy and check the printer model list before paying.
Maya: Good. Please add the envelopes to the same order.`,`
cross|Which item does not need reordering under the policy?|A4 paper~22 cartons, au-dessus du seuil de 15.|T12 toner~5 below 8.|E09 envelopes~3 below 6.|The toner replacement~Nécessaire pour remplacer le toner indisponible.
numbers|How many compatible toner units will Colin order?|Eleven~Stock cible 2 × 8 = 16 ; 16 − 5 = 11.|Eight~Seuil, pas quantité à commander.|Sixteen~Stock cible total.|Five~Stock actuel.
numbers|How many packs of envelopes should be ordered?|Nine~2 × 6 − 3 = 9.|Six~Seuil de réapprovisionnement.|Three~Stock restant.|Twelve~Stock cible, sans déduire le stock.
inference|Why does Maya want the compatible toner?|The original toner will not arrive in time~Brochures la semaine suivante, original attendu le 18.|The compatible toner is cheaper~Même prix.|The printer has been replaced~Aucun remplacement.|The original toner has the wrong colour~Aucune question de couleur.
conditions|What must Colin do to receive the order the next working day?|Place it before 2 p.m.~Condition du fournisseur.|Wait until 18 October~Seulement pour T12 en rupture.|Order extra paper~Non nécessaire.|Collect it in person~Livraison prévue.`);
read('Triple passage — exhibition logistics',`DOCUMENT 1 — EXHIBITOR MANUAL
Riverdale Trade Show, 12–13 November
Set-up: 11 November, 08:00–18:00.
Public opening: 12 November, 10:00–17:00.
Dismantling: 13 November, 17:30–20:00.
Vehicles unloading at the service gate must book a 30-minute slot. Exhibitors may enter via the staff entrance from 08:30 on public days.

DOCUMENT 2 — DELIVERY CONFIRMATION
Stand D18, Grove Lighting
11 November, 15:00–15:30, service gate
Contents: six display panels, two crates of lamps.
Please have a representative ready to accept the load. The carrier cannot provide assembly services.

DOCUMENT 3 — MESSAGE FROM LENA, GROVE LIGHTING
Our installation team arrives at 16:00 on 11 November. Jake, please meet the delivery at the service gate and take the crates to D18. I have asked the organiser to provide a trolley. We must test all the lamps before the set-up period ends. On the first public day, I'll meet you at the staff entrance at 08:45. Please bring the exhibitor passes, which I left in the blue folder.`,`
cross|When should Jake be at the service gate?|Before 15:00 on 11 November~Créneau de livraison 15 h–15 h 30 et demande de réception.|At 16:00 on 11 November~Arrivée de l’équipe, trop tard pour la livraison.|At 08:45 on 12 November~Rendez-vous du jour public.|At 17:30 on 13 November~Démontage.
inference|Why did Lena request a trolley?|To move the delivered equipment to the stand~Caisses à transporter de la porte à D18.|To display the lamps to customers~Le chariot sert au transport.|To replace the delivery vehicle~Pas de remplacement.|To dismantle the stand before opening~Démontage après salon.
cross|Who is expected to assemble the display?|The installation team~Le transporteur ne monte pas, l’équipe arrive à 16 h.|The delivery driver~Service exclu.|The visitors~Ils arrivent après montage.|The organiser's security staff~Non mentionnés.
numbers|By what time must the lamps be tested?|18:00 on 11 November~Fin du montage selon manuel.|17:00 on 12 November~Fin du premier jour public.|20:00 on 13 November~Fin du démontage.|08:30 on 12 November~Entrée exposants, après le montage.
detail|What does Jake need to bring on the first public day?|Exhibitor passes~Dans le dossier bleu.|A trolley~Déjà demandé pour la livraison.|The six display panels~Livrés la veille.|A new booking confirmation~Aucune nouvelle réservation.`);
g.HTExamBank={questions,groups,counts,version:1};
})(typeof window==='undefined'?globalThis:window);
