/* Homemade TOEIC Trainer — Part 7 Reading Lab bank v1 / release 41
   Original pedagogical content. 19 document packs × 4 questions = 76 questions.
   Eight single passages, five double passages, six triple passages.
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
 {id:"S1Q2",skill:"detail",q:"What are participants expected to do when they arrive early at the venue?",opts:["Finish breakfast","Collect a visitor badge","Pay for lunch","Meet at Central Station"],a:1,why:"Participants should arrive by 9:15 to collect a visitor badge.",dx:{0:"Breakfast is not mentioned.",2:"Coffee and lunch are provided.",3:"Central Station is only used as a location reference."}},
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
 {id:"S2Q4",skill:"insertion",q:"Where would this sentence best fit? “This notification is for information only; no action is required from members who have bookings after 14 March.”",opts:["[1]","[2]","[3]","[4]"],a:3,why:"At [4], This notification refers directly to the reopening notification in the preceding sentence, and the inserted sentence clarifies that no action is needed.",dx:{0:"At [1], no reopening notification has been introduced.",1:"At [2], the text has not yet mentioned an app notification.",2:"At [3], This notification would appear before the notification is introduced."}}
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
 {label:"Travel itinerary",html:`<div class="ticket"><h4>BRIGHTON CONSULTING — TRAVEL ITINERARY</h4><p><b>Traveller:</b> Erin Shaw</p><table><tr><th>Date</th><th>Journey</th><th>Time</th><th>Fare</th></tr><tr><td>8 May</td><td>Manchester → London</td><td>07:10–09:18</td><td>£86.40</td></tr><tr><td>9 May</td><td>London → Manchester</td><td>18:20–20:31</td><td>£74.60</td></tr></table><p>Standard-class advance rail fares — non-refundable after departure.</p></div>`},
 {label:"Hotel receipt",html:`<div class="invoice"><h4>KINGSWAY HOTEL — RECEIPT 5048</h4><table><tr><th>Date</th><th>Item</th><th>Amount</th></tr><tr><td>8 May</td><td>Room</td><td>£142.00</td></tr><tr><td>9 May</td><td>Breakfast</td><td>£18.50</td></tr><tr><td>9 May</td><td>Laundry service</td><td>£24.00</td></tr></table><p><b>Total paid:</b> £184.50</p></div>`},
 {label:"Expense policy",html:`<div class="policy"><h4>BRIGHTON CONSULTING — UK TRAVEL EXPENSE POLICY</h4><ul><li>Standard-class rail travel is reimbursable with a receipt.</li><li>Hotel rooms may be reimbursed up to <b>£160 per night</b>.</li><li>Breakfast may be claimed up to <b>£20</b> when it is not included in the room rate.</li><li>Personal services such as laundry, minibar purchases, films, and gym fees are <b>not reimbursable</b>.</li><li>Claims must be submitted within 30 days of the final travel date.</li></ul></div>`}
 ],
 questions:[
 {id:"T1Q1",skill:"cross-document",q:"Which hotel charge is not reimbursable under the company policy?",opts:["The laundry service","The room charge","The breakfast","None of the charges"],a:0,why:"The policy specifically lists laundry as a personal service that is not reimbursable.",dx:{1:"The £142 room is below the £160 limit.",2:"The £18.50 breakfast is below the £20 limit.",3:"One charge is clearly excluded."}},
 {id:"T1Q2",skill:"cross-document",q:"How much of the hotel receipt can Ms Shaw claim, assuming breakfast was not included in the room rate?",opts:["£142.00","£160.50","£184.50","£203.00"],a:1,why:"She can claim £142 for the room plus £18.50 for breakfast = £160.50; laundry is excluded.",dx:{0:"This omits the reimbursable breakfast.",2:"This includes the non-reimbursable laundry.",3:"This exceeds the receipt total."}},
 {id:"T1Q3",skill:"detail",q:"By when must the expense claim be submitted at the latest?",opts:["Within 7 days of booking","Before the return train departs","Within 30 days after 9 May","By the end of May only"],a:2,why:"The policy requires submission within 30 days of the final travel date, which is 9 May.",dx:{0:"The policy does not use the booking date.",1:"Claims are submitted after travel.",3:"The rule is 30 days, not simply the calendar month."}},
 {id:"T1Q4",skill:"inference",q:"What can be inferred about the rail tickets?",opts:["They are first-class tickets.","They can always be refunded.","They were bought after the journey.","They may be reimbursed if receipts are provided."],a:3,why:"The itinerary specifies standard-class advance fares; the policy allows these to be reimbursed if receipts are provided.",dx:{0:"The itinerary explicitly specifies standard class.",1:"The itinerary says they are non-refundable after departure.",2:"An itinerary issued before travel is implied; there is no evidence they were bought later."}}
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
},
{
 id:"D4",level:"double",title:"Meeting-room reservation",kind:"Booking request + confirmation",
 docs:[
 {label:"Booking request",html:`<div class="mail-head"><b>From:</b> Nadia Ellis<br><b>To:</b> Fenwick Conference Centre<br><b>Subject:</b> Room request — 12 June</div><p>We need a room for 18 delegates from 9 a.m. until 1 p.m. on 12 June. A screen is essential, and we would prefer a room with natural light. Please provide tea and coffee for everyone at 10:30. Our budget is £280, including refreshments.</p><p>If a room is unavailable, the only alternative date is 13 June.</p>`},
 {label:"Confirmation",html:`<div class="notice-head">FENWICK — RESERVATION FC-614</div><p><b>12 June, 9 a.m.–1 p.m.</b></p><p>Room Maple: capacity 20; screen included; no windows. Room hire: £210. Refreshments: £3 per delegate. Total: £264.</p><p>Room Oak (capacity 16, natural light) is available at the same time. Room Cedar (capacity 24, screen and windows) is available on 14 June only.</p><p>Refreshments will be served at 10:30. Please confirm by 5 June.</p>`}
 ],
 questions:[
 {id:"D4Q1",skill:"cross-document",q:"Which preference has the centre been unable to meet with the confirmed room?",opts:["Natural light","A screen","Space for 18 delegates","The requested date"],a:0,why:"The request expresses a preference for natural light, whereas Maple has no windows.",dx:{1:"Maple includes a screen.",2:"Maple seats 20, enough for 18.",3:"The booking is for 12 June, as requested."}},
 {id:"D4Q2",skill:"cross-document",q:"How much of Ms Ellis’s budget remains after the confirmed booking?",opts:["£70","£16","£54","£26"],a:1,why:"The budget is £280 and the confirmed total is £264, leaving £16.",dx:{0:"This subtracts only room hire, omitting refreshments.",2:"This is the refreshment charge (18 × £3).",3:"£280 minus £264 is £16, not £26."}},
 {id:"D4Q3",skill:"cross-document",q:"Why would Room Oak be unsuitable for the group?",opts:["It is unavailable on 12 June.","It lacks natural light.","It cannot seat all attendees.","It exceeds the budget."],a:2,why:"Oak seats only 16, whereas the request specifies 18 delegates.",dx:{0:"Oak is available at the requested time.",1:"Oak has natural light.",3:"No price for Oak is given."}},
 {id:"D4Q4",skill:"inference",q:"Why is Room Cedar not a viable alternative?",opts:["It has no screen.","It has insufficient capacity.","It is available only in the afternoon.","It is unavailable on either acceptable date."],a:3,why:"Cedar is available only on 14 June, but the client can use only 12 or 13 June.",dx:{0:"Cedar has a screen.",1:"Its capacity is 24, sufficient for 18.",2:"No afternoon-only restriction is stated."}}
 ]
},
{
 id:"T4",level:"triple",title:"Replacement stock and product codes",kind:"Order + catalogue + dispatch email",
 docs:[
 {label:"Purchase order",html:`<div class="notice-head">LARK &amp; FIELD — PO 582</div><p>10 × CT-40, 6 × CT-60, 4 × CT-90. Delivery requested by 8 August. Buyer: Simon Reid.</p><p>All containers are for a new temperature-controlled storage area.</p>`},
 {label:"Product catalogue",html:`<div class="notice-head">BIRCH INDUSTRIAL — PRODUCT RANGE</div><table><tr><th>Code</th><th>Description</th><th>Price</th></tr><tr><td>CT-40</td><td>Insulated crate, 40 litres</td><td>£32</td></tr><tr><td>CT-60</td><td>Insulated crate, 60 litres</td><td>£45</td></tr><tr><td>CT-90</td><td>Insulated crate, 90 litres</td><td>£62</td></tr></table><p>CT-60B is a blue 60-litre crate with identical insulation and price to CT-60.</p>`},
 {label:"Dispatch email",html:`<div class="mail-head"><b>From:</b> Birch Industrial<br><b>To:</b> Simon Reid<br><b>Subject:</b> PO 582 — part shipment</div><p>All small and large crates will arrive on 7 August. Only four standard medium crates are currently in stock; they will arrive with that shipment. We can supply the remaining medium crates in blue by 8 August if you approve the substitution by noon tomorrow. Otherwise, the outstanding units will arrive on 15 August.</p>`}
 ],
 questions:[
 {id:"T4Q1",skill:"cross-document",q:"Which product is affected by the stock shortage?",opts:["CT-60","CT-40","CT-90","CT-60B"],a:0,why:"The catalogue identifies CT-60 as the medium 60-litre crate; the email says only four standard medium crates are in stock.",dx:{1:"All small crates will arrive.",2:"All large crates will arrive.",3:"CT-60B is the proposed substitute, not the ordered product in short supply."}},
 {id:"T4Q2",skill:"cross-document",q:"How many crates will arrive on 7 August?",opts:["20","18","16","14"],a:1,why:"10 small + 4 standard medium + 4 large crates = 18.",dx:{0:"20 is the full order, including two outstanding crates.",2:"16 counts the small and medium quantities originally ordered, not the actual shipment.",3:"14 omits the four available medium crates."}},
 {id:"T4Q3",skill:"cross-document",q:"What would approving the blue crates change?",opts:["The insulation specification","The unit price","The colour of two units","The number of units originally ordered"],a:2,why:"Two of the six medium crates are missing; CT-60B differs in colour but has the same insulation and price.",dx:{0:"The catalogue states identical insulation.",1:"The price is identical.",3:"The substitute fulfils the outstanding two units without changing the order quantity."}},
 {id:"T4Q4",skill:"cross-document",q:"If Mr Reid does not approve the substitution, what will happen?",opts:["All crates will arrive on 15 August.","The order will be cancelled.","Two large crates will arrive after the deadline.","Two medium crates will arrive after the requested deadline."],a:3,why:"The order requires delivery by 8 August; two outstanding CT-60 crates will instead arrive on 15 August.",dx:{0:"18 crates arrive on 7 August.",1:"The supplier will deliver the outstanding units later.",2:"The large crates are arriving on 7 August."}}
 ]
},
{
 id:"T5",level:"triple",title:"Trade fair registration conditions",kind:"Registration terms + receipt + email",
 docs:[
 {label:"Registration terms",html:`<div class="notice-head">NORWOOD RETAIL FORUM — 21 SEPTEMBER</div><p>Standard registration: £140. Workshop supplement: £35. Full payment is required to confirm a place.</p><p>Standard registration fees are refundable if cancellation is received by 7 September, less a £20 administration charge. Workshop supplements are non-refundable. After 7 September, no refund is available, but a colleague may attend instead, including any workshop already booked, at no extra charge if their details are received by 18 September.</p>`},
 {label:"Receipt",html:`<div class="notice-head">RECEIPT NF-817</div><p>Delegate: Priya Mehta<br>Standard registration: £140<br>Workshop: Stock Forecasting £35<br>Total paid: £175<br>Payment received: 30 August</p>`},
 {label:"Email",html:`<div class="mail-head"><b>From:</b> Priya Mehta<br><b>To:</b> Registration team<br><b>Date:</b> 10 September<br><b>Subject:</b> NF-817</div><p>I can no longer attend the forum. My colleague Ben Atkinson is available on 21 September and would like to take my place, including the workshop. Please let me know whether I need to pay to change the delegate name.</p>`}
 ],
 questions:[
 {id:"T5Q1",skill:"cross-document",q:"Which registration has Ms Mehta purchased?",opts:["A standard place with a workshop","A standard place only","A workshop without forum admission","Two standard places"],a:0,why:"The receipt lists one standard registration and the Stock Forecasting workshop supplement.",dx:{1:"The receipt includes a £35 workshop.",2:"The receipt includes £140 standard registration.",3:"Only one delegate and one standard fee are listed."}},
 {id:"T5Q2",skill:"cross-document",q:"How much would Ms Mehta receive if she cancelled on the date of her email?",opts:["£120","£0","£140","£175"],a:1,why:"Her email is dated 10 September, after the 7 September refund deadline. No refund is available.",dx:{0:"£120 would be the eligible standard refund before or on 7 September.",2:"The standard charge is not refundable after 7 September.",3:"Workshop supplements are non-refundable and the standard deadline has passed."}},
 {id:"T5Q3",skill:"cross-document",q:"What should Ms Mehta do to avoid an additional charge for her colleague’s attendance?",opts:["Cancel the booking and purchase a new one.","Submit a refund request by 18 September.","Provide his details by 18 September.","Pay the workshop supplement again."],a:2,why:"The terms allow the registration and its booked workshop to be transferred at no extra charge if the replacement delegate’s details arrive by 18 September.",dx:{0:"A substitution is available without a new booking.",1:"18 September is the substitution deadline, not the refund deadline.",3:"The supplement has already been paid; the substitution is at no extra charge."}},
 {id:"T5Q4",skill:"cross-document",q:"Had Ms Mehta cancelled on 6 September instead, what refund would the terms allow?",opts:["£175","£140","£155","£120"],a:3,why:"The standard fee of £140 less the £20 administration charge gives £120; the £35 workshop supplement is non-refundable.",dx:{0:"This wrongly includes the workshop and ignores the charge.",1:"This ignores the £20 charge.",2:"This deducts the charge but incorrectly refunds the workshop."}}
 ]
},
{
  "id": "S4",
  "level": "single",
  "title": "IT maintenance — temporary service interruption",
  "kind": "Staff bulletin",
  "docs": [
    {
      "label": "IT service bulletin",
      "html": "<div class=\"notice-head\">FENWICK CONSULTING — IT SERVICE BULLETIN</div>\n<p><b>Planned network maintenance: Friday 12 February, 6–9 p.m.</b></p>\n<p>The IT team will replace a piece of network equipment this Friday evening. During the work, employees will be unable to open files stored on the shared drive, whether they are in the office or working from home. Email and the cloud-based payroll system will remain available.</p>\n<p>[1] Staff who need to work on shared-drive documents during this period should download the latest copies before 5:45 p.m. [2] Any changes made to those copies should be saved locally until the service is restored. [3] Employees must then upload their revised files rather than overwrite existing versions, so that colleagues' edits can be reconciled. [4]</p>\n<p>There is no need to submit a support ticket about loss of access during the scheduled maintenance. If the shared drive remains unavailable after 9 p.m., however, contact the helpdesk.</p>"
    }
  ],
  "questions": [
    {
      "id": "S4Q1",
      "skill": "inference",
      "q": "What is implied about staff working remotely on Friday evening?",
      "opts": [
        "They will need to work from the office.",
        "They will lose access to their email.",
        "They should obtain shared-drive files in advance if they need them.",
        "They must wait until Monday to use the payroll system."
      ],
      "a": 2,
      "why": "The interruption affects office and remote users alike, and the notice advises staff to download files before 5:45 if needed.",
      "dx": {
        "0": "The interruption also affects office staff; travelling there would not restore access.",
        "1": "Email will remain available.",
        "3": "The cloud payroll system remains available throughout."
      }
    },
    {
      "id": "S4Q2",
      "skill": "vocab",
      "q": "In the phrase “colleagues’ edits can be reconciled”, “reconciled” is closest in meaning to:",
      "opts": [
        "brought into agreement",
        "sent for approval",
        "removed permanently",
        "stored separately"
      ],
      "a": 0,
      "why": "Reconcile edits means combine or resolve differences so that the resulting versions agree.",
      "dx": {
        "1": "Approval is not mentioned; the concern is conflicting edits.",
        "2": "Removing colleagues’ edits would defeat the purpose of retaining versions.",
        "3": "Separate storage is only a temporary step; reconciliation resolves differences."
      }
    },
    {
      "id": "S4Q3",
      "skill": "purpose",
      "q": "Why does the bulletin advise against overwriting existing files?",
      "opts": [
        "To restrict access to the payroll system",
        "To reduce the time required for the equipment replacement",
        "To prevent staff from working before 5:45 p.m.",
        "To avoid losing changes made by other employees"
      ],
      "a": 3,
      "why": "Uploading revised copies separately allows colleagues’ changes to be reconciled instead of accidentally erased.",
      "dx": {
        "0": "Payroll is unrelated and remains available.",
        "1": "Replacing equipment is separate from the way documents are saved.",
        "2": "Staff are encouraged to download files before 5:45, not to stop working."
      }
    },
    {
      "id": "S4Q4",
      "skill": "insertion",
      "q": "Where would this sentence best fit? “These downloaded copies will not be updated automatically while the drive is offline.”",
      "opts": [
        "[1]",
        "[2]",
        "[3]",
        "[4]"
      ],
      "a": 1,
      "why": "Immediately after the instruction to download copies, ‘These downloaded copies’ has a clear antecedent and explains why edits must be saved locally.",
      "dx": {
        "0": "The copies have not yet been introduced.",
        "2": "This separates the instruction to save edits locally from the subsequent upload procedure.",
        "3": "At the end, after restoration and uploading are discussed, it interrupts the chronological sequence."
      }
    }
  ]
},
{
  "id": "D5",
  "level": "double",
  "title": "Employee onboarding — first day arrangements",
  "kind": "HR email and team message",
  "docs": [
    {
      "label": "HR email",
      "html": "<div class=\"mail-head\"><b>From:</b> Priya Shah, Human Resources<br><b>To:</b> Sam Brooks<br><b>Subject:</b> Your first day at Ashton Surveying</div><p>We look forward to welcoming you on Monday 8 March. Please report to reception at 8:45 a.m. with photographic identification. All new employees must attend the safety induction from 9:15 to 9:50 before being issued a permanent access card.</p><p>Staff joining a field-based team should also bring their own safety footwear. Other protective equipment will be supplied. Staff assigned exclusively to the office do not need to bring any.</p><p>You will receive your departmental schedule from your line manager. If a departmental activity overlaps with the induction, the induction takes priority.</p>"
    },
    {
      "label": "Message from line manager",
      "html": "<div class=\"mail-head\"><b>From:</b> Helen Wood, Site Surveys Team<br><b>To:</b> Sam Brooks<br><b>Subject:</b> Monday programme</div><p>Hi Sam,</p><p>I have arranged for you to accompany our surveyors to the Ashton Quay project on Monday afternoon. The team normally meets at 9:30 to review the week's appointments, but I have asked Oliver to send you the notes instead. You can join us for lunch at noon and collect the equipment we provide before leaving at 1 p.m.</p><p>You will spend Tuesdays and Thursdays at project sites, with the remaining days usually spent in the office.</p><p>See you Monday,<br>Helen</p>"
    }
  ],
  "questions": [
    {
      "id": "D5Q1",
      "skill": "cross-document",
      "q": "What should Sam bring in addition to photographic identification?",
      "opts": [
        "A permanent access card",
        "Safety footwear",
        "A complete set of protective equipment",
        "Printed notes from Oliver"
      ],
      "a": 1,
      "why": "Helen confirms Sam will be working at project sites, making him a member of a field-based team. HR requires those employees to bring their own safety footwear.",
      "dx": {
        "0": "The access card is issued after induction.",
        "2": "All other protective equipment is supplied.",
        "3": "Oliver will send notes; they are not something Sam is told to bring."
      }
    },
    {
      "id": "D5Q2",
      "skill": "reference",
      "q": "In Helen’s message, what does “instead” refer to?",
      "opts": [
        "Meeting the surveyors at the project site",
        "Collecting equipment at lunchtime",
        "Attending the safety induction",
        "Receiving notes rather than attending the team meeting"
      ],
      "a": 3,
      "why": "Helen contrasts the normal 9:30 appointments meeting with Oliver sending its notes.",
      "dx": {
        "0": "The project visit is arranged for the afternoon and is not being replaced.",
        "1": "Equipment collection remains on the schedule.",
        "2": "The HR induction takes priority and is not replaced by the notes."
      }
    },
    {
      "id": "D5Q3",
      "skill": "inference",
      "q": "Why has Helen asked Oliver to send Sam the notes?",
      "opts": [
        "Sam is expected to be occupied with a compulsory HR activity when the team meets.",
        "Oliver will supervise Sam at Ashton Quay instead of Helen.",
        "Sam has not yet been allocated to a department.",
        "The weekly appointments meeting has been cancelled."
      ],
      "a": 0,
      "why": "The mandatory 9:15 induction takes priority over overlapping departmental activities; the team meets at 9:30, so notes accommodate Sam’s induction.",
      "dx": {
        "1": "Oliver’s only stated role is sending the notes.",
        "2": "Sam has already been assigned to the Site Surveys Team.",
        "3": "Helen describes the normal meeting and arranges notes, not cancellation."
      }
    },
    {
      "id": "D5Q4",
      "skill": "cross-document",
      "q": "What is indicated about Sam’s typical working week?",
      "opts": [
        "He will spend every morning visiting project sites.",
        "He will work exclusively at the office after his first day.",
        "He will divide his time between the office and project sites.",
        "He will attend the safety induction twice a week."
      ],
      "a": 2,
      "why": "The manager states that Tuesdays and Thursdays are spent at project sites and the other days are usually office-based.",
      "dx": {
        "0": "Site days are specified, not daily morning visits.",
        "1": "Regular site visits are part of his role.",
        "3": "Induction is a first-day requirement, not a recurring twice-weekly activity."
      }
    }
  ]
},
{
  "id": "T6",
  "level": "triple",
  "title": "Shipment discrepancy — inventory transfer",
  "kind": "Transfer request, dispatch record, receiving email",
  "docs": [
    {
      "label": "Internal transfer request",
      "html": "<div class=\"notice-head\">MEREFIELD RETAIL — STOCK TRANSFER TR-468</div><p><b>Requested by:</b> York branch<br><b>Dispatch from:</b> Leeds distribution centre<br><b>Required by:</b> Thursday 16 September</p><p>BX-18: 24 insulated lunch bags<br>BT-42: 16 thermal bottles, 500 ml<br>BT-47: 12 thermal bottles, 750 ml</p><p>Priority: the 500 ml bottles are needed for a Friday promotional display. The other items may arrive up to two working days later.</p>"
    },
    {
      "label": "Dispatch record",
      "html": "<div class=\"notice-head\">LEEDS DC — DISPATCH RECORD</div><p><b>Transfer:</b> TR-468<br><b>Dispatch date:</b> Wednesday 15 September<br><b>Cartons:</b> 3, total 52 units</p><p>Carton 1: BX-18, 24 units<br>Carton 2: BT-42, 16 units<br>Carton 3: BT-47, 12 units</p><p>All cartons scanned onto vehicle L19. Expected delivery: Thursday 16 September, before noon.</p>"
    },
    {
      "label": "Email from receiving branch",
      "html": "<div class=\"mail-head\"><b>From:</b> Jordan Evans, York stockroom<br><b>To:</b> Leeds distribution centre<br><b>Date:</b> Thursday 16 September, 11:40 a.m.<br><b>Subject:</b> TR-468 — missing carton</div><p>Two cartons arrived this morning. The lunch bags and the larger bottles are both present in the requested quantities, but the third carton is missing. The driver has checked the vehicle and confirmed that no additional carton remains on board.</p><p>Please investigate urgently. If the missing carton cannot be located today, could you send replacement stock on tomorrow’s 8 a.m. shuttle? Our promotional display must be ready by 10 a.m. on Friday. The shuttle normally reaches us by 9:15.</p>"
    }
  ],
  "questions": [
    {
      "id": "T6Q1",
      "skill": "cross-document",
      "q": "Which product has not arrived at the York branch?",
      "opts": [
        "BX-18",
        "BT-47",
        "Both sizes of thermal bottle",
        "BT-42"
      ],
      "a": 3,
      "why": "York confirms receipt of lunch bags and the larger 750 ml bottles. The request and dispatch record identify the smaller 500 ml bottles as BT-42.",
      "dx": {
        "0": "BX-18 is the lunch bag code; all 24 arrived.",
        "1": "BT-47 denotes the larger bottles, which arrived.",
        "2": "Only the smaller size is missing; the larger size arrived."
      }
    },
    {
      "id": "T6Q2",
      "skill": "cross-document",
      "q": "How many units has the York branch received?",
      "opts": [
        "24",
        "52",
        "36",
        "40"
      ],
      "a": 2,
      "why": "The two received cartons contain 24 lunch bags and 12 larger bottles, totalling 36 units.",
      "dx": {
        "0": "That counts only the lunch bags.",
        "1": "52 is the full dispatched quantity, not the received quantity.",
        "3": "40 adds the lunch bags and the missing 16 smaller bottles instead of the 12 received bottles."
      }
    },
    {
      "id": "T6Q3",
      "skill": "inference",
      "q": "What is suggested about the missing carton?",
      "opts": [
        "It had not been listed in the dispatch record.",
        "Its location is uncertain despite a departure scan.",
        "It is still on the delivery vehicle.",
        "It contains merchandise that is not needed until the following week."
      ],
      "a": 1,
      "why": "All three cartons were scanned at dispatch, yet two arrived and the driver found no additional carton on the vehicle. The available records do not establish its current location.",
      "dx": {
        "0": "Carton 2 appears explicitly on the dispatch record.",
        "2": "The driver confirmed that no additional carton remains on board.",
        "3": "The missing bottles are the priority stock for Friday’s display."
      }
    },
    {
      "id": "T6Q4",
      "skill": "cross-document",
      "q": "Why does Jordan request the 8 a.m. shuttle as a fallback?",
      "opts": [
        "It would normally arrive before the display must be ready.",
        "It would allow the lunch bags to arrive two days late.",
        "It would enable the warehouse to replace all 52 units.",
        "It is the same vehicle as L19."
      ],
      "a": 0,
      "why": "The shuttle normally reaches York by 9:15 on Friday, before the 10 a.m. display deadline, and the missing 500 ml bottles are the priority item.",
      "dx": {
        "1": "The lunch bags have already arrived.",
        "2": "Only the missing carton needs replacing; the other 36 units have arrived.",
        "3": "No connection between the shuttle and vehicle L19 is stated."
      }
    }
  ]
},
  {
    "id": "S5",
    "level": "single",
    "title": "A solar energy project",
    "kind": "Company newsletter",
    "docs": [
      {
        "label": "Company newsletter",
        "html": "<div class=\"notice-head\">MEREFIELD PRINTING — STAFF NEWSLETTER</div>\n<p>We are pleased to announce that solar panels will be installed on the roof of our production building in early May. The project is expected to reduce the amount of electricity we purchase from the national grid. Production will continue throughout the installation.</p>\n<p>The south car park will be used to store materials and equipment during the work. [1] Employees who normally park there will be issued temporary permits for the multi-storey car park on Mill Road. [2] They must display these permits on their dashboards whenever they park there. [3] The permits will expire on 31 May. [4]</p>\n<p>Following installation, a display in the staff canteen will show how much electricity the panels are generating. The figures will be updated daily. The company intends to use the savings to offset part of the cost of replacing ageing production machinery.</p>"
      }
    ],
    "questions": [
      {
        "id": "S5Q1",
        "skill": "reference",
        "q": "In paragraph 2, the word “They” refers to:",
        "opts": [
          "The materials and equipment",
          "The employees who normally use the south car park",
          "The people installing the solar panels",
          "The temporary permits"
        ],
        "a": 1,
        "why": "The preceding sentence introduces employees who normally park in the south car park. Those employees have to display the permits.",
        "dx": {
          "0": "Materials cannot display permits on dashboards.",
          "2": "The text does not assign this instruction to the installation team.",
          "3": "The permits are the objects displayed, not the people displaying them."
        }
      },
      {
        "id": "S5Q2",
        "skill": "vocab",
        "q": "The word “offset” in paragraph 3 is closest in meaning to:",
        "opts": [
          "forecast",
          "increase",
          "itemise",
          "counterbalance"
        ],
        "a": 3,
        "why": "Offset a cost means counterbalance or reduce its financial impact using a saving or benefit.",
        "dx": {
          "0": "Forecast means predict the cost before it occurs.",
          "1": "Increase means make a cost larger, rather than compensate for it.",
          "2": "Itemise means list costs individually."
        }
      },
      {
        "id": "S5Q3",
        "skill": "insertion",
        "q": "Where would this sentence best fit? “As a result, staff will not be able to leave their vehicles in the south car park until the work is finished.”",
        "opts": [
          "[1]",
          "[2]",
          "[3]",
          "[4]"
        ],
        "a": 0,
        "why": "At [1], As a result directly links the use of the car park for materials to its closure to staff; the next sentence gives the alternative arrangement.",
        "dx": {
          "1": "At [2], it interrupts the connection between the temporary permits and how to display them; the causal explanation belongs before the alternatives.",
          "2": "At [3], the car park usage and the resulting restriction have already been separated by detailed permit instructions.",
          "3": "At [4], the sentence appears after permit expiry rather than immediately after the cause of the closure."
        }
      },
      {
        "id": "S5Q4",
        "skill": "inference",
        "q": "What can be inferred about the company’s plans for the energy savings?",
        "opts": [
          "They will be passed on to customers as discounts.",
          "They will pay for free parking permanently.",
          "They will be reinvested in the company's production equipment.",
          "They will be used to replace the national electricity grid."
        ],
        "a": 2,
        "why": "The company intends to use the savings to offset part of the cost of replacing ageing production machinery, so the money will help fund equipment renewal.",
        "dx": {
          "0": "Customer discounts are not mentioned in the newsletter.",
          "1": "Temporary parking permits are part of the installation arrangements; permanent parking is not promised.",
          "3": "The grid is the source of electricity the company expects to purchase less of, not something it plans to replace."
        }
      }
    ]
  },
  {
    "id": "S6",
    "level": "single",
    "title": "A professional mentoring programme",
    "kind": "Association announcement",
    "docs": [
      {
        "label": "Members’ announcement",
        "html": "<div class=\"notice-head\">HOLMERE BUSINESS ASSOCIATION — MEMBER DEVELOPMENT</div>\n<p>Applications are now open for our six-month mentoring programme. It is designed for members in the first three years of their professional careers. Participants will be paired with experienced volunteers from a different organisation in the same sector.</p>\n<p>Applicants should submit a short statement describing a professional skill they would like to develop. [1] The selection committee will use these statements to match applicants with suitable mentors. [2] Once a match has been confirmed, both parties will receive an introductory email. [3] Using those contact details, participants should arrange their first meeting to take place within two weeks of receiving the email. [4]</p>\n<p>There is no participation fee. However, members whose work commitments prevent them from attending monthly meetings should defer their application until the next round in January. Mentors and participants will agree on the dates and format of subsequent meetings together.</p>"
      }
    ],
    "questions": [
      {
        "id": "S6Q1",
        "skill": "vocab",
        "q": "The word “defer” in paragraph 3 is closest in meaning to:",
        "opts": [
          "withdraw permanently",
          "approve",
          "distribute",
          "postpone"
        ],
        "a": 3,
        "why": "To defer an application means postpone it until a later opportunity, here the January round.",
        "dx": {
          "0": "The notice suggests applying later rather than abandoning the application altogether.",
          "1": "Approve means accept or authorise something.",
          "2": "Distribute means share or deliver something to several people."
        }
      },
      {
        "id": "S6Q2",
        "skill": "reference",
        "q": "In paragraph 2, what does “these statements” refer to?",
        "opts": [
          "Applicants’ descriptions of a skill they wish to develop",
          "Mentors’ reports on previous participants",
          "The confirmation emails sent to matched pairs",
          "The dates of subsequent meetings"
        ],
        "a": 0,
        "why": "The preceding sentence asks each applicant to submit a short statement describing a desired skill.",
        "dx": {
          "1": "Mentors' reports are not requested in the announcement.",
          "2": "Introductory emails are sent only after matching; they are not the application statements.",
          "3": "Meeting dates are agreed after participants have been matched."
        }
      },
      {
        "id": "S6Q3",
        "skill": "insertion",
        "q": "Where would this sentence best fit? “This email will contain the mentor’s contact details, allowing the participant to arrange their first meeting.”",
        "opts": [
          "[1]",
          "[2]",
          "[3]",
          "[4]"
        ],
        "a": 2,
        "why": "At [3], This email points to the introductory email in the preceding sentence, and the next sentence refers to those contact details, which are introduced by the inserted sentence.",
        "dx": {
          "0": "At [1], no introductory email has been mentioned.",
          "1": "At [2], the text has not yet introduced the introductory message.",
          "3": "At [4], those contact details would appear before the inserted sentence introduces them."
        }
      },
      {
        "id": "S6Q4",
        "skill": "detail",
        "q": "What is a requirement for participating in the programme?",
        "opts": [
          "Paying a registration fee",
          "Being able to attend monthly meetings",
          "Working for the same organisation as a mentor",
          "Having at least six years of professional experience"
        ],
        "a": 1,
        "why": "Members who cannot attend monthly meetings are advised to apply in a later round.",
        "dx": {
          "0": "There is explicitly no fee.",
          "2": "Mentors are from different organisations.",
          "3": "The programme is designed for members in the first three years of their careers."
        }
      }
    ]
  },
  {
    "id": "S7",
    "level": "single",
    "title": "A local product repair service",
    "kind": "Website announcement",
    "docs": [
      {
        "label": "Service update",
        "html": "<div class=\"notice-head\">ALDERVANE OUTDOOR EQUIPMENT — SERVICE UPDATE</div>\n<p>Customers can now bring damaged backpacks to our new repair counter at the Alder Square shop. Our technicians can replace zips, repair torn straps and mend damaged seams. Customers do not need to make an appointment.</p>\n<p>On arrival, a member of staff will inspect the backpack and prepare a written estimate. [1] These two charges will be shown separately on the copy of the estimate given to the customer. [2] Customers must provide written authorisation before the work can begin. [3] The completed repair will be checked against the approved estimate before collection. [4]</p>\n<p>Repairs normally take five working days from the date of authorisation. Occasionally, however, an unusual component may have to be ordered from the manufacturer. In such cases, the completion date may be provisional. We will notify customers by text message if there is any change to the expected collection date.</p>"
      }
    ],
    "questions": [
      {
        "id": "S7Q1",
        "skill": "detail",
        "q": "What must customers do before a technician can start a repair?",
        "opts": [
          "Book an appointment",
          "Contact the original manufacturer",
          "Provide their own replacement parts",
          "Give written approval"
        ],
        "a": 3,
        "why": "The notice explicitly states that written authorisation is required before work begins.",
        "dx": {
          "0": "An appointment is not required.",
          "1": "If necessary, a component will be ordered by the repair service.",
          "2": "The notice does not require customers to supply components."
        }
      },
      {
        "id": "S7Q2",
        "skill": "reference",
        "q": "In paragraph 3, “such cases” refers to situations in which:",
        "opts": [
          "A customer does not make an appointment",
          "An unusual component must be ordered",
          "A technician completes a repair early",
          "A written estimate has been approved"
        ],
        "a": 1,
        "why": "The phrase points back to the condition in the preceding sentence: a non-standard component has to be ordered.",
        "dx": {
          "0": "Appointments are discussed in paragraph 1, not in this sentence.",
          "2": "The notice does not describe early completion as an exception.",
          "3": "Authorisation starts the normal repair period; ordering an unusual part is the exception."
        }
      },
      {
        "id": "S7Q3",
        "skill": "vocab",
        "q": "The word “provisional” in paragraph 3 is closest in meaning to:",
        "opts": [
          "guaranteed",
          "overdue",
          "tentative",
          "incorrect"
        ],
        "a": 2,
        "why": "A provisional date is tentative: it has not yet been confirmed and may change.",
        "dx": {
          "0": "A guaranteed date is a firm commitment, the opposite of provisional.",
          "1": "Overdue refers to something already late.",
          "3": "A provisional date is not necessarily wrong; it is subject to confirmation."
        }
      },
      {
        "id": "S7Q4",
        "skill": "insertion",
        "q": "Where would this sentence best fit? “To help customers make an informed decision, the estimate will include both the labour charge and the cost of any replacement parts.”",
        "opts": [
          "[1]",
          "[2]",
          "[3]",
          "[4]"
        ],
        "a": 0,
        "why": "At [1], the sentence introduces labour and replacement-part charges, the two charges referred to immediately afterwards. The sequence then moves to authorisation and repair.",
        "dx": {
          "1": "At [2], the phrase These two charges would precede the introduction of the two charges.",
          "2": "At [3], the two charges would not yet have been identified when the customer receives the estimate.",
          "3": "At [4], the repair is already complete and the link to These two charges is missing."
        }
      }
    ]
  },
  {
    "id": "S8",
    "level": "single",
    "title": "A reusable packaging trial",
    "kind": "Trade press article",
    "docs": [
      {
        "label": "Trade news",
        "html": "<div class=\"notice-head\">REGIONAL RETAIL REVIEW</div>\n<h3>Local shops test a shared packaging scheme</h3>\n<p>Six independent grocers in the coastal town of Wetherby Bay are taking part in a twelve-week trial of reusable food containers. Instead of paying for a new container with each purchase, customers pay a refundable deposit the first time they obtain one. The participating shops have agreed to accept containers originally issued by any other shop in the scheme.</p>\n<p>[1] Returned containers are collected from the shops twice a week. [2] They are then transported to a central facility, where they are washed and inspected. [3] Only containers that pass the inspection are redistributed to the retailers. [4]</p>\n<p>The trial coordinator says that the main challenge so far has been keeping enough containers in circulation. If the number of unreturned containers falls during the final month, the organisers may extend the scheme to another four retailers. No decision has yet been made.</p>"
      }
    ],
    "questions": [
      {
        "id": "S8Q1",
        "skill": "reference",
        "q": "In paragraph 2, what does “They” refer to?",
        "opts": [
          "The shops",
          "The retailers",
          "The returned containers",
          "The customers"
        ],
        "a": 2,
        "why": "The preceding sentence introduces returned containers, which are collected and then transported.",
        "dx": {
          "0": "The shops are collection locations and are not transported.",
          "1": "The retailers receive cleaned containers; they are not taken to the cleaning facility.",
          "3": "Customers return containers but are not transported."
        }
      },
      {
        "id": "S8Q2",
        "skill": "inference",
        "q": "What can be inferred about expanding the scheme?",
        "opts": [
          "Four new shops have already joined.",
          "The scheme will expand regardless of customer behaviour.",
          "The trial is expected to end ahead of schedule.",
          "Expansion depends in part on how consistently customers return containers."
        ],
        "a": 3,
        "why": "The organisers may extend the scheme if fewer containers remain unreturned during the final month.",
        "dx": {
          "0": "The article explicitly states that no decision has been made.",
          "1": "The possible extension depends on the number of unreturned containers falling.",
          "2": "The trial is described as lasting twelve weeks; no early termination is mentioned."
        }
      },
      {
        "id": "S8Q3",
        "skill": "vocab",
        "q": "The word “refundable” in paragraph 1 is closest in meaning to:",
        "opts": [
          "repayable",
          "compulsory",
          "discounted",
          "non-transferable"
        ],
        "a": 0,
        "why": "A refundable deposit is money that can be paid back to the customer under the applicable conditions.",
        "dx": {
          "1": "Compulsory means mandatory but says nothing about whether money can be returned.",
          "2": "Discounted means reduced in price.",
          "3": "Non-transferable means unable to be transferred to someone else."
        }
      },
      {
        "id": "S8Q4",
        "skill": "insertion",
        "q": "Where would this sentence best fit? “At this stage, containers from different shops are loaded together into a single collection vehicle.”",
        "opts": [
          "[1]",
          "[2]",
          "[3]",
          "[4]"
        ],
        "a": 1,
        "why": "At [2], At this stage refers to the collection just described, before transport to the central facility.",
        "dx": {
          "0": "At [1], the collection stage has not yet been introduced in the paragraph.",
          "2": "At [3], the containers have already been transported and inspected, so loading them for collection is out of sequence.",
          "3": "At [4], redistribution to retailers has already been described; the sentence belongs before cleaning."
        }
      }
    ]
  }
];
global.HTPart7Bank={version:1,packs:P,skills:["detail","purpose","inference","vocab","reference","insertion","cross-document"]};
})(window);
