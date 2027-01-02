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
/* V60 — additional original items, never rewrite the V58 IDs.
   Each row carries the reason for the answer; distractor feedback names the
   actual incorrect choice and explains the contrast. */
function more(id,skill,text){
 for(const [i,line] of text.trim().split("\n").entries()){
  const [stem,a,b,c,d,why]=line.split("|");
  if(!why)throw Error("Incomplete V60 row "+id+" "+i);
  add(id,skill,5,stem,[a,b,c,d],why,{source:"Atelier ciblé V60",difficulty:i<10?"intermediate":"advanced"});
 }
}
more("grammar-1","tense",`
The technician ___ the lift twice this month, and it is working now.|has inspected|inspects|will inspect|had inspected|This month et now signalent un bilan présent.
We ___ the conference room when the fire alarm sounded.|were preparing|have prepared|prepare|will prepare|When + événement passé situe l’action en cours au past continuous.
By the time the courier arrived, the receptionist ___ the parcel.|had labelled|has labelled|labels|will label|L’étiquetage est antérieur à l’arrivée passée.
The annual audit ___ on 12 March every year.|takes place|is taking place|took place|has taken place|Every year indique une habitude.
Look at the monitor: the system ___ the files right now.|is uploading|uploaded|had uploaded|will upload|Right now indique l’action en cours.
The maintenance crew ___ the filter last Tuesday.|replaced|has replaced|replaces|will replace|Last Tuesday est un repère passé terminé.
The director ___ the new policy by the time the staff arrive tomorrow.|will have approved|had approved|approves|is approving|By the time + échéance future appelle le future perfect.
Our laboratory ___ these samples since Monday and is still analysing them.|has been testing|tested|will test|had tested|Since et still indiquent une activité qui se poursuit.
At this time tomorrow, I ___ the regional meeting.|will be attending|attended|have attended|had attended|At this time tomorrow situe une action en cours dans le futur.
The supplier ___ the contract two days ago.|signed|has signed|signs|will sign|Ago impose le prétérit.
This is the first time our branch ___ a sustainability award.|has received|had received|received last year|will have received|This is the first time + expérience à ce jour : present perfect.
The engineer explained that she ___ the fault before the inspection began.|had identified|has identified|will identify|identifies|Le repérage précède l’inspection dans le passé.
By June, I ___ at this research centre for ten years.|will have worked|worked|am working|had worked|By June + durée jusqu’à une date future.
If the file arrives tonight, we ___ it tomorrow morning.|will review|reviewed|had reviewed|have reviewed|Dans la principale d’une condition future, will + base verbale.
The team ___ the figures all morning; please let them finish.|has been checking|checked last week|will check tomorrow|had checked last year|All morning et let them finish marquent une activité toujours en cours.
When the new warehouse opens, the old one ___ for nearly a decade.|will have been operating|operated|has operated|had operated|Une durée jusqu’à un repère futur appelle le future perfect.
I ___ the invoice when I noticed the missing reference number.|was reviewing|review|will review|have reviewed|Le contrôle en cours est interrompu par noticed.
The museum ___ its doors before the visitors reached the entrance.|had closed|has closed|will close|closes|Before et reached exigent une antériorité passée.
So far, the committee ___ three of the six applications.|has assessed|assess|will assess|had assessed|So far indique un bilan provisoire au présent.
The train ___ at 08:42 according to the published timetable.|departs|departed|had departed|has departed|Les horaires programmés utilisent le présent simple.
`);
more("grammar-2","forms",`
The machine operates ___ even at low temperatures.|reliably|reliable|reliability|rely|L’adverbe modifie operates.
The team requested an ___ of the deadline.|extension|extend|extensive|extensively|Un nom suit an et précède of.
We are looking for a ___ receptionist.|professional|professionally|profession|profess|Un adjectif qualifie receptionist.
Please ___ your email address.|confirm|confirmation|confirmedly|confirmable|L’impératif requiert la base verbale.
The contract requires written ___.|approval|approve|approvingly|approvedly|Le nom désigne l’autorisation requise.
The new instructions are ___.|clear|clearly|clarity|clarify|Après are, l’adjectif décrit le sujet.
The director ___ considered the proposal.|carefully|careful|care|carefulness|L’adverbe précise comment considered.
Our ___ department processes orders.|distribution|distribute|distributedly|distributively|Le nom distribution qualifie department.
The presentation was highly ___.|informative|information|inform|informatively|Highly modifie l’adjectif informative.
The company will ___ the storage area.|enlarge|enlargement|large|largely|Après will, la base verbale.
The ___ of the evidence was questioned.|validity|valid|validate|validly|Le groupe the ... of exige un nom.
The instructions must be interpreted ___.|consistently|consistent|consistency|consist|L’adverbe porte sur interpreted.
The committee found the budget proposal ___.|unacceptable|unacceptably|acceptance|accept|L’adjectif est attribut du complément proposal.
We cannot guarantee the ___ of the spare parts.|availability|available|avail|availably|Availability est le nom qui suit the.
The agreement is legally ___.|binding|bind|bindingly|binder|Binding est ici adjectif après is.
The laboratory must ___ its data before publication.|verify|verification|verifiable|verifiably|Must exige une base verbale.
Her ___ to detail impressed the interview panel.|attention|attentive|attentively|attend|Attention est le nom dans attention to detail.
Staff should report ___ hazards immediately.|potential|potentially|potency|potentiality|Potential qualifie le nom pluriel hazards.
The report presents a ___ revised estimate.|substantially|substantial|substance|substantiate|L’adverbe qualifie le participe revised.
The manufacturer has improved the product's ___.|durability|durable|durably|endure|Le possessif appelle le nom durability.
`);
more("grammar-3","forms",`
The technician apologised ___ the delay.|for|at|with|on|Apologise for + raison.
The report is divided ___ three sections.|into|at|by|on|Divide into + parties.
Please contact us ___ email.|by|at|in|of|By email exprime le moyen de communication.
Their office is ___ the third floor.|on|in|at|to|On + étage.
The new policy applies ___ all staff.|to|with|of|from|Apply to + personnes concernées.
The company specialises ___ renewable energy.|in|on|for|to|Specialise in + domaine.
The printer is next ___ the reception desk.|to|at|of|by|Next to signifie à côté de.
We have received no complaints ___ Monday.|since|for|by|during|Since introduit le point de départ.
Please retain the receipt ___ the end of the month.|until|since|within|from|Until indique la durée jusqu’à un terme.
The intern is familiar ___ the software.|with|to|at|on|Familiar with + objet connu.
The supplier is liable ___ any damage in transit.|for|of|to|with|Liable for + responsabilité.
All employees must adhere ___ the safety procedures.|to|with|on|at|Adhere to signifie respecter.
The purchase is subject ___ approval from finance.|to|for|with|on|Subject to signifie sous réserve de.
The team succeeded ___ reducing waste.|in|at|for|on|Succeed in + forme en -ing.
We are looking forward ___ receiving your application.|to|for|on|at|Look forward to + nom ou -ing.
The results differ ___ those obtained last year.|from|of|with|at|Differ from introduit le terme de comparaison.
The applicant was exempt ___ the registration fee.|from|of|to|with|Exempt from signifie dispensé de.
Please refrain ___ using personal devices in the lab.|from|to|for|with|Refrain from + -ing.
The workshop will be held ___ behalf of the research team.|on|in|at|for|On behalf of signifie au nom de.
The company attributed the increase ___ stronger demand.|to|for|with|on|Attribute X to Y = attribuer X à Y.
`);
more("grammar-4","tense",`
Visitors ___ wear a badge in the restricted area.|must|must to|must wearing|must wears|Un modal est suivi de la base verbale.
The proposal ___ by the board yesterday.|was approved|approved itself|is approving|will approve|Le passif au passé est was + participe passé.
You ___ bring your own laptop; one will be provided.|do not have to|must not|cannot have|should not have|Do not have to exprime l’absence d’obligation.
The company ___ deliver the order tomorrow if payment arrives today.|can|cans|can to|can delivering|Can + base verbale exprime la possibilité.
The documents will ___ before the meeting.|be printed|printed|be printing by themselves|have print|Will be + participe passé est le passif futur.
Employees ___ park here; it is a fire access route.|must not|do not have to|may|need not|Must not exprime une interdiction.
The new software ___ on all computers last week.|was installed|installed itself|is installing|will install|Last week impose le passif passé.
You ___ contact IT if the problem persists.|should|should to|should contacting|shoulds|Should + base verbale donne un conseil.
The samples ___ stored at a low temperature.|must be|must to be|must being|must been|Modal + be + participe passé.
If the meeting is cancelled, staff ___ notified by email.|will be|will have|will being|will been|Will be notified est le passif futur.
The report should ___ before publication.|have been reviewed|have reviewing|be review|have review|Should have been reviewed exprime un contrôle qui aurait dû être fait.
If the manager had approved the request, we ___ the order yesterday.|would have placed|would place tomorrow|will place|have placed|If + past perfect appelle would have + participe passé.
The package might ___ during transport.|have been damaged|have damaging|be damage|have damage|Might have been damaged exprime une hypothèse passée au passif.
Had the team received the data, it ___ the report sooner.|could have completed|can complete|will complete|must completing|Had the team received = if it had received.
The laboratory equipment is expected ___ delivered next week.|to be|being|be|to have|Expected to be delivered : infinitif passif.
The applicant needn't ___ the form again; it is already on file.|complete|to complete|completing|completed|Needn't + base verbale exprime l’absence de nécessité.
The error could ___ if the invoice had been checked.|have been avoided|have avoiding|been avoid|be avoid|Could have been avoided : possibilité passée au passif.
The manager insisted that the contract ___ signed before dispatch.|be|is being yesterday|will been|has be|Après insisted that, be signed est le subjonctif passif.
If the supplier were more reliable, we ___ a longer contract.|would consider|will considered|had considered tomorrow|considering|If + were marque une hypothèse : would + base.
The equipment is said ___ in Germany.|to have been manufactured|having manufactured|to manufacturing|to been manufacture|Is said to have been manufactured rapporte une fabrication passée.
`);
more("grammar-5","forms",`
We need ___ information before approving the request.|some|a few|many|an|Information est indénombrable.
___ employee must complete the safety course.|Each|All|Many|Both|Each + nom singulier.
There are very ___ seats left.|few|little|much|anyone|Few quantifie un nom pluriel comptable.
We have ___ time to investigate the complaint.|little|few|many|several|Time est ici indénombrable.
Could you send me ___ copy of the agenda?|a|an|many|some of|Copy est dénombrable au singulier.
The clinic purchased ___ new equipment.|some|a few|many|an|Equipment est indénombrable.
___ of the two applicants has the required licence.|Neither|All|Every|Many|Neither indique aucun des deux.
We have received ___ requests this week.|several|much|little|each|Several précède un pluriel.
The office has ___ money left in its budget.|very little|very few|a few|many|Money est indénombrable.
Please read ___ instructions before operating the machine.|the|a|an|each an|Instructions est pluriel ; the désigne celles de la machine.
___ of the equipment was damaged during the move.|Most|Many|Several|Few|Most of peut déterminer un indénombrable.
The report contains ___ evidence to support the claim.|insufficient|a few|many|several|Evidence est indénombrable.
___ of the three proposals met all the criteria.|None|Neither|Every|Each one of all|None peut porter sur trois éléments.
We have not received ___ further correspondence.|any|many|a few|an|Any est naturel dans la négation avec correspondence.
There is ___ chance of the shipment arriving today.|little|few|many|several|Chance est ici une quantité abstraite.
The two contracts are identical in ___ respect.|every|all|both|many|Every + nom singulier.
Neither of the samples ___ suitable for testing.|is|are being many|have|were been|Neither of + pluriel prend ici un verbe singulier.
The project requires ___ more funding than anticipated.|considerably|many|a few|several|Considerably modifie more avec funding indénombrable.
They gave us ___ useful piece of advice.|a|an|many|several|Piece est singulier et useful commence par le son /j/.
___ number of applications has increased sharply.|The|Many|Several|Each|The number of + pluriel a number comme noyau singulier.
`);
more("grammar-6","forms",`
The manager decided ___ the meeting.|to postpone|postponing|postpone|postponed|Decide + to-infinitive.
We suggest ___ the schedule.|revising|to revise|revise|revised|Suggest + -ing.
She offered ___ the documents.|to translate|translating|translate|translated|Offer + to-infinitive.
The clinic advises staff to avoid ___ patient details in public areas.|discussing|to discuss|discuss|discussed|Avoid + -ing.
They agreed ___ the delivery fee.|to waive|waiving|waive|waived|Agree + to-infinitive.
He finished ___ the accounts.|checking|to check|check|checked|Finish + -ing.
We hope ___ the results by Friday.|to receive|receiving|receive|received|Hope + to-infinitive.
The company is considering ___ another branch.|opening|to open|open|opened|Consider + -ing.
Thank you for ___ our training session.|attending|to attend|attend|attended|Après for, forme en -ing.
The director refused ___ the contract.|to sign|signing|sign|signed|Refuse + to-infinitive.
We regret ___ you that your application was unsuccessful.|to inform|inform|informed|having inform|Regret to inform introduit une mauvaise nouvelle.
Please remember ___ the office before leaving.|to lock|locking yesterday|lock|locked|Remember to do : ne pas oublier une action à effectuer.
The technician stopped ___ a noise in the engine.|to investigate|investigate|investigated|to investigating|Stop to do = s’arrêter pour effectuer une autre action.
The team prevented the error from ___ again.|occurring|to occur|occur|occurred|Prevent from + -ing.
The manager made us ___ the figures.|check|to check|checking|checked|Make + objet + base verbale.
The applicant was encouraged ___ for the grant.|to apply|apply|applying|applied|Encourage au passif + to-infinitive.
We are used to ___ under pressure.|working|work|worked|to work|Be used to + -ing signifie être habitué.
The supplier admitted ___ the incorrect items.|sending|to send|send|sent|Admit + -ing.
I would rather ___ the issue directly with the manager.|discuss|to discuss|discussing|discussed|Would rather + base verbale.
The project involves ___ data from several laboratories.|collecting|to collect|collect|collected|Involve + -ing.
`);
more("grammar-7","forms",`
The list of participants ___ on the desk.|is|are|have|were|Le noyau est list, singulier.
The results of the survey ___ encouraging.|are|is|has|was|Results est pluriel.
My colleague ___ the new system every morning.|checks|check|checking|have checked|Troisième personne singulier au présent.
Where ___ the conference take place?|does|do|is|has|Question au présent simple : does + sujet + base.
___ you receive the invitation yesterday?|Did|Do|Are|Have|Yesterday impose did + base verbale.
The staff members ___ their badges at reception.|collect|collects|collecting|has collect|Staff members est pluriel.
Each of the machines ___ a unique reference number.|has|have|having|are|Each est singulier.
The customer asked where the delivery ___ .|was|were|did be|was it|Dans la question indirecte, ordre sujet puis verbe.
Neither answer ___ correct.|is|are|have|were|Neither + nom singulier.
The documents ___ in the filing cabinet.|are|is|was|has|Documents est pluriel.
Not only the director but also the assistants ___ attending.|are|is|has|was|Le sujet le plus proche assistants est pluriel.
The number of outstanding invoices ___ fallen.|has|have|are|were|The number est singulier.
A number of applicants ___ still waiting for a reply.|are|is|has|was|A number of signifie plusieurs : pluriel.
The equipment, together with the manuals, ___ ready for dispatch.|is|are|have|were|Equipment est le sujet indénombrable singulier.
Only after the audit ___ the team discover the error.|did|does yesterday|was|had been|L’expression restrictive initiale exige l’inversion : did the team discover.
Could you tell me what time the train ___?|leaves|does leave it|leave|is leaving it|Question indirecte sans inversion, train singulier.
Neither the invoices nor the receipt ___ in the envelope.|was|were yesterday|have|are being|Receipt est le sujet le plus proche, singulier.
What concerns the board most ___ the rise in costs.|is|are|have|were|La proposition sujet What concerns... est singulière.
The researchers who ___ on the project have been briefed.|work|works|working|has work|Who reprend staff qui travaillent au projet ; work s’accorde avec eux.
No sooner had the office opened than the phones ___ ringing.|started|start tomorrow|have start|starting|La seconde proposition est au prétérit après no sooner had.
`);
more("grammar-8","connectors",`
The event was postponed ___ heavy rain.|because of|because|although|so that|Because of + nom indique la cause.
___ the room is small, it seats twenty people.|Although|Because of|Despite|Therefore|Although introduit une proposition de contraste.
The meeting ran late; ___, we missed the shuttle.|therefore|however|unless|despite|Therefore introduit une conséquence.
Please confirm your booking ___ we can reserve a seat.|so that|despite|unless|because of|So that introduit le but.
You may enter ___ you have a badge.|provided that|despite|because of|therefore|Provided that introduit une condition.
The manager approved the request ___ the limited budget.|despite|although|because|unless|Despite + groupe nominal indique le contraste.
The supplier is closed today. ___, we will call tomorrow.|Consequently|Nevertheless|Despite|Unless|Consequently introduit la conséquence.
___ you finish early, please help reception.|If|Despite|Therefore|Because of|If introduit la condition.
The technician checked the wiring ___ connecting the machine.|before|although|therefore|unless|Before + -ing situe une action antérieure.
The new plan saves money; ___, it takes longer.|however|therefore|because of|so that|However marque le contraste.
The supplier will replace the faulty item ___ the receipt is retained.|as long as|despite|nevertheless|because of|As long as introduit une condition nécessaire.
The equipment was damaged in transit; ___, the company honoured the warranty.|nevertheless|therefore|because of|provided that|Nevertheless indique un contraste malgré le dommage.
The company expanded its operations ___ a decline in sales.|in spite of|even though|because|whereas|In spite of + nom marque le contraste.
The manager asked for written confirmation ___ there would be no misunderstanding.|so that|whereas|unless|despite|So that indique le but de la demande.
___ the terms are acceptable, we will not sign the contract.|Unless|Because of|Despite|Consequently|Unless signifie si ... ne pas.
The report covers both costs and benefits; ___, it includes a risk assessment.|furthermore|however|otherwise|unless|Furthermore ajoute une information.
Submit the form today; ___, your application may be delayed.|otherwise|likewise|although|despite|Otherwise signifie sinon.
The training session is compulsory, ___ the optional follow-up is not.|whereas|therefore|because of|provided that|Whereas oppose deux propositions.
The research team verified the results ___ submitting the article.|prior to|therefore|although|so that|Prior to + -ing signifie avant.
We have revised the estimate ___ the additional installation costs.|in view of|even though|whereas|unless|In view of + nom signifie compte tenu de.
`);
more("vocab-1","vocab",`
The company has a ___ for a laboratory assistant.|vacancy|salary|pension|receipt|Vacancy = poste vacant.
Candidates should ___ a CV and cover letter.|submit|withdraw|dismiss|refund|Submit = transmettre une candidature.
Only six applicants were ___ for interview.|shortlisted|laid off|retired|reimbursed|Shortlist = présélectionner.
The new employee will complete an ___ programme.|induction|invoice|shipment|auction|Induction = accueil et formation initiale.
The position offers a competitive annual ___.|salary|fee|fare|deposit|Salary = rémunération annuelle.
Staff can request annual ___ through the portal.|leave|shift|notice|wage|Annual leave = congés annuels.
The applicant has the required professional ___.|qualifications|benefits|premises|expenses|Qualifications = diplômes ou compétences attestées.
The company plans to ___ three new technicians.|hire|resign|retire|dismiss|Hire = recruter.
The interview panel will check your ___.|references|receipts|reservations|refunds|References = personnes ou attestations de recommandation.
The successful candidate will ___ the position in June.|take up|turn down|lay off|give away|Take up a position = prendre ses fonctions.
Employees must give four weeks' ___ before leaving.|notice|agenda|discount|receipt|Notice = préavis.
The employee was ___ because the department closed.|made redundant|promoted|shortlisted|hired|Made redundant = licencié pour suppression de poste.
The first three months constitute a ___ period.|probationary|retirement|billing|delivery|Probationary period = période d’essai.
The candidate requested a reasonable ___ due to a disability.|adjustment|commission|invoice|dismissal|Reasonable adjustment = adaptation raisonnable.
The firm is seeking candidates with relevant ___ experience.|work|payment|receipt|shipping|Work experience = expérience professionnelle.
The vacancy is only open to ___ applicants already employed by the firm.|internal|external|temporary|retired|Internal applicants = candidats internes.
She received a job offer ___ satisfactory references.|subject to|instead of|regardless of|contrary to|Subject to = sous réserve de.
The employee will be ___ to the regional office for six months.|seconded|dismissed|invoiced|refunded|Seconded = détaché temporairement.
The role includes a generous benefits ___.|package|parcel|consignment|checkout|Benefits package = ensemble des avantages sociaux.
The board appointed an ___ manager until a permanent director is found.|interim|retired|redundant|dismissed|Interim = provisoire.
`);
more("vocab-2","vocab",`
Please add the budget discussion to the ___.|agenda|minutes|receipt|invoice|Agenda = ordre du jour.
The negotiations have been ___ until both directors return.|postponed|approved|attended|recorded|Postpone = reporter.
Please circulate the ___ of yesterday's meeting.|minutes|agenda|invoices|tickets|Minutes = compte rendu.
Who will ___ the committee meeting?|chair|seat|file|print|Chair = présider.
We need to ___ a convenient time for the call.|arrange|cancel|miss|refund|Arrange = organiser.
The presenter will ___ the main findings.|outline|withdraw|invoice|ship|Outline = présenter les grandes lignes.
Please confirm your ___ to attend.|availability|receipt|salary|absence|Availability = disponibilité.
The room is fully ___ until Friday; no reservations remain.|booked|paid|furnished|returned|Fully booked = entièrement réservé.
We have reached an ___ on the budget.|agreement|appointment|attendance|agenda|Reach an agreement = parvenir à un accord.
The next meeting will ___ at 10 a.m.|take place|take off|take over|take away|Take place = avoir lieu.
The committee will ___ the proposal at its next meeting.|review|retrieve|refund|resign|Review = examiner.
The chair asked for a ___ vote before proceeding.|formal|financial|personal|manual|Formal vote = vote officiel selon la procédure.
Please ___ any points that require clarification.|raise|rise|arise|lift|Raise a point = soulever un point.
We will ___ the discussion until all members are present.|defer|refer|infer|transfer|Defer = remettre à plus tard.
The decision was approved by a narrow ___.|majority|minority|attendance|agenda|Majority = majorité.
The team will ___ the action points after the meeting.|follow up on|look up to|turn down on|put up with|Follow up on = assurer le suivi.
The chair asked the speaker to ___ on the second recommendation.|elaborate|allocate|evaluate|calculate|Elaborate on = développer.
The slides will be ___ in advance to all attendees.|circulated|cancelled|recalled|withheld|Circulated = diffusées.
The participants agreed to reach a ___.|consensus|conflict|dispute|complaint|Consensus = accord partagé.
The issue was ___ for discussion at the next meeting.|tabled|shipped|refunded|recruited|Tabled en anglais britannique = inscrit à l’ordre du jour.
`);
more("vocab-3","vocab",`
The customer placed an ___ for five boxes.|order|invoice|agenda|appointment|Place an order = passer commande.
The damaged product will be replaced free of ___.|charge|receipt|salary|fare|Free of charge = gratuitement.
To claim a refund, the customer must present the original ___ showing the payment.|receipt|quote|agenda|contract proposal|Receipt = preuve de paiement.
The shop offered a 15 per cent ___.|discount|deposit|balance|surcharge|Discount = réduction.
The warehouse will ___ the goods tomorrow.|dispatch|refund|purchase|recruit|Dispatch = expédier.
The item is currently out of ___.|stock|order|budget|invoice|Out of stock = en rupture de stock.
The company issued a full ___ after the return.|refund|discount|deposit|loan|Refund = remboursement.
Use this number to ___ your parcel.|track|refund|hire|charge|Track = suivre l’acheminement.
The product comes with a two-year ___.|warranty|receipt|itinerary|agenda|Warranty = garantie.
We received a ___ from the supplier for the new printer.|quotation|receipt|salary|return|Quotation = devis.
The goods arrived in poor ___.|condition|order|stock|service|In poor condition = en mauvais état.
The customer requested a ___ item because the first was faulty.|replacement|receipt|delivery fee|deposit|Replacement = produit de remplacement.
The retailer will ___ the new range next month.|launch|withdraw|cancel|return|Launch = lancer sur le marché.
A late shipment may result in a contractual ___.|penalty|discount|bonus|rebate|Penalty = pénalité.
The distributor offers a discount for ___ purchases of over 100 units.|bulk|retail|individual|single|Bulk purchases = achats en grande quantité.
The company has ___ the defect in its latest product.|acknowledged|declined|refunded|invoiced|Acknowledge = reconnaître.
Please ___ the defective unit using the prepaid label.|return|retain|withdraw|deliver to stock|Return = renvoyer.
Our service team will ___ your complaint promptly.|address|ship|book|hire|Address a complaint = traiter une réclamation.
The supplier has a reliable ___ record.|delivery|retirement|interview|attendance|Delivery record = historique des livraisons.
The advertised price excludes a small handling ___.|fee|salary|wage|refund|Handling fee = frais de traitement.
`);
more("vocab-4","vocab",`
The ___ lists the amount payable for the goods.|invoice|receipt|agenda|itinerary|Invoice = facture à régler.
We paid a ten per cent ___ to secure the booking.|deposit|refund|salary|receipt|Deposit = acompte.
The remaining ___ is due on Monday.|balance|discount|warranty|agenda|Balance = solde restant.
The bank charges an annual account ___.|fee|salary|wage|grant|Fee = frais.
Please ___ the money to our account.|transfer|refund the order|ship|hire|Transfer = transférer des fonds.
The loan carries a fixed interest ___.|rate|fare|wage|receipt|Interest rate = taux d’intérêt.
The department must stay within its ___.|budget|receipt|agenda|booking|Budget = enveloppe financière.
The customer paid in ___ rather than by card.|cash|credit note|invoice|warranty|In cash = en espèces.
The charity received a research ___.|grant|fine|penalty|debt|Grant = subvention.
The expense claim includes a taxi ___.|fare|salary|deposit|balance|Fare = prix du transport.
The accountant will ___ the accounts against bank statements.|reconcile|dispatch|recruit|postpone|Reconcile accounts = rapprocher les comptes.
The overdue amount will incur a late payment ___.|charge|refund|discount|rebate|Late payment charge = frais de retard.
The team needs to ___ additional funds for equipment.|allocate|retire|withdraw an application|launch|Allocate = affecter des fonds.
The company reported a net ___ after all costs were deducted.|profit|turnover|revenue|invoice|Net profit = bénéfice net.
The invoice was issued in a foreign ___.|currency|deposit|fee|grant|Currency = devise.
Receipts are required for travel expense ___.|reimbursement|recruitment|retirement|replacement|Reimbursement = remboursement de frais.
The annual report shows total sales ___ before expenses.|revenue|profit|liability|debt|Revenue = chiffre d’affaires avant dépenses.
The company has an outstanding ___ to the bank.|debt|refund|grant|rebate|Debt = dette.
The project is running ___ budget because materials cost more than expected.|over|under|within|on|Over budget = dépassement du budget.
The invoice was settled in ___.|full|bulk|advance notice|kindness|In full = intégralement.
`);
more("vocab-5","vocab",`
The plane will depart from ___ 14.|gate|platform|aisle seat|counter|Gate = porte d’embarquement.
Passengers should check in at the ___.|counter|receipt|agenda|invoice|Check-in counter = comptoir d’enregistrement.
The train leaves from ___ 3.|platform|gate pass|aisle|reception|Platform = quai.
The departure time is now 19:00 instead of 16:00; the flight has been ___.|delayed|refunded|recruited|booked|Delayed = retardé.
The conference organisers will provide overnight ___ for visiting speakers.|accommodation|shipment|recruitment|maintenance|Accommodation = hébergement.
The airline allows one item of hand ___.|luggage|furniture|equipment fee|receipt|Hand luggage = bagage cabine.
Please collect your suitcase from the baggage ___.|carousel|platform|desk lamp|timetable|Baggage carousel = tapis roulant.
The passenger asked for a window ___.|seat|room|fare|platform|Window seat = siège côté hublot.
We made a hotel ___ for two nights.|reservation|receipt|quote|agenda|Make a reservation = réserver.
The ticket is valid for a return ___.|journey|invoice|agenda|shipment|Return journey = trajet retour.
The train service has been ___ due to engineering work and will not run today.|suspended|boarded|checked in|refunded|Suspended = interrompu.
The passenger missed the connecting ___.|flight|receipt|invoice|luggage|Connecting flight = correspondance.
Please show your boarding ___ before entering the aircraft.|pass|fare|receipt|invoice|Boarding pass = carte d’embarquement.
The journey requires a ___ at Birmingham.|change|deposit|refund|quotation|Change = correspondance.
The hotel offers a ___ shuttle to the airport at no cost.|complimentary|compulsory|competitive|commercial|Complimentary = gratuit.
Passengers are entitled to a ___ if the operator cancels the service.|refund|wage|salary|invoice|Refund = remboursement.
The booking is non-___, so cancellations will not be refunded.|refundable|portable|transferable to a colleague|operational|Non-refundable = non remboursable.
The itinerary includes an overnight ___ in Paris before the next flight.|stopover|take-off|arrival gate|check-in counter|Stopover = escale avec arrêt.
The staff will arrange ___ transport for guests with mobility needs.|accessible|avoidable|withdrawn|delayed|Accessible = adapté aux besoins d’accessibilité.
The ticket must be ___ before boarding using the machine.|validated|withdrawn|refunded|recruited|Validate a ticket = composter/valider un billet.
`);
more("vocab-6","vocab",`
Contrary to what you were told, I ___ work in finance, not sales.|actually|eventually|formerly|accidentally|Actually = en réalité, ici pour rectifier.
She will ___ the meeting at 9 a.m.|attend|assist|pretend|resume|Attend = assister à.
The manager will ___ the issue tomorrow.|discuss|discuss about|assist to|explain about it|Discuss est transitif direct.
The company will ___ a decision next week.|make|do|take in|perform|Make a decision = prendre une décision.
The staff need to ___ a report summarising their findings.|write|pass|assist|pretend|Write a report = rédiger un rapport.
Please ___ your application by Friday.|submit|assist|resume up|demand to|Submit an application = déposer une candidature.
The director is away at present; she is ___ on a business trip.|currently|formerly|eventually|lately|Currently = actuellement.
The team ___ progress after additional training.|made|did|took|held|Make progress = progresser.
Could you ___ me with this document?|assist|attend|pretend|resume|Assist someone = aider quelqu’un.
The product is ___ in several sizes.|available|eventual|actual|assistive|Available = disponible.
The contract will ___ force next month.|come into|go on|make into|take in|Come into force = entrer en vigueur.
The two departments will ___ a compromise.|reach|arrive|attend|assist|Reach a compromise = parvenir à un compromis.
The company ___ responsibility for the error.|accepted|assisted|attended|pretended|Accept responsibility = assumer la responsabilité.
The manager ___ an important role in the transition.|played|made|did|took up entirely|Play a role = jouer un rôle.
The ___ of the new procedure is to reduce errors.|purpose|proposition|actuality|event|Purpose = objectif.
The company will ___ a survey of customer satisfaction.|conduct|assist|attend|pretend|Conduct a survey = réaliser une enquête.
After two weeks of delays, the shipment ___ arrived.|eventually|currently|formerly|occasionally|Eventually = finalement.
The two reports ___ the same conclusion.|draw|make|do|perform|Draw a conclusion = tirer une conclusion.
The supplier will ___ its promise to deliver by Monday.|keep|hold on|make up|do|Keep a promise = tenir une promesse.
The manager ___ attention to the confidentiality clause.|drew|made|did|took|Draw attention to = attirer l’attention sur.
`);
/* Reading dossiers: each supports seven different targeted tasks.  The
   insertion question includes surrounding sentences, and cross-document
   questions have an independent second source. */
