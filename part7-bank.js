/* Homemade TOEIC Trainer — Part 7 Reading Lab bank v1 / release 33
   Original pedagogical content. 9 document packs × 4 questions = 36 questions.
   Three single passages, three double passages, three triple passages.
*/
(function(global){"use strict";
const P=[
{
 id:"S1",level:"single",title:"Client workshop — venue update",kind:"Email",
 docs:[{label:"Email",html:`<div class="mail-head"><b>From:</b> Hannah Cole &lt;h.cole@meridiantraining.com&gt;<br><b>To:</b> Registered participants<br><b>Subject:</b> Thursday workshop — change of venue</div>
<p>Thank you for registering for Thursday’s customer-service workshop. Because maintenance work is taking longer than expected at our King Street training centre, the session will now take place at the <b>Riverside Business Hub, Room 4B</b>, 18 Wharf Lane.</p>
<p>The workshop will still begin at <b>9:30 a.m.</b>, but please arrive by 9:15 to collect a visitor badge. Coffee and lunch will be provided. If you have already requested a vegetarian or allergy-friendly meal, you do not need to contact us again.</p>
<p>The Riverside Business Hub is a five-minute walk from Central Station. Participants driving to the venue can use the public car park on Wharf Lane; however, parking charges cannot be reimbursed.</p>
<p>Please reply by Wednesday noon only if the venue change means you can no longer attend.</p>
<p>Kind regards,<br>Hannah Cole<br>Programme Coordinator</p>`}],
 questions:[
 {id:"S1Q1",skill:"purpose",q:"Why was this email sent?",opts:["To announce a change of workshop location","To request meal preferences","To cancel the customer-service workshop","To explain how to claim parking expenses"],a:0,why:"The main purpose is to tell registered participants that the workshop venue has changed.",dx:{1:"Meal requests already made do not need to be sent again.",2:"The workshop is still taking place at the same time.",3:"The email says parking charges cannot be reimbursed."}},
 {id:"S1Q2",skill:"detail",q:"What are participants asked to do by 9:15 a.m.?",opts:["Finish breakfast","Collect a visitor badge","Pay for lunch","Meet at Central Station"],a:1,why:"Participants should arrive by 9:15 to collect a visitor badge.",dx:{0:"Breakfast is not mentioned.",2:"Coffee and lunch are provided.",3:"Central Station is only used as a location reference."}},
 {id:"S1Q3",skill:"inference",q:"What can be inferred about participants who already requested a vegetarian meal?",opts:["They must telephone the new venue.","They will have to bring their own lunch.","Their earlier request is still valid.","They should arrive after 9:30."],a:2,why:"The email says they do not need to contact the organiser again, so the existing request remains valid.",dx:{0:"No new call is required.",1:"Lunch will be provided.",3:"Everyone is asked to arrive before the 9:30 start."}},
 {id:"S1Q4",skill:"vocab",q:"The word “reimbursed” in paragraph 3 is closest in meaning to:",opts:["reserved","reduced","recorded","paid back"],a:3,why:"To reimburse a cost means to pay someone back for money they spent.",dx:{0:"Reserved means kept for someone.",1:"Reduced means made smaller.",2:"Recorded means written or stored."}}
 ]
},
{
 id:"S2",level:"single",title:"Workspace renovation notice",kind:"Website notice",
 docs:[{label:"Member notice",html:`<div class="notice-head">NORTHGATE WORKSPACE — MEMBER NOTICE</div>
<p><b>Renovation of second-floor meeting rooms: 3–14 March</b></p>
<p>To improve soundproofing and video-conferencing facilities, all second-floor meeting rooms will be closed for two weeks. The open-plan work area and private offices will remain available as usual.</p>
<p>During the renovation, members may reserve meeting rooms at our <b>Harbour Street branch at no additional charge</b>. Bookings can be made through the usual Northgate app. The Harbour Street branch is open from 7 a.m. to 9 p.m. Monday to Friday and from 9 a.m. to 5 p.m. on Saturday.</p>
<p>Members expecting visitors at Northgate during this period should meet them in the ground-floor reception area. Please note that construction noise may be noticeable between 10 a.m. and 4 p.m.</p>
<p><b>[1]</b> We apologise for the temporary disruption. <b>[2]</b> The upgraded rooms will include larger screens and improved microphones. <b>[3]</b> Members will receive an app notification as soon as the rooms reopen. <b>[4]</b></p>`}],
 questions:[
 {id:"S2Q1",skill:"detail",q:"Which area at Northgate will remain open during the renovation?",opts:["The open-plan work area","All second-floor meeting rooms","The new video studio","The Harbour Street reception desk only"],a:0,why:"The notice explicitly says the open-plan work area and private offices remain available.",dx:{1:"The second-floor meeting rooms are the areas being closed.",2:"No video studio is mentioned.",3:"Harbour Street is an alternative branch, not the only open space."}},
 {id:"S2Q2",skill:"detail",q:"What benefit is offered to Northgate members during the renovation?",opts:["Free parking at Harbour Street","Meeting rooms at another branch without an extra fee","A refund of two weeks’ membership","Access to the building after 9 p.m."],a:1,why:"Members can reserve Harbour Street meeting rooms at no additional charge.",dx:{0:"Parking is not mentioned.",2:"No membership refund is offered.",3:"The listed closing time is 9 p.m. on weekdays."}},
 {id:"S2Q3",skill:"inference",q:"Why are members advised to meet visitors on the ground floor?",opts:["Visitors are not allowed to use the app.","The ground floor has better soundproofing.","Some upstairs meeting space will be unavailable.","Reception closes before the work area."],a:2,why:"The upstairs meeting rooms are closed, so the ground-floor reception is the practical meeting point.",dx:{0:"App access is unrelated.",1:"The notice does not say the ground floor has better soundproofing.",3:"No earlier reception closing time is stated."}},
 {id:"S2Q4",skill:"insertion",q:"Where would this sentence best fit? “No action is required from members who have bookings after 14 March.”",opts:["[1]","[2]","[3]","[4]"],a:3,why:"It fits best after the reopening-notification sentence, where the notice is concluding with what members need—or do not need—to do.",dx:{0:"At [1], it interrupts the apology and transition to the improvements.",1:"At [2], it breaks the link between the apology and description of upgraded rooms.",2:"At [3], it separates the room improvements from the reopening information."}}
 ]
},
{
 id:"S3",level:"single",title:"Internal vacancy — Operations Coordinator",kind:"Job posting",
 docs:[{label:"Internal vacancy",html:`<div class="notice-head">INTERNAL VACANCY — OPERATIONS COORDINATOR</div>
<p><b>Location:</b> Bristol office &nbsp; <b>Contract:</b> Permanent &nbsp; <b>Closing date:</b> 22 September</p>
<p>Westbridge Logistics is seeking an Operations Coordinator to join its regional planning team. The successful candidate will monitor daily delivery schedules, communicate with warehouse supervisors, and prepare weekly performance reports.</p>
<p>Applicants must have at least <b>two years of experience in logistics, transport, or supply-chain administration</b>. Strong spreadsheet skills are required. Previous supervisory experience is useful but is not essential.</p>
<p>The position normally follows a Monday-to-Friday schedule. However, the coordinator will be expected to join an early-morning conference call approximately twice a month with colleagues in Singapore.</p>
<p>Current Westbridge employees should apply through the staff portal and upload a CV plus a short statement explaining their interest in the role. Shortlisted applicants will be contacted by 29 September. Interviews are planned for the first week of October.</p>`}],
 questions:[
 {id:"S3Q1",skill:"detail",q:"What is required of applicants?",opts:["At least two years of relevant experience","Previous experience managing a team","Availability every weekend","Fluency in another language"],a:0,why:"The posting requires at least two years in logistics, transport, or supply-chain administration.",dx:{1:"Supervisory experience is useful but not essential.",2:"The normal schedule is Monday to Friday.",3:"No additional-language requirement is stated."}},
 {id:"S3Q2",skill:"inference",q:"Why might the employee occasionally need to start work early?",opts:["To inspect overnight deliveries","To speak with colleagues in another time zone","To prepare the office for interviews","To cover weekend shifts"],a:1,why:"The early calls are with colleagues in Singapore, indicating a time-zone difference.",dx:{0:"Overnight delivery inspections are not mentioned.",2:"Interviews occur only during recruitment.",3:"Weekend work is not stated."}},
 {id:"S3Q3",skill:"purpose",q:"What should applicants include with their CV?",opts:["A copy of their latest performance report","A supervisor’s recommendation","A short statement of interest","A spreadsheet skills certificate"],a:2,why:"Employees must upload a CV and a short statement explaining their interest.",dx:{0:"Performance reports are a job duty, not an application document.",1:"No recommendation letter is requested.",3:"Spreadsheet skills are required, but no certificate is requested."}},
 {id:"S3Q4",skill:"vocab",q:"The word “shortlisted” is closest in meaning to:",opts:["transferred","trained","promoted","selected for further consideration"],a:3,why:"Shortlisted candidates are those selected to continue to the next stage.",dx:{0:"Transferred means moved to another role or location.",1:"Training happens after selection, not as the meaning of shortlisted.",2:"Promotion is not implied."}}
 ]
},
{
 id:"D1",level:"double",title:"Hotel booking and confirmation",kind:"Email + booking confirmation",
 docs:[
 {label:"Email",html:`<div class="mail-head"><b>From:</b> Camille Dubois<br><b>To:</b> Parkview Hotel Reservations<br><b>Subject:</b> Booking 88421 — arrival time</div>
<p>Hello,</p><p>I have a reservation for 17–19 November. My flight now lands at 9:40 p.m., so I expect to reach the hotel at about 10:30. Please keep the room for late arrival.</p>
<p>I also need a quiet room because I will be joining an online meeting early on the 18th. If possible, could you place me away from the lifts?</p>
<p>Finally, my employer will pay the room charge, but I will pay for breakfast myself. Could those items appear separately on the final invoice?</p><p>Thank you,<br>Camille Dubois</p>`},
 {label:"Booking confirmation",html:`<div class="booking"><h4>PARKVIEW HOTEL — BOOKING 88421</h4>
<table><tr><th>Guest</th><td>Camille Dubois</td></tr><tr><th>Stay</th><td>17 Nov (2 nights)</td></tr><tr><th>Room</th><td>Standard Queen — 6th floor, near lift lobby</td></tr><tr><th>Breakfast</th><td>Included in current package</td></tr><tr><th>Payment</th><td>Corporate card ending 3082</td></tr><tr><th>Arrival note</th><td>Standard check-in before 10 p.m.</td></tr></table>
<p class="small">Changes requested after confirmation are subject to availability. Reception is staffed 24 hours.</p></div>`}
 ],
 questions:[
 {id:"D1Q1",skill:"cross-document",q:"Which booking detail most clearly conflicts with Ms Dubois’s request?",opts:["The room is near the lift lobby.","The stay lasts two nights.","The booking uses a corporate card.","Reception is staffed 24 hours."],a:0,why:"She specifically asks for a quiet room away from the lifts, but the confirmation places her near the lift lobby.",dx:{1:"The dates match her stated stay.",2:"A corporate card is consistent with her employer paying the room.",3:"24-hour reception supports her late arrival."}},
 {id:"D1Q2",skill:"detail",q:"What does Ms Dubois want the hotel to do about her arrival?",opts:["Arrange an airport taxi","Keep the reservation despite a late check-in","Move the booking to the following day","Cancel the first night"],a:1,why:"She says she will arrive around 10:30 p.m. and asks the hotel to keep the room.",dx:{0:"She does not request transport.",2:"The stay dates do not change.",3:"She still needs the room on the first night."}},
 {id:"D1Q3",skill:"reference",q:"In Ms Dubois’s email, what does the phrase “those items” refer to?",opts:["The flight and the hotel","The room and the lifts","The room charge and breakfast","The meeting and the invoice"],a:2,why:"The previous sentence contrasts the employer-paid room charge with the breakfast she will pay herself; “those items” refers to those two charges.",dx:{0:"The flight is mentioned only to explain the late arrival.",1:"The lifts are part of the room-location request, not the invoice request.",3:"The online meeting explains the need for a quiet room, not separate billing."}},
 {id:"D1Q4",skill:"inference",q:"What is most likely true about the hotel?",opts:["It closes its reception desk at 10 p.m.","It guarantees all room-change requests.","It charges separately for late arrival.","It can probably accommodate a check-in after 10 p.m."],a:3,why:"Reception is staffed 24 hours, so a 10:30 p.m. arrival can probably be handled.",dx:{0:"The confirmation says reception is staffed 24 hours.",1:"Changes are subject to availability, not guaranteed.",2:"No late-arrival fee is mentioned."}}
 ]
},
{
 id:"D2",level:"double",title:"Office furniture order",kind:"Invoice + customer email",
 docs:[
 {label:"Invoice",html:`<div class="invoice"><h4>HARTLEY OFFICE SUPPLIES — INVOICE 77104</h4>
<table><tr><th>Item</th><th>Qty</th><th>Unit price</th><th>Total</th></tr><tr><td>Ergonomic desk chair — black</td><td>6</td><td>£185</td><td>£1,110</td></tr><tr><td>Monitor arm — silver</td><td>6</td><td>£42</td><td>£252</td></tr><tr><td>Cable tray</td><td>6</td><td>£18</td><td>£108</td></tr></table>
<p><b>Delivery:</b> £45 &nbsp; <b>Invoice total:</b> £1,515</p><p><b>Delivery address:</b> 80 Mercer Road, Leeds</p><p><b>Scheduled delivery:</b> 6 February, 8 a.m.–noon</p></div>`},
 {label:"Email",html:`<div class="mail-head"><b>From:</b> Lewis Grant, Apex Design<br><b>To:</b> Hartley Office Supplies<br><b>Subject:</b> Invoice 77104 — delivery issue</div>
<p>Good afternoon,</p><p>The furniture arrived this morning. All six chairs are correct, but the box contains <b>four silver monitor arms and two black ones</b>. We ordered six silver units because the equipment in the new studio must match.</p>
<p>The driver said he could not take the black arms back because they were not listed as damaged. Please tell me how to return them and when the two correct replacements can arrive. We need the studio ready for a client visit next Tuesday.</p>
<p>The cable trays have not been opened yet.</p><p>Regards,<br>Lewis Grant</p>`}
 ],
 questions:[
 {id:"D2Q1",skill:"cross-document",q:"Which part of the order was delivered incorrectly?",opts:["Two monitor arms","Six desk chairs","The cable trays","The delivery address"],a:0,why:"The invoice requires six silver monitor arms, but the email says two black ones were delivered.",dx:{1:"All six chairs were correct.",2:"The trays have not been opened, so no problem is reported.",3:"The delivery reached the customer successfully."}},
 {id:"D2Q2",skill:"inference",q:"Why does Mr Grant emphasize next Tuesday?",opts:["The invoice is due that day.","The correct equipment is needed before a client visit.","The driver will return that day.","The office will close for renovation."],a:1,why:"He says the studio must be ready for a client visit next Tuesday.",dx:{0:"No payment deadline is discussed.",2:"No return date for the driver is given.",3:"Renovation is not mentioned."}},
 {id:"D2Q3",skill:"detail",q:"Why did the driver refuse to take the black monitor arms?",opts:["They were too heavy.","The return address was missing.","They were not recorded as damaged.","The customer had opened the boxes."],a:2,why:"The email states that the driver could not take them because they were not listed as damaged.",dx:{0:"Weight is not mentioned.",1:"The issue was the delivery status, not an address.",3:"There is no statement that opening the boxes prevented return."}},
 {id:"D2Q4",skill:"cross-document",q:"What is the total value of the six monitor arms on the invoice?",opts:["£108","£185","£210","£252"],a:3,why:"Six monitor arms at £42 each total £252, as shown on the invoice.",dx:{0:"£108 is the cable-tray total.",1:"£185 is the unit price of one chair.",2:"£210 is not an invoice amount."}}
 ]
},
{
 id:"D3",level:"double",title:"Conference schedule change",kind:"Programme + message",
 docs:[
 {label:"Programme",html:`<div class="schedule"><h4>GREEN CITIES FORUM — FRIDAY PROGRAMME</h4>
<table><tr><th>Time</th><th>Session</th><th>Room</th></tr><tr><td>09:00</td><td>Opening keynote: Designing Cooler Cities</td><td>Auditorium</td></tr><tr><td>10:15</td><td>Coffee break</td><td>Gallery</td></tr><tr><td>10:45</td><td>Urban Trees: Measuring Long-Term Impact</td><td>Room A</td></tr><tr><td>10:45</td><td>Low-Carbon Transport Procurement</td><td>Room B</td></tr><tr><td>12:15</td><td>Lunch</td><td>Terrace</td></tr><tr><td>13:30</td><td>Workshop: Heat Mapping with Public Data</td><td>Room C</td></tr><tr><td>15:00</td><td>Panel: Financing Local Climate Projects</td><td>Auditorium</td></tr></table></div>`},
 {label:"Message",html:`<div class="chat"><b>Forum app · 08:32</b><p><b>Message from organisers:</b> Due to a delayed train, Dr Elena Varga will not reach the venue in time for the 10:45 Urban Trees session. Her presentation has been moved to <b>1:30 p.m. in Room C</b>.</p>
<p>The Heat Mapping workshop originally scheduled for Room C at 1:30 p.m. will instead take place at <b>10:45 a.m. in Room A</b>. All other sessions remain unchanged.</p>
<p>Participants already registered for either session do not need to register again. Please allow a few minutes to move between rooms.</p></div>`}
 ],
 questions:[
 {id:"D3Q1",skill:"cross-document",q:"Where should someone attend the Heat Mapping workshop?",opts:["Room A at 10:45 a.m.","Room C at 1:30 p.m.","Room B at 10:45 a.m.","The Auditorium at 3 p.m."],a:0,why:"The organiser message moves Heat Mapping to 10:45 a.m. in Room A.",dx:{1:"That is the new time and room for Dr Varga’s Urban Trees presentation.",2:"Room B still hosts Low-Carbon Transport Procurement.",3:"The Auditorium at 3 p.m. hosts the finance panel."}},
 {id:"D3Q2",skill:"inference",q:"What caused the programme change?",opts:["A room equipment failure","A speaker’s travel delay","A registration problem","A longer coffee break"],a:1,why:"Dr Varga is arriving late because her train is delayed.",dx:{0:"No equipment issue is mentioned.",2:"Registrations remain valid.",3:"The coffee break time is unchanged."}},
 {id:"D3Q3",skill:"detail",q:"What are participants told about registration?",opts:["They must register in person.","They must choose only one session.","Existing registrations remain valid.","Registration closes at 9 a.m."],a:2,why:"The message says participants already registered for either session do not need to register again.",dx:{0:"No in-person re-registration is required.",1:"The instruction concerns existing bookings, not a one-session limit.",3:"No registration closing time is given."}},
 {id:"D3Q4",skill:"cross-document",q:"Which session is definitely unaffected by the change?",opts:["Urban Trees","Heat Mapping","The Room A session at 10:45","Financing Local Climate Projects"],a:3,why:"The 3 p.m. finance panel remains unchanged; only the two swapped sessions are affected.",dx:{0:"Urban Trees is moved.",1:"Heat Mapping is moved.",2:"Room A’s 10:45 content changes."}}
 ]
},
{
 id:"T1",level:"triple",title:"Business trip expenses",kind:"Itinerary + hotel receipt + policy",
 docs:[
 {label:"Travel itinerary",html:`<div class="ticket"><h4>BRIGHTON CONSULTING — TRAVEL ITINERARY</h4><p><b>Traveller:</b> Erin Shaw</p><table><tr><th>Date</th><th>Journey</th><th>Time</th><th>Fare</th></tr><tr><td>8 May</td><td>Manchester → London</td><td>07:10–09:18</td><td>£86.40</td></tr><tr><td>9 May</td><td>London → Manchester</td><td>18:20–20:31</td><td>£74.60</td></tr></table><p>Advance rail fares — non-refundable after departure.</p></div>`},
 {label:"Hotel receipt",html:`<div class="invoice"><h4>KINGSWAY HOTEL — RECEIPT 5048</h4><table><tr><th>Date</th><th>Item</th><th>Amount</th></tr><tr><td>8 May</td><td>Room</td><td>£142.00</td></tr><tr><td>9 May</td><td>Breakfast</td><td>£18.50</td></tr><tr><td>9 May</td><td>Laundry service</td><td>£24.00</td></tr></table><p><b>Total paid:</b> £184.50</p></div>`},
 {label:"Expense policy",html:`<div class="policy"><h4>BRIGHTON CONSULTING — UK TRAVEL EXPENSE POLICY</h4><ul><li>Standard-class rail travel is reimbursable with a receipt.</li><li>Hotel rooms may be reimbursed up to <b>£160 per night</b>.</li><li>Breakfast may be claimed up to <b>£20</b> when it is not included in the room rate.</li><li>Personal services such as laundry, minibar purchases, films, and gym fees are <b>not reimbursable</b>.</li><li>Claims must be submitted within 30 days of the final travel date.</li></ul></div>`}
 ],
 questions:[
 {id:"T1Q1",skill:"cross-document",q:"Which hotel charge is not reimbursable under the company policy?",opts:["The laundry service","The room charge","The breakfast","None of the charges"],a:0,why:"The policy specifically lists laundry as a personal service that is not reimbursable.",dx:{1:"The £142 room is below the £160 limit.",2:"The £18.50 breakfast is below the £20 limit.",3:"One charge is clearly excluded."}},
 {id:"T1Q2",skill:"cross-document",q:"How much of the hotel receipt can Ms Shaw claim, assuming breakfast was not included in the room rate?",opts:["£142.00","£160.50","£184.50","£203.00"],a:1,why:"She can claim £142 for the room plus £18.50 for breakfast = £160.50; laundry is excluded.",dx:{0:"This omits the reimbursable breakfast.",2:"This includes the non-reimbursable laundry.",3:"This exceeds the receipt total."}},
 {id:"T1Q3",skill:"detail",q:"By when must the expense claim be submitted at the latest?",opts:["Within 7 days of booking","Before the return train departs","Within 30 days after 9 May","By the end of May only"],a:2,why:"The policy requires submission within 30 days of the final travel date, which is 9 May.",dx:{0:"The policy does not use the booking date.",1:"Claims are submitted after travel.",3:"The rule is 30 days, not simply the calendar month."}},
 {id:"T1Q4",skill:"inference",q:"What can be inferred about the rail tickets?",opts:["They are first-class tickets.","They can always be refunded.","They were bought after the journey.","They may be reimbursed if receipts are provided."],a:3,why:"The policy reimburses standard-class rail with a receipt, and nothing in the itinerary indicates a disallowed fare.",dx:{0:"The class is not stated as first class.",1:"The itinerary says they are non-refundable after departure.",2:"An itinerary issued before travel is implied; there is no evidence they were bought later."}}
 ]
},
{
 id:"T2",level:"triple",title:"Damaged coffee machines",kind:"Purchase order + delivery notice + support chat",
 docs:[
 {label:"Purchase order",html:`<div class="invoice"><h4>OAK & CO. — PURCHASE ORDER PO-22918</h4><table><tr><th>Product</th><th>Qty</th><th>Colour</th><th>Delivery</th></tr><tr><td>BrewPro Compact coffee machine</td><td>8</td><td>White</td><td>22 January</td></tr><tr><td>Water filter pack</td><td>16</td><td>—</td><td>22 January</td></tr></table><p><b>Ship to:</b> Oak & Co., 17 Linton Square, Birmingham</p></div>`},
 {label:"Delivery notice",html:`<div class="notice-head">NOVA APPLIANCES — DELIVERY 22 JANUARY</div><p>Order PO-22918 was delivered at <b>10:42 a.m.</b> and signed for by <b>M. Patel</b>.</p><p>Packages delivered: <b>9 cartons</b>. Driver note: “One outer carton had a crushed corner. Recipient accepted delivery and requested inspection before return.”</p>`},
 {label:"Support chat",html:`<div class="chat"><p><b>11:18 — Maya Patel:</b> We have opened the damaged carton. It contains two coffee machines. One has a cracked water tank; the other appears fine. The remaining six machines are undamaged. All 16 filter packs arrived.</p>
<p><b>11:20 — Nova Support:</b> Sorry about that. Please send a photo of the cracked tank and the serial number. We can dispatch a replacement machine today. You do not need to return the undamaged unit.</p>
<p><b>11:22 — Maya Patel:</b> Great. Can the replacement arrive before Friday morning? We are opening the new staff lounge at noon.</p>
<p><b>11:23 — Nova Support:</b> If we receive the photo before 1 p.m. today, next-day delivery is available at no charge.</p></div>`}
 ],
 questions:[
 {id:"T2Q1",skill:"cross-document",q:"How many coffee machines were damaged?",opts:["One","Two","Six","Eight"],a:0,why:"The chat says one machine has a cracked tank and the other machine in the damaged carton appears fine.",dx:{1:"Two machines were in the carton, but only one was damaged.",2:"Six other machines were explicitly undamaged.",3:"Eight machines were ordered, not damaged."}},
 {id:"T2Q2",skill:"cross-document",q:"What must Ms Patel do to qualify for free next-day delivery?",opts:["Return both machines in the damaged carton","Send the requested photo before 1 p.m.","Call the driver before noon","Order another filter pack"],a:1,why:"Support says next-day delivery is free if the photo is received before 1 p.m.",dx:{0:"The undamaged machine does not need to be returned.",2:"The driver is no longer involved.",3:"All filter packs arrived."}},
 {id:"T2Q3",skill:"detail",q:"Who accepted the original delivery?",opts:["Nova Support","A delivery driver","M. Patel","The staff-lounge manager"],a:2,why:"The delivery notice says the order was signed for by M. Patel.",dx:{0:"Support handles the later complaint.",1:"The driver delivered the order.",3:"No lounge manager is identified."}},
 {id:"T2Q4",skill:"inference",q:"Why is Ms Patel concerned about receiving the replacement before Friday morning?",opts:["The purchase order expires Friday.","The filters must be installed that morning.","The supplier closes after Friday.","The new lounge opens Friday at noon."],a:3,why:"She says the new staff lounge is opening at noon on Friday.",dx:{0:"No purchase-order expiry is mentioned.",1:"The filter packs already arrived and no installation deadline is stated.",2:"No supplier closure is mentioned."}}
 ]
},
{
 id:"T3",level:"triple",title:"Professional conference day",kind:"Programme + venue notice + colleague email",
 docs:[
 {label:"Conference programme",html:`<div class="schedule"><h4>DIGITAL HEALTH SUMMIT — 14 OCTOBER</h4><table><tr><th>Time</th><th>Session</th><th>Room</th></tr><tr><td>09:00</td><td>Keynote: Designing Safer Patient Portals</td><td>Hall 1</td></tr><tr><td>10:30</td><td>Workshop: Communicating Risk Online</td><td>Studio B</td></tr><tr><td>12:00</td><td>Lunch</td><td>Garden Hall</td></tr><tr><td>13:15</td><td>Panel: AI Procurement in Hospitals</td><td>Hall 2</td></tr><tr><td>14:45</td><td>Case Study: Remote Monitoring at Scale</td><td>Studio A</td></tr><tr><td>16:00</td><td>Closing networking session</td><td>Garden Hall</td></tr></table></div>`},
 {label:"Venue notice",html:`<div class="notice-head">VENUE UPDATE — LIFT MAINTENANCE</div><p>The lift serving <b>Studio A and Studio B</b> will be unavailable from 1 p.m. until approximately 4 p.m. Delegates who cannot use the stairs should go to the information desk before lunch. Staff will arrange access to a ground-floor room with a live video link.</p><p>Hall 1, Hall 2, and Garden Hall are not affected.</p>`},
 {label:"Email",html:`<div class="mail-head"><b>From:</b> Dr Samir Khan<br><b>To:</b> Elise Moreau<br><b>Subject:</b> Today’s summit</div>
<p>Hi Elise,</p><p>I’m running about twenty minutes late, so I’ll probably miss the end of the keynote. I definitely want to attend the <b>risk communication workshop</b> before lunch.</p>
<p>After lunch I need to speak with a supplier who is exhibiting near Hall 2, so the procurement panel is convenient. I was also hoping to see the remote-monitoring case study, but I injured my knee last week and cannot manage stairs at the moment.</p>
<p>If you see the organisers before lunch, could you ask what I should do?</p><p>Thanks,<br>Samir</p>`}
 ],
 questions:[
 {id:"T3Q1",skill:"cross-document",q:"Which morning session does Dr Khan specifically plan to attend?",opts:["Communicating Risk Online","Designing Safer Patient Portals","AI Procurement in Hospitals","Remote Monitoring at Scale"],a:0,why:"His email says he definitely wants to attend the risk communication workshop, scheduled at 10:30.",dx:{1:"He expects to miss part of the keynote.",2:"The procurement panel is after lunch.",3:"Remote Monitoring is later in the day."}},
 {id:"T3Q2",skill:"cross-document",q:"What should Dr Khan do before lunch?",opts:["Move his supplier meeting","Go to the information desk about accessible access","Cancel the 10:30 workshop","Ask for the lift to reopen early"],a:1,why:"Because he cannot use stairs and wants the Studio A case study, the venue notice instructs him to visit the information desk before lunch.",dx:{0:"His supplier meeting near Hall 2 is not affected.",2:"The morning workshop occurs before the lift closure begins at 1 p.m.",3:"The notice offers a video-link alternative, not early lift reopening."}},
 {id:"T3Q3",skill:"inference",q:"Why is the 1:15 p.m. panel convenient for Dr Khan?",opts:["It is on the ground floor.","It finishes before lunch.","It is near a supplier he needs to meet.","It is the only afternoon session."],a:2,why:"He says the supplier is exhibiting near Hall 2, the location of the procurement panel.",dx:{0:"The email stresses location near the supplier, not floor level.",1:"The panel is after lunch.",3:"There are several afternoon sessions."}},
 {id:"T3Q4",skill:"cross-document",q:"Which session is most directly affected by both the lift notice and Dr Khan’s injury?",opts:["The keynote","The risk workshop","The procurement panel","The remote-monitoring case study"],a:3,why:"Remote Monitoring is in Studio A at 2:45 p.m., during the lift outage, and Dr Khan cannot use stairs.",dx:{0:"Hall 1 is unaffected and the keynote is before the outage.",1:"Studio B is affected later, but the 10:30 workshop happens before 1 p.m.",2:"Hall 2 is not affected by the lift maintenance."}}
 ]
}
];
global.HTPart7Bank={version:1,packs:P,skills:["detail","purpose","inference","vocab","reference","insertion","cross-document"]};
})(window);
