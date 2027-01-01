/* V58 — original pedagogical material for precise remediation. No ETS material. */
(function(g){"use strict";
const lessons={},items=[];
function lesson(id,rule,steps,examples,pitfall){lessons[id]={rule,steps,examples,pitfall};}
function add(id,skill,part,stem,opts,why,extra={}){
 const n=items.filter(q=>q.target===id).length+1,answer=(n-1)%opts.length,ordered=opts.slice(1);ordered.splice(answer,0,opts[0]);
 items.push({id:"A-R-"+id+"-"+n,target:id,skill,part,group:"R-"+id+"-"+n,stem,opts:ordered,answer,feedback:ordered.map((o,i)=>i===answer?why:"« "+o+" » ne convient pas ici. "+why),source:"Atelier ciblé V58",...extra});
}
function rows(id,skill,part,text){for(const line of text.trim().split("\n")){const [stem,a,b,c,d,why]=line.split("|");add(id,skill,part,stem,[a,b,c,d],why);}}
lesson("grammar-1","Le temps dépend du repère temporel ET du lien avec le présent.",["Repère le moment : passé terminé, période en cours, échéance future.","Choisis l’aspect : simple pour un fait, progressif pour une action en cours, perfect pour un bilan ou une antériorité.","Vérifie l’auxiliaire et la forme du verbe."],["The firm moved in 2024. → passé daté.","The firm has expanded since 2024. → évolution jusqu’à maintenant.","By Friday, we will have sent the files. → achèvement avant l’échéance."],"Since + point de départ ; for + durée. Ne choisis pas le present perfect avec yesterday.");
rows("grammar-1","tense",5,`
The technician ___ the printer yesterday.|repaired|has repaired|repairs|will repair|Yesterday impose un passé terminé : repaired.
Since January, sales ___ steadily.|have increased|increased yesterday|increase tomorrow|will increase yesterday|Since relie le départ passé au présent : have increased.
At present, the team ___ the new software.|is testing|tested|had tested|will have tested|At present indique une activité en cours : is testing.
By next Monday, we ___ all the invoices.|will have processed|processed last week|are processing yesterday|have processed last year|L’échéance future appelle will have processed.
When I arrived, the meeting ___ already begun.|had|has|will have|is|Le début précède l’arrivée passée : past perfect, had begun.
Every Friday, the office ___ at four.|closes|is closed yesterday|closed tomorrow|will have closed yesterday|Every Friday exprime une habitude : closes.
We ___ the draft tomorrow morning.|will review|reviewed|had reviewed|have reviewed yesterday|Tomorrow situe l’action dans le futur : will review.
While I ___ the report, the phone rang.|was writing|write|have written|will write|While et rang indiquent une action passée en cours.
The manager ___ three suppliers so far this week.|has contacted|contacted last week|will contact yesterday|contacts tomorrow|So far this week marque un bilan jusqu’au présent.
Before the workshop started, the organisers ___ the equipment.|had checked|will check|check tomorrow|are checking now|Le contrôle est antérieur à started : had checked.
`);
lesson("grammar-2","La position du blanc détermine souvent la catégorie grammaticale.",["Après un déterminant, cherche un nom ou un adjectif suivi d’un nom.","Après un verbe d’action, un adverbe peut préciser comment ; après be/seem, un adjectif décrit le sujet.","Repère les suffixes -tion, -ment, -able, -ly, mais vérifie le sens."],["a reliable supplier → adjectif","The supplier responded reliably. → adverbe","Reliability matters. → nom"],"Un mot de la même famille n’a pas forcément la bonne fonction.");
rows("grammar-2","forms",5,`
Please complete the form ___ .|accurately|accurate|accuracy|accurate's|L'adverbe accurately modifie complete.
The ___ of the equipment is our priority.|maintenance|maintain|maintained|maintainingly|Après the et avant of, le nom maintenance convient.
We need a ___ solution.|practical|practically|practice|practise|L'adjectif practical qualifie solution.
The manager spoke ___ during the briefing.|clearly|clear|clarity|clearness|Clearly modifie spoke : manière.
The ___ was approved by the board.|proposal|propose|proposedly|proposing|Le nom proposal est sujet de was approved.
The instructions are ___ .|helpful|helpfully|helpfulness|help|Après are, helpful décrit instructions.
The company will ___ its services.|expand|expansion|expansive|expansively|Après will, on utilise la base verbale expand.
We appreciate your ___ .|assistance|assist|assisted|assistive|Your appelle le nom assistance.
The service is ___ available online.|currently|current|currency|currents|L'adverbe currently modifie available.
The report contains ___ information.|valuable|value|valuably|valuation|L'adjectif valuable qualifie information.
`);
lesson("grammar-3","Les prépositions se mémorisent avec le mot auquel elles se rattachent.",["Apprends les blocs : responsible for, comply with, interested in.","Pour le temps : at + heure, on + jour, in + mois, by + échéance.","Distingue from (origine), to (destination), between (deux éléments) et among (groupe)."],["The team is responsible for training.","Please reply by Thursday. → au plus tard jeudi.","We arrived at the office. → point d’arrivée."],"Ne traduis pas mécaniquement la préposition française.");
rows("grammar-3","forms",5,`
The company must comply ___ the regulations.|with|to|for|at|Comply with signifie respecter.
She is responsible ___ the budget.|for|of|to|at|Responsible for est la construction correcte.
The session begins ___ 9 a.m.|at|on|in|by|At introduit une heure précise de début.
Please submit the file ___ Friday at the latest.|by|since|from|among|By indique une date limite.
The seminar takes place ___ March.|in|on|at|since|In introduit un mois.
We are interested ___ your offer.|in|on|at|for|Interested in est une collocation.
The office is located ___ the bank and the library.|between|among|during|from|Between relie deux repères.
The parcel arrived ___ the warehouse this morning.|at|on|of|for|Arrive at + lieu précis.
He apologised ___ the delay.|for|of|with|on|Apologise for + cause.
Please refer ___ the attached schedule.|to|on|of|at|Refer to + document.
`);
lesson("grammar-4","Modal + base verbale ; passif = be + participe passé.",["Repère l’intention : must obligation, may possibilité, should conseil.","Au passif, l’objet de l’action devient sujet ; conjugue be.","Après If + présent, will peut exprimer la conséquence future ; ne mets pas will dans la proposition if ordinaire."],["Visitors must wear badges.","The badges are issued at reception.","If the shipment arrives late, we will call the client."],"Must not signifie interdiction, tandis que do not have to signifie absence d’obligation.");
rows("grammar-4","tense",5,`
All visitors ___ sign the register; it is compulsory.|must|might|would|used to|Compulsory signale une obligation, must.
The documents must ___ by noon.|be signed|signing|signed|be signing|Modal + be + participe passé : passif.
You ___ enter this area; it is prohibited.|must not|do not have to|may|should|Must not exprime une interdiction.
This item ___ yesterday by the technician.|was repaired|repaired itself|has repair|is repairing|Was repaired est le passif au passé.
If the client approves, we ___ the order.|will place|would have placed|had placed|placing|Condition future réelle : if + présent, will + base.
The invoice ___ before payment is made.|must be checked|must checked|must checking|must to check|Must be checked : obligation au passif.
The new rules ___ next month.|will be introduced|will introduced|will introducing|will to introduce|Futur passif : will be + participe passé.
You ___ bring a laptop; computers are provided.|do not have to|must not|cannot possibly|had to|L'ordinateur est facultatif : do not have to.
The supplier ___ be late; we are not sure.|may|must not|has to|shouldn't ever|May signale une possibilité.
The report ___ by the committee every year.|is reviewed|reviews itself|reviewing|has review|Is reviewed : présent passif habituel.
`);
lesson("grammar-5","Le déterminant dépend du nombre, du caractère comptable et de la référence.",["Identifie le nom : countable (invoices) ou uncountable (information).","Each/every + singulier ; many/few + pluriel ; much/little + indénombrable.","Choisis le pronom selon sa fonction : sujet, complément, possession."],["Each applicant receives a reply.","We received little information.","The managers submitted their reports."],"Information, advice et equipment sont généralement indénombrables en anglais.");
rows("grammar-5","forms",5,`
___ employee must attend the briefing.|Each|Many|Several|All|Each + nom singulier.
How ___ information do you need?|much|many|few|several|Information est indénombrable : much.
The team bought ___ new chairs.|several|much|a little|each|Several + pluriel comptable.
There is very ___ time left.|little|few|many|several|Time est ici indénombrable : little.
The applicants sent ___ CVs.|their|them|they|theirs|Their est déterminant possessif devant CVs.
Please send the documents to ___ .|us|we|our|ours|Après to, pronom complément us.
___ report on my desk is the one you need.|The|Many|Any of|Few|The identifie un document précis.
We need ___ advice before signing.|some|many|a few|an|Advice est indénombrable : some.
Two proposals arrived; one was incomplete, ___ was approved.|the other|other|another one of three|others|Pour deux éléments, the other désigne le second.
The client ___ order was delayed called today.|whose|who|which|whom|Whose exprime la possession.
`);
lesson("grammar-6","La construction du verbe détermine infinitif ou gérondif.",["Decide, hope, plan, agree, refuse + to + base.","Avoid, consider, enjoy, finish, suggest + -ing.","Après une préposition, utilise une forme en -ing."],["We hope to expand.","We considered expanding.","Thank you for attending."],"Look forward to + -ing : to est une préposition dans cette expression.");
rows("grammar-6","forms",5,`
We decided ___ a new supplier.|to choose|choosing|choose|chosen|Decide + to-infinitive.
The manager suggested ___ the deadline.|extending|to extend|extend|extended|Suggest + -ing.
Thank you for ___ the conference.|attending|to attend|attend|attended|Après for, forme en -ing.
They agreed ___ the contract.|to sign|signing|sign|signed|Agree + to-infinitive.
Please avoid ___ confidential files.|sharing|to share|share|shared|Avoid + -ing.
We look forward to ___ you.|meeting|meet|to meet|met|To est une préposition dans look forward to.
The firm plans ___ a branch.|to open|opening|open|opened|Plan + to-infinitive.
She finished ___ the accounts.|checking|to check|check|checked|Finish + -ing.
The supplier refused ___ the fee.|to waive|waiving|waive|waived|Refuse + to-infinitive.
They considered ___ the office.|relocating|to relocate|relocate|relocated|Consider + -ing.
`);
lesson("grammar-7","Repère le sujet grammatical avant de conjuguer ; garde l’ordre sujet-verbe-complément.",["Écarte les compléments introduits par of ou with pour retrouver le noyau du sujet.","Vérifie l’accord au présent et le pronom relatif correspondant.","Dans une question indirecte, garde l’ordre déclaratif."],["The list of orders is ready.","The orders are ready.","Could you tell me where the office is?"],"Le nom le plus proche du verbe n’est pas nécessairement son sujet.");
rows("grammar-7","forms",5,`
The list of participants ___ complete.|is|are|be|were|Le noyau list est singulier.
The invoices ___ ready for approval.|are|is|be|was|Invoices est pluriel.
Could you tell me where ___ ?|the office is|is the office|the office are|does the office|Question indirecte : sujet puis verbe.
Neither of the two machines ___ working today.|is|are both|be|have|Neither est singulier ici.
The manager, along with her assistants, ___ attending.|is|are|be|have|Manager est le sujet ; along with ne le rend pas pluriel.
The employee ___ handles orders is absent.|who|which|where|when|Who est relatif sujet pour une personne.
The package ___ on the desk belongs to Maya.|lying|lies it|is lie|laying it|Lying est participe décrivant package.
The number of applications ___ increasing.|is|are|be|have|The number of + pluriel : noyau singulier.
A number of employees ___ working remotely.|are|is|be|was|A number of signifie plusieurs : accord pluriel.
Please let me know when ___ .|the delivery arrives|does the delivery arrive|arrives the delivery|the delivery arrive|Question indirecte : ordre déclaratif et accord.
`);
lesson("grammar-8","Les connecteurs expriment une relation logique et imposent parfois une construction.",["Cause : because + proposition ; because of + nom.","Contraste : although + proposition ; despite + nom/-ing.","Conséquence : therefore, consequently ; addition : moreover, furthermore."],["Although it rained, the event went ahead.","Despite the rain, the event went ahead.","It rained; therefore, the event was postponed."],"Ne choisis pas un connecteur seulement parce qu’il ressemble à un mot français.");
rows("grammar-8","connectors",5,`
___ the delay, the team completed the task.|Despite|Although|Because it|Therefore|Despite + groupe nominal indique concession.
___ the system failed, the team used paper forms.|Because|Because of|Despite|Moreover|Because + proposition indique cause.
The price rose; ___, sales declined.|therefore|although|despite|unless|Therefore introduit une conséquence.
___ the office was closed, staff worked remotely.|Although|Despite|In spite of|Due to|Although + proposition malgré.
The event was cancelled ___ bad weather.|because of|because|although|therefore|Because of + nom indique la cause.
The new system is faster; ___, it costs less.|moreover|unless|despite|although|Moreover ajoute un avantage.
You may enter ___ you have a valid badge.|provided that|despite|however|because of|Provided that introduit une condition.
The offer is attractive; ___, the delivery date is too late.|however|therefore|because of|unless|However oppose deux idées.
We will send a reminder ___ you forget.|in case|despite|therefore|because of|In case introduit une précaution.
The venue changed; ___, the date remains the same.|nevertheless|because of|provided that|consequently|Nevertheless signale le contraste.
`);
lesson("vocab-1","Apprends le vocabulaire du recrutement dans l’ordre réel du processus.",["Vacancy/job opening → annonce de poste ; apply for → candidater.","Shortlist → présélectionner ; interview → entretien ; hire → recruter.","Probationary period → période d’essai ; resign → démissionner."],["The recruiter shortlisted three applicants.","The new employee is on probation."],"Applicant = candidat à un poste ; employer = employeur ; employee = salarié.");
rows("vocab-1","vocab",5,`
The company has advertised a job ___ .|vacancy|receipt|fare|shipment|Vacancy est un poste à pourvoir.
Please ___ for the position online.|apply|attend|deliver|refund|Apply for a position = postuler.
Only shortlisted ___ will be interviewed.|candidates|invoices|suppliers|venues|Candidates désigne les personnes présélectionnées.
The firm plans to ___ three engineers.|hire|rent out|refund|invoice|Hire signifie recruter ici.
New staff complete a six-month ___ period.|probationary|boarding|shipping|billing|Probationary period = période d'essai.
She decided to ___ from her job.|resign|reserve|reimburse|recruit|Resign from = démissionner.
The ___ asked me about my experience.|interviewer|passenger|retailer|cashier|Interviewer mène un entretien.
Employees receive paid annual ___ .|leave|debt|fare|stock|Annual leave = congés annuels.
Please attach your CV and a covering ___ .|letter|fee|shift|counter|Covering letter = lettre de motivation.
The company offers professional ___ to new staff.|training|refunds|aisles|fares|Training = formation.
`);
lesson("vocab-2","Les expressions de réunion se retiennent par verbes et compléments.",["Schedule/arrange a meeting, postpone a meeting, cancel an appointment.","Agenda = ordre du jour ; minutes = compte rendu ; chair = présider.","Meet a deadline = respecter une échéance ; follow up on = assurer un suivi."],["The chair circulated the agenda.","Please follow up on the client's request."],"Minutes peut signifier compte rendu et non durée ; eventually signifie finalement.");
rows("vocab-2","vocab",5,`
The meeting has been ___ until next week.|postponed|delivered|refunded|hired|Postponed = reportée à plus tard.
Please circulate the ___ before the meeting.|agenda|fare|receipt|warehouse|Agenda = ordre du jour.
The secretary took the ___ during the meeting.|minutes|fares|vacancies|shares|Take the minutes = rédiger le compte rendu.
We must meet the project ___ .|deadline|aisle|refund|counter|Meet a deadline = respecter l'échéance.
Could you ___ the appointment for Tuesday?|schedule|reimburse|ship|withdraw|Schedule an appointment = fixer un rendez-vous.
Please ___ up on the customer request.|follow|stock|board|check in|Follow up on = assurer le suivi.
The director will ___ the meeting.|chair|refund|board|invoice|Chair a meeting = présider.
I will send you a brief ___ of the discussion.|summary|deposit|fare|vacancy|Summary = résumé.
The presentation has been ___ due to illness.|cancelled|recruited|stocked|credited|Cancelled = annulée.
Could we ___ a conference call?|arrange|charge back|check out|withdraw|Arrange a call = organiser un appel.
`);
lesson("vocab-3","Distingue les étapes commerciales : promotion, commande, livraison, service après-vente.",["Place an order, dispatch goods, track a shipment.","Discount = réduction ; refund = remboursement ; receipt = ticket de caisse.","Out of stock = en rupture ; warranty = garantie."],["The shop issued a refund.","The item is currently out of stock."],"Customer = client ; retailer = commerçant ; supplier = fournisseur.");
rows("vocab-3","vocab",5,`
The customer requested a ___ after returning the item.|refund|fare|salary|appointment|Refund = remboursement.
The item is out of ___ until Monday.|stock|leave|minutes|debt|Out of stock = en rupture.
Please keep your ___ as proof of purchase.|receipt|agenda|CV|itinerary|Receipt = justificatif de paiement.
The shop offers a 20% ___ on shoes.|discount|deposit|interest|fine|Discount = réduction.
The product comes with a two-year ___ .|warranty|vacancy|boarding pass|agenda|Warranty = garantie.
We will ___ your order this afternoon.|dispatch|resign from|chair|apply for|Dispatch = expédier.
You can ___ your parcel using this number.|track|hire|withdraw|chair|Track = suivre l'acheminement.
The ___ sells goods directly to consumers.|retailer|applicant|passenger|accountant|Retailer = détaillant.
The marketing team launched an advertising ___ .|campaign|receipt|fare|shift|Advertising campaign = campagne publicitaire.
Could you ___ an order for 50 units?|place|board|chair|apply|Place an order = passer commande.
`);
lesson("vocab-4","Reconnais les documents et opérations financières.",["Invoice = facture à payer ; receipt = preuve de paiement.","Deposit = acompte/dépôt ; balance = solde ; fee = frais ; interest = intérêts.","Withdraw money, transfer funds, settle an invoice."],["The invoice is due next month.","A transaction fee applies."],"Fee désigne un frais, fare le prix d’un transport.");
rows("vocab-4","vocab",5,`
Please settle the outstanding ___ by Friday.|invoice|itinerary|agenda|vacancy|Settle an invoice = régler une facture.
The bank charges a transaction ___ .|fee|fare|shift|seat|Fee = frais.
We paid a 20% ___ to secure the booking.|deposit|salary|discount|fine|Deposit = acompte.
The remaining ___ must be paid on arrival.|balance|aisle|agenda|vacancy|Balance = solde restant.
You may ___ cash at this machine.|withdraw|dispatch|chair|hire|Withdraw cash = retirer des espèces.
The company will ___ funds to your account.|transfer|postpone|board|recruit|Transfer funds = transférer des fonds.
The loan carries a fixed ___ rate.|interest|boarding|recruitment|delivery|Interest rate = taux d'intérêt.
The expenses exceeded our ___ .|budget|platform|agenda|warranty|Budget = montant prévu.
Keep the ___ to prove you paid.|receipt|CV|itinerary|agenda|Receipt prouve le paiement.
The accountant recorded the monthly ___ and expenses.|revenue|luggage|minutes|vacancy|Revenue = recettes/chiffre d'affaires.
`);
lesson("vocab-5","Mémorise le vocabulaire du parcours voyageur : réservation, trajet, arrivée.",["Book a flight, check in, board a plane, departure gate.","Fare = tarif ; delay = retard ; platform = quai.","Accommodation = hébergement ; room rate = prix de la chambre ; checkout = départ de l’hôtel."],["The flight departs from Gate 12.","Breakfast is included in the room rate."],"Luggage est indénombrable ; a piece of luggage pour un bagage.");
rows("vocab-5","vocab",5,`
Please proceed to departure ___ 12.|Gate|Room rate|Invoice|Shift|Gate = porte d'embarquement.
The train will depart from ___ 4.|platform|receipt|agenda|counter offer|Platform = quai.
The ticket ___ includes a return journey.|fare|fee note|salary|deposit slip|Fare = prix du transport.
Passengers must ___ in before boarding.|check|place|chair|apply|Check in = s'enregistrer.
The hotel offers comfortable ___ .|accommodation|invoice|advertising|employment|Accommodation = hébergement.
We need to ___ a room for two nights.|book|refund|chair|withdraw|Book a room = réserver une chambre.
The flight has been ___ by two hours.|delayed|hired|refunded|stocked|Delayed = retardé.
Please collect your ___ at baggage claim.|luggage|minutes|vacancies|accounts|Luggage = bagages.
The room ___ includes breakfast.|rate|fare|shift|agenda|Room rate = tarif de la chambre.
Guests must check ___ by noon on the last day.|out|up|away|over|Check out = libérer la chambre.
`);
lesson("vocab-6","Méfie-toi des faux amis et préfère les collocations naturelles.",["Actually = en fait ; currently = actuellement ; eventually = finalement.","Attend a meeting = assister à ; assist someone = aider ; discuss something = discuter de.","Make a decision, take notes, do research, meet a deadline."],["We actually need more time.","She attended the conference and took notes."],"Ne traduis pas assister à par assist to ni actuellement par actually.");
rows("vocab-6","vocab",5,`
The office is ___ closed for repairs, but will reopen soon.|currently|actually yesterday|eventually last week|formerly tomorrow|Currently = actuellement.
We need to ___ a decision today.|make|do|take notes on|perform|Make a decision est la collocation.
The team will ___ the proposal tomorrow.|discuss|discuss about|discuss of|discuss on|Discuss est transitif direct.
I will ___ the conference next week.|attend|assist to|assist at|assist on|Attend = assister à.
The technician will ___ you with the installation.|assist|attend|pretend|resume|Assist = aider.
After months of talks, they ___ reached an agreement.|eventually|actually tomorrow|currently yesterday|formerly next week|Eventually = finalement.
Please ___ notes during the presentation.|take|make up|do a|carry out a|Take notes = prendre des notes.
The analyst will ___ research into the market.|do|make a|take a|hold a|Do research, nom indénombrable.
We must ___ the deadline.|meet|make up|do|arrive|Meet a deadline = respecter une échéance.
The manager ___ to the proposal after reviewing it.|agreed|agreed with to|agreed of|agreed on to|Agree to + proposition/offre.
`);
/* Ten fictional professional situations, each with explicit and implicit evidence.
   Questions are independently authored for seven Reading skills. */
const docs=[
["Email — Facilities","Please use the west entrance on Thursday. The east entrance will be closed for maintenance from 8 to 11. Staff can collect temporary access cards at reception.","west entrance","east entrance closed","give access instructions","Staff arriving at 9 should use another door.","closed for maintenance","unavailable while repairs take place","The entrance will reopen at 11.","Notice: Reception opens at 7:30; cards expire at noon.","7:30","Where may staff collect cards?","reception","car park","cafeteria","east entrance"],
["Invoice — Northline Supplies","Invoice 218: 12 chairs, £480. Delivery is included. Please pay by 18 March. Incorrect quantities must be reported within five days.","18 March","payment deadline","request payment","The buyer will not pay extra for delivery.","delivery is included","shipping is covered","Thank you for your order.","Email: Payment by bank transfer only.","bank transfer","How many chairs were ordered?","12","18","5","480"],
["Notice — Training Centre","The safety course on Tuesday has moved from Room 5 to Room 9. Bring your company badge. Lunch will be provided; the course ends at 3.","Room 9","location changed","announce a change","Attendees do not need to buy lunch.","will be provided","will be supplied","Please arrive before the first session.","Programme: registration begins at 8:45.","8:45","What should attendees bring?","company badge","lunch","invoice","passport"],
["Advertisement — Lakeside Hotel","Weekend rooms are £85 per night, including breakfast. Bookings must be made online by Wednesday. Rooms may be cancelled free of charge up to 48 hours before arrival.","£85","price per night","promote rooms","A guest who cancels in time pays no cancellation fee.","free of charge","at no cost","Book early to secure a room.","Booking confirmation: arrival Saturday at 4 p.m.","Saturday at 4 p.m.","When is the booking deadline?","Wednesday","Saturday","48 hours after arrival","Friday"],
["Memo — Marketing","The product launch has been postponed until 6 June. The samples are ready, but the campaign artwork needs approval. Send comments to Jo by Friday.","6 June","launch delayed","update staff about a project","The artwork is not yet final.","postponed","rescheduled for later","We will circulate the revised schedule.","Email: Jo is away on Thursday but returns Friday.","Friday","Who receives comments?","Jo","a customer","the courier","finance"],
["Schedule — Courier Service","Collection from the main office is at 10:15 on weekdays. Packages over 20 kg require advance notice. No service is available on Sunday.","10:15","weekday pickup","explain collection arrangements","A 25 kg parcel requires prior contact.","advance notice","information given beforehand","Please label all parcels clearly.","Dispatch message: a 25 kg parcel is ready on Monday.","advance notice","What day has no service?","Sunday","Monday","Friday","Tuesday"],
["Email — HR","Interviews for the analyst role will take place online on 22 April. Shortlisted applicants will receive a link by email. Please do not visit the office.","22 April","online interviews","explain interview arrangements","Applicants need not travel to the office.","shortlisted","selected for the next stage","Check your inbox before the interview.","Calendar: applicant A is scheduled at 11:30.","11:30","How will the link be sent?","by email","by post","at reception","by text only"],
["Receipt — City Store","Order 743: desk lamp, £36, paid in full. Returns are accepted up to 14 calendar days after purchase with this receipt. Opened items must be undamaged.","£36","payment completed","confirm a purchase","A damaged opened lamp does not qualify for the stated return.","paid in full","no balance remains","Keep this receipt for your records.","Email: the lamp was bought on 2 May.","16 May","How long is the returns period?","14 days","36 days","7 days","48 hours"],
["Notice — Library","The study room is closed on Monday for a private event. The reading area remains open. Reservations for Tuesday can be made from noon on Monday.","Monday","room unavailable","inform users of closure","Visitors may still use the reading area on Monday.","remains open","continues to be available","We apologise for the inconvenience.","Booking message: Nia wants a room on Tuesday.","noon Monday","What is available on Monday?","reading area","study room","private event seats","Tuesday reservations before noon"],
["Email — Conference Team","Registration closes on 9 September. The fee includes lunch and workshop materials. Participants who need accessibility assistance should contact the organisers.","9 September","registration deadline","give registration information","Participants do not need to pay separately for workshop materials.","includes","covers the cost of","We look forward to welcoming you.","Programme: the afternoon workshop starts at 2.","2 p.m.","Who should contact the organisers?","participants needing accessibility assistance","all suppliers","only speakers","people who bought lunch"]
];
lesson("reading-1","Reconnais le genre professionnel avant de lire en détail.",["Lis l’en-tête : email, memo, invoice, notice, receipt, advertisement.","Identifie l’expéditeur, le destinataire et ce que le document permet de faire.","Repère la fonction des dates, chiffres et consignes."],["Invoice → montant et échéance.","Notice → changement ou consigne.","Receipt → preuve de paiement."],"Une facture n’est pas une preuve de règlement.");
lesson("reading-2","Cherche une information précise en suivant la question.",["Repère le mot-clé et sa catégorie : date, personne, lieu, montant.","Balaye le document, puis lis la phrase complète.","Vérifie les restrictions : by, before, only, except, within."],["By 18 March = au plus tard le 18 mars.","Within five days = dans les cinq jours.","Only on weekdays = uniquement les jours ouvrables."],"Attention au chiffre exact associé à l’information demandée.");
lesson("reading-3","L’objectif global répond à « Pourquoi ce document a-t-il été rédigé ? »",["Lis l’en-tête et la première phrase.","Cherche l’action attendue et les verbes principaux.","Élimine les objectifs fondés sur un détail secondaire."],["A payment reminder requests payment.","A change-of-room notice updates arrangements."],"Un détail exact n’est pas nécessairement le but du document.");
lesson("reading-4","Une inférence doit être soutenue par des indices précis.",["Identifie ce que le texte impose ou exclut.","Combine deux éléments lorsque nécessaire.","Choisis la conclusion la plus limitée, sans ajouter une information non justifiée."],["Entry requires a badge → a visitor without one cannot enter under the stated rule.","Delivery included → no additional delivery charge."],"Une conclusion plausible n’est pas automatiquement justifiée.");
lesson("reading-5","La reformulation garde le sens du passage, même si les mots changent.",["Identifie la catégorie du mot ou du groupe.","Cherche son sens dans la phrase, puis compare les options.","Vérifie que la reformulation ne modifie ni négation, ni intensité, ni échéance."],["postponed → rescheduled for later","free of charge → at no cost","shortlisted → selected for the next stage"],"Un synonyme général peut être incorrect dans un contexte précis.");
lesson("reading-6","Une phrase insérée doit s’enchaîner avec ce qui précède et ce qui suit.",["Identifie le sujet du paragraphe.","Repère les reprises : this change, these items, it, they.","Vérifie le lien logique et le registre du document."],["The room has changed. [Please use Room 9.] The new location is on the first floor.","Your order is ready. [Please collect it at reception.] Bring your receipt."],"Évite une phrase correcte mais hors sujet.");
lesson("reading-7","Croise deux documents pour relier l’information demandée.",["Identifie le document général et le cas concret.","Repère un identifiant ou un élément commun : nom, commande, date.","Applique la règle au cas, puis vérifie la réponse dans les deux documents."],["Notice: parcels over 20 kg require advance notice. Email: 25 kg parcel. → advance notice required.","Programme + confirmation → heure précise du participant."],"Ne te contente pas du premier document quand le deuxième donne la condition ou le détail demandé.");
const kinds=["email giving access instructions","invoice requesting payment","notice of a room change","advertisement promoting hotel rooms","memo updating a product launch","courier collection schedule","email explaining interview arrangements","receipt confirming purchase","notice about library opening","email giving conference registration information"];
const cross=[
["When can a staff member arriving before 8 obtain a temporary card?","7:30","8:00","11:00","noon"],
["How should invoice 218 be paid?","bank transfer","cash","card at reception","cheque"],
["When can a participant register before the relocated course?","8:45","3:00","noon","9:45"],
["What is the latest time the confirmed guest can cancel free of charge?","Thursday at 4 p.m.","Wednesday at 4 p.m.","Friday at 4 p.m.","Saturday at noon"],
["When can Jo receive comments after returning to work?","Friday","Thursday","6 June only","Saturday"],
["What does Monday's 25 kg parcel require?","advance notice","no label","Sunday service","a later collection time"],
["At what time is applicant A's online interview?","11:30","22:00","9:00","12:30"],
["What is the final date for a return bought on 2 May under the stated 14-day period?","16 May","14 May","2 June","18 May"],
["When can Nia first reserve a study room for Tuesday?","noon Monday","Tuesday noon","Monday morning","Sunday"],
["When does the conference afternoon workshop begin?","2 p.m.","9 September at noon","8:45 a.m.","4 p.m."]
];
const readingDistractors=[
[["announce a permanent office relocation","introduce a new visitor registration policy","invite staff to a maintenance meeting"],["The east entrance will be closed all day.","Staff cannot collect access cards before 11.","Staff must use the east entrance at 9."],["unavailable because of a private event","open for inspection","closed permanently"],["Staff should use the east entrance until 11.","The closure will continue all week.","Temporary cards are collected at the car park."]],
[["confirm receipt of payment","advertise a new chair model","request a delivery quotation"],["The invoice has already been paid.","The buyer must arrange delivery independently.","Incorrect quantities may be reported at any time."],["delivery is charged separately","delivery has been cancelled","delivery must be collected"],["Payment was received yesterday.","Please report incorrect quantities after one month.","Delivery charges will be invoiced separately."]],
[["recruit new trainers","announce cancellation of the course","advertise a paid lunch service"],["The course starts in Room 5.","Participants must purchase lunch.","The course has been moved to another day."],["must be purchased","has been withdrawn","may be ordered separately"],["The original room remains in use.","Please bring payment for lunch.","The session has been cancelled."]],
[["confirm a specific guest's stay","announce a rise in room prices","request payment of cancellation fees"],["All cancellations are free, even on arrival.","Breakfast costs extra.","Bookings can only be made at reception."],["at a reduced price","after a deposit","subject to an extra fee"],["Book at reception on Friday.","Breakfast is charged separately.","All cancellations incur a fee."]],
[["launch a completed advertising campaign","request samples from a supplier","approve the final artwork"],["The launch will happen as originally scheduled.","The samples have not been prepared.","The artwork has already been approved."],["cancelled permanently","brought forward","completed early"],["The launch will take place before the original date.","The artwork has already been approved.","Please send comments after the launch."]],
[["request payment for a parcel","announce a Sunday delivery service","advertise packaging materials"],["All parcels require advance notice.","The courier runs every day.","A 25 kg parcel may be collected without prior contact."],["information added after collection","an immediate cancellation","payment made on arrival"],["Collection is available every Sunday.","Heavy parcels never require prior contact.","Weekday collection is at 6 p.m."]],
[["invite applicants to an office tour","announce the successful candidate","advertise the analyst vacancy"],["All applicants have received an offer.","Applicants must visit the office.","Interview links will be sent by post."],["rejected at the first stage","hired immediately","placed on a waiting list indefinitely"],["Please arrive at our office at noon.","The interviews will take place in person.","All candidates have already been hired."]],
[["request an overdue payment","advertise a new lamp range","offer an extended warranty"],["The lamp has not yet been paid for.","Opened damaged items can be returned.","The receipt is not required for returns."],["paid partially","payment is overdue","payment is reserved"],["Please pay the remaining balance.","Return damaged opened items at any time.","No receipt is needed for returns."]],
[["announce closure of the entire library","invite visitors to the private event","introduce a new membership fee"],["The study room is open all day Monday.","The reading area is closed on Monday.","Tuesday reservations can be made on Sunday."],["will be closed later today","is available by reservation only","has moved to another building"],["The reading area will be closed all Monday.","Tuesday bookings opened yesterday.","The private event is open to everyone."]],
[["request workshop materials from participants","announce the cancellation of the conference","offer a separate lunch subscription"],["Lunch must be paid for separately.","Registration stays open beyond 9 September.","Accessibility assistance cannot be requested."],["is billed separately","excludes the price of","must be requested in addition to"],["Registration will remain open all month.","Workshop materials are charged separately.","Participants requiring assistance should not contact us."]]
];
docs.forEach((v,i)=>{
 const [title,body,detail,key,purpose,infer,phrase,paraphrase,insert,second,answer,stem,a,b,c,d]=v,
 support=title+"\n\n"+body;
 add("reading-1","detail",7,"What type of document is this?",[kinds[i],...["payment receipt for a different purchase","job advertisement for a specialist","travel booking confirmation"].filter(x=>x!==kinds[i])],"Le titre et les informations correspondent à : "+kinds[i]+".",{support});
 add("reading-2","detail",7,stem,[a,b,c,d],"Le document indique explicitement : "+a+".",{support});
 add("reading-3","inference",7,"What is the main purpose of this document?",[purpose,...readingDistractors[i][0]],"L’ensemble du document sert à : "+purpose+".",{support});
 add("reading-4","inference",7,"What can be inferred from the document?",[infer,...readingDistractors[i][1]],"Cette conclusion est limitée à l’information fournie : "+infer,{support});
 add("reading-5","vocab",7,"What does “"+phrase+"” mean in this context?",[paraphrase,...readingDistractors[i][2]],"Dans ce contexte, « "+phrase+" » signifie « "+paraphrase+" ».",{support});
 add("reading-6","connectors",7,"Which sentence best completes the document?",[insert,...readingDistractors[i][3]],"Cette phrase prolonge le sujet et le registre du document : "+insert,{support:support+"\n[...]"});
 const [q,x,y,z,w]=cross[i];add("reading-7","cross",7,q,[x,y,z,w],"Il faut relier les deux documents : "+second+" La réponse est "+x+".",{support:support+"\n\n"+second});
});
lesson("listening-1","Associe chaque proposition à ce qui est visible.",["Repère le sujet et le verbe.","Distingue action en cours et état : is moving / is standing.","Vérifie position, nombre et objet."],["The boxes are stacked on a pallet.","A customer is standing beside the counter."],"N’invente pas une action invisible.");
lesson("listening-2","Identifie la fonction de la question, puis écoute les réponses.",["Repère who, when, where, how ou la demande indirecte.","Anticipe la catégorie de réponse.","Accepte une réponse indirecte pertinente."],["Could you send me the file? — Certainly.","When is the delivery due? — On Friday."],"Un mot répété n’est pas une preuve.");
lesson("listening-3","Reconstruis la situation à partir des tours de parole.",["Repère la relation entre les interlocuteurs.","Identifie le problème et la proposition.","Distingue ce qui est décidé de ce qui est envisagé."],["The supplier cannot deliver today. — Could we collect the order instead?","The client requests a revised quote; the assistant agrees to send it."],"Ne choisis pas un détail vrai qui ne répond pas à la question.");
lesson("listening-4","Une annonce ou un message suit une logique : contexte, information, consigne.",["Identifie le type de message.","Repère les changements et leur raison.","Retiens l’action demandée."],["Due to maintenance, please use the east entrance.","Please return your visitor badge before leaving."],"Ne confonds pas le lieu habituel et le nouveau lieu.");
lesson("listening-5","Habitue ton oreille aux variétés de prononciation.",["Écoute les voyelles et l’accent tonique.","Associe les mots entendus au contexte.","Compare les voix disponibles dans le navigateur."],["schedule : prononciations variables selon les accents.","The appointment is at half past nine."],"Les voix régionales dépendent de ton appareil. La transcription ne valide pas l’écoute.");
lesson("listening-6","Écoute par groupes de sens à débit soutenu.",["Repère les mots porteurs.","Ne traduis pas chaque mot.","Reconstitue la phrase à partir des relations entre les groupes."],["The revised quote / should reach you / before Thursday.","The manager / has approved / the revised budget."],"Si un mot échappe, poursuis l’écoute.");
lesson("listening-7","Distingue les sons proches en tenant compte du contexte.",["Repère la voyelle accentuée.","Écoute les finales et consonnes.","Vérifie que le mot entendu convient à la phrase."],["ship / sheep ; fifteen / fifty ; seat / sheet","The bill is due on Monday. → bill, not bell."],"La transcription aide à apprendre, mais ne valide pas la discrimination sonore.");
lesson("listening-8","Extrais une information utile dès la première écoute.",["Anticipe la catégorie de détail demandée.","Retiens l’information nouvelle plutôt que l’ancienne.","Sélectionne la réponse immédiatement après l’écoute."],["Room 12 is unavailable; please go to Room 21.","The fee was £40; the revised amount is £60."],"Ne te fie pas au premier chiffre entendu.");
const pictures=[
["A clerk is placing paperwork in a tray.","The clerk is opening a window.","The telephone is mounted above the desk.","A chair is being moved."],
["Several cartons are stacked on a pallet.","A driver is operating the pallet truck.","The shelves have been cleared.","The boxes are being unpacked."],
["Cups have been placed on the table.","A newspaper is being read.","Someone is writing on the whiteboard.","The participants are all facing a monitor."],
["Daylight is entering through the windows.","The travellers are sitting down.","The luggage is lying flat.","The windows have been covered."],
["A suitcase is upright beside the guest.","The guest is seated at the counter.","A receptionist is lifting the case.","A lamp rests on the floor."],
["A worker is handling a metal component.","The bench has been cleared.","The worker has folded his arms.","Someone is painting the tools."]];
pictures.push(
["A cook is cutting vegetables on a board.","The cooks are washing plates.","A chef is carrying a tray to a customer.","The cutting board is empty."],
["Workers are constructing a brick wall.","A worker is carrying a ladder.","The wall is being painted.","The bricks are being loaded onto a truck."],
["Chairs are arranged around outdoor tables.","Customers are eating at the tables.","A server is clearing plates.","The chairs have been stacked."],
["A woman is looking at a garment on a rack.","A customer is paying at a till.","A woman is trying on a hat.","A worker is folding clothes."]);
const photoFiles=["professional-kitchen","construction-site","restaurant-terrace","clothing-shop"];
pictures.forEach((p,i)=>add("listening-1","observation",1,"Choose the statement describing the photograph.",p,"La proposition correcte correspond à la scène : "+p[0],{image:i<6?"images/guided/photo-"+(i+1)+".jpg":"images/toeic-part1-"+photoFiles[i-6]+".webp",source:"Photo existante — entraînement ciblé"}));
const replies=[
["When will the invoices be ready?","By Thursday afternoon.","At the reception desk.","Yes, they are expensive."],
["Who is covering the afternoon shift?","Michael from customer service.","Until six o’clock.","The shift starts at noon."],
["Would you mind checking the figures?","Of course, I’ll look now.","The figures are on page four.","It was checked last year."],
["Where should I leave my visitor badge?","In the box beside reception.","It expires next month.","I am visiting the finance team."],
["Has the supplier confirmed the order?","Not yet, I’ll call them.","Three boxes of paper.","At the loading bay."],
["Why was the workshop cancelled?","The trainer was unavailable.","It begins at nine.","I attended last week."],
["How often is the equipment serviced?","Every six months.","For two days.","By the maintenance team."],
["Shall we take a break?","Yes, I could use one.","The break room is upstairs.","It was broken yesterday."],
["Which contract needs signing?","The one on your desk.","The director signed it yesterday.","Before the end of the month."],
["Could I borrow your charger?","Sure, it’s in my bag.","I charged it yesterday.","The charge was twenty pounds."]];
for(const [q,a,b,c] of replies)add("listening-2","response",2,q,[a,b,c],"La réponse appropriée est « "+a+" » : elle répond à la fonction de la question.");
const exchanges=[
["The blue folders are out of stock. Can we send green ones instead?","Yes, as long as they arrive before Friday.","What has been agreed?","Send green folders before Friday.","Cancel the order.","Wait for blue folders.","Send green folders next week."],
["I reserved a room for twelve. Two extra clients are joining us.","I'll move you to the larger room upstairs.","Why is the room being changed?","More people are attending.","The room is being painted.","The meeting is cancelled.","The clients are arriving late."],
["My access card stopped working after lunch.","I'll activate a temporary card while we investigate.","What will the second speaker do?","Issue temporary access.","Replace the office lock.","Cancel the visitor's account.","Take a lunch break."],
["The printer has jammed again. We need copies for the training.","Use the machine in the library until the engineer arrives.","What alternative is offered?","Use the library printer.","Postpone the training.","Buy a new printer today.","Print after the engineer leaves."],
["The candidate cannot attend on Monday.","Let's offer a video interview on Tuesday.","What does the second speaker suggest?","An online interview on Tuesday.","Reject the application.","A face-to-face interview on Monday.","Contact a different candidate."],
["Our estimate includes installation, but not annual servicing.","Could you send a separate price for servicing?","What does the customer request?","A separate servicing quote.","A refund for installation.","A new delivery address.","A shorter contract."],
["The courier missed the collection this morning.","I'll take the documents to the depot on my way home.","How will the documents be sent?","They will be taken to the depot.","They will wait for tomorrow's courier.","They will be emailed.","They will be collected at noon."],
["The proposed layout is fine, but the entrance needs to be wider.","I'll ask the architect to revise the drawing.","What needs changing?","The width of the entrance.","The entire building layout.","The architect's contact details.","The floor material."],
["I can't attend the briefing at nine because of a client visit.","I'll send you the notes afterwards.","What will the first speaker receive?","Briefing notes.","A new client list.","A visitor badge.","A meeting invitation for nine."],
["We received the payment, but it does not cover the shipping fee.","I'll check the invoice and transfer the difference.","What is still owed?","The shipping fee.","The full invoice amount.","A late cancellation fee.","The product deposit."]];
for(const [a,b,q,...opts] of exchanges)add("listening-3","detail",3,q,opts,"Le dialogue indique : "+opts[0],{turns:[["A",a],["B",b]]});
const talks=[
["The main entrance will be closed this morning. Visitors should use the side door beside the car park.","Where should visitors enter?","The side door.","The main entrance.","The staff lift.","The delivery bay."],
["As our trainer is ill, today's session will be held online. The link will be emailed at ten.","What has changed?","The delivery format.","The subject of the session.","The trainer's email.","The start date."],
["The parcel has arrived, but the collection desk closes at five. Please bring identification.","What must customers bring?","Identification.","A printed invoice.","A signed contract.","A spare key."],
["We have completed the repairs. The equipment can be used again after tomorrow's safety inspection.","What must happen before use?","A safety inspection.","Another repair.","A payment.","A new delivery."],
["The afternoon shuttle will leave from Bay Four instead of Bay Two because of roadworks.","Where does the shuttle depart?","Bay Four.","Bay Two.","The station entrance.","The car park."],
["Thank you for attending. Please submit your feedback using the link in your confirmation email.","What are listeners asked to do?","Submit feedback online.","Register for another event.","Collect a certificate.","Contact reception."],
["Due to an unusually large order, standard deliveries will take two extra days this week.","Why are deliveries delayed?","An unusually large order.","A vehicle breakdown.","A public holiday.","A cancelled contract."],
["The exhibition closes at six, but the ticket office stops selling tickets at five thirty.","When do ticket sales end?","At five thirty.","At six.","At four thirty.","At seven."],
["Staff who work remotely on Wednesday should join the briefing through the usual video platform.","Who is the message for?","Staff working remotely on Wednesday.","Visitors arriving on Thursday.","All new suppliers.","Only the finance team."],
["Our customer helpline is moving to a new number next Monday. The existing email address remains unchanged.","What will stay the same?","The email address.","The phone number.","The opening hours.","The office location."]];
for(const [a,q,...opts] of talks)add("listening-4","detail",4,q,opts,"Le message précise : "+opts[0],{turns:[["A",a]]});
const accentTalks=[
["The revised schedule is available on the staff portal.","Where is the schedule?","Staff portal","Reception","Noticeboard","Payroll office"],
["The lift is out of service. Please use the stairs.","What should visitors use?","Stairs","Lift","Escalator","Side entrance"],
["Your parcel is ready to collect at the service counter.","Where is the parcel?","Service counter","Loading ramp","Main office","Car park"],
["The seminar begins at half past nine.","When does it start?","9:30","9:15","10:30","8:30"],
["Our new contact number ends in forty-six.","What are the last two digits?","46","64","14","40"],
["Please complete the survey before your departure.","What should listeners complete?","A survey","An invoice","A contract","A booking"],
["Staff can collect their uniforms from the ground floor office.","Where can staff collect uniforms?","Ground floor office","First floor office","Reception desk","Staff canteen"],
["The annual review has been moved to the following week.","What has changed?","The date","The location","The fee","The speaker"],
["The supplier will replace faulty equipment at no extra charge.","What will the supplier do?","Replace faulty equipment","Increase the price","Cancel the order","Charge for delivery"],
["The express service is available for urgent requests.","Which requests use express service?","Urgent requests","Routine enquiries","Refund claims","New job applications"]];
const fastTalks=[
["Although the samples arrived on time, the labels were printed incorrectly. Please send replacement labels by courier.","What needs replacing?","Labels","Samples","Courier van","Delivery address"],
["The usual meeting room is unavailable. We have reserved the training suite, which is on the second floor.","Where is the meeting?","Training suite","Usual meeting room","Reception","Ground floor"],
["The invoice includes the installation charge, but not the cost of the optional maintenance plan.","What is excluded?","Optional maintenance","Installation","The invoice itself","Standard delivery"],
["All orders received after three will be processed the next working day.","When are late orders processed?","Next working day","Immediately","Next month","Before three"],
["The recruitment team has reviewed the applications and will invite six candidates to the next stage.","How many candidates will be invited?","Six","Sixteen","Seven","Sixty"],
["If you are attending the afternoon session, collect your badge before the morning session ends.","What should afternoon attendees collect?","Badge","Lunch","Certificate","Invoice"],
["The updated programme is shorter because the final presentation has been cancelled.","Why is the programme shorter?","Final presentation cancelled","Lunch break removed","Extra speaker added","Venue closed"],
["Please submit the original signed agreement, rather than a scanned copy, to the finance office.","What must be submitted?","Original signed agreement","Scanned copy","Draft invoice","Email confirmation"],
["The workshop fee covers materials, but participants should make their own travel arrangements.","What must participants arrange?","Travel","Materials","Venue","Workshop leader"],
["To avoid delaying dispatch, the warehouse will prepare the order before receiving the final address confirmation.","What will the warehouse do first?","Prepare the order","Confirm the address","Cancel dispatch","Send an invoice"]];
for(let i=0;i<10;i++){
 const [a,q,...opts]=accentTalks[i];
 add("listening-5","detail",4,q,opts,"Le message précise : "+opts[0],{turns:[["A",a]],locale:["en-GB","en-US","en-AU"][i%3]});
 const [x,z,...o]=fastTalks[i];
 add("listening-6","detail",4,z,o,"Le message indique : "+o[0],{turns:[["A",x]],rate:1.15});
}
const sounds=[
["Please ship the samples on Monday.","Which word did you hear?","ship","sheep","shop","shape"],
["There are fifteen chairs in the meeting room.","How many chairs?","fifteen","fifty","five","fourteen"],
["The client requested a full refund.","Which word did you hear?","full","fool","fall","fill"],
["Please leave the key at reception.","Which verb did you hear?","leave","live","lift","lead"],
["Print the sheet before the meeting.","Which noun did you hear?","sheet","seat","shirt","shift"],
["The price includes delivery.","Which noun did you hear?","price","prize","press","piece"],
["The staff will fit the new shelves tomorrow.","Which verb did you hear?","fit","feet","feed","fight"],
["The bill is due on Monday.","Which noun did you hear?","bill","bell","ball","bowl"],
["We need to book a room.","Which verb did you hear?","book","back","bake","buck"],
["The route passes the main library.","Which verb did you hear?","passes","places","pauses","pays"]];
for(const [a,q,...opts] of sounds)add("listening-7","detail",4,q,opts,"Écoute la forme sonore : "+opts[0],{turns:[["A",a]]});
const changes=[
["Your appointment was at nine fifteen. It has been moved to ten forty.","What is the new time?","10:40","9:15","10:15","9:40"],
["The briefing is no longer in Room 12. Please go to Room 21.","Which room?","21","12","20","11"],
["We ordered twenty boxes but only eighteen arrived.","How many boxes arrived?","18","20","2","80"],
["The original fee was forty pounds; the revised fee is sixty.","What is the revised fee?","£60","£40","£16","£46"],
["The original departure was from Gate 16. The new gate is 60.","Which gate?","60","16","06","66"],
["The session was planned for Monday but will take place on Wednesday.","Which day?","Wednesday","Monday","Tuesday","Friday"],
["Do not call extension 308. Our new extension is 380.","Which extension?","380","308","830","803"],
["There were eight spaces available, but three have been booked. Five remain.","How many remain?","5","8","3","13"],
["The delivery was expected at midday. It will now arrive at two fifteen.","When will it arrive?","2:15","12:00","2:50","12:15"],
["The first invoice was for eighty pounds. The corrected amount is eighteen pounds.","What is the corrected amount?","£18","£80","£98","£8"]];
for(const [a,q,...opts] of changes)add("listening-8","detail",4,q,opts,"Le détail final à retenir est : "+opts[0],{turns:[["A",a]],onePlay:true});
const strategies=[
["strategy-1","Choisis la méthode adaptée à la consigne.",["Identifie la partie.","Repère le support et ce qui doit être choisi.","Ne transpose pas une technique d’une partie à l’autre."],["Part 1: match a statement to a photograph.","Part 6: read the surrounding text."],"Le même mot dans deux choix ne suffit pas.",[
["Part 1: a photograph","Compare each statement to visible details.","Choose the longest statement.","Choose the first object mentioned."],
["Part 2: question and response","Listen for what the speaker is asking.","Look for a repeated noun only.","Translate the question word for word."],
["Part 3: dialogue","Identify who is speaking and why.","Ignore the second speaker.","Choose before hearing the dialogue."],
["Part 4: announcement","Listen for the purpose and action requested.","Focus on the opening greeting only.","Ignore changes of plan."],
["Part 5: incomplete sentence","Check grammatical role and meaning.","Read only the four endings.","Choose the longest word."],
["Part 6: missing sentence","Read the surrounding sentences.","Choose without reading the text.","Find the longest answer."],
["Part 7: two related documents","Identify shared names, dates and conditions.","Read only the first document.","Ignore the question."],
["Part 1: similar verbs","Check the actual action.","Imagine what might happen next.","Select by the setting alone."],
["Part 5: four word forms","Identify the required word class.","Pick the most familiar spelling.","Ignore the word after the blank."],
["Part 7: purpose question","Identify the writer's overall aim.","Copy a random date.","Pick the first sentence automatically."]]],
["strategy-2","Anticipe le type d’information avant d’écouter.",["Repère le mot interrogatif.","Prépare une catégorie de détail.","Écoute la réponse réelle."],["Who? → person or department.","When? → time or deadline."],"L’anticipation ne donne pas la réponse.",[
["Who will sign the contract?","A person or department.","A date.","A cost."],
["When will the package arrive?","A date or time.","A person.","A reason."],
["Where should the clients wait?","A place.","A price.","A frequency."],
["Why has the meeting been postponed?","A reason.","A room number.","A person's title."],
["How much will the repair cost?","A monetary amount.","A duration.","A location."],
["What will the woman do next?","A subsequent action.","A previous date.","A price only."],
["How long is the training?","A duration.","A day of the week only.","A department."],
["What is the message mainly about?","The overall topic.","A single number.","The speaker's accent."],
["What does the man suggest?","A proposed action.","The opening greeting.","The speaker's age."],
["Which platform has changed?","A platform identifier.","A bank fee.","A person's name."]]],
["strategy-3","Élimine les choix contradictoires ou non pertinents.",["Repère le détail décisif.","Compare sujet, action, temps et condition.","Vérifie chaque choix restant."],["The meeting is on Thursday, not Tuesday.","Delivery is included, so an extra charge is incorrect."],"Un mot commun au texte ne suffit pas.",[
["Notice: returns accepted within 14 days. Which choice contradicts it?","Returns accepted after 30 days.","Returns permitted within two weeks.","Return policy exists."],
["Email: the assistant will send the form. Which choice changes the actor?","The customer will send it.","The assistant will send it.","A form will be sent."],
["Announcement: the lift is closed until noon. Which choice changes the deadline?","The lift closes at noon.","The lift is unavailable before noon.","The lift will reopen at noon."],
["Message: parking is free for visitors. Which choice contradicts it?","Visitors must pay to park.","Visitors can park without paying.","Parking is available."],
["Text: the workshop is optional. Which choice overstates obligation?","All staff must attend.","Staff may attend.","Attendance is optional."],
["Email: the order contains ten chairs. Which choice changes the object?","The order contains ten desks.","Ten chairs were ordered.","There is an order for chairs."],
["Message: the price excludes delivery. Which choice contradicts it?","Delivery is included.","Delivery is extra.","The price covers the item."],
["Notice: use the east entrance. Which choice changes the location?","Enter through the west entrance.","Use the east door.","Enter on the east side."],
["Text: applications close on Friday. Which choice changes the date?","Applications close on Monday.","Friday is the deadline.","Submit by Friday."],
["Message: call only if the issue persists. Which choice removes the condition?","Everyone must call immediately.","Call if the problem continues.","No call is needed if resolved."]]],
["strategy-4","Gère le temps de lecture sans te bloquer.",["Réserve une part du temps à chaque partie.","Passe à la suite si bloqué.","Reviens sur les questions marquées si possible."],["A long document: read the question, then locate the relevant paragraph.","If an item blocks you, mark it and move on."],"Ne sacrifie pas une série entière pour une question.",[
["One grammar item is taking too long.","Choose the best option and move on.","Spend all remaining time on it.","Restart the entire test."],
["Several unanswered items remain near the end.","Prioritise unanswered items.","Reread already solved questions only.","Rewrite the instructions."],
["A long document has five questions.","Read the questions and locate evidence.","Translate every sentence before starting.","Skip all five automatically."],
["A question asks for a date.","Scan for dates and verify context.","Read every word repeatedly.","Choose the first number."],
["You finish a section with time left.","Review marked answers.","Leave all marked items unchecked.","Start translating the instructions."],
["A difficult vocabulary item blocks progress.","Use context and move on.","Wait until you remember the exact translation.","Read the full test again."],
["A related-document question asks about a name.","Locate that name in both documents.","Read unrelated paragraphs first.","Ignore the second document."],
["You notice many items remain.","Adjust pace and prioritise accessible items.","Slow down indefinitely.","Spend time counting all letters."],
["You have answered every item.","Check omissions and marked answers.","Change every answer randomly.","Clear the answer sheet."],
["A question requires a detailed calculation.","Estimate from the relevant figures, then move on if needed.","Calculate every unrelated figure.","Read all source documents again."]]],
["strategy-5","Préserve l’attention et reprends le fil après une difficulté.",["Travaille par groupes de sens.","Après une question manquée, reviens au support actuel.","En entraînement, observe les conditions qui t’aident."],["I missed one detail; I focus on the next question.","After a difficult item, return attention to the current task."],"Un mini-test de stratégie ne mesure pas directement ta concentration.",[
["You missed a word in a dialogue.","Focus on the next meaningful phrase.","Keep thinking about the missing word.","Stop listening to the rest."],
["You answered a difficult item.","Reset attention for the next one.","Replay the previous item mentally.","Assume all following items are difficult."],
["You lose track of a long text.","Return to the current question and relevant paragraph.","Keep reading without a goal.","Skip all later texts."],
["A distractor sounds familiar.","Check whether it answers the question.","Choose it solely because it sounds familiar.","Ignore the question completely."],
["You practise in a noisy room.","Choose a quieter place for the next practice.","Increase distractions.","Read unrelated material during the audio."],
["You feel stuck on a detail.","Focus on the rest of the message.","Mentally repeat the same detail indefinitely.","Stop following the message."],
["A conversation changes topic.","Update your understanding.","Keep the initial topic as the only possibility.","Ignore the second speaker."],
["You finish a practice series.","Review the mistakes and prepare the next series.","Repeat the same answers without review.","Judge ability from a single item."],
["You have trouble following a fast recording.","Practise short chunks, then full recordings.","Memorise a transcript as the only strategy.","Avoid all listening tasks."],
["The next question begins.","Shift attention to the new question.","Continue working on the previous answer.","Ignore the new instructions."]]],
["strategy-6","Réponds au mieux malgré l’incertitude.",["Élimine les incompatibilités.","Sélectionne l’option la mieux étayée.","Poursuis puis vérifie les omissions si possible."],["Two choices remain: check the exact condition.","If unsure, eliminate incompatible choices and continue."],"Une réponse incertaine n’est pas nécessairement fausse.",[
["Two answers remain after elimination.","Check the detail that distinguishes them.","Leave both selected.","Choose the longest automatically."],
["You are unsure of a preposition.","Use the known expression and sentence context.","Choose every preposition.","Erase all answers."],
["One listening detail was missed.","Use the remaining information to choose.","Leave all later items unanswered.","Choose an unrelated detail."],
["A choice contradicts the text.","Eliminate that choice.","Select it because it is familiar.","Keep it as the only possibility."],
["You have an unanswered item at the end.","Select the best-supported remaining option.","Ignore it despite available time.","Remove a correct answer nearby."],
["Two synonyms look plausible.","Check which fits the context.","Select both.","Choose the shorter one regardless of meaning."],
["You cannot decide immediately.","Mark the best option and continue.","Stop the test permanently.","Change the previous answers randomly."],
["Only one option matches the deadline.","Select that option.","Leave it blank because the wording differs.","Prefer an incompatible date."],
["The question asks for the main purpose.","Choose the overall aim supported by the text.","Choose a random minor detail.","Leave every purpose question blank."],
["You have completed your answers.","Check for accidental omissions.","Delete answers you are less sure about.","Change all answers to the same letter."]]]
];
for(const [id,rule,steps,examples,pitfall,qs] of strategies){lesson(id,rule,steps,examples,pitfall);for(const [q,a,b,c] of qs)add(id,"detail",5,q,[a,b,c],"La démarche pertinente est : "+a,{strategy:true,source:"Atelier méthodologique V58"});}
g.HTRevisionContent={lessons,items};
})(typeof window==="undefined"?globalThis:window);