const newDocs=[
["Notice — Research library","Library cards expire on 30 June. Renewals are free at the enquiry desk. Bring your university ID. The desk closes at 17:00 on Fridays.","notice","a reminder about card renewal","When do the cards expire?","30 June","31 July","17:00","30 May","A cardholder must show university ID.","All renewals cost money.","The desk opens at 17:00.","Cards are renewed automatically.","renewals","extensions of validity","new purchases","late penalties","cancellations","The enquiry desk will check your current card.","The university is recruiting engineers.","The train departs from platform 4.","All books have been sold.","Email from Nia: I can visit on Friday at 17:30 or Thursday at 16:00. Which visit is possible?","Which visit can Nia make?","Thursday at 16:00","Friday at 17:30","Both visits","Neither visit"],
["Email — Conference registration","Dear Alex, your registration covers the morning lectures only. The optional afternoon lab requires a separate booking. Places are limited to twelve. Please reply by Wednesday.","email","clarify registration arrangements","How many lab places are available?","12","20","2","30","Alex has not automatically booked the lab.","The afternoon lab is included.","The morning lectures are cancelled.","Registration is closed.","optional","not compulsory","fully booked","already paid","cancelled","We will confirm your lab place separately.","The hotel room is being cleaned.","The lab is included automatically.","Thank you for your resignation.","Alex's reply: I would like to attend the afternoon lab, and I am writing on Tuesday.","What should Alex receive if a place is available?","A separate lab confirmation","A cancellation notice","A hotel invoice","A morning lecture refund"],
["Invoice — Greenline Supplies","Invoice GL42. Eight filters at £25 each. Delivery £15. Total £215, payable within 14 days. Report quantity discrepancies to the supplier before payment.","invoice","request payment for supplies","What is the delivery charge?","£15","£25","£200","£215","The total includes delivery.","Delivery is free.","The filters cost £215 each.","Payment has already been received.","payable","due for payment","already refunded","not required","out of stock","Please quote the invoice reference when paying.","Your interview is at 10.","The total excludes delivery.","Your card has expired.","Goods receipt GL42: seven filters received, one missing.","What should the customer do before paying?","Report the missing filter","Pay for nine filters","Book an interview","Ignore the discrepancy"],
["Memo — Laboratory maintenance","The centrifuge will be unavailable on Tuesday from 09:00 to 13:00 for preventive maintenance. The smaller unit in Room B remains operational. Reserve it via the booking sheet.","memo","announce temporary equipment unavailability","When does maintenance end?","13:00 Tuesday","09:00 Tuesday","13:00 Wednesday","09:00 Friday","An alternative unit is available.","Both units are closed.","The main unit is being replaced.","The booking sheet is no longer used.","operational","working","being sold","unavailable","uninsured","Please check remaining slots before planning experiments.","The catering invoice is overdue.","Both centrifuges are scrapped.","Please collect your boarding pass.","Booking sheet, Tuesday: Room B free 10:00–11:00; occupied 11:00–13:00.","When can a researcher use Room B during maintenance?","10:00–11:00","11:00–12:00","12:00–13:00","13:30–14:00"],
["Advertisement — Language workshop","Improve workplace presentations in a four-session evening course. Fee £80; university staff receive a 25 per cent reduction. Enrol before 5 April. Materials are included.","advertisement","promote an evening course","What is included in the fee?","Materials","Travel","Accommodation","Lunch","University staff can pay less.","The course is free for everyone.","Materials cost extra.","Enrolment opens after 5 April.","enrol","register","withdraw","refund","deliver","Places will be allocated in order of registration.","The lecture theatre has collapsed.","Your invoice has already been paid.","The train was delayed yesterday.","Staff profile: Martin is a university technician and wishes to enrol on 3 April.","What fee applies to Martin?","£60","£80","£25","£100"],
["Schedule update — Shuttle service","From Monday, the 08:15 shuttle will leave from Bay C rather than Bay A. The 09:00 departure remains unchanged. The change is temporary while the pavement is repaired.","transport notice","announce a temporary departure point change","Which bay serves the 08:15 shuttle?","Bay C","Bay A","Bay B","Bay D","The 09:00 service keeps its usual arrangements.","All departures are cancelled.","The change is permanent.","The 08:15 shuttle leaves at 09:00.","temporary","not permanent","cancelled","unplanned forever","automatic","Passengers should follow the signs to the revised bay.","Please send the annual accounts.","The 09:00 service is cancelled.","The hotel has no rooms.","Passenger ticket: Monday, 08:15, Bay A printed last week.","Where should the passenger wait?","Bay C","Bay A","Bay B","The train platform"],
["Email — Job interview","Dear Sam, your interview for the technician post is scheduled for Thursday at 14:00. If you cannot attend in person, request an online interview by Tuesday. Please bring two references.","email","provide interview instructions","When is the interview?","Thursday at 14:00","Tuesday at 14:00","Thursday at 12:00","Friday at 14:00","An online interview must be requested in advance.","The position has already been awarded.","References are not required.","All interviews are online.","scheduled","planned","cancelled","paid","forgotten","Please confirm which interview format you prefer.","All candidates have been hired.","The courier has collected the samples.","Your booking includes breakfast.","Sam's email, Monday: I am abroad until Friday. I would like to attend remotely.","Which option fits the instructions?","Request an online interview now","Attend in person on Thursday","Wait until Friday to request a switch","Cancel without contacting the panel"],
["Returns policy — Office furniture","Unused items may be returned within 21 days of receipt. Assembled desks cannot be returned unless they are faulty. Customers must provide the order number. Collection fees apply to non-faulty items.","returns policy","explain conditions for returning goods","What must customers provide?","Order number","Driving licence","Credit report","Staff badge","An assembled faulty desk may be returned.","All assembled desks are excluded.","Returns are always free.","Unused goods have no time limit.","faulty","defective","unused","expensive","delivered","Contact customer service to arrange eligible returns.","Applications close tomorrow.","All returns are free of charge.","The train will depart shortly.","Customer: my assembled desk has a damaged leg, and it arrived 10 days ago.","What does the policy allow?","A return for the faulty desk","No return because it is assembled","A return only after 21 days","A return without an order number"],
["Notice — Staff parking","New parking permits are required from 1 September. Applications are processed online. Staff working fewer than three days per week may request a reduced-rate permit. Existing permits expire on 31 August.","notice","explain new parking permit arrangements","When do existing permits expire?","31 August","1 September","30 September","1 August","Some part-time staff may qualify for a lower rate.","Everyone gets a free permit.","Old permits remain valid indefinitely.","Applications must be made in person.","reduced-rate","lower-priced","fully paid","higher-priced","expired","Check your eligibility before submitting the form.","The library is closed on Sundays.","All permits are automatically extended.","Your invoice covers deliveries.","Staff record: Leah works on campus on Mondays and Thursdays only.","Which permit can Leah request?","A reduced-rate permit","No permit","Only a full-rate permit","An expired permit"],
["Agenda — Product review","10:00 Sales report; 10:30 Customer feedback; 11:00 Product design; 11:40 Action points. The meeting ends at noon. Participants should review the feedback report beforehand.","agenda","outline the meeting schedule","When are action points discussed?","11:40","10:30","11:00","12:00","Participants should prepare before attending.","The meeting begins at noon.","Customer feedback is last.","Only sales staff can attend.","beforehand","in advance","at the same time","afterwards","without notice","Please bring any questions about the feedback report.","All customers receive a refund.","The warehouse is closed for stocktaking.","No preparation is required.","Email from designer: I can join only from 10:50 until 11:30.","Which scheduled discussion can the designer attend in full?","Product design","Sales report","Customer feedback","Action points"],
["Email — Hotel booking","Your reservation includes two nights and breakfast. Check-in is available from 15:00. Free cancellation ends 48 hours before arrival. After that, the first night is charged.","booking confirmation","confirm accommodation terms","When does check-in begin?","15:00","12:00","14:00","18:00","Late cancellation may incur a charge.","Breakfast costs extra.","All cancellations are free.","Check-in starts at noon.","reservation","booking","invoice","refund","complaint","Please contact reception if you will arrive late.","The product is out of stock.","The interview will take place online.","Check-in is available at midnight only.","Guest: flight cancelled; I cannot travel, and my booking begins tomorrow.","What may the hotel charge?","The first night","Both breakfasts only","Nothing under the free deadline","A parking permit"],
["Purchase request — Office equipment","Three monitors are requested for the design team. The department budget covers up to £600. Purchases over £500 require manager approval. Please attach a supplier quotation before submitting.","purchase request","request authorisation for equipment","What must be attached?","Supplier quotation","Travel itinerary","Payslip","Parking permit","A purchase of £550 needs manager approval.","All requests bypass approval.","The budget is £500.","Only one monitor is requested.","quotation","price estimate","payment receipt","refund","employment contract","Finance will review the completed request.","The monitors have already been dispatched.","The fee is payable at reception.","The meeting is cancelled.","Supplier quote: three monitors at £180 each, delivery included.","What must happen before the £540 purchase?","Manager approval","No approval","A refund for £60","An interview"],
["Announcement — Science exhibition","The public exhibition runs from 10:00 to 16:00. The guided demonstrations start at 11:00 and 14:00. Children under twelve must be accompanied by an adult. Entry is free.","announcement","provide visiting information","When is the first demonstration?","11:00","10:00","14:00","16:00","A ten-year-old cannot attend alone.","All visitors must pay.","Demonstrations start at 10:00.","Adults cannot attend demonstrations.","accompanied","with another person","separated","registered online","paid in advance","Visitors may choose either demonstration.","The company is hiring drivers.","Only paid visitors may enter.","The exhibition is permanently closed.","Family message: We will arrive at 12:30 with our ten-year-old and leave at 15:30.","Which demonstration can they attend?","14:00","11:00","Both demonstrations","Neither demonstration"],
["Memo — Remote working","From next month, employees may work remotely on two days per week with supervisor approval. Wednesday is the mandatory on-site team day. Requests should be submitted by the 20th.","memo","explain revised remote-working rules","Which day must staff be on site?","Wednesday","Monday","Friday","Tuesday","Remote work requires approval.","Staff may work remotely all week.","Wednesday is optional.","Requests are due on the 30th.","mandatory","compulsory","optional","cancelled","temporary","Please discuss proposed days with your supervisor.","The office will close permanently.","All requests are approved automatically.","Your flight is confirmed.","Request from Ben: remote working on Wednesday and Thursday.","What must Ben change?","Choose a day other than Wednesday","Remove Thursday","Add a third remote day","Submit no request"],
["Notice — Delivery collection","Parcels can be collected from reception between 08:00 and 17:00 on working days. Items over 20 kg must be collected from the loading bay. Bring a collection reference.","notice","explain collection arrangements","Where are heavy items collected?","Loading bay","Reception","Meeting room","Car park exit","A 25 kg parcel cannot be collected at reception.","Reception is open on Sundays.","References are optional.","All parcels must go to the loading bay.","collection reference","identification code for pickup","travel ticket","salary statement","interview date","Please check the weight on your notification.","The workshop starts tomorrow.","All shipments weigh less than 20 kg.","The customer has resigned.","Notification: parcel D16, weight 26 kg, ready Wednesday.","Where should the recipient go?","Loading bay","Reception","The railway platform","The restaurant"],
["Email — Training certificates","Certificates are issued after all four training sessions and completion of the online quiz. Anyone who missed a session can attend a catch-up class next Thursday. Quiz results must be submitted by Friday.","email","explain certificate requirements","When is the catch-up class?","Next Thursday","Friday","Monday","Next Tuesday","Attendance alone is not enough for a certificate.","Certificates are issued before training.","The quiz is optional.","Missed sessions cannot be made up.","issued","provided","withdrawn","destroyed","requested by staff","Please check your attendance record before the deadline.","The car park is closed during repairs.","The quiz is no longer required.","All certificates have already been sent.","Attendance record: Joe attended three sessions and passed the quiz.","What does Joe still need?","The catch-up class","A second quiz only","A payment receipt","A cancellation form"],
["Service bulletin — Software update","The payroll system will be offline from 18:00 to 21:00 on Thursday. Save all work before 18:00. The expenses portal will remain available. No employee action is required after the update.","service bulletin","announce scheduled software downtime","When should work be saved by?","18:00 Thursday","21:00 Thursday","18:00 Friday","09:00 Thursday","Expense claims can still be submitted during the update.","All portals will be offline.","Employees must reinstall software.","The system will be unavailable all day.","offline","unavailable online","fully operational","printed","reimbursed","Please contact support if access problems persist afterwards.","The annual dinner has been cancelled.","The expenses portal will also close.","All employees must reset every password.","Employee plan: submit expenses at 19:00 and run payroll at 19:30 on Thursday.","Which task can be done as planned?","Submit expenses","Run payroll","Both tasks","Neither task"],
["Advertisement — Conference venue","The Riverside Suite accommodates up to 60 delegates. Bookings include Wi-Fi and projector use. Catering can be added for £12 per person. A deposit of £100 confirms the reservation.","advertisement","promote a conference venue","What is included with the booking?","Projector use","Catering","Travel","Hotel rooms","A 65-person event exceeds the listed capacity.","Catering is included.","The deposit is per delegate.","Wi-Fi costs extra.","accommodates","has space for","employs","transports","cancels","Contact the events team to check availability.","The return policy covers faulty desks.","All bookings are free.","The train leaves from Bay C.","Organiser: 50 delegates, catering requested.","What is the additional catering cost?","£600","£100","£12","£720"],
["Memo — Recycling scheme","From 1 May, paper and cardboard go into blue bins. Plastic bottles go into yellow bins. Food waste goes into green bins. Contaminated recycling will not be collected.","memo","introduce waste sorting rules","Where do plastic bottles go?","Yellow bins","Blue bins","Green bins","Any bin","Dirty mixed recycling may be left behind.","Food goes into blue bins.","The scheme begins in June.","All waste is collected together.","contaminated","made unsuitable by other material","sorted correctly","cleaned","collected","Check the label before disposing of each item.","The company issued new travel cards.","Place everything in one bin.","The conference starts at nine.","Office checklist: a cardboard box, an empty plastic bottle and a sandwich crust.","Where does the cardboard box go?","Blue bin","Yellow bin","Green bin","The loading bay"],
["Email — Research grant deadline","Applications for the small research grant close on 15 October. Proposals must include a project summary and a budget. Successful applicants will be notified in December. Incomplete applications will not be assessed.","email","communicate grant application requirements","When will successful applicants be notified?","December","15 October","September","January","A proposal without a budget will not be assessed.","All applicants receive funding.","Applications close in December.","A project summary is optional.","assessed","evaluated","paid","withdrawn","published","Please use the application form on the research portal.","The training certificates are ready.","No budget is required.","All projects have already been approved.","Application receipt: project summary attached, budget missing, received 12 October.","What should the applicant do before the deadline?","Submit the missing budget","Wait for December","Apply for a parking permit","Delete the project summary"]
];
const purposeAlternatives=[
["introduce a new fee for library cards","announce closure of the library","invite readers to a book sale"],
["cancel the afternoon lab","request a refund for morning lectures","announce a change of conference venue"],
["confirm payment of invoice GL42","advertise a filter sale","request a quotation for delivery"],
["request the purchase of a replacement centrifuge","announce a permanent laboratory closure","introduce new safety training"],
["confirm an individual's course enrolment","announce cancellation of the course","request payment for completed training"],
["announce the cancellation of both shuttle services","introduce a new fare","publish a permanent timetable for all routes"],
["offer Sam the technician position","reject Sam's application","advertise a new vacancy"],
["advertise discounts on assembled desks","confirm a specific refund","announce delivery charges for new purchases"],
["announce permanent closure of the staff car park","request payment for an expired permit","confirm a specific permit application"],
["record decisions made at a completed meeting","announce the cancellation of the review","request feedback on the venue"],
["advertise a new hotel to potential customers","request a refund from a guest","confirm that a reservation has been cancelled"],
["confirm that the monitors have been purchased","advertise computer accessories","request reimbursement of an existing expense"],
["sell tickets for a private science event","announce the cancellation of demonstrations","recruit volunteers to run the exhibition"],
["announce compulsory full-time remote working","approve an individual employee's request","close the office permanently"],
["confirm that a specific parcel has been delivered","advertise a new courier service","request a freight quotation"],
["announce a new training course for applicants","confirm that a specific student passed","cancel the catch-up session"],
["request new payroll software quotations","announce a permanent system closure","explain a change to the expenses policy"],
["confirm an individual venue booking","request payment for catering already provided","announce a change of venue"],
["announce that recycling has been discontinued","advertise new waste containers for sale","request payment of a collection fee"],
["confirm that a specific grant has been awarded","request a report from previous grant holders","announce that the grant has been cancelled"]
];
const finalSentences=[
"Staff at the desk can answer any questions about renewal.","We look forward to seeing you at the conference.","Thank you for your cooperation.","Thank you for helping us keep shared equipment available.","Contact the course administrator for further details.","Thank you for your patience during the work.","We look forward to meeting you.","Our customer service team is available on weekdays.","For help, contact the parking office.","The chair will close the meeting at noon.","We look forward to welcoming you.","Please send the request through the purchasing portal.","We hope you enjoy your visit.","Contact HR if you have questions about the policy.","The collection team is available during normal opening hours.","Contact the training coordinator if you need help.","Thank you for your patience during this scheduled work.","Our events team can answer further questions.","Thank you for supporting the new scheme.","Contact the research office if you have questions."
];
newDocs.forEach((v,i)=>{
 const [title,body,type,purpose,detail,...z]=v;
 const [a,b,c,d,inf,ib,ic,id,word,syn,sb,sc,sd,ins,xb,xc,xd,second,cross,ca,cb,cc,cd]=z;
 const meta={source:"Atelier ciblé V60",difficulty:i<10?"intermediate":"advanced"};
 const support=title+"\n\n"+body;
 const typeDistractors=["payment receipt","job advertisement","meeting minutes","travel ticket","product catalogue"].filter(x=>x!==type).slice(0,3);
 add("reading-1","detail",7,"What type of document is this?",[type,...typeDistractors],"La forme et la fonction identifient un document de type « "+type+" ».",{...meta,support});
 add("reading-2","detail",7,detail,[a,b,c,d],"Le détail à relever dans le document est : "+a+".",{...meta,support});
 add("reading-3","inference",7,"What is the main purpose of this document?",[purpose,...purposeAlternatives[i]],"L’objectif global est de "+purpose+" ; les détails du document le précisent.",{...meta,support});
 add("reading-4","inference",7,"What can be inferred from the document?",[inf,ib,ic,id],"La conclusion étayée par le document est : "+inf+" Les autres choix ajoutent ou contredisent des informations.",{...meta,support});
 add("reading-5","vocab",7,"What does “"+word+"” mean in this context?",[syn,sb,sc,sd],"Dans ce contexte « "+word+" » signifie « "+syn+" ».",{...meta,support});
 add("reading-6","connectors",7,"Which sentence best completes the document?",[ins,xb,xc,xd],"La phrase « "+ins+" » poursuit le même objectif et reste cohérente avec les informations précédentes.",{...meta,support:support+"\n\n[...] "+finalSentences[i]});
 add("reading-7","cross",7,cross,[ca,cb,cc,cd],"Il faut appliquer les conditions du premier document à cette situation : "+second+" La réponse est « "+ca+" ».",{...meta,support:support+"\n\n"+second});
});
/* Photos are existing assets, inspected visually; different feature tested
   in each version. No new photographs or synthetic audio files. */
