/* Original Part 6 practice — Eglantine Lecomte, with AI assistance. */
window.HTPart6Bank = {
  "version": 1,
  "skills": [
    "grammar",
    "vocabulary",
    "connector",
    "sentence"
  ],
  "packs": [
    {
      "id": "P6-01",
      "title": "A revised delivery schedule",
      "kind": "Email",
      "level": "core",
      "header": "From: Customer Services · To: Nolan Office Supplies · Subject: Order 4581",
      "body": "Dear Ms Patel,\n\nWe are writing to confirm that your replacement printer cartridges [1] dispatched yesterday. The courier has provided a tracking number, which is listed at the bottom of this message.\n\nThe original shipment contained the wrong items. [2], there will be no additional delivery charge for the replacements. Please keep the unopened cartridges from the first shipment until our courier collects them.\n\n[3] All you need to do is attach the label to the outside of the original box. The courier will collect it during the delivery visit.\n\nWe apologise for the [4] caused by this error and thank you for your patience.\n\nCustomer Services Team",
      "questions": [
        {
          "id": "P6-01-1",
          "skill": "grammar",
          "opts": [
            "were",
            "was",
            "are",
            "have"
          ],
          "a": 0,
          "why": "Past simple passive: plural cartridges + were dispatched; yesterday fixes the past.",
          "dx": {
            "1": "Singular subject required.",
            "2": "Present passive conflicts with yesterday.",
            "3": "Have dispatched would make the cartridges the agent; the passive needs been."
          }
        },
        {
          "id": "P6-01-2",
          "skill": "connector",
          "opts": [
            "Nevertheless",
            "Consequently",
            "Meanwhile",
            "Similarly"
          ],
          "a": 1,
          "why": "The free replacement delivery is a consequence of the supplier’s error.",
          "dx": {
            "0": "The two facts do not contrast.",
            "2": "This is a consequence, not a simultaneous action.",
            "3": "No parallel situation is being compared."
          }
        },
        {
          "id": "P6-01-3",
          "skill": "sentence",
          "opts": [
            "Your payment will be refunded within ten days.",
            "The replacement order contains six cartridges.",
            "A prepaid return label is attached to this email.",
            "Our warehouse will close for maintenance next Friday."
          ],
          "a": 2,
          "why": "The following sentence identifies “the label”; this sentence introduces it and explains the return process.",
          "dx": {
            "0": "No refund is discussed; the next sentence refers to a label.",
            "1": "This does not introduce the label.",
            "3": "Unrelated to preparing the return."
          }
        },
        {
          "id": "P6-01-4",
          "skill": "vocabulary",
          "opts": [
            "inventory",
            "incentive",
            "inspection",
            "inconvenience"
          ],
          "a": 3,
          "why": "The fixed collocation is apologise for the inconvenience caused.",
          "dx": {
            "0": "Inventory refers to stock, not disruption.",
            "1": "An incentive motivates someone.",
            "2": "An inspection is a check, not the disruption suffered."
          }
        }
      ]
    },
    {
      "id": "P6-02",
      "title": "New staff orientation",
      "kind": "Workplace notice",
      "level": "core",
      "header": "People & Culture · New employees",
      "body": "All new employees must attend the induction session on their first Monday. It begins at 9 a.m. in Room 204. Please arrive ten minutes early so that badges can be [1] before the presentations start.\n\nThe morning session covers health and safety, the staff handbook and IT security. [2] The afternoon activities, by contrast, are organised by individual departments.\n\nSome staff may need assistance accessing the training portal. [3], a member of the IT team will remain in Room 204 during the lunch break.\n\nPlease bring photo identification. Without it, you will not be [4] to receive a permanent access badge.",
      "questions": [
        {
          "id": "P6-02-1",
          "skill": "grammar",
          "opts": [
            "issued",
            "issuing",
            "issue",
            "issues"
          ],
          "a": 0,
          "why": "Can be issued is a modal passive: the badges are given to employees.",
          "dx": {
            "1": "Cannot follow can be with this passive meaning.",
            "2": "The passive needs a past participle.",
            "3": "Third-person present cannot follow can be."
          }
        },
        {
          "id": "P6-02-2",
          "skill": "sentence",
          "opts": [
            "The cafeteria serves lunch until 2 p.m.",
            "All departments attend the same morning session.",
            "A lift is located near the entrance.",
            "Parking spaces cannot be reserved."
          ],
          "a": 1,
          "why": "Contrasts directly with department-specific afternoon activities.",
          "dx": {
            "0": "Lunch is not the contrast that follows.",
            "2": "Location is unrelated to the two session formats.",
            "3": "Parking is unrelated."
          }
        },
        {
          "id": "P6-02-3",
          "skill": "connector",
          "opts": [
            "On the contrary",
            "In the meantime",
            "For this reason",
            "By comparison"
          ],
          "a": 2,
          "why": "IT remains available because some employees may need access assistance.",
          "dx": {
            "0": "There is no contradiction.",
            "1": "No waiting period is specified.",
            "3": "No comparison is being made."
          }
        },
        {
          "id": "P6-02-4",
          "skill": "vocabulary",
          "opts": [
            "eager",
            "reliable",
            "available",
            "eligible"
          ],
          "a": 3,
          "why": "Eligible to receive means meeting the conditions for receiving the badge.",
          "dx": {
            "0": "Describes willingness, not permission.",
            "1": "Describes trustworthiness.",
            "2": "Available to receive does not express the identification requirement."
          }
        }
      ]
    },
    {
      "id": "P6-03",
      "title": "Booking a meeting room",
      "kind": "Intranet instructions",
      "level": "core",
      "header": "Facilities · Meeting room reservations",
      "body": "To reserve a meeting room, sign in to the facilities portal and select the required date. Rooms are listed by capacity, and their equipment is [1] on each booking page.\n\nPlease choose a room large enough for your group. Some rooms seat only six people, [2] others can accommodate up to twenty.\n\nIf you no longer need a reservation, cancel it through the portal. [3] This allows colleagues to use the space instead.\n\nBookings must be made at least one working day in advance. Requests submitted after the deadline are subject to [4].",
      "questions": [
        {
          "id": "P6-03-1",
          "skill": "grammar",
          "opts": [
            "listed",
            "listing",
            "list",
            "lists"
          ],
          "a": 0,
          "why": "Equipment is listed on the page: present simple passive.",
          "dx": {
            "1": "Equipment does not perform the listing.",
            "2": "The construction is is + past participle.",
            "3": "Third-person verb does not follow is."
          }
        },
        {
          "id": "P6-03-2",
          "skill": "connector",
          "opts": [
            "because",
            "whereas",
            "unless",
            "so that"
          ],
          "a": 1,
          "why": "Whereas contrasts two groups of rooms with different capacities.",
          "dx": {
            "0": "The larger capacity is not the cause of the smaller capacity.",
            "2": "No exception or condition is given.",
            "3": "No purpose relationship is expressed."
          }
        },
        {
          "id": "P6-03-3",
          "skill": "sentence",
          "opts": [
            "The portal displays the building’s opening hours.",
            "Some rooms have a projector.",
            "Release the reservation as soon as your plans change.",
            "Your password must contain eight characters."
          ],
          "a": 2,
          "why": "Explains the action that allows colleagues to use the room.",
          "dx": {
            "0": "Does not release the reserved space.",
            "1": "Equipment does not explain availability to others.",
            "3": "Unrelated to freeing a booking."
          }
        },
        {
          "id": "P6-03-4",
          "skill": "vocabulary",
          "opts": [
            "attendance",
            "accuracy",
            "publicity",
            "availability"
          ],
          "a": 3,
          "why": "Subject to availability means the request can only be accepted if space remains.",
          "dx": {
            "0": "Attendance concerns people being present.",
            "1": "Accuracy concerns correctness, not free rooms.",
            "2": "Publicity is public attention, not room availability."
          }
        }
      ]
    },
    {
      "id": "P6-04",
      "title": "Customer feedback survey",
      "kind": "Email",
      "level": "core",
      "header": "From: Shoreline Hotels · Subject: Tell us about your stay",
      "body": "Thank you for staying with us last week. We would like to know how well our service met your expectations. Your comments will help us [1] areas that need improvement.\n\nThe questionnaire takes approximately four minutes to complete. [2] It asks about your room, the check-in process and breakfast service.\n\nAll responses are anonymous. [3], please do not include your name or booking reference in the comments box.\n\nThe survey closes on Friday. Once we [4] all the responses, we will share the main findings with our hotel managers.",
      "questions": [
        {
          "id": "P6-04-1",
          "skill": "vocabulary",
          "opts": [
            "identify",
            "delay",
            "hire",
            "refund"
          ],
          "a": 0,
          "why": "Identify areas means recognise which areas need improvement.",
          "dx": {
            "1": "You can delay an action, not recognise areas.",
            "2": "Hire applies to people or paid use of equipment.",
            "3": "Refund means return money."
          }
        },
        {
          "id": "P6-04-2",
          "skill": "sentence",
          "opts": [
            "Our restaurant will be closed on Sunday.",
            "It contains eight short questions.",
            "Reservations must be paid in advance.",
            "Your room key has already been deactivated."
          ],
          "a": 1,
          "why": "The next sentence describes what those questions cover.",
          "dx": {
            "0": "Unrelated to the questionnaire content.",
            "2": "Payment policy does not develop the survey description.",
            "3": "A past stay detail unrelated to the survey."
          }
        },
        {
          "id": "P6-04-3",
          "skill": "connector",
          "opts": [
            "Instead",
            "Likewise",
            "Therefore",
            "Nevertheless"
          ],
          "a": 2,
          "why": "Not including identifying details follows from the anonymity policy.",
          "dx": {
            "0": "No prior instruction is being replaced.",
            "1": "No similar instruction is being compared.",
            "3": "The instruction supports rather than contrasts with anonymity."
          }
        },
        {
          "id": "P6-04-4",
          "skill": "grammar",
          "opts": [
            "will have received",
            "had received",
            "receiving",
            "have received"
          ],
          "a": 3,
          "why": "Once + present perfect establishes completion before a future action.",
          "dx": {
            "0": "Future will is not normally used in this future time clause.",
            "1": "Past perfect is inconsistent with the future plan.",
            "2": "The clause needs a finite verb."
          }
        }
      ]
    },
    {
      "id": "P6-05",
      "title": "A temporary office move",
      "kind": "Memo",
      "level": "standard",
      "header": "Operations · Temporary arrangements, 8–19 June",
      "body": "Work on the third-floor ventilation system will begin on Monday. During the repairs, the accounting team will [1] to the second floor. Desks and network connections have already been prepared there.\n\nThe usual reception entrance will remain open. [2], employees should use the west staircase to reach the temporary offices, because the east staircase leads directly through the work area.\n\n[3] If you have not received one by Friday, contact Facilities before leaving for the weekend.\n\nPlease ensure that confidential files are locked away before the move. The contractors are not [4] to handle staff documents.",
      "questions": [
        {
          "id": "P6-05-1",
          "skill": "vocabulary",
          "opts": [
            "relocate",
            "renovate",
            "recruit",
            "reimburse"
          ],
          "a": 0,
          "why": "Relocate to a floor means move temporarily to that location.",
          "dx": {
            "1": "Renovate means repair or improve premises and takes an object here.",
            "2": "Recruit means hire people.",
            "3": "Reimburse means repay expenses."
          }
        },
        {
          "id": "P6-05-2",
          "skill": "connector",
          "opts": [
            "As a result",
            "However",
            "For instance",
            "In addition to"
          ],
          "a": 1,
          "why": "The entrance remains open, but access to the temporary offices requires a different route.",
          "dx": {
            "0": "The entrance being open does not cause the staircase restriction.",
            "2": "The staircase instruction is not an example of the entrance being open.",
            "3": "This prepositional phrase cannot introduce the sentence on its own."
          }
        },
        {
          "id": "P6-05-3",
          "skill": "sentence",
          "opts": [
            "The ventilation units are twelve years old.",
            "The east staircase has recently been painted.",
            "Each employee will receive a temporary desk assignment by email.",
            "The annual accounts are due next month."
          ],
          "a": 2,
          "why": "Introduces the item referred to as “one” and the Friday deadline.",
          "dx": {
            "0": "No individual item will be received.",
            "1": "Does not introduce an item employees receive.",
            "3": "Unrelated and plural, unlike “one”."
          }
        },
        {
          "id": "P6-05-4",
          "skill": "grammar",
          "opts": [
            "authorising",
            "authorise",
            "authorisation",
            "authorised"
          ],
          "a": 3,
          "why": "Are not authorised to is a passive permission construction.",
          "dx": {
            "0": "Would make contractors the people giving permission.",
            "1": "Base form cannot follow are.",
            "2": "Noun cannot occupy the participial slot."
          }
        }
      ]
    },
    {
      "id": "P6-06",
      "title": "An invitation to a trade fair",
      "kind": "Email invitation",
      "level": "standard",
      "header": "From: Greenline Packaging · Subject: Meet our team in Rotterdam",
      "body": "We are pleased to invite you to our stand at this year’s European Packaging Forum. On display will be our latest range of recyclable containers, [1] have been developed in partnership with two food manufacturers.\n\nOur engineers will be available throughout the event to discuss product specifications. [2] These live demonstrations will take place at 11 a.m. and 3 p.m. each day.\n\nVisitor registration is free. [3], the organisers require everyone to register online before entering the exhibition hall.\n\nIf you are interested in a private consultation, please contact us to [4] an appointment. We look forward to seeing you there.",
      "questions": [
        {
          "id": "P6-06-1",
          "skill": "grammar",
          "opts": [
            "which",
            "that",
            "who",
            "whom"
          ],
          "a": 0,
          "why": "Non-restrictive relative clause referring to the plural containers, introduced by a comma.",
          "dx": {
            "1": "That is not used in a non-restrictive clause after a comma.",
            "2": "Refers to people, not containers.",
            "3": "Object pronoun for people, but a subject is required."
          }
        },
        {
          "id": "P6-06-2",
          "skill": "sentence",
          "opts": [
            "Our headquarters are in Utrecht.",
            "We will also demonstrate how the new sealing system works.",
            "The brochure can be downloaded from our website.",
            "Our sales team works from Monday to Friday."
          ],
          "a": 1,
          "why": "Introduces the live demonstrations referred to immediately afterwards.",
          "dx": {
            "0": "Does not introduce demonstrations.",
            "2": "A download is not a live demonstration.",
            "3": "Does not explain what will be demonstrated."
          }
        },
        {
          "id": "P6-06-3",
          "skill": "connector",
          "opts": [
            "Therefore",
            "In particular",
            "Nonetheless",
            "Likewise"
          ],
          "a": 2,
          "why": "Although registration is free, the online registration requirement still applies.",
          "dx": {
            "0": "Free registration does not logically cause the online requirement.",
            "1": "This is a qualification, not an example of being free.",
            "3": "No parallel event or requirement is stated."
          }
        },
        {
          "id": "P6-06-4",
          "skill": "vocabulary",
          "opts": [
            "perform",
            "hold",
            "enrol",
            "schedule"
          ],
          "a": 3,
          "why": "Schedule an appointment is the standard business collocation.",
          "dx": {
            "0": "Perform refers to carrying out tasks or procedures.",
            "1": "Hold an appointment is not the natural expression for arranging it.",
            "2": "Enrol means register a person or oneself for a course."
          }
        }
      ]
    },
    {
      "id": "P6-07",
      "title": "Late invoice payment",
      "kind": "Business letter",
      "level": "standard",
      "header": "Accounts Receivable · Invoice 7629",
      "body": "Dear Mr Alvarez,\n\nOur records indicate that invoice 7629, which was due on 15 May, remains unpaid. We would appreciate your [1] to this matter.\n\nIf payment has already been made, please send us a copy of the transfer confirmation. [2] We can then match the payment to the correct account.\n\nThe outstanding amount is €1,240. [3], if a discrepancy has prevented you from paying the invoice, please contact us so that we can investigate.\n\nWe kindly request that the balance be [4] within five working days.\n\nYours sincerely,\nAccounts Receivable",
      "questions": [
        {
          "id": "P6-07-1",
          "skill": "vocabulary",
          "opts": [
            "attention",
            "attendance",
            "attachment",
            "admission"
          ],
          "a": 0,
          "why": "Attention to this matter is the conventional request to address an issue.",
          "dx": {
            "1": "Attendance refers to presence at an event.",
            "2": "An attachment is an enclosure or a connection.",
            "3": "Admission refers to entry or acknowledgment."
          }
        },
        {
          "id": "P6-07-2",
          "skill": "sentence",
          "opts": [
            "The office was refurbished in April.",
            "Include the invoice number in the subject line of your email.",
            "Our catalogue contains over 300 products.",
            "The original delivery was made on Tuesday."
          ],
          "a": 1,
          "why": "Links the confirmation to the invoice so it can be matched.",
          "dx": {
            "0": "No relevance to matching the payment.",
            "2": "Unrelated to invoice identification.",
            "3": "Does not identify the bank transfer in correspondence."
          }
        },
        {
          "id": "P6-07-3",
          "skill": "connector",
          "opts": [
            "Similarly",
            "As a result",
            "Alternatively",
            "Above all"
          ],
          "a": 2,
          "why": "Introduces the other course of action if payment is not possible due to a discrepancy.",
          "dx": {
            "0": "The alternative action is not a comparable payment.",
            "1": "The amount does not cause a discrepancy.",
            "3": "This is an alternative scenario, not the main priority."
          }
        },
        {
          "id": "P6-07-4",
          "skill": "grammar",
          "opts": [
            "settling",
            "settlement",
            "settles",
            "settled"
          ],
          "a": 3,
          "why": "Request that the balance be settled uses a mandative subjunctive passive.",
          "dx": {
            "0": "Would not form the passive.",
            "1": "Noun cannot follow be in this construction.",
            "2": "Finite verb cannot follow be."
          }
        }
      ]
    },
    {
      "id": "P6-08",
      "title": "A change to the training programme",
      "kind": "Intranet announcement",
      "level": "standard",
      "header": "Learning & Development · Data skills workshop",
      "body": "The Excel workshop originally scheduled for 12 September has been moved to 19 September due to the trainer’s unexpected absence. All existing bookings will be [1], so participants do not need to register again.\n\nThe location and starting time remain unchanged. [2] Please inform us by Monday if you wish to give up your place.\n\nThe revised date has opened up four additional spaces. [3], employees on the waiting list will be contacted first before places are advertised more widely.\n\nAn updated calendar invitation will [4] to all confirmed participants this afternoon.",
      "questions": [
        {
          "id": "P6-08-1",
          "skill": "vocabulary",
          "opts": [
            "honoured",
            "revoked",
            "rejected",
            "deleted"
          ],
          "a": 0,
          "why": "Honour a booking means continue to recognise it as valid.",
          "dx": {
            "1": "Revoking a booking removes its validity.",
            "2": "Rejecting a booking would require a new registration.",
            "3": "Deleting a booking would remove the record."
          }
        },
        {
          "id": "P6-08-2",
          "skill": "sentence",
          "opts": [
            "The workshop was first offered in 2024.",
            "Anyone unable to attend on the new date may cancel without penalty.",
            "The catering company has changed its menu.",
            "The trainer specialises in spreadsheet reporting."
          ],
          "a": 1,
          "why": "The following sentence describes how to give up a place.",
          "dx": {
            "0": "Does not introduce cancellation.",
            "2": "Unrelated to attendance.",
            "3": "Does not explain giving up a place."
          }
        },
        {
          "id": "P6-08-3",
          "skill": "connector",
          "opts": [
            "On the other hand",
            "Despite",
            "Accordingly",
            "Previously"
          ],
          "a": 2,
          "why": "Additional places lead to contacting the waiting list before wider advertising.",
          "dx": {
            "0": "No opposing situation is introduced.",
            "1": "Requires a noun phrase or gerund, not a standalone sentence connector.",
            "3": "Describes an earlier time, not the planned next action."
          }
        },
        {
          "id": "P6-08-4",
          "skill": "grammar",
          "opts": [
            "send",
            "have sent",
            "be sending",
            "be sent"
          ],
          "a": 3,
          "why": "The subject is an invitation; the future passive is will be sent.",
          "dx": {
            "0": "The invitation cannot send itself.",
            "1": "Would still make the invitation the sender.",
            "2": "Active progressive also makes the invitation the agent."
          }
        }
      ]
    },
    {
      "id": "P6-09",
      "title": "Pilot programme evaluation",
      "kind": "Report extract",
      "level": "stretch",
      "header": "Operations review · Q3 pilot",
      "body": "During the three-month pilot, order fulfilment times fell by 18 percent. This improvement was largely [1] to the new inventory scanning procedure, which reduced manual data entry.\n\nThe error rate, however, did not fall at the same pace. [2] This is why the next phase will include additional training in the correct use of product codes.\n\nThe pilot was limited to two warehouses, both of which handle relatively small orders. [3], the findings should not be assumed to apply to every distribution centre.\n\nWe recommend that the procedure [4] at one larger facility before a national rollout is considered.",
      "questions": [
        {
          "id": "P6-09-1",
          "skill": "vocabulary",
          "opts": [
            "attributable",
            "accustomed",
            "eligible",
            "comparable"
          ],
          "a": 0,
          "why": "Attributable to means caused by or explained by something.",
          "dx": {
            "1": "Accustomed to means used to something, not causation.",
            "2": "Eligible for/to means qualified, not caused by.",
            "3": "Comparable to means similar, not caused by."
          }
        },
        {
          "id": "P6-09-2",
          "skill": "sentence",
          "opts": [
            "The new scanner weighs less than two kilograms.",
            "Most remaining mistakes involved staff selecting the wrong product code.",
            "One warehouse employs forty people.",
            "The pilot began in July."
          ],
          "a": 1,
          "why": "Explains the recommendation for training on product codes.",
          "dx": {
            "0": "Scanner weight does not explain the training needed.",
            "2": "Staff count does not explain errors.",
            "3": "Timing does not explain mistakes."
          }
        },
        {
          "id": "P6-09-3",
          "skill": "connector",
          "opts": [
            "In contrast",
            "Similarly",
            "Consequently",
            "In other words"
          ],
          "a": 2,
          "why": "Limited sampling means generalisation is unsafe.",
          "dx": {
            "0": "The recommendation follows from the limitation rather than contradicting it.",
            "1": "No parallel claim follows.",
            "3": "The conclusion is an implication, not a restatement of the sample size."
          }
        },
        {
          "id": "P6-09-4",
          "skill": "grammar",
          "opts": [
            "is testing",
            "test",
            "has tested",
            "be tested"
          ],
          "a": 3,
          "why": "Mandative subjunctive after recommend that, with passive be tested.",
          "dx": {
            "0": "The procedure is not the agent doing the testing.",
            "1": "Would make the procedure the agent.",
            "2": "Active perfect is inconsistent with the proposed future test."
          }
        }
      ]
    },
    {
      "id": "P6-10",
      "title": "Tender for cleaning services",
      "kind": "Procurement notice",
      "level": "stretch",
      "header": "Invitation to tender · Westbrook Business Park",
      "body": "Westbrook Business Park invites qualified suppliers to submit proposals for a two-year cleaning contract. To be considered, applicants must demonstrate prior experience of maintaining commercial premises of a [1] size.\n\nProposals must provide a detailed breakdown of labour and equipment costs. [2] Any proposals that omit any of these required items will not be shortlisted.\n\nThe evaluation committee will consider both the cost and quality of each service plan. [3], the lowest-priced proposal will not necessarily be selected.\n\nApplications must reach our procurement office no later than 5 p.m. on 30 October. Proposals [4] after that time will be excluded from the competition.",
      "questions": [
        {
          "id": "P6-10-1",
          "skill": "vocabulary",
          "opts": [
            "comparable",
            "compulsory",
            "consecutive",
            "complimentary"
          ],
          "a": 0,
          "why": "Comparable size means approximately similar in scale.",
          "dx": {
            "1": "Compulsory means mandatory, not similar.",
            "2": "Consecutive means following in sequence.",
            "3": "Complimentary means free of charge or praising."
          }
        },
        {
          "id": "P6-10-2",
          "skill": "sentence",
          "opts": [
            "The business park was built in 2006.",
            "A copy of your current public liability insurance certificate must also be attached.",
            "The existing contract expires next year.",
            "The cafeteria is open to visitors."
          ],
          "a": 1,
          "why": "Provides another obligatory document; “these required items” includes the cost breakdown and certificate.",
          "dx": {
            "0": "Does not add a proposal requirement.",
            "2": "Does not provide required proposal information.",
            "3": "Unrelated to supplier shortlisting."
          }
        },
        {
          "id": "P6-10-3",
          "skill": "connector",
          "opts": [
            "Nevertheless",
            "Earlier",
            "Thus",
            "In the meantime"
          ],
          "a": 2,
          "why": "The decision is based on cost and quality, so the cheapest offer is not automatically best.",
          "dx": {
            "0": "The selection rule is supported by the evaluation criteria, not opposed to them.",
            "1": "No past event is described.",
            "3": "No waiting period links the sentences."
          }
        },
        {
          "id": "P6-10-4",
          "skill": "grammar",
          "opts": [
            "receiving",
            "receive",
            "to receive",
            "received"
          ],
          "a": 3,
          "why": "Reduced passive relative clause: proposals that are received after that time.",
          "dx": {
            "0": "Would make the proposals receive something.",
            "1": "Produces two finite verbs without a conjunction.",
            "2": "Implies that the proposals will receive something."
          }
        }
      ]
    },
    {
      "id": "P6-11",
      "title": "An interrupted software rollout",
      "kind": "Internal email",
      "level": "stretch",
      "header": "From: IT Services · Subject: Changes to software deployment",
      "body": "The new expense management platform was due to go live on Wednesday. During final testing, the team discovered an issue that [1] some users from uploading receipts. The release has therefore been postponed.\n\nThe developers have identified the source of the problem and are working on a fix. [2] Staff should continue to submit claims through the existing system until further notice.\n\nThe training materials are already available on the intranet. [3], employees need not repeat the introductory course if they have completed it previously.\n\nA revised launch date will be announced once the fix has been [4].",
      "questions": [
        {
          "id": "P6-11-1",
          "skill": "grammar",
          "opts": [
            "prevented",
            "had been prevented",
            "preventing",
            "prevent"
          ],
          "a": 0,
          "why": "Past simple fits discovered and the pattern prevent someone from doing something.",
          "dx": {
            "1": "A passive verb cannot take some users as its direct object here.",
            "2": "No finite verb in the relative clause.",
            "3": "Base form cannot agree with singular issue."
          }
        },
        {
          "id": "P6-11-2",
          "skill": "sentence",
          "opts": [
            "The platform has a blue navigation bar.",
            "Until the repair is verified, the new platform will remain unavailable.",
            "Several suppliers attended last month’s conference.",
            "Expense limits are unchanged for business trips."
          ],
          "a": 1,
          "why": "Provides the reason staff should use the existing system.",
          "dx": {
            "0": "Design does not explain the temporary procedure.",
            "2": "Unrelated to software deployment.",
            "3": "Does not explain why the current system must be used."
          }
        },
        {
          "id": "P6-11-3",
          "skill": "connector",
          "opts": [
            "By contrast",
            "In retrospect",
            "Accordingly",
            "Otherwise"
          ],
          "a": 2,
          "why": "Available unchanged materials mean trained staff do not need to repeat the introduction.",
          "dx": {
            "0": "The second statement does not oppose availability.",
            "1": "No reflection on an earlier decision is expressed.",
            "3": "No conditional alternative has been stated."
          }
        },
        {
          "id": "P6-11-4",
          "skill": "vocabulary",
          "opts": [
            "advertised",
            "recruited",
            "invoiced",
            "verified"
          ],
          "a": 3,
          "why": "A fix is verified when testing confirms it works.",
          "dx": {
            "0": "Advertising publicises an item; does not establish reliability.",
            "1": "Recruiting concerns people.",
            "2": "Invoicing concerns payment."
          }
        }
      ]
    },
    {
      "id": "P6-12",
      "title": "Changes to expense claims",
      "kind": "Policy update",
      "level": "stretch",
      "header": "Finance · Effective 1 November",
      "body": "From 1 November, employees travelling on company business must submit receipts for all meals costing more than €25. Claims will not be processed unless the relevant documentation is [1].\n\nThe previous policy allowed staff to submit a daily allowance without individual receipts. [2] The new requirement applies only to trips that begin on or after 1 November.\n\n[3], employees should continue to use the existing claim form; there is no need to download a new version.\n\nManagers are responsible for ensuring that claims are reviewed [4] with the updated policy before approval.",
      "questions": [
        {
          "id": "P6-12-1",
          "skill": "vocabulary",
          "opts": [
            "provided",
            "postponed",
            "promoted",
            "prohibited"
          ],
          "a": 0,
          "why": "Documentation must be supplied to support the claim.",
          "dx": {
            "1": "A deadline or event may be postponed, not supporting documentation.",
            "2": "Promotion means advancement or publicity.",
            "3": "This would mean the required documents are forbidden."
          }
        },
        {
          "id": "P6-12-2",
          "skill": "sentence",
          "opts": [
            "The office café serves breakfast from 7 a.m.",
            "However, this arrangement will still apply to trips that began before the change.",
            "Business trips may require a passport.",
            "The finance team has recently moved offices."
          ],
          "a": 1,
          "why": "“This arrangement” refers to the previous allowance policy; the next sentence sets the new effective date.",
          "dx": {
            "0": "Unrelated to the policy transition.",
            "2": "Does not establish the old/new policy boundary.",
            "3": "Unrelated to which claims are covered."
          }
        },
        {
          "id": "P6-12-3",
          "skill": "connector",
          "opts": [
            "As a consequence of",
            "For example",
            "For the time being",
            "On the contrary"
          ],
          "a": 2,
          "why": "Indicates the form remains in use during this policy change.",
          "dx": {
            "0": "Requires a complement and cannot stand alone here.",
            "1": "Using the form is not an example of a trip start date.",
            "3": "Does not contradict the preceding policy date."
          }
        },
        {
          "id": "P6-12-4",
          "skill": "grammar",
          "opts": [
            "according",
            "accordingly",
            "in accordant",
            "in accordance"
          ],
          "a": 3,
          "why": "The fixed prepositional expression is in accordance with the policy.",
          "dx": {
            "0": "According with is incorrect in this construction; according to is possible elsewhere.",
            "1": "Accordingly does not take with in this structure.",
            "2": "Accordant is an adjective and does not form the expression."
          }
        }
      ]
    }
  ]
};
