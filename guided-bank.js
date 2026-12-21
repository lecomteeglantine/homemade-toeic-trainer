/* Original guided exercise bank, release 50. All scripts and texts fictional. */
(function(g){"use strict";
const groups=[],questions=[];
function add(part,title,support,rows,visual="",image=""){
 const group={id:"G"+(groups.length+1),part,title,support,visual,image,ids:[]};groups.push(group);
 for(const line of rows.trim().split("\n")){
  const [stem,opts,answer,hint,feedback]=line.split("|");
  const q={id:"GUIDED-"+String(questions.length+1).padStart(3,"0"),n:questions.length+1,part,group:group.id,stem,opts:opts.split("~"),answer:"ABCD".indexOf(answer),hint,feedback:feedback.split("~")};
  group.ids.push(q.id);questions.push(q);
 }
}
function photo(n,title,opts,a,hint,feedback){add(1,title,"","Which statement best describes the photograph? |"+opts+"|"+a+"|"+hint+"|"+feedback,"","images/guided/photo-"+n+".jpg")}
photo(1,"Office","A woman is talking on the phone.~A woman is sitting at her desk.~A closed laptop is on the desk.~The filing cabinet is being emptied.","C","Repère les gestes et la position des objets. Compare les verbes d’action aux états décrits.","Le téléphone est posé, personne ne l’utilise.~La femme est debout.~L’ordinateur portable est fermé sur le bureau.~Les classeurs restent rangés dans le meuble.");
photo(2,"Warehouse","Some boxes are being unpacked.~A worker is operating a forklift.~The shelves have been dismantled.~A loading door is partly open.","D","Distingue les formes passives progressives des états ; examine les équipements et l’accès au bâtiment.","Les cartons sont fermés.~Aucun manutentionnaire ne travaille dans la scène.~Les étagères sont toujours en place.~La grande porte de chargement est partiellement ouverte.");
photo(3,"Meeting","A man is holding up a sheet of paper.~A woman is writing on a whiteboard.~The participants are standing.~Several laptops are being used.","A","Compare les postures et les objets effectivement manipulés. Attention aux actions simplement associées au contexte.","L’homme au centre tient une feuille en hauteur.~Le tableau blanc n’est pas utilisé.~Les participants sont assis.~L’ordinateur visible est fermé.");
photo(4,"Station","The travellers are boarding a train.~Their suitcases are being loaded onto a trolley.~Two people are walking with wheeled suitcases.~A man is sitting on a bench.","C","Écoute les verbes décrivant le déplacement et la manipulation des bagages ; distingue les postures.","Aucun train n’est visible.~Les valises sont tirées directement par leurs poignées.~Les deux personnes se déplacent avec des valises à roulettes.~L’homme au premier plan marche.");
photo(5,"Hotel","A guest is signing a document.~A receptionist is holding out a card.~A man is lifting a suitcase onto the counter.~A woman is making a phone call.","B","Observe les mains, la position des objets et la direction des gestes. Un contexte professionnel ne suffit pas à valider une action.","Le client ne signe rien.~La réceptionniste tend une carte.~La valise est au sol.~La femme ne téléphone pas.");
photo(6,"Workshop","A worker is wearing protective gloves.~A toolbox is being opened.~A man is painting a wall.~Several tools are hanging on a wall.","D","Distingue les outils utilisés de ceux qui sont rangés et observe les vêtements de protection.","Les mains sont nues.~La boîte à outils est fermée.~L’homme travaille sur une pièce métallique.~Plusieurs outils sont suspendus au panneau mural.");
const p2=`Who's covering the reception desk this afternoon?|Until five o'clock.~Maria offered to take over.~It's next to the entrance.|B|Identifie le type d’information demandé : une personne, un lieu ou un horaire. Une réponse indirecte peut convenir.|Indique une heure.~Maria a proposé de prendre le relais : elle est la personne recherchée.~Indique un lieu.
Why hasn't the equipment been delivered yet?|The supplier is waiting for our confirmation.~Yes, it was delivered.~At the storage facility.|A|Repère Why et yet : quel type d’information manque ?|Explique le retard par l’attente d’une confirmation.~Contredit la présupposition sans expliquer le retard.~Donne un lieu et non une cause.
Would you mind sending me the updated schedule?|The meeting room is upstairs.~It was scheduled for Monday.~Of course. I'll email it now.|C|Cherche l’intention réelle de Would you mind + V-ing.|Donne un lieu.~Répète schedule sans répondre à la demande.~Accepte la demande et indique la manière d’agir.
Where can I get my parking permit?|For the next six months.~I parked outside.~Ask someone at the reception desk.|C|Une réponse à Where peut désigner la personne ou le service à consulter.|Durée.~Parle du stationnement, pas du permis.~Indique où et auprès de qui obtenir le document.
Haven't you approved the invoice yet?|It's on the first floor.~I'm still checking the figures.~The approval meeting was upstairs.|B|Repère l’action attendue et son état d’avancement.|Lieu sans rapport.~La vérification est encore en cours, donc la validation n’est pas terminée.~Évoque une réunion sans confirmer la validation.
How long will the maintenance work take?|Approximately three hours.~At three o'clock.~The maintenance office.|A|Différencie How long et When.|Durée attendue.~Heure précise.~Lieu.
Why don't we hold the meeting online instead?|Because the meeting was yesterday.~That's probably more convenient.~The internet bill is due tomorrow.|B|Why don't we introduit-il une vraie question de cause ou une suggestion ?|Raisonne littéralement sur un événement passé.~Réagit favorablement à la suggestion.~Internet est un mot du contexte, mais la facture est hors sujet.
The printer has run out of paper again.|The report was interesting.~About twenty pages.~I'll get another pack from the cupboard.|C|Pour une déclaration, cherche la réaction pratique la plus logique.|Ne résout pas la panne de papier.~Quantité sans action.~Propose de rapporter du papier.
Did you receive the revised quotation?|Yes, it arrived this morning.~The receptionist is on holiday.~The rotation starts next week.|A|Écoute le nom du document et les mots proches phonétiquement.|Confirme la réception.~Receptionist rappelle receive mais désigne une personne.~Rotation ressemble à quotation mais change le sujet.
Would you prefer a window seat or an aisle seat?|Either is fine with me.~The window needs cleaning.~The flight takes two hours.|A|Une question alternative attend un choix ou une absence de préférence.|Les deux sièges conviennent.~Répète window, mais parle du nettoyage.~Durée du vol.
Can you finish the report before lunch?|Lunch is served downstairs.~The report is twelve pages long.~Not unless I get the sales figures soon.|C|Évalue si une condition permet de respecter l’échéance.|Lieu du déjeuner.~Longueur du rapport sans répondre à la possibilité.~Condition nécessaire : obtenir rapidement les chiffres.
Isn't the conference room already booked?|I bought it at the bookshop.~Yes, until four this afternoon.~Conference tickets are quite expensive.|B|La question négative peut appeler une confirmation affirmative.|Bookshop joue sur book sans rapport avec la réservation.~Confirme la réservation et sa durée.~Évoque des billets.
When are the replacement parts expected to arrive?|In the maintenance department.~We ordered six of them.~We're waiting for the courier to confirm.|C|Une réponse indirecte peut expliquer pourquoi une date reste inconnue.|Lieu.~Quantité.~Le transporteur doit confirmer la date.
Shall I reserve a taxi for you?|Thanks, but I'll take the train.~The taxi driver works at night.~The reservation desk is closed.|A|Qui propose d’agir ? Cherche une acceptation ou un refus poli.|Décline l’offre et propose une alternative.~Décrit le chauffeur.~Évoque un service fermé sans répondre à l’offre de façon pertinente.
I thought the training session was taking place today.|The room holds thirty people.~It was postponed until Thursday.~Training manuals are expensive.|B|Le passé de thought annonce souvent une information devenue incorrecte.|Capacité de la salle.~Explique le changement de date.~Prix des manuels.
How many places are still available on the course?|The course lasts six weeks.~Only a couple, I'm afraid.~It takes place at our headquarters.|B|Distingue nombre de places restantes, durée et lieu.|Durée.~Il reste environ deux places.~Lieu.
Could you tell me where the spare keys are kept?|In the locked drawer.~There are three extra copies.~I turned the key clockwise.|A|Dans la question indirecte, repère le mot interrogatif véritable.|Emplacement des clés.~Quantité.~Action sans indication du lieu.
How about rescheduling the interview for next week?|The interviewer has ten years of experience.~It takes about thirty minutes.~Tuesday would work for me.|C|How about + V-ing propose une solution : cherche une réaction.|Décrit le recruteur.~Durée de l’entretien.~Propose un créneau la semaine suivante.
Can I still submit an application?|Yes, the deadline is tomorrow.~I applied for a different position.~The application form has three sections.|A|Still indique une démarche qui reste éventuellement possible.|Le délai n'est pas dépassé.~Candidature d’une autre personne.~Description du formulaire, pas de l’échéance.
Have the auditors checked the accounts?|I opened a savings account last year.~They're reviewing them right now.~There's an audio recording online.|B|Un mot répété n’assure pas une réponse pertinente.|Account dans un sens différent.~La vérification est en cours.~Audio rappelle auditors mais change de sujet.
The delivery truck has broken down.|The driver started work last month.~The boxes are made of cardboard.~We'd better notify the customers about the delay.|C|Identifie le problème et la conséquence pratique.|Présente le chauffeur.~Décrit les cartons.~Propose d’informer les clients du retard probable.
Didn't you receive my email about the revised budget?|The budget has increased by ten per cent.~No, could you resend it?~I revised for the exam yesterday.|B|Le sujet de la question est-il le budget ou la réception du message ?|Parle du budget sans confirmer la réception.~Nie la réception et demande un nouvel envoi.~Revise pour un examen a un autre sens.
Should we print the brochures or send them electronically?|Emailing them would save paper.~The printer is next to the door.~The brochures contain twelve pages.|A|Une préférence peut être donnée sous forme de justification.|Privilégie l’envoi électronique.~Lieu de l’imprimante.~Longueur des brochures.
Are we supposed to wear our identification badges during the visit?|The badges are made of plastic.~The visit starts at ten.~Yes, at all times inside the building.|C|Be supposed to indique ici une règle : cherche sa confirmation.|Matériau des badges.~Heure de la visite.~Confirme l’obligation dans le bâtiment.
Has the lease been renewed?|Yes, we signed the new agreement yesterday.~The leaves are falling early this year.~At least twenty people attended.|A|Écoute précisément lease et les mots proches.|La signature du nouveau contrat confirme le renouvellement.~Leaves signifie feuilles.~At least signifie au moins.`;
for(const row of p2.split("\n")){const stem=row.split("|")[0];add(2,"Question–Response",stem,row);}
function listen(part,title,script,rows,visual=""){add(part,title,script,rows,visual);}
listen(3,"A delayed delivery",`Woman: The office chairs were supposed to arrive this morning, but there's still no sign of them.
Man: I've just spoken to the supplier. Apparently, the driver had a mechanical problem.
Woman: That's unfortunate. We're expecting twelve new employees tomorrow.
Man: I'll ask the facilities team to lend us some chairs until the delivery arrives.`,`
What problem are the speakers discussing?|A shortage of new employees.~A delayed delivery.~A damaged office building.~An incorrect invoice.|B|Compare l’événement prévu et la situation actuelle.|Les employés sont attendus, pas manquants.~Les chaises n'ont pas été livrées.~Aucun dommage immobilier.~Aucune facture évoquée.
Why is the woman concerned?|The supplier has increased its prices.~The office is closing.~A meeting has been cancelled.~New employees are arriving tomorrow.|D|Relie le problème à un événement futur.|Aucun changement tarifaire.~Pas de fermeture.~Aucune annulation.~Les nouveaux employés auront besoin de chaises.
What will the man probably do next?|Contact the facilities team.~Repair the delivery vehicle.~Interview the new employees.~Cancel the order.|A|Repère la solution temporaire proposée en fin de conversation.|Il prévoit de contacter ce service.~La réparation concerne le transporteur.~Aucun entretien prévu.~La commande reste attendue.`);
listen(3,"A conference booking",`Man: Hello. I'd like to add another colleague to our conference booking.
Woman: I'm afraid the morning workshop is fully booked, but there's still space in the afternoon session.
Man: That should be fine. She's particularly interested in the marketing presentation.
Woman: In that case, the afternoon session would be ideal. The presentation begins at two.`,`
What does the man want to do?|Cancel a conference.~Reserve accommodation.~Register an additional participant.~Change the conference venue.|C|Identifie la modification demandée au début.|Aucune annulation.~Pas d'hôtel.~Add another colleague signifie ajouter une participante.~Aucun changement de lieu.
Why is the morning session unavailable?|All the places have been reserved.~The speaker is absent.~The workshop has been cancelled.~The venue is being renovated.|A|Interprète fully booked.|Toutes les places sont prises.~Absence non mentionnée.~Atelier maintenu.~Aucune rénovation.
What does the woman recommend?|Attending a different conference.~Joining the afternoon session.~Watching an online recording.~Arriving before breakfast.|B|Croise disponibilité et centre d’intérêt.|Même conférence.~Présentation marketing à 14 h.~Aucun enregistrement.~Horaire matinal inadapté.`);
listen(3,"A software subscription",`Woman: Have you seen the latest invoice for our project management software? It's considerably higher than last month.
Man: We added five user accounts at the beginning of June.
Woman: But two members of staff have since left the company.
Man: You're right. I'll deactivate their accounts before the next billing cycle.`,`
What are the speakers discussing?|A recruitment campaign.~A computer malfunction.~An employee training session.~An increased software expense.|D|Repère produit et problème.|Aucun recrutement.~Aucune panne.~Aucune formation.~Facture logicielle plus élevée.
Why has the invoice increased?|The software was upgraded.~A payment was made late.~More user accounts were created.~The company purchased new computers.|C|Relie le changement au coût.|Aucune mise à niveau.~Aucun retard.~Cinq comptes supplémentaires.~Aucun achat informatique.
What will the man do?|Hire two employees.~Remove some user accounts.~Cancel the entire subscription.~Request a new invoice immediately.|B|Identifie les comptes devenus inutiles.|Aucun recrutement.~Désactiver les comptes des anciens salariés.~Logiciel toujours utilisé.~Action prévue avant la prochaine facturation.`);
listen(3,"A restaurant reservation",`Woman: Good evening. We have a reservation for six people under the name Parker.
Man: Let me check. Yes, your table is ready, but it's near the entrance.
Woman: Would it be possible to sit somewhere quieter? We're celebrating my colleague's retirement.
Man: Certainly. A larger table in the back room should become available in about ten minutes.`,`
Where does the conversation most likely take place?|At a restaurant.~At a railway station.~At a travel agency.~At a recruitment office.|A|Utilise les indices lexicaux du lieu.|Réservation d’une table.~Aucun trajet.~Aucun voyage.~Aucun recrutement.
Why does the woman request a different table?|The table is too small.~Another guest is arriving.~The lighting is too bright.~She would prefer a quieter location.|D|Distingue taille du groupe et préférence.|Taille non contestée.~Aucun invité supplémentaire.~Éclairage non évoqué.~Somewhere quieter.
What does the man suggest?|Cancelling the reservation.~Moving to another restaurant.~Waiting for a different table.~Ordering food immediately.|C|Repère solution et délai.|Réservation maintenue.~Même restaurant.~Table disponible dans dix minutes.~Aucune commande demandée.`);
listen(3,"A railway connection",`Man: Excuse me. My train to Brighton has been cancelled. Is there another service this morning?
Woman: You could take the ten-fifteen train and change at Gatwick Airport.
Man: Would I need to buy another ticket?
Woman: No. Your original ticket is valid on that service because of the cancellation.`,`
What problem does the man have?|He has lost his luggage.~His train has been cancelled.~His ticket has expired.~He has missed his connection.|B|Identifie la perturbation du trajet initial.|Bagages non évoqués.~Annulation explicite.~Billet encore valable.~Correspondance future.
What does the woman recommend?|Taking a train that requires a change.~Travelling by coach.~Waiting until the evening.~Flying to Brighton.|A|Repère les étapes du trajet proposé.|Changement à Gatwick Airport.~Aucun autocar.~Service à 10 h 15.~Trajet ferroviaire.
What does the woman say about his original ticket?|It must be exchanged.~It is valid only on the cancelled train.~It must be upgraded.~It can be used on the replacement service.|D|Écoute la réponse à la demande de nouveau billet.|Aucun échange nécessaire.~Billet valable sur l'autre service.~Aucun surclassement nécessaire.~Valid on that service.`);
listen(3,"A job interview",`Woman: We've received several applications for the regional sales manager position.
Man: Have you shortlisted any candidates?
Woman: Three so far. One has already managed an international sales team, which could be particularly useful.
Man: Definitely. Let's invite that person for an interview first.`,`
What are the speakers doing?|Organising a business trip.~Evaluating sales figures.~Reviewing job applications.~Preparing a marketing campaign.|C|Exploite le vocabulaire du recrutement.|Aucun voyage.~Aucun chiffre.~Candidatures et présélection.~Aucune campagne.
What makes one candidate particularly attractive?|A university qualification.~International management experience.~Immediate availability.~Knowledge of accounting software.|B|Repère le critère valorisé.|Diplôme non évoqué.~Gestion d’une équipe internationale.~Disponibilité inconnue.~Comptabilité non mentionnée.
What will probably happen next?|A candidate will be invited for an interview.~The vacancy will be withdrawn.~All applicants will be rejected.~The sales team will be reorganised.|A|Repère la décision finale.|Invitation prioritaire.~Recrutement maintenu.~Candidatures retenues.~Aucune réorganisation.`);
listen(3,"A training room",`Woman: We need a room for tomorrow's customer service workshop. There'll be eighteen participants.
Man: The equipment has already been prepared in Room A, but that room only seats twelve.
Woman: We're showing several training videos, so we'll also need a projector.
Man: Let's check the room directory for a larger room with the right equipment.`,`
What event are the speakers organising?|A recruitment interview.~A product exhibition.~A board meeting.~A staff training workshop.|D|Identifie l’objectif de réservation.|Aucun candidat.~Aucune exposition.~Pas de conseil d’administration.~Atelier de formation au service client.
Look at the graphic. Which room meets both requirements?|Room B.~Room D.~Room C.~Room A.|C|Vérifie capacité et disponibilité du vidéoprojecteur.|Capacité suffisante, mais pas de projecteur.~Capacité insuffisante.~Les deux critères sont satisfaits.~Capacité insuffisante.
Why is a projector necessary?|To show training videos.~To display financial results.~To introduce job candidates.~To hold a video conference.|A|Relie le matériel à l’activité.|Vidéos de formation.~Aucun bilan financier.~Aucun recrutement.~Aucune visioconférence.`, "Room | Capacity | Projector\nA | 12 | Yes\nB | 20 | No\nC | 24 | Yes\nD | 15 | Yes");
listen(3,"A hotel complaint",`Man: I'm staying in Room 214, and there's a problem with the air conditioning.
Woman: I'm sorry about that. Have you tried adjusting the temperature?
Man: Several times, but the room is still too warm.
Woman: I'll send a technician upstairs. If the problem can't be resolved quickly, we'll provide another room.`,`
What is the man complaining about?|Noise from other guests.~An uncomfortable room temperature.~Missing toiletries.~An incorrect room rate.|B|Identifie équipement et conséquence.|Bruit non mentionné.~Chambre trop chaude.~Aucun produit manquant.~Aucun problème tarifaire.
What has the man already attempted?|Moving to another hotel.~Calling a technician.~Opening the room's door.~Changing the temperature setting.|D|Repère la première solution qui a échoué.|Toujours dans l'hôtel.~Intervention à venir.~Action non évoquée.~Plusieurs réglages essayés.
What alternative solution is offered?|A full refund.~Free meals.~Accommodation in a different room.~A later checkout time.|C|If rend cette solution conditionnelle.|Aucun remboursement.~Aucun repas.~Changement de chambre si nécessaire.~Horaire non évoqué.`);
listen(3,"A marketing campaign",`Woman: Our online advertising campaign generated a lot of website traffic, but relatively few purchases.
Man: Perhaps the checkout process is too complicated.
Woman: That's possible. Several customers mentioned having problems entering their payment details.
Man: Let's ask the web development team to investigate before we spend more money on advertising.`,`
What disappointed the speakers?|The small number of purchases.~The number of website visitors.~The quality of the advertisements.~The cost of the products.|A|Repère l’opposition introduite par but.|Peu d’achats.~Trafic élevé.~Qualité non évaluée.~Prix non évoqués.
What might be causing the problem?|A shortage of products.~A lack of customer interest.~Difficulties completing online payments.~Slow delivery services.|C|Relie commentaires et étape du processus.|Aucun problème de stock.~Trafic important, cause non établie.~Difficultés de paiement.~Aucun retard de livraison.
What does the man suggest?|Increasing the advertising budget.~Having the website examined.~Reducing product prices.~Opening another shop.|B|Identifie l’action avant toute nouvelle dépense.|Dépenses différées.~Intervention de l’équipe web.~Prix non discutés.~Aucune ouverture.`);
listen(3,"A business trip",`Man: I need to be in Edinburgh for a meeting at eleven tomorrow.
Woman: The earliest flight arrives at nine, but the airport is quite far from the city centre.
Man: What about travelling by train this evening?
Woman: That would be more reliable. You could stay near the meeting venue overnight.`,`
What is the man's main objective?|Visiting a tourist attraction.~Booking a holiday.~Meeting someone at the airport.~Attending a business meeting.|D|Distingue transport et objectif.|Tourisme non évoqué.~Voyage professionnel.~Rendez-vous en ville.~Réunion à 11 h.
What concern does the woman raise about flying?|The flight is too expensive.~Travelling from the airport may take time.~No seats are available.~The airport is closed.|B|Croise l'heure d’arrivée et le trajet restant.|Prix non évoqué.~Éloignement du centre-ville.~Disponibilité non contestée.~Vol prévu.
What alternative is discussed?|Taking a train and staying overnight.~Attending the meeting remotely.~Postponing the meeting.~Hiring a car at the airport.|A|Repère les deux composantes de la solution.|Train la veille et hébergement.~Aucune réunion à distance.~Horaire maintenu.~Aucune location.`);
listen(3,"An office supply order",`Woman: We're running low on A4 paper. Could you order twenty packs?
Man: Certainly. We also need printer cartridges, but we're trying to keep the total below three hundred pounds.
Woman: Order just the paper and one black cartridge for now.
Man: All right. I'll place the order today.`,`
Why are the speakers placing an order?|To replace damaged furniture.~To prepare conference gifts.~To replenish office supplies.~To purchase computer software.|C|Interprète running low on.|Aucun mobilier.~Aucun cadeau.~Renouveler les fournitures.~Aucun logiciel.
Look at the graphic. How much will the order cost?|£245.~£180.~£265.~£310.|A|Sélectionne produits et quantités finalement retenus.|20 × 9 + 65 = 245.~Papier seul.~Papier et cartouche couleur.~Papier et deux cartouches noires.
Why does the woman limit the order?|The storage room is full.~The printer is broken.~The supplier is closing.~The department has a spending limit.|D|Identifie la contrainte.|Stockage non évoqué.~Panne non signalée.~Fermeture non mentionnée.~Objectif budgétaire inférieur à 300 livres.`,"Product | Unit price\nA4 paper pack | £9\nBlack cartridge | £65\nColour cartridge | £85\nNotebook | £4");
listen(3,"A workshop schedule",`Man: I'd like to enrol in the time management workshop, but I have a departmental meeting until eleven.
Woman: The first session starts at ten, and late arrivals aren't permitted.
Man: Is there another session this afternoon?
Woman: Yes. Session 3 covers exactly the same material.`,`
What prevents the man from attending the first workshop?|The session is fully booked.~He has another professional commitment.~He has not paid the fee.~He is travelling abroad.|B|Cherche la contrainte horaire.|Disponibilité non évoquée.~Réunion jusqu’à 11 h.~Aucun paiement.~Aucun voyage.
Look at the graphic. When should the man attend?|At 10:00.~At 11:30.~At 14:00.~At 15:30.|C|Croise heure et thème.|Chevauchement.~Mauvais thème.~Même formation après réunion.~Thème différent.
What does the woman mean by exactly the same material?|Participants must bring the same equipment.~Both workshops take place in the same room.~The price has not changed.~The alternative session covers the same content.|D|Repère ce que garantit l’expression.|Aucun équipement exigé.~Salle non précisée.~Tarif non évoqué.~Contenu identique.`,"Session | Topic | Time\n1 | Time management | 10:00\n2 | Negotiation skills | 11:30\n3 | Time management | 14:00\n4 | Customer relations | 15:30");
listen(3,"A customer enquiry",`Woman: Hello. I ordered a desk lamp from your website last week, but I received the wrong model.
Man: I'm sorry about that. Could you give me your order reference?
Woman: Certainly. I'd like to keep the lamp if possible, provided you refund the price difference.
Man: I'll check whether we can arrange a partial refund.`,`
Why is the customer contacting the company?|An incorrect product was delivered.~A payment was rejected.~An item arrived damaged.~The delivery was late.|A|Identifie l’écart entre commande et produit.|Modèle incorrect.~Paiement non contesté.~Aucun dommage.~Retard non mentionné.
What does the customer request?|A complete replacement order.~A refund for part of the purchase price.~A different delivery address.~A discount on a future order.|B|Repère la condition introduite par provided.|Le client envisage de conserver la lampe.~Remboursement de la différence.~Adresse non contestée.~Achat actuel.
What will the employee probably do next?|Immediately cancel the order.~Send another lamp without discussion.~Verify whether the requested refund is possible.~Refuse all compensation.|C|Distingue décision définitive et vérification.|Annulation non proposée.~Aucun envoi promis.~Faisabilité à vérifier.~Aucun refus.`);
listen(4,"Airport announcement","Passengers travelling to Dublin, please note that your flight will now leave from gate sixteen rather than gate eight. The departure time remains unchanged. If you require special assistance, please speak to our staff at gate sixteen.",`
What has changed?|The destination.~The boarding gate.~The departure time.~The airline.|B|Écoute rather than et unchanged.|Dublin reste la destination.~Le numéro de porte change.~Horaire inchangé.~Compagnie non mentionnée.
Where should passengers go?|Gate 6.~Gate 8.~Gate 16.~The ticket office.|C|Repère la nouvelle information après now.|Numéro incorrect.~Ancienne porte.~Nouvelle porte annoncée.~Bureau non indiqué.
Who should speak to staff?|Passengers needing assistance.~All passengers.~People buying tickets.~Passengers arriving late.|A|Repère la condition if.|Assistance spécifique.~Pas tous.~Achat non évoqué.~Retard non évoqué.`);
listen(4,"Supplier message","This is Westbrook Office Supplies. The twenty desks you ordered are currently out of stock. We can supply a similar model at the same price, or you can wait until Friday for the original model. Please call us to confirm your preference.",`
Why is the speaker calling?|To confirm payment.~To change an address.~To advertise chairs.~To discuss an unavailable item.|D|Repère out of stock.|Paiement absent.~Adresse absente.~Chaises absentes.~Bureaux indisponibles.
What is offered?|A similar model at no extra cost.~A free chair.~A full refund.~An earlier delivery of the original model.|A|Compare les conditions des alternatives.|Même prix pour modèle similaire.~Aucun cadeau.~Remboursement non proposé.~Original vendredi.
What should the listener do?|Pay again.~State a preference.~Cancel the order.~Visit the warehouse.|B|Écoute la dernière demande.|Aucun nouveau paiement.~Confirmer son choix.~Annulation non demandée.~Visite non demandée.`);
listen(4,"Safety training","This morning we will cover emergency procedures and protective equipment. After lunch, there will be practical exercises. Even if you completed the online course, you must take today's assessment. Once you have passed, you may leave.",`
What happens after lunch?|An online course.~A lunch meeting.~Practical exercises.~Equipment delivery.|C|Repère le marqueur temporel after.|Cours déjà possible.~Réunion non prévue.~Exercices pratiques.~Livraison absente.
Who must take the assessment?|Only new recruits.~Only instructors.~People who missed lunch.~Everyone, including online learners.|D|Interprète even if.|Pas seulement nouveaux.~Pas seulement formateurs.~Déjeuner sans rapport.~Même ceux ayant suivi le cours en ligne.
When may participants leave?|Before lunch.~After passing the assessment.~After reading the handbook.~At noon.|B|Repère once.|Trop tôt.~Réussite exigée.~Manuel non mentionné.~Midi non indiqué.`);
listen(4,"Museum announcement","Welcome to the City Museum. Our industrial design exhibition is on the second floor. Flash photography is prohibited throughout the museum, and no photographs may be taken in the final gallery. Guided tours are included in your admission ticket.",`
Where is the exhibition?|On the second floor.~Outside the museum.~In the basement.~On the ground floor.|A|Écoute l’indication d’étage.|Second floor.~Pas dehors.~Pas au sous-sol.~Pas au rez-de-chaussée.
What is special about the final gallery?|Flash is permitted.~Visitors must book.~It closes early.~All photography is forbidden.|D|Distingue interdiction générale et exception.|Sens inverse.~Réservation absente.~Horaire absent.~Aucune photo autorisée.
What is included in admission?|A guidebook.~A guided tour.~Lunch.~A souvenir.|B|Repère included.|Guide papier absent.~Visite guidée comprise.~Repas absent.~Souvenir absent.`);
listen(4,"Business news","Greenfield Electronics has announced a new distribution centre in Manchester, due to open next spring. It will speed up deliveries and create eighty jobs. Construction is already underway, and recruitment will begin in January.",`
What is the announcement about?|A store closure.~A new product.~A new distribution centre.~A merger.|C|Repère l’objet principal de l’annonce.|Aucune fermeture.~Aucun produit.~Nouveau centre.~Fusion absente.
What benefit is expected?|Faster deliveries.~Lower taxes.~Fewer jobs.~Longer opening hours.|A|Écoute will et les effets annoncés.|Livraisons accélérées.~Fiscalité absente.~80 emplois créés.~Horaires absents.
When will recruitment start?|Next spring.~Today.~After opening.~In January.|D|Distingue ouverture et recrutement.|Date ouverture.~Travaux en cours.~Pas après ouverture.~Janvier.`);
listen(4,"Conference update","There is a change to today's programme. Dr Mitchell's talk originally scheduled for nine o'clock will exchange places with the afternoon digital communication session. All other sessions remain at their advertised times.",`
Which session now starts at nine?|International Markets.~Digital Communication.~Closing remarks.~Lunch.|B|Croise exchange places et le programme.|Reste 10h30.~Échange avec 9h.~Reste 15h.~Reste midi.
When will Dr Mitchell speak?|10:30.~12:00.~15:00.~13:15.|D|Retrouve le créneau de la séance échangée.|Autre séance.~Déjeuner.~Clôture.~Ancien créneau digital.
Which session is unaffected?|International Markets.~Dr Mitchell's talk.~Digital Communication.~Both exchanged talks.|A|All other exclut les deux séances modifiées.|10h30 inchangé.~Déplacée.~Déplacée.~Les deux changent.`,"Programme : 09:00 Dr Mitchell\n10:30 International Markets\n12:00 Lunch\n13:15 Digital Communication\n15:00 Closing");
listen(4,"Store announcement","We will close fifteen minutes earlier than usual today to complete our annual stocktake. Customers collecting online orders may do so until closing time. We will reopen at our usual time tomorrow.",`
Why will the store close early?|Staff training.~A power cut.~A stocktake.~A public holiday.|C|Écoute to + verbe et le motif.|Formation absente.~Panne absente.~Inventaire annuel.~Jour férié absent.
Until when can orders be collected?|Noon only.~Until closing time.~Tomorrow only.~One hour before closing.|B|Repère until.|Midi absent.~Jusqu’à fermeture.~Aujourd’hui aussi.~Pas une heure avant.
What will happen tomorrow?|Normal opening hours resume.~The shop stays closed.~Online orders stop.~The stocktake starts.|A|Distingue today et tomorrow.|Horaire habituel.~Réouverture annoncée.~Commandes non suspendues.~Inventaire aujourd’hui.`);
listen(4,"Job advert","Westfield is recruiting a part-time customer service assistant. Previous experience is welcome but not essential, as full training is provided. Applicants must be available two evenings a week. Applications close on January twenty-third.",`
What is advertised?|A course.~A full-time job.~A delivery service.~A part-time vacancy.|D|Repère recruiting et part-time.|Formation liée au poste.~Temps partiel.~Service non vendu.~Poste à temps partiel.
What is required?|Previous experience.~A diploma.~Availability two evenings a week.~A driving licence.|C|Distingue welcome et must.|Souhaitée, pas obligatoire.~Diplôme absent.~Disponibilité obligatoire.~Permis absent.
What is the application deadline?|January 13.~January 23.~February 23.~January 30.|B|Écoute le nombre ordinal.|13 incorrect.~23 janvier.~Mauvais mois.~30 incorrect.`);
listen(4,"Equipment rental","Our weekend rates cover both Saturday and Sunday. Please return all equipment before closing on Sunday. Late returns incur an extra daily fee. For example, if you need to clean carpets over the weekend, check the weekend price on our list.",`
How much is a weekend carpet cleaner rental?|£50.~£30.~£60.~£34.|A|Croise équipement et colonne weekend.|Tarif weekend.~Tarif jour.~Autre outil.~Autre outil.
What must customers do on Sunday?|Renew online.~Pay a deposit.~Return equipment before closing.~Collect equipment.|C|Écoute la consigne return.|Renouvellement absent.~Caution absente.~Retour avant fermeture.~Collecte non indiquée.
What happens if equipment is returned late?|The weekend fee is waived.~Nothing happens.~The rental is cancelled.~An additional daily charge applies.|D|Repère incur.|Pas de remise.~Conséquence financière.~Annulation absente.~Frais journaliers supplémentaires.`,"Equipment | Daily | Weekend\nPressure washer | £35 | £60\nHedge trimmer | £20 | £34\nCarpet cleaner | £30 | £50\nDrill | £15 | £25");
listen(4,"Staff briefing","Our customer satisfaction ratings have improved this year, but our response times are still slower than those of our competitors. We are introducing a new enquiry management system to address this problem. Staff training will take place next month.",`
What has improved?|Product quality.~Customer satisfaction.~Delivery costs.~Staff attendance.|B|Repère le sujet de have improved.|Qualité produit absente.~Satisfaction en hausse.~Coûts absents.~Présence absente.
What problem remains?|Slow response times.~Too few products.~High rent.~Poor training attendance.|A|Après but, identifie le problème.|Réponses plus lentes.~Produits absents.~Loyer absent.~Présence absente.
What will happen next month?|A survey.~A price increase.~Staff training.~A store opening.|C|Repère le futur et next month.|Enquête non annoncée.~Prix absents.~Formation prévue.~Ouverture absente.`);
const p5=`
Reimbursement claims must be submitted ___ five working days of the trip.|during~within~until~among|B|Délai maximal après un événement.|During situe pendant une période.~Within fixe un délai maximal.~Until introduit une échéance, pas une durée ainsi construite.~Among indique au milieu de plusieurs éléments.
The board expressed its ___ with the results.|satisfy~satisfactory~satisfaction~satisfied|C|Après its, cherche un nom.|Verbe.~Adjectif.~Nom approprié.~Participe/adjectif.
If the supplier had confirmed the order, we ___ it yesterday.|would have dispatched~will dispatch~dispatch~would dispatch|A|Condition passée irréelle : past perfect puis modal perfect.|Third conditional.~Futur incompatible.~Présent incompatible.~Conditionnel sans perfect.
The revised plan takes customer feedback into ___.|notice~consider~thought~account|D|Collocation take into + nom.|Take notice of diffère.~Verbe.~Expression incorrecte.~Take into account.
We have very ___ information about the delay.|few~little~many~several|B|Information est indénombrable.|Few avec pluriel dénombrable.~Little avec indénombrable.~Many avec pluriel.~Several avec pluriel.
Since joining us in March, she ___ three projects.|has completed~completes~had completed~is completing|A|Since relie passé et présent.|Present perfect.~Présent simple inadéquat.~Past perfect sans repère passé.~Progressif ne marque pas trois réalisations.
___ the unexpected increase in costs, profits remained stable.|Although~Because~Despite~Therefore|C|Concession suivie d’un groupe nominal.|Although exige une proposition.~Because seul exige une proposition.~Despite + nom.~Therefore connecteur, pas préposition.
All permanent staff are ___ for the discount.|available~suitable~reliable~eligible|D|Droit à un avantage : collocation for.|Disponible.~Convenable.~Fiable.~Éligible.
All applications must ___ by Friday.|be received~receive~receiving~have receiving|A|Applications subissent l’action : modal + passif.|Must be + participe.~Actif inadapté.~Forme non finie après modal.~Structure incorrecte.
The consultant ___ recommendations we adopted will return next month.|who~whose~whom~which|B|Lien de possession avec recommendations.|Sujet.~Possession.~Complément humain.~Antécédent non humain.
The new system operates ___ than the old one.|efficient~most efficiently~efficiently~more efficiently|D|Comparatif d’adverbe avec than.|Adjectif.~Superlatif.~Positif.~Comparatif correct.
The requested model is currently out of ___.|order~service~stock~supply|C|Disponibilité commerciale.|Out of order = en panne.~Out of service = hors service.~Out of stock = épuisé.~Collocation incorrecte.
We would appreciate your ___ us of any changes.|inform~informing~informed~information|B|Après your, action nominalisée.|Infinitif nu incorrect.~Gérondif.~Participe incorrect.~Nom ne prend pas us ainsi.
The manager is responsible ___ staff training.|for~to~with~about|A|Préposition régie par responsible.|Responsible for.~Responsible to désigne supérieur hiérarchique.~With incorrect.~About incorrect.
The warranty remains valid ___ regular maintenance is carried out.|unless~even though~whereas~provided that|D|Cherche une condition positive.|Unless inverse la condition.~Concession.~Contraste.~À condition que.
Keep your receipt as ___ of purchase.|evidence for~approval~proof~notice|C|Collocation as ... of purchase.|Préposition supplémentaire inadaptée.~Approbation.~Proof of purchase.~Avis.
He may already ___ the office.|have left~leaving~left~has left|A|Modal + perfect pour possibilité passée.|May have + participe.~Construction incorrecte.~Participe sans auxiliaire.~Has après modal impossible.
Neither of the two locations ___ our requirements.|meet~meets~meeting~have met|B|Neither commande ici le singulier formel.|Pluriel.~Singulier.~Verbe non conjugué.~Accord pluriel.
We have decided to put ___ the introduction until February.|up~on~off~out|C|Phrasal verb pour reporter.|Put up = ériger/héberger.~Put on = mettre.~Put off = reporter.~Put out = éteindre.
This software was ___ designed for small businesses.|specific~specification~specify~specifically|D|Un adverbe modifie designed.|Adjectif.~Nom.~Verbe.~Adverbe.
By the time the auditor arrived, we ___ the documents.|prepare~had prepared~will prepare~are preparing|B|Antériorité par rapport à un passé.|Présent.~Past perfect.~Futur.~Présent progressif.
Our priority is to ___ customer satisfaction.|improving~improvement~improved~improve|D|Après to infinitif, base verbale.|Gérondif.~Nom.~Participe.~Base verbale.
The flight was cancelled ___ severe weather.|because of~although~because~since|A|Cause suivie d’un nom.|Because of + nom.~Although + proposition.~Because + proposition.~Since + proposition temporelle/causale.
Cameras were installed ___ unauthorised access.|prevented~preventing from~to prevent~prevention|C|Exprimer le but.|Participe sans lien.~Construction incorrecte.~Infinitif de but.~Nom sans préposition.
The number of hours worked ___ recorded automatically.|are~is~were~have been|B|Sujet : the number, singulier.|Accord pluriel.~Singulier.~Pluriel et passé.~Pluriel.
Either party may ___ this agreement by giving notice.|terminate~attend~arrange~appoint|A|Sens juridique : mettre fin au contrat.|Terminate = résilier.~Attend = assister.~Arrange = organiser.~Appoint = nommer.
The list of approved suppliers ___ every month.|update~are updated~updating~is updated|D|Sujet list singulier et passif.|Actif sans accord.~Sujet singulier.~Forme non finie.~Passif singulier.
Please provide copies of your relevant professional ___, such as an accounting certificate.|appointments~subscriptions~qualifications~reservations|C|Exemple : certificat professionnel.|Rendez-vous.~Abonnements.~Qualifications.~Réservations.
The device is compatible ___ most operating systems.|with~for~at~on|A|Collocation compatible + préposition.|Compatible with.~For incorrect.~At incorrect.~On incorrect.
Demand increased sharply. ___, we hired more staff.|Nevertheless~Consequently~Similarly~Otherwise|B|Lien de conséquence.|Contraste.~Conséquence.~Similarité.~Alternative.`;
for(const row of p5.trim().split("\n"))add(5,"Incomplete sentence","",row);
add(6,"Parking notice",`To: All staff
The car park will be resurfaced from 12 to 16 April. Alternative parking [131] have been made at the community centre. [132], spaces are limited, with priority given to employees with mobility difficulties. [133] We encourage everyone else to use public transport. The car park is expected to reopen on Monday 19 April, [134] the work stays on schedule.`,`
[131]|decisions~arrangements~appointments~reservations|B|Collocation make arrangements.|Décisions prises, mais pas collocation parking.~Dispositions prises.~Rendez-vous.~Réservations non précisées.
[132]|Therefore~Similarly~Moreover~However|D|Opposition entre solution et limite.|Conséquence.~Similarité.~Addition sans contraste.~Restriction contrastive.
[133]|Employees wishing to use this area must request a temporary permit from reception.~The community centre will close permanently.~All employees must work from home.~The car park opened yesterday.|A|Cherche la consigne qui relie parking alternatif et priorité.|Modalité d’accès pertinente.~Contredit disponibilité.~Contredit transports proposés.~Chronologie incompatible.
[134]|despite~otherwise~provided that~because of|C|Condition du retour à la normale.|Préposition suivie de nom.~Alternative.~À condition que.~Préposition suivie de nom.`);
add(6,"Returns policy",`Unused items may be returned within 30 days with the receipt and original [135]. Without a receipt, customers may request an exchange [136] a refund; no money will be returned. Personalised items cannot be returned unless they are defective. [137] For questions [138] returns, please contact our customer service team.`,`
[135]|delivery~payment~packaging~advertising|C|Conditions matérielles d’un retour.|Livraison.~Paiement.~Emballage d’origine.~Publicité.
[136]|instead of~as well as~because of~in addition to|A|No money indique substitution.|Échange au lieu du remboursement.~Cumule les deux.~Cause.~Ajout.
[137]|Personalised items can always be returned.~All refunds are issued in cash.~Our stores sell stationery.~If an item is defective, contact customer service before returning it.|D|Développe l’exception defective.|Contredit règle.~Contredit absence de remboursement.~Hors sujet.~Consigne cohérente.
[138]|concern~concerning~concerned~concerns|B|Préposition signifiant au sujet de.|Verbe/nom.~Préposition appropriée.~Participe.~Verbe/nom pluriel.`);
add(6,"Job vacancy",`Meridian is seeking an administrative assistant to deal with enquiries in a timely and [139] manner. Previous experience is desirable, [140] training will be provided. Strong communication and computer skills are essential. [141] Please submit a CV and cover letter by 28 February. Shortlisted candidates will [142] by email.`,`
[139]|profession~professionally~professionalism~professional|D|Adjectif devant manner.|Nom.~Adverbe.~Nom.~Adjectif.
[140]|therefore~although~unless~because of|B|Contraste expérience souhaitée et formation.|Conséquence.~Concession.~Condition négative.~Préposition nominale.
[141]|The successful applicant will work with no computers.~The company sells office furniture.~The position also requires managing several tasks simultaneously.~The deadline was yesterday.|C|Ajoute une compétence en cohérence avec annonce.|Contredit compétences.~Hors sujet.~Complète exigences.~Contredit date.
[142]|be contacted~contact~contacting~have contacting|A|Candidats reçoivent le contact.|Passif après will.~Actif sans objet.~Forme incorrecte.~Construction incorrecte.`);
add(6,"Professional forum",`The forum takes place on 18 June. Registration opens at 8:30 and presentations begin at 9:15. Please arrive promptly to avoid [143] delays. [144] previous events, this year includes interactive workshops. [145] Use the link in your booking confirmation to choose a workshop by 15 June. Places are allocated on a first-come, first-served [146].`,`
[143]|unnecessary~unnecessarily~necessity~necessitate|A|Adjectif devant delays.|Adjectif.~Adverbe.~Nom.~Verbe.
[144]|Although~Because~Unlike~Despite of|C|Comparaison avec les événements précédents.|Conjonction exige proposition.~Conjonction causale.~Préposition de contraste.~Forme incorrecte.
[145]|Workshops have been cancelled.~Each workshop focuses on a different aspect of the profession.~The event takes place in December.~No registration is required.|B|Relie ateliers et choix à effectuer.|Contredit programme.~Explique pourquoi choisir.~Contredit date.~Contredit inscription.
[146]|systematically~foundation~ground~basis|D|Expression figée on a ... basis.|Adverbe.~Nom hors collocation.~Nom hors collocation.~On a first-come, first-served basis.`);
add(7,"Internal email",`To: Department heads
The deadline for our annual project report has been brought forward from 28 May to 21 May. Please send your department's contributions by 18 May to allow time for a final review. If you have difficulty meeting the revised schedule, contact your department manager.`,`
What has changed?|The report topic.~The final deadline.~The department managers.~The project budget.|B|Compare les dates et brought forward.|Sujet inchangé.~Date avancée.~Managers inchangés.~Budget absent.
Why are contributions due on 18 May?|To arrange a meeting.~To publish immediately.~To collect payments.~To allow a final review.|D|Repère to allow.|Réunion absente.~Publication non immédiate.~Paiement absent.~Relecture finale.
Who should staff contact if necessary?|Their department manager.~The finance office.~An external reviewer.~All department heads.|A|Repère la condition if.|Manager indiqué.~Finance absente.~Externe absent.~Pas tous.`);
add(7,"Building access",`NOTICE: Monday to Wednesday, the main entrance will be closed while new security equipment is installed. Visitors should use the temporary reception desk on River Street. Employees may enter from the underground car park using their staff badges. Deliveries must be made at the rear loading area.`,`
Why is the main entrance closed?|Painting.~A staff meeting.~Security equipment installation.~Road repairs.|C|Repère while et l’action en cours.|Peinture absente.~Réunion absente.~Installation annoncée.~Route non concernée.
Where should visitors go?|The underground car park.~The main entrance.~River Street.~The loading area.|C|Identifie le groupe visitors.|Accès employés.~Fermé.~Accueil temporaire.~Livraisons.
What is required for employee parking access?|A staff badge.~A visitor pass.~A delivery ticket.~A cash payment.|A|Repère using.|Badge indiqué.~Réservé visiteurs.~Livraison hors sujet.~Paiement absent.`);
add(7,"Language course",`Evening English: Intermediate level. Tuesdays, 6–8 p.m., for six weeks. Fee: £180, including all materials. Register before 10 September to receive £20 off. This general English course does not provide preparation for an official language examination.`,`
How long is the course?|Two weeks.~Ten weeks.~Six months.~Six weeks.|D|Distingue durée et horaire.|Deux heures par séance.~10 = date.~Mauvaise unité.~Six semaines.
What is the early registration fee?|£180.~£160.~£200.~£20.|B|Soustrais la réduction du prix.|Prix normal.~180−20=160.~Addition erronée.~Réduction seule.
What is NOT offered?|Evening classes.~Course materials.~Intermediate English.~Official exam preparation.|D|Repère la négation explicite.|Mardi soir prévu.~Inclus.~Niveau indiqué.~Explicitement exclu.`);
add(7,"Hotel review",`James writes: The hotel was conveniently located near the railway station. Staff were helpful and my room was clean and spacious. Unfortunately, street noise kept me awake. The receptionist offered me a quieter room the following morning. I would happily stay here again.`,`
What did James dislike?|The location.~The street noise.~The staff.~The room size.|B|Repère unfortunately.|Emplacement apprécié.~Bruit gênant.~Personnel apprécié.~Chambre spacieuse.
What did reception offer?|A free breakfast.~A refund.~A quieter room.~A train ticket.|C|Repère offered.|Petit-déjeuner absent.~Remboursement absent.~Chambre calme.~Billet absent.
How does James feel overall?|Willing to return.~Unlikely to return.~Indifferent about staff.~Angry about the location.|A|Interprète la dernière phrase.|Reviendrait volontiers.~Sens inverse.~Personnel apprécié.~Lieu apprécié.`);
add(7,"Interview invitation",`Dear Ms Patel,
We invite you to interview for the logistics coordinator role on 14 October at 10 a.m. The interview includes a 45-minute computer task; you do not need to prepare a presentation. Please confirm your attendance by Friday.
Recruitment Team`,`
What position is discussed?|Logistics coordinator.~Computer technician.~Receptionist.~Sales manager.|A|Repère for the ... role.|Poste annoncé.~Ordinateur = tâche, pas poste.~Poste absent.~Poste absent.
What must Ms Patel do during the interview?|Deliver a presentation.~Give a tour.~Meet clients.~Complete a computer task.|D|Distingue tâche obligatoire et non requise.|Explicitement non requise.~Visite absente.~Clients absents.~Tâche annoncée.
What is requested by Friday?|A CV.~Confirmation of attendance.~A finished presentation.~A reference letter.|B|Repère confirm et by.|CV non demandé ici.~Confirmer présence.~Présentation inutile.~Référence absente.`);
add(7,"Company news",`BrightMove has introduced twelve electric vans in Birmingham city centre as part of a pilot project to reduce the environmental impact of deliveries. If the trial proves successful, the company may extend the scheme to other regions next year.`,`
What has BrightMove introduced?|New warehouses.~A railway service.~Electric vans.~A recycling centre.|C|Repère introduced.|Entrepôts absents.~Train absent.~12 véhicules électriques.~Centre absent.
What is the purpose?|To recruit drivers.~To reduce environmental impact.~To change its name.~To increase packaging.|B|Repère to + objectif.|Recrutement absent.~Impact réduit.~Nom absent.~Emballages absents.
What may happen next year?|The trial will definitely stop.~All vans will be sold.~The scheme may expand geographically.~The company will relocate.|C|Interprète if et may.|Aucun arrêt annoncé.~Vente absente.~Extension possible, pas certaine.~Déménagement absent.`);
add(7,"Equipment policy",`Staff may borrow company laptops by submitting a request at least two working days in advance. The maximum loan period is five working days, but an extension may be granted if no other reservation exists. Report faults to IT; do not attempt repairs yourself.`,`
How early must requests be submitted?|At least two working days before use.~Five days after use.~On the same day.~One calendar month before.|A|Distingue délai de demande et prêt.|Délai exact.~Prêt, pas demande.~Trop tard.~Non exigé.
When is an extension possible?|Whenever requested.~After paying a fee.~Only at weekends.~When no other reservation exists.|D|Repère if.|Pas automatique.~Frais absents.~Weekend absent.~Condition exacte.
What should staff do if a laptop fails?|Repair it themselves.~Replace it privately.~Keep it without reporting.~Contact IT.|D|Repère l’impératif et l’interdiction.|Interdit.~Non prévu.~Signalement exigé.~Service compétent.`);
add(7,"Team chat",`Anna: We need the exhibition posters for tomorrow morning. Can someone collect them today?
Mark: My meeting has been extended, so I won't be able to.
Sofia: I drive past the printers at four. I'll collect them.
Anna: Great, please leave them in my office.`,`
Why are the posters needed?|An exhibition.~A meeting.~A job interview.~A training course.|A|Identifie le contexte initial.|Exposition.~Réunion de Mark sans rapport.~Entretien absent.~Formation absente.
Who will collect them?|Anna.~Mark.~Sofia.~The receptionist.|C|Repère I'll après échange.|Demande de l’aide.~Indisponible.~S’engage à les prendre.~Absent.
Where should they be left?|In the car park.~In Anna's office.~At the printers.~In the meeting room.|B|Repère la dernière instruction.|Parking absent.~Bureau d’Anna.~À récupérer chez imprimeur.~Réunion hors sujet.`);
add(7,"Sports centre",`From 1 July, Westside Sports Centre members can book sessions seven days in advance instead of three. A monthly newsletter containing training advice is now included in the existing membership fee. Non-members may still book at reception, subject to availability.`,`
What changes on 1 July?|The membership price.~The centre's location.~The advance booking period.~The opening hours.|C|Compare seven et three.|Tarif inchangé.~Lieu inchangé.~Période étendue.~Horaires absents.
What is included in the current fee?|Personal coaching.~A monthly newsletter.~Free equipment purchases.~A weekly competition.|B|Repère included.|Coaching non annoncé.~Newsletter incluse.~Achats absents.~Compétition absente.
What applies to non-members?|They may book at reception if places remain.~They must join immediately.~They cannot enter.~They receive priority.|A|Interprète subject to availability.|Si places disponibles.~Adhésion non obligatoire.~Accès possible.~Priorité non indiquée.`);
add(7,"Website maintenance",`Online payments will be unavailable on Sunday from midnight until 6 a.m. Customers may still browse products and add items to their baskets. Payment services will resume after the maintenance period.`,`
What will be temporarily unavailable?|The entire website.~Product browsing.~Shopping baskets.~Online payment.|D|Identifie la restriction exacte.|Site partiellement fonctionnel.~Consultation possible.~Panier utilisable.~Paiements suspendus.
When can payments resume?|After 6 a.m. on Sunday.~At midnight on Saturday.~On Monday only.~After adding an item.|A|Repère until et resume.|Fin maintenance 6 h.~Début maintenance.~Pas nécessaire d’attendre lundi.~Panier ne rétablit pas paiement.`);
add(7,"Training programme and email",`15 June — Training programme
Excel: 09:00–12:00, £90
Negotiation: 09:00–11:00, £75
Project Planning: 13:00–16:00, £110
Business Writing: 14:00–16:00, £80
Book two courses on the same day and save £15. Prices include registration.

EMAIL — Helen to HR
I'd like to improve my negotiation and project planning skills. I am available all day on 15 June and my training budget is £175. Could you confirm whether I can attend both courses?`,`
Which two courses meet Helen's objectives?|Excel and Writing.~Excel and Negotiation.~Negotiation and Project Planning.~Project Planning and Writing.|C|Relie objectifs du mail aux intitulés.|Aucun objectif exact.~Seulement négociation.~Deux objectifs précis.~Seulement gestion de projet.
What is the total cost after the discount?|£185.~£170.~£175.~£160.|B|Additionne puis retire 15.|Sans réduction.~75+110−15=170.~Budget, pas coût.~Calcul incorrect.
How much of her budget remains?|£15.~£10.~£0.~£5.|D|Compare budget et total réduit.|Réduction, pas reste.~Calcul incorrect.~Elle n’utilise pas tout.~175−170=5.
How long is the break between courses?|One hour.~Three hours.~Four hours.~Two hours.|D|Compare fin de la première et début de la seconde.|Intervalle incorrect.~Intervalle incorrect.~Intervalle incorrect.~11h à 13h.
What should HR tell Helen?|The two courses overlap.~She needs a higher budget.~She can attend both within budget.~Registration costs extra.|C|Vérifie horaires et prix ensemble.|Pas de chevauchement.~170 < 175.~Deux contraintes satisfaites.~Enregistrement inclus.`);
add(7,"Hotel booking and enquiry",`PARKVIEW HOTEL — Booking confirmation
Andrew Cole: check-in 8 November, check-out 11 November.
Rate: £95 per room per night. Breakfast £12 per person per day. Free cancellation up to 48 hours before arrival.

EMAIL — Andrew to reception
My colleague will join me on 9 November and have breakfast on 10 and 11 November. I will have breakfast on all three mornings. Could you confirm whether sharing the room will affect the room charge?`,`
How many nights has Andrew booked?|Three.~Two.~Four.~Five.|A|Compte les nuitées, pas les dates inclusives.|Nuits 8, 9, 10.~Une nuit oubliée.~Départ compté à tort.~Calcul incorrect.
How much will Andrew's own breakfasts cost?|£24.~£36.~£48.~£60.|B|Multiplie prix individuel par trois.|Deux petits-déjeuners.~3×12=36.~Quatre.~Total des deux personnes.
What is the total breakfast cost for both guests?|£48.~£60.~£36.~£72.|B|Additionne 3 et 2 petits-déjeuners.|Quatre au lieu de cinq.~5×12=60.~Andrew seulement.~Six au lieu de cinq.
What is the confirmed accommodation charge before any change?|£285.~£190.~£297.~£345.|A|Isole le prix chambre hors repas.|3×95=285.~Deux nuits.~Ajoute un petit-déjeuner.~Ajoute tous les repas.
What remains to be confirmed?|The check-in date.~Breakfast prices.~The cancellation condition.~Whether sharing affects the room charge.|D|Repère la question explicite du client.|Date confirmée.~Tarif indiqué.~Condition indiquée.~Question encore sans réponse.`);
add(7,"Order catalogue and message",`MARLOW OFFICE — Price list
Desk £140; chair £85; cabinet £120; lamp £35.
Standard delivery: free on orders of £500 or more. Express delivery: £45.

CUSTOMER EMAIL: We need two desks, three chairs and one lamp by Monday. Our maximum budget is £650.
SUPPLIER REPLY: Everything is in stock. Standard delivery arrives Wednesday; express delivery arrives Monday.`,`
What is the cost of the goods alone?|£535.~£605.~£570.~£615.|C|Multiplie quantités et prix unitaires.|Oublie lampe.~Calcul incorrect.~280+255+35=570.~Inclut express.
Which delivery meets the deadline?|Standard.~Collection on Wednesday.~Express.~Neither.|C|Croise date nécessaire et dates proposées.|Arrive mercredi.~Non proposée et tardive.~Arrive lundi.~Express convient.
What is the total with suitable delivery?|£570.~£650.~£605.~£615.|D|Ajoute uniquement le tarif express.|Sans livraison express.~Budget maximal.~Calcul incorrect.~570+45.
Why is free standard delivery unsuitable?|The order is below £500.~It arrives too late.~The goods are unavailable.~It costs more than express.|B|Distingue prix et délai.|570 ≥ 500.~Mercredi après lundi.~En stock.~Gratuite.
How much remains in the budget?|£35.~£80.~£45.~£0.|A|Soustrais le total utile du budget.|650−615=35.~Sans express.~Prix express.~Budget non épuisé.`);
add(7,"Travel expenses",`TRAVEL POLICY
Accommodation: up to £110 per night. Rail travel: standard class only. Submit claims within 10 working days of the trip.
Rachel's trip: Bristol, 10–12 March. Standard rail ticket £68; two nights at £105 per night.
EMAIL FROM MANAGER: Your trip is approved. Breakfast may also be claimed up to £10 per morning. Rachel will claim the maximum for two mornings.`,`
What is the reimbursable rail cost?|£68.~£105.~£110.~£210.|A|Isole le transport et la classe.|Billet standard à 68.~Prix nuit.~Plafond nuit.~Deux nuits.
Why is the hotel eligible?|It is in Bristol.~Its nightly rate is below the limit.~Breakfast is free.~It is booked for three nights.|B|Compare 105 et plafond 110.|Ville non critère.~105 ≤ 110.~Petit-déjeuner remboursable séparément.~Deux nuits.
What is the maximum breakfast claim?|£10.~£30.~£20.~£40.|C|Applique plafond à deux matinées.|Une seule.~Trois.~2×10=20.~Quatre.
What is the total claim?|£278.~£285.~£288.~£298.|D|Additionne transport, nuits et petits-déjeuners.|Sans repas.~Calcul incorrect.~Un repas seulement.~68+210+20=298.
When must Rachel submit her claim?|Before travelling.~Within 10 calendar days.~Within one month.~Within 10 working days of the trip.|D|Repère working days.|Après voyage prévu.~Working ≠ calendar.~Délai différent.~Politique exacte.`);
add(7,"Event registration and cancellation",`PROFESSIONAL NETWORKING EVENT — 22 October
Standard ticket £35; premium ticket £55, including a networking reception.
Participant cancellations at least seven days before the event qualify for a full refund; later participant cancellations do not. If the organiser cancels, all tickets are fully refunded.

BOOKING: Sophie — one standard and two premium tickets, paid.
EMAIL — 20 October: Due to venue problems, we have cancelled the event. Refunds will be issued automatically to the original payment method within ten working days. No action is required.`,`
How much did Sophie pay?|£145.~£125.~£155.~£110.|A|Multiplie le tarif premium par deux puis ajoute standard.|35+2×55=145.~Calcul incorrect.~Calcul incorrect.~Deux premium seulement.
What is included with premium tickets?|Accommodation.~A networking reception.~Transport.~An extra event ticket.|B|Repère including.|Hôtel absent.~Réception comprise.~Transport absent.~Billet supplémentaire absent.
Why does the seven-day participant rule not apply?|Sophie cancelled early.~Premium tickets are exempt.~The organiser cancelled the event.~Sophie did not pay.|C|Identifie qui annule.|Sophie n’a pas annulé.~Règle générale.~Annulation organisateur = autre règle.~Paiement confirmé.
How much will Sophie receive?|£35.~£110.~£145.~£0.|C|Applique la règle organisateur à tous billets.|Standard seul.~Premium seuls.~Total intégral.~Remboursement prévu.
What should Sophie do now?|Contact the venue.~Submit a claim.~Buy a replacement ticket.~Wait for the automatic refund.|D|Repère no action required.|Inutile.~Automatique.~Non demandé.~Attendre le remboursement.`);
g.GuidedTOEICBank={groups,questions};
})(typeof window==="undefined"?globalThis:window);