const extraPhotos=[
["guided/photo-1.jpg","A telephone is resting on the desk.","A telephone is attached to the wall.","The telephone is being held by the woman.","Two telephones are on the window ledge.","Le téléphone est posé à gauche sur le bureau."],
["guided/photo-2.jpg","A pallet truck is parked beside the cartons.","A forklift is lifting a pallet.","A worker is loading the cartons.","The aisle is blocked by a car.","Le transpalette est immobile, à côté des cartons."],
["guided/photo-3.jpg","A man is holding a sheet of paper.","The man is shutting the window.","The man is pointing at the whiteboard.","All the people are standing.","L’homme au centre tient une feuille."],
["guided/photo-4.jpg","Two people are pulling wheeled luggage.","Two people are carrying bicycles.","The travellers are sitting on a bench.","The suitcases are lying on a conveyor belt.","Les deux personnes tirent des valises."],
["guided/photo-5.jpg","A lamp is standing on the reception counter.","A lamp has been placed on the floor.","The guest is carrying a lamp.","The receptionist is repairing a lamp.","La lampe est à gauche sur le comptoir."],
["guided/photo-6.jpg","Tools are hanging on the wall behind the worker.","The tools are being put into a suitcase.","The wall is completely bare.","A worker is painting the wall.","Plusieurs outils sont accrochés derrière l’homme."],
["toeic-part1-professional-kitchen.webp","Metal pans are hanging above the work area.","Pans are stacked on the floor.","A cook is washing the hanging pans.","The wall has no cooking equipment.","Des casseroles sont suspendues au-dessus du poste."],
["toeic-part1-construction-site.webp","Two workers are wearing hard hats.","The workers are seated at a desk.","One worker is taking off his shoes.","The workers are wearing neckties.","Les deux portent des casques."],
["toeic-part1-restaurant-terrace.webp","An umbrella is closed beside the outdoor tables.","A waiter is opening an umbrella.","All the tables are occupied.","A cook is preparing food at a table.","Le parasol visible est fermé."],
["toeic-part1-clothing-shop.webp","Clothes are hanging from a rail.","Clothes are being packed into boxes.","The rail is completely empty.","The woman is sweeping the floor.","Les vêtements sont suspendus à une tringle."],
["toeic-part1-cleaning-corridor.webp","A man is mopping the corridor floor.","A man is painting a ceiling.","A person is sitting in the corridor.","The corridor is filled with chairs.","L’homme passe la serpillière."],
["toeic-part1-warehouse.webp","A worker is moving cartons using a hand truck.","A worker is unloading a washing machine.","The boxes are arranged on a table.","The man is sitting beside the boxes.","L’homme déplace des cartons avec un diable."],
["guided/photo-1.jpg","A plant is standing near the window.","The woman is watering the plant.","A plant is lying on the desk.","The window is covered by a curtain.","La plante est placée près de la fenêtre."],
["guided/photo-2.jpg","Goods are stored on shelves in the background.","The shelves have been completely removed.","The goods are hanging from the ceiling.","Several customers are examining products.","Les rayonnages contiennent des marchandises."],
["guided/photo-3.jpg","The people are seated around a table.","Everyone is standing beside the door.","The room has no furniture.","The participants are carrying suitcases.","Les trois personnes sont assises autour de la table."],
["guided/photo-4.jpg","The passengers are walking through a large hall.","They are boarding a plane.","They are standing on a bus.","The hall is completely dark.","La scène montre des voyageurs marchant dans un hall."],
["guided/photo-5.jpg","Two people are facing each other across a counter.","Both people are seated on a sofa.","The counter is being dismantled.","A visitor is standing outside the building.","Ils se font face de part et d’autre du comptoir."],
["guided/photo-6.jpg","A vice is attached to the workbench.","The worker is carrying the entire bench.","The bench is covered with books.","The worker is sitting on a chair.","Un étau est fixé à l’établi."],
["toeic-part1-professional-kitchen.webp","Two cooks are standing at a work surface.","The cooks are serving customers at a table.","One cook is sweeping the floor.","The kitchen is empty.","Deux cuisiniers se tiennent au plan de travail."],
["toeic-part1-cleaning-corridor.webp","A cleaning bucket is next to the worker.","A bucket is on top of a cupboard.","The worker is carrying two suitcases.","The doors are being painted.","Un seau de nettoyage est posé à côté du travailleur."]
];
extraPhotos.forEach(([file,a,b,c,d,why],i)=>add("listening-1","observation",1,"Choose the statement describing the photograph.",[a,b,c,d],why,{image:"images/"+file,source:"Photo existante — atelier ciblé V60",difficulty:i<10?"intermediate":"advanced"}));
function listenRows(id,skill,part,text,extra={}){
 for(const [i,line] of text.trim().split("\n").entries()){
  const v=line.split("|"),meta={source:"Atelier ciblé V60",difficulty:i<10?"intermediate":"advanced",...extra};
  if(part===2){const [stem,a,b,c,why]=v;add(id,skill,part,stem,[a,b,c],why,meta);}
  else if(part===3){const [a,b,stem,x,y,z,w,why]=v;add(id,skill,part,stem,[x,y,z,w],why,{...meta,turns:[["A",a],["B",b]]});}
  else {const [talk,stem,a,b,c,d,why]=v;add(id,skill,part,stem,[a,b,c,d],why,{...meta,turns:[["A",talk]],...(id==="listening-5"?{locale:["en-GB","en-US","en-AU","en-CA"][i%4]}:{})});}
 }
}
listenRows("listening-2","response",2,`
Where can I collect my visitor pass?|At the security desk.|Next Friday.|It costs nothing.|Where demande un lieu ; security desk répond.
Who authorised the new equipment budget?|The finance director.|Before the deadline.|In the accounts folder.|Who demande une personne.
When does the exhibition close?|At six this evening.|Near the main entrance.|An exhibition of paintings.|When demande une heure.
Would you like me to print the agenda?|Yes, three copies please.|The agenda is on my desk.|I attended the meeting.|La réponse accepte l’offre et précise la quantité.
How much is the registration fee?|Eighty pounds.|It takes two hours.|On the website.|How much demande un montant.
Why is the printer unavailable?|It's being serviced.|It is in the corner.|Every Monday.|Why demande une raison.
How long will the inspection take?|About forty minutes.|At nine o'clock.|The engineer is here.|How long demande une durée.
Could you send the revised figures?|I'll email them shortly.|They're very accurate.|We received six copies.|La réponse promet l’action demandée.
Which entrance should we use?|The one beside the car park.|The car is new.|Before noon.|Which demande de sélectionner une entrée.
Has the meeting been confirmed?|Not as far as I know.|It costs fifty pounds.|The conference venue is large.|La réponse exprime l’incertitude à la question yes/no.
Why don't we reschedule the call?|That's a good idea.|Because the call was short.|The schedule is in the folder.|Why don't we est une suggestion, acceptée ici.
Do you happen to know where the files are?|Try the shared drive.|Yes, I happened yesterday.|They were filed at ten.|La demande indirecte porte sur l’emplacement.
Would you mind if I opened the window?|Not at all; go ahead.|Yes, the window is open.|The mind is clear.|Not at all donne la permission.
You haven't sent the invoice yet, have you?|No, I'll send it this afternoon.|The invoice was expensive.|Yes, the printer is new.|L’interlocuteur reconnaît que l’envoi n’est pas fait.
How did the samples get damaged?|They were packed incorrectly.|They arrived on Tuesday.|There were three samples.|How demande ici la manière ou cause.
I thought the workshop was on Monday.|It was moved to Wednesday.|Monday is the first day.|The workshop is useful.|La réaction corrige l’information implicite.
Could we have the report before lunch?|I'll do my best to finish it.|Lunch is available downstairs.|The report is twelve pages.|La réponse prend en compte l’échéance.
Should I book the larger room or keep this one?|Let's keep this one; only eight people are coming.|The rooms are on the third floor.|Yes, I booked a hotel.|Une question alternative demande un choix.
Isn't the loading bay closed today?|Yes, use the side entrance instead.|The load weighs ten kilos.|The bay is quite wide.|La réponse confirme la fermeture et propose une solution.
How soon can you deliver the replacement?|It could be with you by Thursday.|The replacement is blue.|We delivered twelve units last month.|How soon demande un délai jusqu’à livraison.
`);
listenRows("listening-3","detail",3,`
Our invoice shows twelve units, but only ten arrived.|I'll send the missing units tomorrow.|What will happen tomorrow?|Two units will be sent.|The invoice will be cancelled.|All twelve units will be returned.|The delivery will be postponed.|Deux unités manquent et seront envoyées.
Can I reserve a place in the morning workshop?|It is full, but the afternoon session has space.|What alternative is offered?|Afternoon workshop.|A different instructor.|Online payment.|A morning cancellation.|Le matin est complet, l’après-midi disponible.
The refrigeration unit is making an unusual noise.|Please switch it off and contact maintenance.|What should the first speaker do?|Turn off the unit.|Increase the temperature.|Order a new fridge.|Ignore the noise.|Le second demande de couper l’appareil.
I need to access the payroll records.|Ask your supervisor to authorise your account.|What is required?|Supervisor authorisation.|A new contract.|A visitor pass.|A written invoice.|L’autorisation doit venir du superviseur.
The meeting room projector isn't working.|There is a portable one in the cabinet.|Where is the replacement?|In the cabinet.|At reception.|In the warehouse.|On the ceiling.|Le projecteur de secours est dans le placard.
I have received the supplier's quotation.|Can you compare it with last month's prices?|What does the second speaker request?|A price comparison.|An immediate payment.|A new supplier.|A cancelled order.|Il faut comparer les tarifs.
The delivery van will be here at two.|Good, the loading bay is free from one thirty.|When is the bay free?|From 1:30.|From 2:30.|From 3:00.|From noon.|Le second précise one thirty.
The candidate wants to know the salary range.|Send her the recruitment pack; it contains the details.|Where is the information?|Recruitment pack.|Invoice.|Meeting minutes.|Travel schedule.|Les détails figurent dans le dossier.
We have only twenty chairs for twenty-five guests.|I'll borrow five from the training room.|How will the problem be solved?|Borrow five chairs.|Cancel five invitations.|Buy twenty chairs.|Move the meeting online.|Cinq chaises seront empruntées.
I can't find the signed consent forms.|They should be in the locked drawer.|Where should the speaker look?|Locked drawer.|Noticeboard.|Reception counter.|Car park.|Le second indique le tiroir fermé.
The shipment was delayed again, and the customer is asking for compensation.|Before we promise anything, check the contract's delivery clause.|What is the next step?|Check the contract.|Offer a refund immediately.|Cancel the customer account.|Send another invoice.|La compensation dépend de la clause.
We can reduce costs if we switch carriers, but their delivery times are longer.|Let's ask whether they offer an express service before deciding.|What will they investigate?|Express delivery availability.|The old carrier's address.|The warehouse rent.|The customer's payment.|Il faut vérifier la possibilité d’un service express.
The applicant was offered a Tuesday interview, but her current employer needs her that day.|Would Thursday afternoon work instead?|Why is the interview being rescheduled?|A work commitment.|The panel is unavailable Tuesday.|The office is closed.|The applicant withdrew.|L’employeur actuel a besoin d’elle mardi.
The draft is accurate, but the director wants a shorter executive summary.|I'll remove background details without changing the figures.|What will be revised?|Level of detail in the summary.|Financial figures.|The report's conclusions.|The director's name.|Les chiffres restent inchangés.
The freezer alarm went off, and some samples may have warmed up.|Keep the samples separate until we have checked the temperature log.|What should happen first?|Isolate the samples.|Discard all samples immediately.|Publish the results.|Restart the freezer without checking.|Les échantillons doivent être isolés.
Could we advertise the role externally? The internal applicants lack the required licence.|Yes, but update the person specification before publishing.|What must happen before the advert?|Update the specification.|Recruit an internal applicant.|Cancel the licence requirement.|Interview the director.|Le profil du poste doit être actualisé.
The client accepted the estimate, provided installation is included.|I'll send written confirmation of that condition.|What is the condition?|Installation included.|Payment after two years.|Free replacement indefinitely.|Delivery on Sunday.|L’acceptation dépend de l’installation incluse.
Our survey response rate is low, especially in the evening cohort.|Send them a reminder rather than extending the deadline.|What is suggested?|A reminder to evening respondents.|A new deadline.|A new survey topic.|Removal of the evening cohort.|La date limite n’est pas modifiée.
The hall is available, but catering must be ordered seven days ahead.|Then book the hall now and calculate the meal numbers today.|What must be determined today?|Number of meals.|The hall's floor plan.|The catering company's address only.|The ticket price.|Il faut calculer les repas avant la limite.
The new software is installed, although two features are still disabled.|We'll demonstrate only the features that have passed testing.|What will the demonstration cover?|Features that passed testing.|All disabled features.|The installation process only.|The old software.|Seules les fonctionnalités testées seront montrées.
`);
listenRows("listening-4","detail",4,`
The north car park is closed for resurfacing. Staff should park behind the library until Friday.|Where should staff park?|Behind the library.|North car park.|Outside the gym.|At reception.|L’annonce indique le parking derrière la bibliothèque.
Today's delivery will arrive at noon. Please clear the loading bay by eleven.|What must be cleared?|Loading bay.|Reception desk.|Training room.|The office kitchen.|La consigne porte sur la zone de livraison.
The lecture starts at ten. Doors open fifteen minutes beforehand.|When do doors open?|9:45.|10:15.|9:15.|10:00.|Quinze minutes avant dix heures.
Thank you for calling. Our service desk is closed today. Please leave a message after the tone.|What should callers do?|Leave a message.|Call a different branch.|Visit the warehouse.|Pay online.|Leave a message est la consigne.
The faulty lift will be repaired on Thursday. Until then, use the staircase near reception.|What alternative is available?|Staircase.|The faulty lift.|The car park.|The main gate.|La consigne indique l’escalier.
This is a reminder that travel expense claims are due on Friday. Attach all receipts.|What must be attached?|Receipts.|Tickets for next year.|A staff ID.|An agenda.|Les justificatifs sont nécessaires.
The delivery office is moving to the ground floor next month. Its phone number will not change.|What remains unchanged?|Phone number.|Floor.|Office location.|Opening date.|Le numéro reste identique.
The annual dinner is now fully booked. A waiting list is available at reception.|What is available?|Waiting list.|Extra seats immediately.|A new dinner date.|Free parking.|Une liste d’attente est proposée.
Please submit the feedback form by email. Paper copies will not be accepted.|How should feedback be submitted?|By email.|On paper.|By telephone.|In person.|L’envoi doit être électronique.
The courier will collect parcels from the side door today, not from reception.|Where will collection take place?|Side door.|Reception.|Main hall.|Staff kitchen.|La porte latérale remplace la réception.
Due to a delayed speaker, the morning session will begin with a panel discussion. The keynote will follow at eleven.|What has changed?|Order of presentations.|Conference venue.|Registration fee.|Date of the event.|L’ordre des interventions est inversé.
Applicants who submitted incomplete forms will receive an email requesting missing documents. Do not send duplicate applications.|What should applicants avoid?|Sending duplicate applications.|Checking their email.|Providing missing documents.|Submitting the original application.|La consigne interdit les doublons.
The new booking system will accept requests from Monday. Existing reservations remain valid, so there is no need to rebook.|What should existing customers do?|Keep their reservations.|Rebook immediately.|Cancel their reservations.|Pay twice.|Les réservations existantes restent valides.
During the network upgrade, online payments will be unavailable, but card payments at the desk will continue.|How can customers pay during the upgrade?|By card at the desk.|Online.|By telephone only.|Through the mobile website.|Le paiement au guichet reste disponible.
The training fee includes lunch and course materials. Participants are responsible for arranging accommodation.|What is not included?|Accommodation.|Lunch.|Course materials.|Training.|L’hébergement est à la charge des participants.
The new supplier can meet our delivery target, provided orders are placed by noon on the previous working day.|What is the condition?|Order by noon the previous working day.|Order after delivery.|Pay a monthly fee.|Use only paper forms.|L’échéance de commande est déterminante.
The laboratory closure has been extended until Wednesday morning because additional safety checks are required.|Why is the closure extended?|Additional safety checks.|A staff celebration.|A change of location.|New research funding.|Les contrôles supplémentaires expliquent le délai.
Customers who booked before the price increase will retain their original rate. All new bookings will use the revised price.|Who keeps the original rate?|Customers with earlier bookings.|All future customers.|Only staff.|Customers who cancel.|La date de réservation détermine le tarif.
The exhibition guide is available digitally. Printed copies are reserved for visitors who cannot access the online version.|Who can obtain printed copies?|Visitors unable to access the digital guide.|Everyone automatically.|Only exhibition staff.|Visitors who buy a ticket online.|La version papier est réservée à un besoin d’accès.
The meeting will proceed despite the rail strike. Anyone unable to travel may join remotely using the link in the invitation.|What option is offered?|Remote participation.|A postponed meeting.|Refunded rail tickets.|A different venue.|La réunion est maintenue avec option à distance.
`);
listenRows("listening-5","detail",4,`
The timetable has been updated on the transport website.|Where is the timetable?|Transport website.|Ticket machine.|Reception desk.|Noticeboard.|Timetable et website sont les indices.
Could you collect the new catalogue from the marketing office?|What must be collected?|Catalogue.|Invoice.|Sample.|Badge.|Catalogue est le mot accentué.
Your baggage is available at carousel seven.|Which carousel?|7.|11.|17.|6.|Seven indique le numéro.
The workshop will start at quarter to ten.|What time?|9:45.|10:15.|9:15.|10:45.|Quarter to ten = 9 h 45.
Please place the trousers in the fitting room.|Where?|Fitting room.|Stockroom.|Cash desk.|Entrance.|Fitting room désigne la cabine.
The water tap in the staff kitchen is being replaced.|What is being replaced?|Water tap.|Staff fridge.|Kitchen table.|Coffee machine.|Tap reprend l’objet à remplacer.
The petrol station is closed until midday.|When does it reopen?|Midday.|Midnight.|Dawn.|Evening.|Midday = midi.
The mobile phone charger is beside the kettle.|Where is it?|Beside the kettle.|Under the counter.|On the roof.|In the lift.|Beside the kettle donne la position.
Our autumn programme begins in September.|When does it begin?|September.|October.|November.|August.|September indique le mois.
The parcel will be sent to the regional branch.|Where is the parcel going?|Regional branch.|Headquarters.|Customer home.|Post office.|Regional branch = antenne régionale.
The enrolment form must be returned to the administration office by the thirty-first.|What is the deadline?|31st.|13th.|30th.|3rd.|Thirty-first donne le jour.
The centre has installed energy-efficient lighting throughout the building.|What has been installed?|Lighting.|Heating.|Insulation.|Solar panels.|Lighting indique l’éclairage.
The revised itinerary includes a stop in Melbourne before the final destination.|Which city is mentioned?|Melbourne.|Sydney.|Perth.|Brisbane.|Melbourne est l’escale indiquée.
The neighbourhood library will open an hour later on Saturday.|What is changing?|Opening time.|Closing date.|Location.|Membership fee.|An hour later concerne l’ouverture.
The conference room is on the mezzanine level, above reception.|Where is the room?|Mezzanine level.|Basement.|Car park.|Ground floor kitchen.|Mezzanine level situe la salle.
Please prioritise the urgent enquiry from the overseas distributor.|Which enquiry has priority?|Overseas distributor's.|Local visitor's.|Staff member's.|Routine survey.|Le groupe urgent enquiry from ... identifie la demande.
The centre will reimburse reasonable travel expenses on receipt of the claim form.|What is required?|Claim form.|New travel booking.|Parking permit.|Employment contract.|Claim form est le justificatif demandé.
The revised quotation covers labour but excludes replacement parts.|What is excluded?|Replacement parts.|Labour.|The quotation.|All services.|Excludes indique l’élément non inclus.
The warehouse is located adjacent to the railway station.|Where is it?|Next to the railway station.|Across town.|Inside a hotel.|Near the airport.|Adjacent to signifie à côté de.
The supplier has agreed to honour the original price despite the increased costs.|What will stay the same?|Original price.|Delivery date.|Operating costs.|Product design.|Honour the original price signifie maintenir le prix.
`);
listenRows("listening-6","detail",4,`
Although the printer is working again, the scanner remains unavailable until tomorrow.|What is still unavailable?|Scanner.|Printer.|Both machines.|The network.|Although oppose les deux appareils.
The meeting will start five minutes later because the previous session has overrun.|Why the delay?|Previous session overran.|The room is closed.|Guests are absent.|The speaker cancelled.|Because donne le motif.
If you need to use the equipment, complete the online safety form beforehand.|What must be done first?|Complete safety form.|Use the equipment.|Pay a fee.|Reserve travel.|Beforehand indique l’ordre.
The first delivery contains only stationery; the remaining office furniture will arrive next week.|What comes next week?|Furniture.|Stationery.|Both deliveries.|The invoice.|Remaining office furniture est le deuxième envoi.
The new tickets are cheaper, but they cannot be exchanged after purchase.|What restriction applies?|No exchanges after purchase.|No discounts.|No online purchases.|No travel.|But introduit la restriction.
To save paper, the report will be distributed electronically rather than printed.|How will it be distributed?|Electronically.|Printed copies.|By courier.|At reception.|Rather than oppose les deux moyens.
The library will stay open during the roof repairs, although one reading room will close.|What will close?|One reading room.|Whole library.|Main entrance.|All study areas.|Although indique une exception.
Anyone arriving after the opening talk should enter through the rear door.|Which entrance should late arrivals use?|Rear door.|Main door.|Staff lift.|Loading bay.|After identifie les personnes concernées.
The replacement items are free, but customers must pay return postage for non-faulty goods.|Who pays postage for non-faulty goods?|Customers.|Supplier.|Courier.|Reception staff.|But introduit la condition.
Please check the total before signing, as the earlier quote omitted delivery.|What was omitted?|Delivery.|Tax.|Installation.|Discount.|As donne la raison du contrôle.
The event has been moved indoors following the weather warning; however, registration times remain unchanged.|What has changed?|Location.|Registration times.|Ticket price.|Event date.|However distingue lieu modifié et horaire inchangé.
Provided the final figures arrive today, the accounts will be ready for the board tomorrow morning.|What must happen today?|Final figures arrive.|Board meets.|Accounts published.|New budget approved.|Provided introduit la condition.
The applicant's qualifications are sufficient, but two references are still required before an offer can be made.|What is still required?|Two references.|New qualification.|Job advertisement.|Salary agreement.|Still required indique le document manquant.
We have suspended the express service while the new software is tested, but standard shipments are unaffected.|Which service continues?|Standard shipments.|Express service.|Both services.|Neither service.|Unaffected signifie non affecté.
Rather than holding a separate briefing, the director will include the update in tomorrow's regular meeting.|Where will the update be given?|Tomorrow's regular meeting.|A separate briefing.|A written invoice.|Today's conference.|Rather than indique la solution écartée.
The invoice will be revised to reflect the reduced quantity, so do not pay the original amount.|What should customers avoid?|Paying original amount.|Keeping the invoice.|Checking quantities.|Receiving goods.|So relie la révision à la consigne.
The goods arrived undamaged despite the packaging being torn; consequently, only the packaging needs replacing.|What needs replacing?|Packaging.|Goods.|Delivery vehicle.|Invoice.|Despite oppose emballage et état des biens.
Since the laboratory has reached capacity, further bookings will be accepted only if another user cancels.|When are new bookings possible?|After a cancellation.|Immediately.|Every Monday.|After payment.|Only if marque une condition.
The revised proposal is more expensive initially, but it should lower operating costs over the next three years.|What is the expected long-term benefit?|Lower operating costs.|Lower initial price.|Fewer years of use.|Higher staffing costs.|Over the next three years est le bénéfice à long terme.
The deadline was extended to accommodate late submissions; nevertheless, incomplete proposals will still be rejected.|What will still be rejected?|Incomplete proposals.|All late submissions.|All revised proposals.|All early applicants.|Nevertheless signale une règle inchangée.
`,{rate:1.15});
listenRows("listening-7","detail",4,`
Please fill the bottle before leaving the laboratory.|Which verb did you hear?|fill|feel|fall|file|Fill /ɪ/ se distingue de feel /iː/.
The seat beside the window is reserved.|Which noun did you hear?|seat|sit|set|site|Seat contient /iː/.
Please check the list before sending the email.|Which noun did you hear?|list|least|last|lost|List contient /ɪ/ et le contexte d'une liste.
The machine needs a new belt.|Which noun did you hear?|belt|built|bolt|bit|Belt contient /e/.
The client bought a new van.|Which noun did you hear?|van|fan|vane|vine|Van commence par /v/.
The shop sells spare parts.|Which verb did you hear?|sells|seals|sales|sails|Sells contient /e/ et une finale /z/.
The meeting room is on the left.|Which word did you hear?|left|lift|loft|leaf|Left contient /e/ et finit par /ft/.
Please pack the samples carefully.|Which verb did you hear?|pack|peck|pick|peak|Pack contient /æ/.
The cost is sixty pounds.|What amount?|sixty|sixteen|six|seventy|Sixty porte l’accent sur la première syllabe.
The form is on the desk.|Which noun did you hear?|form|farm|firm|foam|Form dans ce contexte désigne le formulaire.
The manager asked for a lease agreement.|Which word did you hear?|lease|least|list|less|Lease se termine par /s/, sans /t/.
Please record the batch number.|Which word did you hear?|batch|badge|bark|back|Batch finit par /tʃ/.
The technician will test the circuit.|Which verb did you hear?|test|taste|text|tend|Test contient /e/ et se termine /st/.
We will need a larger crate for the equipment.|Which noun did you hear?|crate|great|grade|crane|Crate débute par /kr/ et finit /t/.
The research grant covers staff costs.|Which noun did you hear?|grant|grand|grind|ground|Grant finit par /t/.
The customer received a bill for the repair.|Which noun did you hear?|bill|bell|bale|ball|Bill contient /ɪ/.
The supplier offers a cheap alternative.|Which adjective did you hear?|cheap|chip|chess|chief|Cheap contient /iː/ et signifie peu coûteux.
The lid must be removed before filling.|Which noun did you hear?|lid|lead|led|load|Lid contient /ɪ/ et désigne un couvercle.
The fare has increased by ten per cent.|Which noun did you hear?|fare|fear|fairness|fire|Fare désigne le tarif du trajet.
The agent will send the revised quote.|Which noun did you hear?|quote|coat|quite|quota|Quote commence par /kw/ et se termine /t/.
`);
listenRows("listening-8","detail",4,`
Your delivery was expected at ten, but the revised time is twelve forty.|What is the revised time?|12:40.|10:00.|12:14.|10:40.|Le nouveau créneau est twelve forty.
The old extension was 462. Please use 426 from today.|New extension?|426.|462.|246.|624.|Il faut retenir le nouveau numéro.
The meeting was booked for Room 13. It has been moved to Room 30.|Which room?|30.|13.|3.|33.|Thirty est la nouvelle salle.
We requested fifty brochures, but only fifteen were delivered.|How many arrived?|15.|50.|35.|55.|Fifteen est la quantité reçue.
The workshop fee is now £82, not the previously advertised £28.|Current fee?|£82.|£28.|£80.|£22.|Eighty-two est le nouveau tarif.
Tuesday's training has been moved to Thursday afternoon.|Which day?|Thursday.|Tuesday.|Wednesday.|Friday.|Thursday remplace Tuesday.
The first bus leaves at nine; the express bus leaves at nine twenty.|When is the express departure?|9:20.|9:00.|9:12.|8:20.|Seule l’heure du bus express est demandée.
There are twelve participants in the morning group and twenty in the afternoon group.|How many in the afternoon?|20.|12.|32.|8.|Twenty concerne l’après-midi.
The new office is on the fourth floor, instead of the second.|Which floor?|Fourth.|Second.|Third.|Fifth.|Fourth est la destination actuelle.
The parcel weighs eighteen kilograms, not eighty as written on the form.|Correct weight?|18 kg.|80 kg.|8 kg.|88 kg.|Eighteen et eighty sont opposés.
Please note the conference opens at ten past nine, but registration closes at five to nine.|When does registration close?|8:55.|9:10.|9:05.|8:50.|Five to nine signifie 8 h 55.
The usual booking deadline is Friday, but this week it is Wednesday at midday.|When is this week's deadline?|Wednesday midday.|Friday midday.|Wednesday evening.|Thursday midday.|La règle exceptionnelle prévaut.
The standard delivery fee is twelve pounds; urgent orders cost an additional eight pounds.|What is the urgent delivery fee?|£20.|£12.|£8.|£28.|Le supplément de huit s’ajoute à douze.
The first batch contained forty units. Four were faulty and the remaining units were accepted.|How many were accepted?|36.|40.|4.|44.|40 moins 4 = 36.
The new contact number ends in six zero nine, not six nine zero.|Last three digits?|609.|690.|960.|906.|L’ordre des chiffres compte.
The morning departure is at eight fifteen, while the afternoon shuttle leaves at quarter past three.|When is the afternoon shuttle?|15:15.|08:15.|14:45.|15:45.|Quarter past three l’après-midi = 15 h 15.
Your room number was 418, but your upgraded room is 481.|New room number?|481.|418.|148.|814.|481 remplace 418.
The initial quote was £340. With the £30 discount agreed today, the revised amount is lower.|Revised amount?|£310.|£340.|£370.|£30.|£340 moins £30 = £310.
The meeting was due to begin at half past ten but has been brought forward by fifteen minutes.|New starting time?|10:15.|10:30.|10:45.|9:45.|Brought forward = avancé de quinze minutes.
We expected the replacement on the fourteenth of June, but the supplier has now promised the thirtieth of June.|Confirmed date?|30 June.|14 June.|13 June.|4 June.|La dernière correction est thirtieth, le 30.
`,{onePlay:true});
/* Methodology, not a proxy for actual TOEIC performance. */
function methods(id,text){
 for(const [i,line] of text.trim().split("\n").entries()){
  const [stem,a,b,c,why]=line.split("|");
  add(id,"detail",5,stem,[a,b,c],why,{strategy:true,source:"Atelier méthodologique V60",difficulty:i<10?"intermediate":"advanced"});
 }
}
methods("strategy-1",`
Part 1: a photograph shows three people at a desk. What should you compare?|The subject, action and position in each statement.|The job titles you imagine.|The length of each statement.|La description doit correspondre aux éléments visibles.
Part 2: Could you help me with this file?|Identify the request and a suitable response.|Choose any response repeating file.|Look for the location of the file only.|L’intention est une demande d’aide.
Part 3: a customer and supplier are discussing a delayed order.|Identify the problem and agreed action.|Focus only on the speakers' names.|Treat the dialogue as a written invoice.|Le dialogue évolue vers une décision.
Part 4: a voicemail mentions a new appointment time.|Identify the purpose and the updated information.|Focus on the opening greeting.|Retain only the old appointment time.|Une annonce donne souvent une information modifiée.
Part 5: The technician worked ___.|Identify the required word class.|Read an unrelated paragraph first.|Choose the longest option.|Le blanc suit un verbe d’action : vérifier la fonction.
Part 6: a text has four blanks.|Read the surrounding sentences and transitions.|Treat every blank as unrelated.|Choose identical word forms for all four.|La cohérence du texte compte.
Part 7: an email and invoice concern the same order.|Match identifiers and apply conditions from both documents.|Answer using only the document title.|Assume the amounts are identical.|Le croisement exige les deux sources.
Part 7: the question asks what is NOT mentioned.|Check each choice against the text.|Choose the first detail mentioned.|Select the most familiar word.|La formulation négative change la méthode.
Part 5: four options belong to the same word family.|Check grammatical role, then meaning.|Select the word with the most letters.|Choose a word because it sounds formal.|La catégorie de mot permet de filtrer.
Part 3: the question asks why a speaker calls.|Identify the reason for the call.|Record every number mentioned.|Focus only on the final greeting.|Why porte sur le motif.
Part 1: two statements use similar verbs, carrying and pushing.|Compare the actual movement in the photograph.|Choose the more common verb.|Imagine what happens next.|L’action observée tranche.
Part 2: a question has the form Why don't we...?|Recognise that it may be a suggestion.|Always treat it as asking for a cause.|Choose a place name.|Why don't we + base est une suggestion.
Part 3: a dialogue refers to a schedule shown with the question.|Link the spoken detail to the schedule.|Ignore the schedule.|Read the schedule without listening.|Il faut relier les deux supports.
Part 4: an announcement uses the phrase instead of.|Track the replacement detail.|Memorise the first detail only.|Ignore the contrast marker.|Instead of indique une substitution.
Part 5: options are all prepositions.|Check the collocation and context.|Choose the most frequent preposition.|Look only at the number of words.|La construction impose souvent une préposition.
Part 6: a missing sentence connects two paragraphs.|Check references and the logical link on both sides.|Choose the sentence with the same first word.|Read only the first paragraph.|L’insertion doit fonctionner avant et après.
Part 7: a question asks what is suggested but not directly stated.|Use the evidence to draw a limited conclusion.|Invent a likely background story.|Choose any explicitly stated unrelated detail.|L’inférence doit être appuyée par le texte.
Part 7: a policy and a customer message are provided.|Apply the policy to that specific customer.|Use the policy without the customer details.|Assume every customer is eligible.|La situation particulière détermine l’éligibilité.
Part 3: the last speaker changes the proposed plan.|Identify the final decision rather than the first suggestion.|Retain only the opening proposal.|Assume the first speaker decides everything.|La décision finale peut contredire la proposition initiale.
Part 5: two options are grammatical but one conflicts with meaning.|Read the complete sentence for meaning.|Choose based on suffix alone.|Pick the shorter option.|La syntaxe ne suffit pas toujours.
`);
methods("strategy-2",`
The question begins Where should visitors...?|Prepare to identify a location.|Prepare to identify a price.|Prepare to identify a cause.|Where signale un lieu.
The question begins Who approved...?|Listen for a person or department.|Listen only for a time.|Listen for a total cost.|Who indique la personne ou le service.
The question begins When will the training begin?|Listen for a time or date.|Listen for the trainer's name.|Listen for the room colour.|When indique un repère temporel.
The question begins How many samples...?|Listen for a quantity.|Listen for an address.|Listen for a reason.|How many indique un nombre.
The question begins Why was the order cancelled?|Listen for the cause.|Listen for a surname only.|Listen for a place only.|Why demande un motif.
The question begins How long will it take?|Listen for a duration.|Listen only for a start time.|Listen for a department.|How long porte sur la durée.
The question begins Which option...?|Listen for a choice between alternatives.|Listen only for the speaker's name.|Listen for a reason unrelated to the options.|Which désigne un choix.
The question begins What does the caller request?|Listen for the action requested.|Listen for the caller's accent only.|Listen for the greeting.|Request indique une demande.
The question begins What is the main purpose?|Listen for the overall message.|Listen only for a minor number.|Listen only for the first name.|Purpose porte sur l’objectif global.
The question begins What will happen next?|Listen for the next agreed action.|Listen only for previous events.|Listen for unrelated descriptions.|Next indique l’étape à venir.
The question asks What has been rescheduled?|Listen for the original and revised arrangement.|Listen only for the original.|Assume every detail has changed.|Rescheduled indique une modification d’horaire ou de date.
The question asks What is included in the price?|Listen for the included items and exclusions.|Retain only the price itself.|Assume everything mentioned is included.|Included exige de distinguer inclus et exclu.
The question asks What must attendees bring?|Listen for obligations and required objects.|Listen only for optional extras.|Retain the room number only.|Must marque les obligations.
The question asks What does the speaker imply?|Listen for indirect clues and context.|Assume the speaker says the answer verbatim.|Focus exclusively on numbers.|Imply indique un sens indirect.
The question asks What problem is being addressed?|Identify the difficulty before the solution.|Retain only the proposed solution.|Listen for the company name only.|Le problème et la réponse sont différents.
The question asks What does the second speaker offer?|Identify the offer or proposed help.|Retain only the first speaker's words.|Listen for any repeated noun.|Offer porte sur la proposition du second.
The question asks What is available at no extra charge?|Listen for inclusions and any extra fees.|Add every amount mentioned.|Ignore the phrase at no extra charge.|No extra charge signifie sans supplément.
The question asks What is the earliest possible time?|Listen for time limits and availability.|Choose the latest time automatically.|Retain only the first number heard.|Earliest exige de vérifier les créneaux compatibles.
The question asks What will remain unchanged?|Listen for contrasts between old and new arrangements.|Choose every new detail.|Ignore remains and still.|Unchanged indique ce qui ne change pas.
The question asks Under what condition...?|Listen for if, unless, or provided that.|Focus only on names and greetings.|Assume the action is unconditional.|Les marqueurs conditionnels sont décisifs.
`);
methods("strategy-3",`
The notice states Tuesday, not Thursday. Which type of option should be eliminated?|An option claiming Thursday.|An option stating Tuesday.|An option paraphrasing the new day.|Thursday est explicitement écarté.
The fee includes lunch but not travel.|Eliminate an option claiming travel is included.|Eliminate lunch is included.|Eliminate travel must be paid separately.|Le contraste but not est décisif.
The speaker asks who will cover the shift.|Eliminate a response giving only a location.|Eliminate a relevant name.|Eliminate a relevant department.|Who attend une personne ou un service.
The text says that returns require a receipt.|Eliminate an option saying receipts are unnecessary.|Eliminate an option requiring proof of purchase.|Eliminate an option mentioning the receipt.|Le document impose un justificatif.
A photo shows two seated colleagues.|Eliminate a statement that all people are standing.|Eliminate a statement describing seated people.|Eliminate a statement locating people at the table.|Standing contredit seated.
The appointment is at 11 rather than 10.|Eliminate the old time.|Eliminate the revised time.|Eliminate every number.|Rather than signale l’ancien horaire écarté.
The job requires a driving licence.|Eliminate the candidate without one.|Eliminate an otherwise qualified candidate with a licence.|Eliminate every applicant.|Le critère obligatoire prime.
The report describes a temporary closure.|Eliminate a claim that the office will never reopen.|Eliminate a temporary closure paraphrase.|Eliminate a stated reopening date.|Temporary exclut une fermeture définitive.
The message says the parcel is ready for collection.|Eliminate an option saying it has not arrived.|Eliminate an option saying it can be collected.|Eliminate the specified collection location.|Ready for collection implique une disponibilité.
A meeting is optional for visitors.|Eliminate a claim that every visitor must attend.|Eliminate a statement that attendance is voluntary.|Eliminate an option describing the event.|Optional n’est pas obligatoire.
The phrase unless payment arrives introduces an exception.|Eliminate an option treating the outcome as unconditional.|Eliminate an option respecting the exception.|Eliminate the stated payment condition.|Unless impose une condition négative.
The document says the surcharge applies only to orders under £100.|Eliminate an option applying it to every order.|Eliminate an option about a £70 order.|Eliminate an option exempting a £120 order.|Only limite la règle.
A response repeats the noun in the question but answers a different issue.|Eliminate it if it does not address the request.|Select it because of the repeated noun.|Reject all paraphrases instead.|La répétition lexicale ne prouve pas la pertinence.
The speaker suggests a later train but the other speaker declines.|Eliminate an option claiming the suggestion was accepted.|Eliminate an option describing the refusal.|Eliminate the proposed train only as a suggestion.|La proposition n’est pas une décision.
A price list shows net and gross amounts. The question asks for the gross cost.|Eliminate the net amount if offered as the answer.|Eliminate the gross amount.|Select whichever price is lower.|Gross et net ne sont pas interchangeables.
A contract permits cancellation at least 48 hours before arrival.|Eliminate a claim that cancellation is always free.|Eliminate an eligible cancellation three days earlier.|Eliminate a statement mentioning the limit.|Le délai limite le droit.
The email says the request is under review.|Eliminate an option saying it has already been approved.|Eliminate a statement that approval is pending.|Eliminate the name of the reviewing team.|Under review n’est pas approved.
The speaker says that the error affected the labels, not the contents.|Eliminate a claim that the contents are defective.|Eliminate the option about faulty labels.|Eliminate an accurate paraphrase of the problem.|Not the contents exclut le contenu.
The policy applies to permanent staff, and the applicant is temporary.|Eliminate the option granting automatic eligibility.|Eliminate a statement that the applicant is not eligible under this rule.|Eliminate the option citing employment status.|Croiser règle et statut évite une généralisation.
A text mentions a survey only as background, but asks readers to register for a workshop.|Eliminate the survey as the main purpose.|Eliminate the call to register.|Eliminate the workshop details.|La fonction du document prime sur le détail.
`);
methods("strategy-4",`
You have just spent too long on a difficult Part 5 question.|Make your best choice, mark it if possible, and continue.|Spend the whole remaining test on it.|Restart Part 5 from the first question.|Préserver du temps pour les autres questions.
A long reading passage has a question asking for a single price.|Scan for the price and verify the full sentence.|Translate every sentence before looking for the price.|Read unrelated documents first.|Une recherche ciblée est efficace.
You finish a reading passage with time left.|Check unclear or unanswered items.|Re-read every passage from scratch automatically.|End the test without checking omissions.|Utiliser le temps restant utilement.
The clock shows little time and five questions remain.|Allocate time across them and make informed choices.|Spend all remaining time on the first.|Leave all five blank.|Répartir le temps réduit les omissions.
You encounter an unfamiliar word in Part 5.|Use sentence structure and context, then move on.|Stop until you know the exact translation.|Reread the previous exercise instead.|Le contexte peut suffire.
A Part 7 question requires two documents.|Identify the common reference before reading the relevant details.|Read all documents equally slowly.|Ignore the second document to save time.|Repérer le lien permet de cibler.
You have finished Part 6 quickly.|Use time judiciously for later reading questions.|Wait without working.|Re-answer the same items repeatedly.|Le temps gagné peut servir aux dossiers longs.
A question uses the word NOT.|Pause briefly to verify the negative wording.|Answer as if it were positive.|Skip all negative questions.|Ce contrôle évite une erreur coûteuse.
You see a long text with several questions.|Read the questions to identify what to locate, then read the text.|Translate the title repeatedly.|Answer all items without the text.|Les questions orientent la lecture.
You have marked several questions for review.|Return to them if time remains.|Review only the ones you already know are correct.|Delete every marked answer.|Traiter d’abord les incertitudes.
Your remaining reading time is 15 minutes.|Prioritise unanswered questions and planned review.|Use 15 minutes on one tricky synonym.|Stop because the test is almost finished.|La gestion du temps vise à finir.
A Part 5 sentence contains a clear grammar cue.|Use the cue and check meaning efficiently.|Look for every possible dictionary meaning.|Treat the cue as irrelevant.|Une méthode ciblée accélère la réponse.
A reading question asks about the sender's purpose.|Read the opening, action requested and conclusion.|Search for numbers only.|Translate each word in order before identifying purpose.|Les indices fonctionnels sont plus rapides.
Two similar choices remain after elimination.|Check the decisive detail once; choose and move on.|Alternate answers for several minutes.|Leave it blank without trying.|Éviter la rumination.
You have not reached the final reading dossier.|Move forward using a realistic remaining-time plan.|Start the entire Reading section again.|Review easy questions until time expires.|Le retard doit être compensé sans abandon.
A cross-reference item mentions order number XR24.|Locate XR24 in both sources first.|Read every order entry in full.|Choose the first number in the text.|L’identifiant réduit la recherche.
You can navigate backward in the Reading section.|Mark difficult items and revisit selectively.|Revisit each answered item after every new question.|Avoid all navigation even when needed.|La navigation doit servir le contrôle ciblé.
A Part 6 insertion question remains unclear.|Read the preceding and following sentences again.|Read the possible sentence in isolation repeatedly.|Skip all remaining blanks.|Le contexte immédiat est prioritaire.
Your practice shows frequent unfinished reading tests.|Review which tasks consumed time and practise targeted pacing.|Only practise vocabulary definitions without timing.|Assume the next test will automatically improve.|Identifier les tâches lentes permet une remédiation utile.
You have answered all questions and three minutes remain.|Check omissions and the items you flagged.|Change all answers to match a pattern.|Start the test again.|Vérifier sans modifier au hasard.
`);
methods("strategy-5",`
You miss the first sentence of a conversation.|Focus on the next meaningful phrase.|Keep mentally repeating the missed sentence.|Stop listening.|Reprendre le fil protège les autres réponses.
A notification distracts you during practice.|Remove the distraction before the next exercise.|Keep the notification window open.|Switch to unrelated messages.|Réduire les distractions prépare l’attention.
A speaker uses an unexpected accent.|Listen for stressed content words and context.|Stop listening because the accent differs.|Guess every answer before the message ends.|Les mots porteurs aident à reconstruire le sens.
You answer a difficult listening item.|Reset attention for the next item.|Review the previous answer mentally throughout the next recording.|Assume every later item is impossible.|Chaque enregistrement est une nouvelle occasion.
A long announcement contains several times.|Track the time relevant to the question.|Memorise every unrelated number equally.|Ignore all times after the first.|La question oriente la mémoire.
You lose your place in a passage.|Return to the relevant paragraph and question.|Keep reading from a random line.|Abandon the remaining questions.|Reprendre un repère précis.
A familiar word appears in an incorrect option.|Check whether the option matches the intended meaning.|Choose it automatically because it sounds familiar.|Ignore the rest of the option.|La familiarité seule peut tromper.
The audio moves to a new topic.|Update your mental representation.|Continue assuming the original topic.|Forget the question entirely.|Le sujet peut évoluer.
You are practising in a noisy place.|Move to a quieter place when possible.|Increase background audio.|Read unrelated messages during practice.|Les conditions de pratique comptent.
You feel frustrated after a mistake.|Treat the next question independently.|Assume the session is lost.|Change earlier correct answers randomly.|La frustration ne doit pas contaminer la suite.
A dialogue contains a long explanation.|Listen for chunks of meaning and the decision.|Try to translate every word simultaneously.|Focus only on the first and last word.|Le découpage en unités de sens facilite l’écoute.
You notice you are reading without retaining anything.|Pause briefly, reread the target sentence and resume.|Continue reading faster without a goal.|Start an unrelated exercise in the middle.|Recentrer l’attention sur la question.
An announcement corrects an earlier detail.|Update the detail in memory.|Keep both details as equally final.|Ignore the correction.|La mise à jour est essentielle.
You keep missing unstressed function words.|Practise short phrases and compare with the transcript after answering.|Always view the transcript before every assessed attempt.|Only practise isolated vocabulary.|La pratique guidée peut précéder une validation sans aide.
You find it hard to follow different voices in a dialogue.|Track who makes each proposal and response.|Assume the louder voice is always correct.|Ignore the other speaker.|La distinction des locuteurs aide le sens.
A speaker gives a number followed by a correction.|Keep the corrected value as the current information.|Retain the first number automatically.|Average the two values.|Une autocorrection modifie l’information pertinente.
Your attention drops after a long passage.|Use a brief reset between tasks when permitted.|Review unrelated earlier passages during the next task.|Give up on later items.|Le passage suivant demande une attention nouvelle.
You practise with a transcript after a failed attempt.|Review the difficult segment, then try a different item without help.|Count the assisted answer as independent mastery.|Memorise the answer and count it as unseen.|Distinguer entraînement assisté et preuve indépendante.
You mishear a number although you understand the message.|Practise contrasting similar numbers in context.|Avoid every exercise with numbers.|Choose numbers at random.|Une difficulté précise appelle une pratique précise.
Your results vary greatly across consecutive sessions.|Review conditions and patterns over multiple attempts.|Judge your level from the single worst item.|Ignore every result.|Plusieurs observations permettent un suivi plus stable.
`);
methods("strategy-6",`
Two Part 5 options remain; one has the wrong tense.|Choose the option consistent with the time cue.|Choose the longer option.|Leave both selected.|Le repère temporel permet de départager.
You missed one listening detail but understood the overall request.|Use the relevant information to make the best-supported choice.|Abandon all subsequent items.|Choose an unrelated detail randomly.|L’incertitude n’empêche pas un choix raisonné.
A reading option contradicts an explicit deadline.|Eliminate it.|Choose it for its familiar wording.|Treat all dates as equivalent.|Une contradiction directe est décisive.
You cannot remember a preposition collocation.|Check context and eliminate incompatible choices.|Select several options simultaneously.|Choose the longest preposition.|La construction réduit les possibilités.
Two answers differ only in a room number.|Verify the relevant room in the text.|Choose whichever room sounds familiar.|Ignore the question and choose a price.|Le détail demandé tranche.
A photograph is difficult to interpret.|Compare visible actions and positions in the remaining choices.|Invent the scene beyond the frame.|Select the most complex sentence.|La preuve visuelle doit guider.
You are unsure who made a request in a dialogue.|Use the remaining speaker clues to choose.|Assume the first speaker always requests everything.|Leave later items unanswered.|Les indices de rôle réduisent l’incertitude.
A choice is grammatical but nonsensical in context.|Eliminate it.|Select it because grammar is correct.|Ignore the sentence's meaning.|La cohérence sémantique est nécessaire.
You have no certainty about a vocabulary item.|Use context and word formation to narrow choices.|Choose based on alphabetical order.|Stop the assessment permanently.|Le contexte et la morphologie aident.
There is an unanswered item near the end.|Make the best-supported remaining choice if time permits.|Ignore it despite available time.|Delete another answer.|Réduire les omissions est utile.
A candidate is unsure about a cross-document question.|Recheck the shared identifier and rule.|Assume both documents describe different people.|Choose a random detail from the first document.|Le croisement correct peut résoudre l’incertitude.
Two likely synonyms have different registers.|Check which fits the professional context.|Choose the more familiar word regardless of usage.|Select both.|Le registre et les collocations comptent.
A speaker says a delivery is delayed rather than cancelled.|Prefer the option describing postponement.|Treat delay and cancellation as identical.|Choose an answer about payment only.|Delayed ne signifie pas cancelled.
A condition uses unless, and two choices differ in eligibility.|Test each choice against that exception.|Ignore the condition.|Select whoever is mentioned first.|Unless change les cas possibles.
The word in the passage is unfamiliar but a definition follows.|Use the definition to infer the meaning.|Choose the word that looks like it in French.|Ignore the following sentence.|Le contexte explicatif est une ressource.
You are not sure whether a question asks purpose or detail.|Read the question wording again.|Assume all questions ask for the main idea.|Pick a number from the text.|Identifier la consigne est prioritaire.
There is a choice that is true but does not answer the question.|Eliminate it as irrelevant.|Choose it simply because it is true.|Choose both supported statements.|Une réponse doit être pertinente, pas seulement vraie.
You can rule out two of four options but cannot fully distinguish the rest.|Use the strongest remaining evidence and proceed.|Erase all previous answers.|Choose an already eliminated option.|Une incertitude résiduelle n’annule pas l’élimination.
The timer is running out and you have a marked question left.|Review the decisive cue and choose if possible.|Start reading the entire passage from scratch.|Change every selected answer.|Le contrôle doit rester ciblé.
A practice answer was guessed correctly without understanding.|Review the explanation and later test yourself on a fresh question.|Declare the competency mastered from this item.|Memorise only its letter.|Une réussite isolée ne démontre pas la maîtrise.
`);

g.HTRevisionContent={lessons,items};
})(typeof window==="undefined"?globalThis:window);
