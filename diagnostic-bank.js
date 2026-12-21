/* Homemade TOEIC Trainer — diagnostic bank v4 / release 32
   Three equivalent 24-question variants. Listening scripts are paired with
   fixed MP3 files so every learner hears the same recording. */
(function(global){"use strict";
  global.HTDiagnosticBank={
  "version": 4,
  "sets": {
    "A": [
      {
        "id": "p1-01",
        "part": 1,
        "section": "Listening",
        "kind": "photo",
        "image": "images/case001_reception_desk.png",
        "prompt": "Choose the statement that best describes the image.",
        "options": [
          "A reception desk is positioned near the entrance.",
          "The chairs are being stacked on top of each other.",
          "A delivery truck is being unloaded.",
          "Several people are eating at an outdoor table."
        ],
        "correct": 0,
        "why": "The statement describes the reception area shown in the image.",
        "audio_lang": "en-US",
        "fixedOrder": true,
        "audio": "audio/diag-a-p1-01.mp3"
      },
      {
        "id": "p1-02",
        "part": 1,
        "section": "Listening",
        "kind": "photo",
        "image": "images/case001_open_office.png",
        "prompt": "Choose the statement that best describes the image.",
        "options": [
          "A conference room is being painted.",
          "Several workstations are arranged in an office.",
          "A customer is paying at a cash register.",
          "Some luggage has been placed on a platform."
        ],
        "correct": 1,
        "why": "The image shows an office workspace with several workstations.",
        "audio_lang": "en-GB",
        "fixedOrder": true,
        "audio": "audio/diag-a-p1-02.mp3"
      },
      {
        "id": "p2-01",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Where should I leave the signed contract?",
        "options": [
          "On Ms Chen's desk.",
          "Yes, I signed it yesterday.",
          "The contract is quite detailed."
        ],
        "correct": 0,
        "why": "A 'where' question requires a place/location response.",
        "audio_lang": "en-GB",
        "fixedOrder": true,
        "audio": "audio/diag-a-p2-01.mp3"
      },
      {
        "id": "p2-02",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Has the maintenance team fixed the lift yet?",
        "options": [
          "On the third floor.",
          "Not yet, but they're working on it.",
          "Yes, the team is quite large."
        ],
        "correct": 1,
        "why": "The question asks whether the work has been completed yet.",
        "audio_lang": "en-AU",
        "fixedOrder": true,
        "audio": "audio/diag-a-p2-02.mp3"
      },
      {
        "id": "p2-03",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Why was the meeting moved to Thursday?",
        "options": [
          "In the main conference room.",
          "At about half past two.",
          "Because two managers are travelling on Wednesday."
        ],
        "correct": 2,
        "why": "A 'why' question requires a reason.",
        "audio_lang": "en-CA",
        "fixedOrder": true,
        "audio": "audio/diag-a-p2-03.mp3"
      },
      {
        "id": "p2-04",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Who will give the presentation to the clients?",
        "options": [
          "Maria said she would.",
          "It's in the presentation folder.",
          "The clients arrived yesterday."
        ],
        "correct": 0,
        "why": "A 'who' question requires a person.",
        "audio_lang": "en-US",
        "fixedOrder": true,
        "audio": "audio/diag-a-p2-04.mp3"
      },
      {
        "id": "p3-01",
        "part": 3,
        "section": "Listening",
        "kind": "conversation",
        "block": "conv1",
        "prompt": "What problem are the speakers discussing?",
        "options": [
          "The training room has been double-booked.",
          "The new monitors will arrive later than expected.",
          "The participants have cancelled the training.",
          "The supplier sent the wrong invoice."
        ],
        "correct": 1,
        "why": "The supplier says the monitors will not arrive until Friday although they were expected sooner."
      },
      {
        "id": "p3-02",
        "part": 3,
        "section": "Listening",
        "kind": "conversation",
        "block": "conv1",
        "prompt": "Why does the man suggest moving the training session?",
        "options": [
          "He needs more time to prepare the slides.",
          "The trainer is unavailable on Thursday.",
          "The required screens will not be available on Thursday.",
          "The training room closes early."
        ],
        "correct": 2,
        "why": "They need twelve screens for the training, but the monitors will not arrive until Friday."
      },
      {
        "id": "p3-03",
        "part": 3,
        "section": "Listening",
        "kind": "conversation",
        "block": "conv1",
        "prompt": "What does the woman ask the man to do?",
        "options": [
          "Contact the supplier again.",
          "Book a different training room.",
          "Order twelve replacement screens.",
          "Email the participants before lunch."
        ],
        "correct": 3,
        "why": "She explicitly asks him to email the participants before lunch."
      },
      {
        "id": "p4-01",
        "part": 4,
        "section": "Listening",
        "kind": "talk",
        "block": "talk1",
        "prompt": "Why has the flight schedule changed?",
        "options": [
          "The aircraft needs maintenance.",
          "The crew arrived late.",
          "There is heavy fog.",
          "The airport is closing early."
        ],
        "correct": 2,
        "why": "The announcement says the change is because of heavy fog."
      },
      {
        "id": "p4-02",
        "part": 4,
        "section": "Listening",
        "kind": "talk",
        "block": "talk1",
        "prompt": "Where will passengers board the flight?",
        "options": [
          "Gate 9",
          "Gate 14",
          "Gate 18",
          "Gate 40"
        ],
        "correct": 1,
        "why": "Boarding has been moved from Gate 9 to Gate 14."
      },
      {
        "id": "p4-03",
        "part": 4,
        "section": "Listening",
        "kind": "talk",
        "block": "talk1",
        "prompt": "What time is the flight now expected to depart?",
        "options": [
          "6:10 p.m.",
          "6:20 p.m.",
          "6:30 p.m.",
          "6:40 p.m."
        ],
        "correct": 3,
        "why": "The announcement gives the new expected departure time as 6:40 p.m."
      },
      {
        "id": "p5-01",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "We ____ the revised invoice yesterday afternoon.",
        "options": [
          "receive",
          "received",
          "receiving",
          "reception"
        ],
        "correct": 1,
        "why": "'Yesterday afternoon' requires the Past Simple: received."
      },
      {
        "id": "p5-02",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "Applicants must submit the completed form ____ Friday at 5 p.m.",
        "options": [
          "by",
          "during",
          "since",
          "among"
        ],
        "correct": 0,
        "why": "'By Friday at 5 p.m.' expresses a deadline."
      },
      {
        "id": "p5-03",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "The new booking system is considerably more ____ than the previous one.",
        "options": [
          "efficiency",
          "efficient",
          "efficiently",
          "efficiencies"
        ],
        "correct": 1,
        "why": "An adjective is required after 'more': efficient."
      },
      {
        "id": "p5-04",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "If the client ____ the proposal today, the project will begin next week.",
        "options": [
          "approve",
          "approved",
          "approves",
          "will approve"
        ],
        "correct": 2,
        "why": "In the first conditional, use Present Simple in the if-clause: approves."
      },
      {
        "id": "p6-01",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "email1",
        "prompt": "Blank 1",
        "options": [
          "leave",
          "left",
          "leaving",
          "leaves"
        ],
        "correct": 0,
        "why": "After 'are asked to', use the base verb: leave."
      },
      {
        "id": "p6-02",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "email1",
        "prompt": "Blank 2",
        "options": [
          "unless",
          "because",
          "although",
          "therefore"
        ],
        "correct": 1,
        "why": "'Because' introduces the reason employees must use the stairs."
      },
      {
        "id": "p6-03",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "email1",
        "prompt": "Blank 3",
        "options": [
          "report",
          "reported",
          "reports",
          "reporting"
        ],
        "correct": 0,
        "why": "'Should check ... and report ...' requires parallel base forms."
      },
      {
        "id": "p6-04",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "email1",
        "prompt": "Blank 4",
        "options": [
          "The exercise is expected to last approximately twenty minutes.",
          "The lifts are available only to visitors.",
          "Employees may choose whether to participate.",
          "The safety officer will cancel the drill if it rains."
        ],
        "correct": 0,
        "why": "This sentence logically adds practical timing information before the final return-to-work instruction."
      },
      {
        "id": "p7-01",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "notice1",
        "prompt": "What will close earlier than usual on Wednesday?",
        "options": [
          "The gym",
          "The swimming pool",
          "The exercise studios",
          "The entire fitness centre"
        ],
        "correct": 1,
        "why": "The notice says the swimming pool will close at 6 p.m."
      },
      {
        "id": "p7-02",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "notice1",
        "prompt": "What will members booked on the 7 p.m. class be offered?",
        "options": [
          "Free gym access for a month",
          "A private lesson",
          "A replacement class or a refund",
          "A new membership card"
        ],
        "correct": 2,
        "why": "The notice explicitly offers either a replacement class or a refund."
      },
      {
        "id": "p7-03",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "paired1",
        "prompt": "What should Mr Morgan do when he arrives at the hotel?",
        "options": [
          "Call the booking office",
          "Use the side entrance and ring the bell",
          "Wait until reception opens",
          "Show his train ticket to the porter"
        ],
        "correct": 1,
        "why": "The hotel tells him to ring the bell at the side entrance."
      },
      {
        "id": "p7-04",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "paired1",
        "prompt": "What change has the hotel made to Mr Morgan's booking record?",
        "options": [
          "It added his company name to the invoice.",
          "It included breakfast in his rate.",
          "It extended his stay by one night.",
          "It changed his arrival date."
        ],
        "correct": 0,
        "why": "The reply confirms that Vector Analytics has been added to the invoice."
      }
    ],
    "B": [
      {
        "id": "b-p1-01",
        "part": 1,
        "section": "Listening",
        "kind": "photo",
        "image": "images/case001_reception_desk.png",
        "prompt": "Choose the statement that best describes the image.",
        "options": [
          "A front desk is located near the entrance.",
          "Several boxes are being loaded into a van.",
          "Customers are eating at outdoor tables.",
          "A wall is being repaired."
        ],
        "correct": 0,
        "why": "The image shows a reception/front-desk area near the entrance.",
        "audio_lang": "en-GB",
        "fixedOrder": true,
        "audio": "audio/diag-b-p1-01.mp3"
      },
      {
        "id": "b-p1-02",
        "part": 1,
        "section": "Listening",
        "kind": "photo",
        "image": "images/case001_open_office.png",
        "prompt": "Choose the statement that best describes the image.",
        "options": [
          "Employees are standing in a queue.",
          "Computer workstations are arranged around the office.",
          "A conference table is being moved outdoors.",
          "Files are stacked on warehouse shelves."
        ],
        "correct": 1,
        "why": "The image shows multiple office workstations.",
        "audio_lang": "en-US",
        "fixedOrder": true,
        "audio": "audio/diag-b-p1-02.mp3"
      },
      {
        "id": "b-p2-01",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "When will the revised schedule be sent out?",
        "options": [
          "Probably after lunch.",
          "In the meeting room.",
          "Yes, it's a new schedule."
        ],
        "correct": 0,
        "why": "A 'when' question requires a time response.",
        "audio_lang": "en-CA",
        "fixedOrder": true,
        "audio": "audio/diag-b-p2-01.mp3"
      },
      {
        "id": "b-p2-02",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Could you reserve a table for six?",
        "options": [
          "The restaurant is across the street.",
          "Sure. What time should I book it for?",
          "Six people attended."
        ],
        "correct": 1,
        "why": "The second response naturally accepts the request and asks for the missing booking time.",
        "audio_lang": "en-AU",
        "fixedOrder": true,
        "audio": "audio/diag-b-p2-02.mp3"
      },
      {
        "id": "b-p2-03",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Why hasn't the courier arrived yet?",
        "options": [
          "At the loading bay.",
          "It was sent yesterday.",
          "The motorway is closed after an accident."
        ],
        "correct": 2,
        "why": "A 'why' question requires a reason.",
        "audio_lang": "en-GB",
        "fixedOrder": true,
        "audio": "audio/diag-b-p2-03.mp3"
      },
      {
        "id": "b-p2-04",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Who approved the travel expenses?",
        "options": [
          "Ms Patel did.",
          "By Friday afternoon.",
          "The receipts are in this folder."
        ],
        "correct": 0,
        "why": "A 'who' question requires a person.",
        "audio_lang": "en-US",
        "fixedOrder": true,
        "audio": "audio/diag-b-p2-04.mp3"
      },
      {
        "id": "b-p3-01",
        "part": 3,
        "section": "Listening",
        "kind": "conversation",
        "block": "b-conv1",
        "prompt": "What problem are the speakers discussing?",
        "options": [
          "The exhibition has been cancelled.",
          "Display panels have not arrived in time.",
          "The warehouse is already closed.",
          "Their stand is too small."
        ],
        "correct": 1,
        "why": "The display panels are still at the warehouse and will otherwise arrive after the exhibition opens."
      },
      {
        "id": "b-p3-02",
        "part": 3,
        "section": "Listening",
        "kind": "conversation",
        "block": "b-conv1",
        "prompt": "Why does the man offer to collect the panels himself?",
        "options": [
          "He wants to inspect the warehouse.",
          "He needs them before the exhibition opens.",
          "He has to return a company vehicle.",
          "He wants to change the order."
        ],
        "correct": 1,
        "why": "Collecting them that evening solves the timing problem before the exhibition opens the next morning."
      },
      {
        "id": "b-p3-03",
        "part": 3,
        "section": "Listening",
        "kind": "conversation",
        "block": "b-conv1",
        "prompt": "What will the woman do?",
        "options": [
          "Cancel the courier.",
          "Call the exhibition centre.",
          "Order different panels.",
          "Close the warehouse."
        ],
        "correct": 1,
        "why": "She says she will call the exhibition centre."
      },
      {
        "id": "b-p4-01",
        "part": 4,
        "section": "Listening",
        "kind": "talk",
        "block": "b-talk1",
        "prompt": "Why will the main entrance be closed?",
        "options": [
          "For an electrical safety inspection.",
          "Because of a staff meeting.",
          "For a delivery.",
          "Because the security system failed."
        ],
        "correct": 0,
        "why": "The message says the closure is for an electrical safety inspection."
      },
      {
        "id": "b-p4-02",
        "part": 4,
        "section": "Listening",
        "kind": "talk",
        "block": "b-talk1",
        "prompt": "Which entrance should staff use?",
        "options": [
          "The Market Street entrance.",
          "The rear entrance on King Lane.",
          "The loading bay on Mercer Road.",
          "The visitor entrance."
        ],
        "correct": 1,
        "why": "Staff are told to use the rear entrance on King Lane."
      },
      {
        "id": "b-p4-03",
        "part": 4,
        "section": "Listening",
        "kind": "talk",
        "block": "b-talk1",
        "prompt": "What reopening time does the speaker give at the end of the announcement?",
        "options": [
          "At noon.",
          "At 12:15 p.m.",
          "At 12:30 p.m.",
          "At 1 p.m."
        ],
        "correct": 2,
        "why": "At the end, the speaker explicitly gives 12:30 p.m. as the expected reopening time; noon is the end of the scheduled inspection period."
      },
      {
        "id": "b-p5-01",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "The finance team ____ the budget figures at 9 a.m. tomorrow, before the board meeting.",
        "options": [
          "has reviewed",
          "reviewed",
          "will review",
          "reviewing"
        ],
        "correct": 2,
        "why": "The future action is explicitly scheduled for tomorrow, so will review is the only future form among the options."
      },
      {
        "id": "b-p5-02",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "Please send the signed agreement ____ the end of the day.",
        "options": [
          "by",
          "until",
          "from",
          "during"
        ],
        "correct": 0,
        "why": "By marks a deadline."
      },
      {
        "id": "b-p5-03",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "Customers who register online receive a ____ confirmation email.",
        "options": [
          "promptly",
          "prompt",
          "promptness",
          "prompted"
        ],
        "correct": 1,
        "why": "An adjective modifies 'confirmation email': prompt."
      },
      {
        "id": "b-p5-04",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "Neither the manager nor the assistants ____ available this morning.",
        "options": [
          "was",
          "were",
          "is",
          "been"
        ],
        "correct": 1,
        "why": "With 'neither...nor', agreement normally follows the nearer plural subject 'assistants': were."
      },
      {
        "id": "b-p6-01",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "b-email1",
        "prompt": "Blank 1",
        "options": [
          "check",
          "checked",
          "checking",
          "to checking"
        ],
        "correct": 0,
        "why": "After 'please', use the base verb: check."
      },
      {
        "id": "b-p6-02",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "b-email1",
        "prompt": "Blank 2",
        "options": [
          "when",
          "despite",
          "unless",
          "although"
        ],
        "correct": 0,
        "why": "The system sends a confirmation when the reservation has been made; when introduces the time clause."
      },
      {
        "id": "b-p6-03",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "b-email1",
        "prompt": "Blank 3",
        "options": [
          "You can also see your previous bookings in the portal.",
          "The trainers will send printed invitations to every employee.",
          "All training courses will now take place off-site.",
          "Managers must approve every booking by telephone."
        ],
        "correct": 0,
        "why": "This sentence logically develops the portal's functions and links smoothly to the cancellation instruction."
      },
      {
        "id": "b-p6-04",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "b-email1",
        "prompt": "Blank 4",
        "options": [
          "unavailable",
          "unavailability",
          "unavailably",
          "avail"
        ],
        "correct": 0,
        "why": "An adjective is required after 'marked': unavailable."
      },
      {
        "id": "b-p7-01",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "b-notice1",
        "prompt": "What will happen at the Market Street branch on Monday?",
        "options": [
          "It will open later than usual.",
          "It will be closed while equipment is moved.",
          "It will offer free delivery.",
          "It will accept collections only in the afternoon."
        ],
        "correct": 1,
        "why": "The notice says the branch will be closed on Monday while equipment is moved."
      },
      {
        "id": "b-p7-02",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "b-notice1",
        "prompt": "Which orders are not affected by the temporary closure?",
        "options": [
          "Orders placed after noon Sunday",
          "Orders for in-store collection",
          "Orders scheduled for home delivery",
          "Orders paid for in cash"
        ],
        "correct": 2,
        "why": "The notice explicitly says scheduled home deliveries are not affected."
      },
      {
        "id": "b-p7-03",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "b-paired1",
        "prompt": "Why is Ms Alvarez writing to the hotel?",
        "options": [
          "To cancel her room",
          "To request an airport transfer and invoice detail",
          "To complain about breakfast",
          "To change the number of guests"
        ],
        "correct": 1,
        "why": "She asks about the airport shuttle and requests her company name on the invoice."
      },
      {
        "id": "b-p7-04",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "b-paired1",
        "prompt": "What must Ms Alvarez do to use the airport shuttle?",
        "options": [
          "Pay the driver in cash",
          "Book it at least 24 hours before arrival",
          "Arrive before 8 p.m.",
          "Call from the airport"
        ],
        "correct": 1,
        "why": "The hotel's reply says the shuttle must be booked at least 24 hours before arrival."
      }
    ],
    "C": [
      {
        "id": "c-p1-01",
        "part": 1,
        "section": "Listening",
        "kind": "photo",
        "image": "images/case001_reception_desk.png",
        "prompt": "Choose the statement that best describes the image.",
        "options": [
          "A reception counter has been set up by the doorway.",
          "A mechanic is repairing a vehicle.",
          "Several diners are ordering food.",
          "Shelves are being filled with boxes."
        ],
        "correct": 0,
        "why": "The image shows a reception counter near a doorway.",
        "audio_lang": "en-AU",
        "fixedOrder": true,
        "audio": "audio/diag-c-p1-01.mp3"
      },
      {
        "id": "c-p1-02",
        "part": 1,
        "section": "Listening",
        "kind": "photo",
        "image": "images/case001_open_office.png",
        "prompt": "Choose the statement that best describes the image.",
        "options": [
          "Some desks are arranged in a shared workspace.",
          "A cashier is handing change to a customer.",
          "Workers are unloading a truck.",
          "A row of suitcases is beside a train."
        ],
        "correct": 0,
        "why": "The image shows desks arranged in an office workspace.",
        "audio_lang": "en-CA",
        "fixedOrder": true,
        "audio": "audio/diag-c-p1-02.mp3"
      },
      {
        "id": "c-p2-01",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Where did you put the visitor badges?",
        "options": [
          "On the shelf beside the printer.",
          "About twenty visitors.",
          "Yes, I printed the list."
        ],
        "correct": 0,
        "why": "A 'where' question requires a location.",
        "audio_lang": "en-US",
        "fixedOrder": true,
        "audio": "audio/diag-c-p2-01.mp3"
      },
      {
        "id": "c-p2-02",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Have you finished the sales report?",
        "options": [
          "Sales rose last month.",
          "Not yet. I still need the regional figures.",
          "On the second floor."
        ],
        "correct": 1,
        "why": "The question asks whether the report is finished; 'Not yet...' answers it directly.",
        "audio_lang": "en-GB",
        "fixedOrder": true,
        "audio": "audio/diag-c-p2-02.mp3"
      },
      {
        "id": "c-p2-03",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Why are we using the smaller conference room?",
        "options": [
          "At three o'clock.",
          "Because the main room is being renovated.",
          "The conference lasts two days."
        ],
        "correct": 1,
        "why": "A 'why' question requires a reason.",
        "audio_lang": "en-CA",
        "fixedOrder": true,
        "audio": "audio/diag-c-p2-03.mp3"
      },
      {
        "id": "c-p2-04",
        "part": 2,
        "section": "Listening",
        "kind": "qresponse",
        "prompt": "Who can show me how to use this scanner?",
        "options": [
          "It scans both sides.",
          "Daniel from IT can help you.",
          "Next to the photocopier."
        ],
        "correct": 1,
        "why": "A 'who' question requires a person.",
        "audio_lang": "en-AU",
        "fixedOrder": true,
        "audio": "audio/diag-c-p2-04.mp3"
      },
      {
        "id": "c-p3-01",
        "part": 3,
        "section": "Listening",
        "kind": "conversation",
        "block": "c-conv1",
        "prompt": "Why does the woman call the catering company?",
        "options": [
          "To reduce the number of guests",
          "To report a delivery problem",
          "To change the menu completely",
          "To request a new invoice"
        ],
        "correct": 1,
        "why": "She explains that the lunch delivery is missing the vegetarian meals."
      },
      {
        "id": "c-p3-02",
        "part": 3,
        "section": "Listening",
        "kind": "conversation",
        "block": "c-conv1",
        "prompt": "What does the man offer to do?",
        "options": [
          "Refund the entire order",
          "Send the missing meals immediately",
          "Deliver dessert instead",
          "Collect the original order"
        ],
        "correct": 1,
        "why": "He offers to send the missing vegetarian meals with a driver immediately."
      },
      {
        "id": "c-p3-03",
        "part": 3,
        "section": "Listening",
        "kind": "conversation",
        "block": "c-conv1",
        "prompt": "What does the woman say about the event?",
        "options": [
          "It has already ended.",
          "Lunch starts in forty minutes.",
          "More guests are arriving tomorrow.",
          "The venue has changed."
        ],
        "correct": 1,
        "why": "She says lunch starts in forty minutes."
      },
      {
        "id": "c-p4-01",
        "part": 4,
        "section": "Listening",
        "kind": "talk",
        "block": "c-talk1",
        "prompt": "What is the purpose of the announcement?",
        "options": [
          "To advertise a rail discount",
          "To inform passengers about a platform change",
          "To announce a cancelled train",
          "To request ticket checks"
        ],
        "correct": 1,
        "why": "The announcement tells passengers that their train will leave from a different platform."
      },
      {
        "id": "c-p4-02",
        "part": 4,
        "section": "Listening",
        "kind": "talk",
        "block": "c-talk1",
        "prompt": "Which platform should passengers use?",
        "options": [
          "Platform 4",
          "Platform 6",
          "Platform 8",
          "Platform 10"
        ],
        "correct": 2,
        "why": "Passengers are told to use Platform 8."
      },
      {
        "id": "c-p4-03",
        "part": 4,
        "section": "Listening",
        "kind": "talk",
        "block": "c-talk1",
        "prompt": "What are passengers advised to do?",
        "options": [
          "Buy another ticket",
          "Wait in the café",
          "Allow extra time to reach the new platform",
          "Speak to the driver"
        ],
        "correct": 2,
        "why": "The announcement advises passengers to allow extra time to reach Platform 8."
      },
      {
        "id": "c-p5-01",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "The supplier agreed to replace the damaged items at no additional ____.",
        "options": [
          "cost",
          "costly",
          "costing",
          "costs"
        ],
        "correct": 0,
        "why": "The fixed expression is 'at no additional cost'."
      },
      {
        "id": "c-p5-02",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "Ms Wong has worked in the purchasing department ____ 2022.",
        "options": [
          "for",
          "since",
          "during",
          "from"
        ],
        "correct": 1,
        "why": "Since introduces the starting point 2022."
      },
      {
        "id": "c-p5-03",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "The conference organisers asked participants to arrive ____ so registration could begin on time.",
        "options": [
          "punctual",
          "punctually",
          "punctuality",
          "punctuate"
        ],
        "correct": 1,
        "why": "An adverb modifies 'arrive': punctually."
      },
      {
        "id": "c-p5-04",
        "part": 5,
        "section": "Reading",
        "kind": "sentence",
        "prompt": "The new policy will take effect ____ all employees have received the updated handbook.",
        "options": [
          "once",
          "despite",
          "whereas",
          "unless"
        ],
        "correct": 0,
        "why": "Once means 'as soon as/when' and fits the condition."
      },
      {
        "id": "c-p6-01",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "c-email1",
        "prompt": "Blank 1",
        "options": [
          "apply",
          "applied",
          "applying",
          "application"
        ],
        "correct": 0,
        "why": "After 'must', use the base verb: apply."
      },
      {
        "id": "c-p6-02",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "c-email1",
        "prompt": "Blank 2",
        "options": [
          "before",
          "although",
          "because",
          "among"
        ],
        "correct": 0,
        "why": "Applications must be submitted before the stated deadline."
      },
      {
        "id": "c-p6-03",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "c-email1",
        "prompt": "Blank 3",
        "options": [
          "Shortlisted candidates will be contacted during the following week.",
          "The cafeteria will remain open during the interviews.",
          "All employees must attend the recruitment meeting.",
          "The company has cancelled the vacancy."
        ],
        "correct": 0,
        "why": "This sentence logically explains the next stage of the recruitment process."
      },
      {
        "id": "c-p6-04",
        "part": 6,
        "section": "Reading",
        "kind": "textcomplete",
        "block": "c-email1",
        "prompt": "Blank 4",
        "options": [
          "available",
          "availability",
          "availably",
          "avail"
        ],
        "correct": 0,
        "why": "An adjective is required after 'be': available."
      },
      {
        "id": "c-p7-01",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "c-notice1",
        "prompt": "Why will the Riverside car park be partly closed?",
        "options": [
          "For resurfacing work",
          "For a public event",
          "Because of flooding",
          "To build a new entrance"
        ],
        "correct": 0,
        "why": "The notice says part of the car park will close for resurfacing work."
      },
      {
        "id": "c-p7-02",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "c-notice1",
        "prompt": "What are visitors asked to do on Tuesday?",
        "options": [
          "Park at the station",
          "Use the east-side spaces when available",
          "Cancel morning appointments",
          "Enter through the loading bay"
        ],
        "correct": 1,
        "why": "Visitors are asked to use the east-side spaces while the western section is closed."
      },
      {
        "id": "c-p7-03",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "c-paired1",
        "prompt": "What problem does Mr Bennett report?",
        "options": [
          "His order arrived late.",
          "The invoice lists the wrong quantity.",
          "Two desk lamps were damaged.",
          "He received the wrong model of chair."
        ],
        "correct": 2,
        "why": "He says two of the desk lamps were damaged in transit."
      },
      {
        "id": "c-p7-04",
        "part": 7,
        "section": "Reading",
        "kind": "reading",
        "block": "c-paired1",
        "prompt": "What will the supplier do next?",
        "options": [
          "Issue a full refund",
          "Send replacement lamps and a return label",
          "Collect the entire order",
          "Apply a discount to a future order"
        ],
        "correct": 1,
        "why": "The supplier promises replacement lamps and a prepaid return label."
      }
    ]
  },
  "blocks": {
    "conv1": {
      "type": "audio",
      "title": "Conversation",
      "lines": [
        {
          "lang": "en-US",
          "text": "Hi, Priya. The supplier says the new monitors won't arrive until Friday. We were expecting them tomorrow."
        },
        {
          "lang": "en-GB",
          "text": "That's a problem. The training session is Thursday morning, and we need twelve screens."
        },
        {
          "lang": "en-US",
          "text": "I can move the session to Friday afternoon. The training room is free after two."
        },
        {
          "lang": "en-GB",
          "text": "Good. Please email the participants before lunch, and I'll update the room booking."
        }
      ],
      "audio": "audio/diag-a-conv1.mp3"
    },
    "talk1": {
      "type": "audio",
      "title": "Airport announcement",
      "lines": [
        {
          "lang": "en-AU",
          "text": "Attention passengers for flight B G two one eight to Dublin. Because of heavy fog, boarding will begin at Gate fourteen instead of Gate nine. Departure is now expected at six forty p.m., approximately thirty minutes later than scheduled. Passengers who have checked luggage do not need to take any action. Please listen for further announcements."
        }
      ],
      "audio": "audio/diag-a-talk1.mp3"
    },
    "email1": {
      "type": "reading",
      "title": "Email",
      "html": "<div class='doc-head'>To: All Staff<br>Subject: Fire drill</div><p>The annual fire drill will take place on Tuesday at 10:30 a.m. All employees are asked to <strong>[1]</strong> the building as soon as the alarm sounds. Please use the stairs, <strong>[2]</strong> the lifts will be unavailable during the exercise. Department managers should check attendance at the assembly point and <strong>[3]</strong> any missing staff to the safety officer. <strong>[4]</strong> Normal work will resume after the all-clear announcement.</p>"
    },
    "notice1": {
      "type": "reading",
      "title": "Riverside Fitness Centre — Notice",
      "html": "<p><strong>POOL MAINTENANCE — WEDNESDAY 16 SEPTEMBER</strong></p><p>The swimming pool will close at <strong>6 p.m.</strong> for maintenance. The gym and exercise studios will remain open until <strong>10 p.m.</strong> as usual.</p><p>Members booked on the <strong>7 p.m. aqua-aerobics class</strong> will receive an email offering a replacement class or a refund.</p>"
    },
    "paired1": {
      "type": "reading",
      "title": "Email exchange",
      "html": "<div class='paired'><article><div class='doc-head'>From: Lee Morgan<br>To: bookings@northstarhotel.co.uk<br>Subject: Late arrival</div><p>I have a reservation for two nights from 3 October under Lee Morgan. My train now arrives after 11 p.m. Please confirm that late check-in is possible.</p><p>I also need the invoice to show my company name: <strong>Vector Analytics</strong>.</p></article><article><div class='doc-head'>From: Northstar Hotel<br>To: Lee Morgan<br>Subject: Re: Late arrival</div><p>Dear Mr Morgan,</p><p>Reception closes at 10:30 p.m., but our night porter can admit guests until 1 a.m. Please <strong>ring the bell at the side entrance</strong>.</p><p>We have added <strong>Vector Analytics</strong> to your invoice. Breakfast is served from 6:30 to 9:30 a.m. and <strong>is not included in your current rate</strong>.</p></article></div>"
    },
    "b-conv1": {
      "type": "audio",
      "title": "Conversation",
      "audio": "audio/diag-b-conv1.mp3",
      "lines": [
        {
          "lang": "en-US",
          "text": "Maya, the display panels for our trade fair stand are still at the warehouse. The courier says they won't arrive until tomorrow afternoon."
        },
        {
          "lang": "en-GB",
          "text": "That's too late. The exhibition opens at nine tomorrow morning."
        },
        {
          "lang": "en-US",
          "text": "I can collect them myself this evening. The warehouse closes at seven."
        },
        {
          "lang": "en-GB",
          "text": "Please do. I'll call the exhibition centre and tell them our setup may start later than planned."
        }
      ]
    },
    "b-talk1": {
      "type": "audio",
      "title": "Staff message",
      "audio": "audio/diag-b-talk1.mp3",
      "lines": [
        {
          "lang": "en-GB",
          "text": "This is a message for staff working at the Carlton Street office. On Friday, the main entrance will be closed from eight a.m. until noon for an electrical safety inspection. Please use the rear entrance on King Lane and show your staff card to security. Deliveries scheduled before noon should be redirected to the loading bay on Mercer Road. The main entrance is expected to reopen at twelve thirty p.m."
        }
      ]
    },
    "b-email1": {
      "type": "reading",
      "title": "Email",
      "html": "<div class='doc-head'>To: All Employees<br>Subject: New training portal</div><p>From Monday, employees will use a new online portal to book internal training courses. Before making a booking, please <strong>[1]</strong> that your contact details are correct. The system will send an automatic confirmation <strong>[2]</strong> a place has been reserved. <strong>[3]</strong> If you need to cancel, use the link in your confirmation email rather than contacting the trainer directly. Courses that are already full will be marked <strong>[4]</strong>.</p>"
    },
    "b-notice1": {
      "type": "reading",
      "title": "Brightline Printing — Customer notice",
      "html": "<p><strong>MARKET STREET BRANCH — TEMPORARY CLOSURE</strong></p><p>Our Market Street branch will be closed on <strong>Monday 12 April</strong> while printing equipment is moved.</p><p>Orders placed online before <strong>noon on Sunday</strong> can be collected from our Riverside branch after <strong>10 a.m. Monday</strong>. Orders already scheduled for <strong>home delivery are not affected</strong>.</p>"
    },
    "b-paired1": {
      "type": "reading",
      "title": "Email exchange",
      "html": "<div class='paired'><article><div class='doc-head'>From: Sofia Alvarez<br>To: bookings@harbourviewhotel.com<br>Subject: Airport transfer</div><p>I will arrive on flight 614 at 8:20 p.m. on 6 May. Does the hotel provide an airport shuttle?</p><p>Please also make sure the invoice shows my company name: <strong>Northbridge Consulting</strong>.</p></article><article><div class='doc-head'>From: Harbour View Hotel<br>To: Sofia Alvarez<br>Subject: Re: Airport transfer</div><p>Dear Ms Alvarez,</p><p>Our shuttle runs until 10 p.m. and costs $18 each way. It must be <strong>booked at least 24 hours before arrival</strong>. Reply to this email if you would like us to reserve a seat.</p><p>We have added <strong>Northbridge Consulting</strong> to your booking record for the invoice.</p></article></div>"
    },
    "c-conv1": {
      "type": "audio",
      "title": "Conversation",
      "audio": "audio/diag-c-conv1.mp3",
      "lines": [
        {
          "lang": "en-GB",
          "text": "Hello, this is Nina from Eastwood Events. Our lunch delivery arrived, but the four vegetarian meals are missing."
        },
        {
          "lang": "en-AU",
          "text": "I'm sorry about that. I can send them with a driver right away."
        },
        {
          "lang": "en-GB",
          "text": "Thank you. Lunch starts in forty minutes, so we need them as soon as possible."
        },
        {
          "lang": "en-AU",
          "text": "Understood. I'll call the driver now and text you the estimated arrival time."
        }
      ]
    },
    "c-talk1": {
      "type": "audio",
      "title": "Station announcement",
      "audio": "audio/diag-c-talk1.mp3",
      "lines": [
        {
          "lang": "en-CA",
          "text": "Attention passengers for the eleven fifteen service to Bristol. Due to maintenance work, this train will depart from Platform eight instead of Platform four. The departure time has not changed. Please allow extra time to reach the new platform, especially if you are travelling with luggage. We apologise for the inconvenience."
        }
      ]
    },
    "c-email1": {
      "type": "reading",
      "title": "Internal vacancy",
      "html": "<div class='doc-head'>To: All Staff<br>Subject: Internal vacancy — Project Coordinator</div><p>Employees interested in the Project Coordinator position must <strong>[1]</strong> through the staff portal <strong>[2]</strong> 5 p.m. on Friday. Please upload a current CV and a short statement explaining your interest in the role. <strong>[3]</strong> Interviews will take place on 18 and 19 June, so applicants should be <strong>[4]</strong> on at least one of those dates.</p>"
    },
    "c-notice1": {
      "type": "reading",
      "title": "Riverside Medical Centre — Parking notice",
      "html": "<p><strong>CAR PARK WORK — TUESDAY</strong></p><p>The western section of the Riverside car park will be closed from <strong>7 a.m. to 4 p.m.</strong> on Tuesday for resurfacing work.</p><p>Visitors should use the <strong>east-side spaces</strong> when available. Patients with mobility permits may continue to use the reserved spaces beside the main entrance.</p>"
    },
    "c-paired1": {
      "type": "reading",
      "title": "Customer service exchange",
      "html": "<div class='paired'><article><div class='doc-head'>From: Oliver Bennett<br>To: orders@worklight.co.uk<br>Subject: Damaged items — Order 5841</div><p>Our delivery arrived this morning. The chairs and monitor stands are fine, but <strong>two of the six desk lamps were damaged in transit</strong>. Could you send replacements?</p></article><article><div class='doc-head'>From: WorkLight Customer Service<br>To: Oliver Bennett<br>Subject: Re: Damaged items — Order 5841</div><p>Dear Mr Bennett,</p><p>We apologise for the damage. <strong>Two replacement lamps will be dispatched today</strong>. We will also email you a prepaid return label for the damaged items. No further payment is required.</p></article></div>"
    }
  }
};
})(window);
