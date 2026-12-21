/* ============================================================
   Homemade TOEIC Trainer — shared TOEIC bank v38
   Individual distractor audit and Part 5 extension completed on 2026-12-20.
   All 246 questions contain explicit per-distractor explanations in this source file.
   Correct-answer positions are deterministically balanced A/B/C/D.
   Per-option diagnostic explanations are remapped with their options.
   ============================================================ */
window.TOEIC_BANK = window.TOEIC_BANK || {};
window.TOEIC_BANK.VOCAB = [
  {
    "w": "recruitment",
    "ipa": "/rɪˈkruːt.mənt/",
    "fr": "recrutement",
    "ex": "The recruitment process takes approximately four weeks.",
    "col": [
      "recruitment campaign",
      "recruitment process",
      "recruitment agency",
      "recruitment drive"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "applicant",
    "ipa": "/ˈæp.lɪ.kənt/",
    "fr": "candidat",
    "ex": "All applicants must submit a cover letter.",
    "col": [
      "successful applicant",
      "qualified applicant",
      "job applicant"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "candidate",
    "ipa": "/ˈkæn.dɪ.deɪt/",
    "fr": "candidat",
    "ex": "The candidate impressed the interview panel.",
    "col": [
      "shortlisted candidate",
      "ideal candidate",
      "strong candidate"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "vacancy",
    "ipa": "/ˈveɪ.kən.si/",
    "fr": "poste vacant",
    "ex": "The company has several vacancies in its sales department.",
    "col": [
      "job vacancy",
      "fill a vacancy",
      "current vacancy"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "CV (UK) / résumé (US)",
    "ipa": "/ˌsiːˈviː/ (UK) · /ˈrez.ə.meɪ/ (US)",
    "fr": "CV",
    "ex": "Please attach your CV to the application form.",
    "col": [
      "update a CV",
      "submit a CV",
      "CV screening"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "cover letter",
    "ipa": "/ˈkʌv.ər ˌlet.ər/",
    "fr": "lettre de motivation",
    "ex": "A strong cover letter can improve your chances of being selected.",
    "col": [
      "write a cover letter",
      "personalised cover letter"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "interview",
    "ipa": "/ˈɪn.tə.vjuː/",
    "fr": "entretien d'embauche",
    "ex": "She was invited to a second interview.",
    "col": [
      "job interview",
      "interview panel",
      "conduct an interview",
      "interview questions"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "qualification",
    "ipa": "/ˌkwɒl.ɪ.fɪˈkeɪ.ʃən/",
    "fr": "qualification",
    "ex": "The position requires professional qualifications.",
    "col": [
      "academic qualifications",
      "professional qualifications",
      "required qualifications"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "experience",
    "ipa": "/ɪkˈspɪə.ri.əns/",
    "fr": "expérience",
    "ex": "Previous experience is highly desirable.",
    "col": [
      "work experience",
      "relevant experience",
      "extensive experience"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "skills",
    "ipa": "/skɪlz/",
    "fr": "compétences",
    "ex": "Communication skills are essential for this role.",
    "col": [
      "technical skills",
      "interpersonal skills",
      "leadership skills",
      "transferable skills"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "promotion",
    "ipa": "/prəˈməʊ.ʃən/",
    "fr": "promotion professionnelle ; promotion commerciale",
    "ex": "She received a promotion after three years.",
    "col": [
      "earn a promotion",
      "promotion opportunity",
      "sales promotion",
      "run a promotion"
    ],
    "t": "RH & marketing"
  },
  {
    "w": "salary",
    "ipa": "/ˈsæl.ər.i/",
    "fr": "salaire",
    "ex": "The salary is competitive.",
    "col": [
      "annual salary",
      "salary increase",
      "salary package"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "benefits",
    "ipa": "/ˈben.ɪ.fɪts/",
    "fr": "avantages sociaux",
    "ex": "The company offers excellent employee benefits.",
    "col": [
      "health benefits",
      "retirement benefits",
      "employee benefits package"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "payroll",
    "ipa": "/ˈpeɪ.rəʊl/",
    "fr": "paie",
    "ex": "Payroll is processed at the end of each month.",
    "col": [
      "payroll department",
      "payroll records",
      "payroll costs"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "resignation",
    "ipa": "/ˌrez.ɪɡˈneɪ.ʃən/",
    "fr": "démission",
    "ex": "The manager announced his resignation.",
    "col": [
      "submit a resignation",
      "resignation letter"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "revenue",
    "ipa": "/ˈrev.ə.njuː/",
    "fr": "chiffre d'affaires, revenu",
    "ex": "The company reported increased revenue this quarter.",
    "col": [
      "annual revenue",
      "generate revenue",
      "revenue growth",
      "revenue stream"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "profit",
    "ipa": "/ˈprɒf.ɪt/",
    "fr": "bénéfice",
    "ex": "The company made a substantial profit.",
    "col": [
      "net profit",
      "profit margin",
      "profit forecast",
      "increase profits"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "loss",
    "ipa": "/lɒs/",
    "fr": "perte",
    "ex": "The company suffered a financial loss.",
    "col": [
      "net loss",
      "operating loss",
      "record a loss"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "budget",
    "ipa": "/ˈbʌdʒ.ɪt/",
    "fr": "budget",
    "ex": "The marketing budget was increased.",
    "col": [
      "annual budget",
      "budget proposal",
      "budget cuts",
      "stay within budget"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "expenditure",
    "ipa": "/ɪkˈspen.dɪ.tʃər/",
    "fr": "dépenses",
    "ex": "Government expenditure increased last year.",
    "col": [
      "capital expenditure",
      "operating expenditure",
      "reduce expenditure",
      "total expenditure"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "expense",
    "ipa": "/ɪkˈspens/",
    "fr": "frais, dépense",
    "ex": "Travel expenses will be reimbursed.",
    "col": [
      "business expenses",
      "travel expenses",
      "expense report"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "invoice",
    "ipa": "/ˈɪn.vɔɪs/",
    "fr": "facture",
    "ex": "The invoice must be paid within 30 days.",
    "col": [
      "issue an invoice",
      "unpaid invoice",
      "invoice number",
      "outstanding invoice"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "receipt",
    "ipa": "/rɪˈsiːt/",
    "fr": "reçu",
    "ex": "Please keep your receipt.",
    "col": [
      "sales receipt",
      "receipt number",
      "provide a receipt"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "payment",
    "ipa": "/ˈpeɪ.mənt/",
    "fr": "paiement",
    "ex": "Payment is due on June 30.",
    "col": [
      "make a payment",
      "payment deadline",
      "payment method"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "refund",
    "ipa": "/ˈriː.fʌnd/",
    "fr": "remboursement",
    "ex": "Customers may request a refund.",
    "col": [
      "full refund",
      "partial refund",
      "refund policy",
      "request a refund",
      "issue a refund"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "asset",
    "ipa": "/ˈæs.et/",
    "fr": "actif",
    "ex": "Real estate is an important asset.",
    "col": [
      "company assets",
      "financial assets",
      "asset management"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "liability",
    "ipa": "/ˌlaɪ.əˈbɪl.ə.ti/",
    "fr": "passif comptable ; responsabilité juridique",
    "ex": "The company's liabilities increased.",
    "col": [
      "financial liabilities",
      "current liabilities",
      "limited liability",
      "tax liability",
      "assets and liabilities"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "debt",
    "ipa": "/det/",
    "fr": "dette",
    "ex": "The company reduced its debt.",
    "col": [
      "outstanding debt",
      "debt repayment",
      "debt management"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "loan",
    "ipa": "/ləʊn/",
    "fr": "prêt",
    "ex": "The company obtained a loan.",
    "col": [
      "bank loan",
      "loan application",
      "loan repayment"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "interest rate",
    "ipa": "/ˈɪn.trəst reɪt/",
    "fr": "taux d'intérêt",
    "ex": "Interest rates have risen recently.",
    "col": [
      "fixed interest rate",
      "variable interest rate"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "shareholder",
    "ipa": "/ˈʃeəˌhəʊl.dər/",
    "fr": "actionnaire",
    "ex": "Shareholders approved the proposal.",
    "col": [
      "major shareholder",
      "shareholder meeting"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "stock",
    "ipa": "/stɒk/",
    "fr": "action, titre ; stock, inventaire",
    "ex": "The company's stock price increased.",
    "col": [
      "stock market",
      "stock price",
      "stock exchange",
      "stock levels"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "merger",
    "ipa": "/ˈmɜː.dʒər/",
    "fr": "fusion",
    "ex": "The merger created a larger organisation.",
    "col": [
      "company merger",
      "merger agreement"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "acquisition",
    "ipa": "/ˌæk.wɪˈzɪʃ.ən/",
    "fr": "acquisition",
    "ex": "The acquisition expanded the firm's market share.",
    "col": [
      "strategic acquisition",
      "acquisition deal"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "investment",
    "ipa": "/ɪnˈvest.mənt/",
    "fr": "investissement",
    "ex": "The project requires significant investment.",
    "col": [
      "foreign investment",
      "investment strategy",
      "investment portfolio"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "logistics",
    "ipa": "/ləˈdʒɪs.tɪks/",
    "fr": "logistique",
    "ex": "The logistics department coordinates deliveries worldwide.",
    "col": [
      "logistics manager",
      "logistics network",
      "logistics operations"
    ],
    "t": "Logistique"
  },
  {
    "w": "supply chain",
    "ipa": "/səˈplaɪ tʃeɪn/",
    "fr": "chaîne d'approvisionnement",
    "ex": "The company improved its supply chain efficiency.",
    "col": [
      "global supply chain",
      "supply chain management",
      "supply chain disruption"
    ],
    "t": "Logistique"
  },
  {
    "w": "supplier",
    "ipa": "/səˈplaɪ.ər/",
    "fr": "fournisseur",
    "ex": "The supplier delivered the goods on time.",
    "col": [
      "reliable supplier",
      "local supplier",
      "supplier contract"
    ],
    "t": "Logistique"
  },
  {
    "w": "vendor",
    "ipa": "/ˈven.dər/",
    "fr": "vendeur, fournisseur",
    "ex": "The vendor offered a competitive price.",
    "col": [
      "approved vendor",
      "software vendor"
    ],
    "t": "Logistique"
  },
  {
    "w": "procurement",
    "ipa": "/prəˈkjʊə.mənt/",
    "fr": "approvisionnement, achat",
    "ex": "Procurement costs increased this year.",
    "col": [
      "procurement process",
      "procurement department"
    ],
    "t": "Logistique"
  },
  {
    "w": "order",
    "ipa": "/ˈɔː.dər/",
    "fr": "commande",
    "ex": "The customer placed an order online.",
    "col": [
      "place an order",
      "cancel an order",
      "order confirmation",
      "order number"
    ],
    "t": "Logistique"
  },
  {
    "w": "purchase order (PO)",
    "ipa": "/ˈpɜː.tʃəs ˌɔː.dər/",
    "fr": "bon de commande",
    "ex": "The supplier received the purchase order yesterday.",
    "col": [
      "issue a purchase order",
      "purchase order number"
    ],
    "t": "Logistique"
  },
  {
    "w": "shipment",
    "ipa": "/ˈʃɪp.mənt/",
    "fr": "expédition",
    "ex": "The shipment arrived ahead of schedule.",
    "col": [
      "international shipment",
      "shipment tracking",
      "shipment delay"
    ],
    "t": "Logistique"
  },
  {
    "w": "delivery",
    "ipa": "/dɪˈlɪv.ər.i/",
    "fr": "livraison",
    "ex": "Delivery is expected next week.",
    "col": [
      "delivery service",
      "delivery date",
      "express delivery"
    ],
    "t": "Logistique"
  },
  {
    "w": "carrier",
    "ipa": "/ˈkær.i.ər/",
    "fr": "transporteur",
    "ex": "The carrier reported a delay.",
    "col": [
      "shipping carrier",
      "air carrier",
      "freight carrier"
    ],
    "t": "Logistique"
  },
  {
    "w": "freight",
    "ipa": "/freɪt/",
    "fr": "fret, marchandise",
    "ex": "Freight costs have increased.",
    "col": [
      "air freight",
      "sea freight",
      "freight charges",
      "freight forwarder"
    ],
    "t": "Logistique"
  },
  {
    "w": "warehouse",
    "ipa": "/ˈweə.haʊs/",
    "fr": "entrepôt",
    "ex": "Products are stored in the warehouse.",
    "col": [
      "warehouse manager",
      "warehouse inventory",
      "warehouse operations",
      "central warehouse",
      "warehouse staff"
    ],
    "t": "Logistique"
  },
  {
    "w": "inventory",
    "ipa": "/ˈɪn.vən.tər.i/",
    "fr": "stock, inventaire (liste ou comptage des stocks)",
    "ex": "The inventory is updated weekly.",
    "col": [
      "inventory management",
      "inventory levels",
      "inventory control",
      "manage inventory",
      "take inventory"
    ],
    "t": "Logistique"
  },
  {
    "w": "backorder",
    "ipa": "/ˈbækˌɔː.dər/",
    "fr": "commande en attente de réapprovisionnement (backorder / back order)",
    "ex": "The product is on backorder.",
    "col": [
      "place on backorder",
      "backorder notice"
    ],
    "t": "Logistique"
  },
  {
    "w": "dispatch",
    "ipa": "/dɪˈspætʃ/",
    "fr": "expédier",
    "ex": "The goods were dispatched yesterday.",
    "col": [
      "dispatch department",
      "dispatch goods"
    ],
    "t": "Logistique"
  },
  {
    "w": "tracking number",
    "ipa": "/ˈtræk.ɪŋ ˌnʌm.bər/",
    "fr": "numéro de suivi",
    "ex": "Customers receive a tracking number by email.",
    "col": [
      "tracking information",
      "shipment tracking"
    ],
    "t": "Logistique"
  },
  {
    "w": "customs",
    "ipa": "/ˈkʌs.təmz/",
    "fr": "douanes",
    "ex": "The package is being held by customs.",
    "col": [
      "customs clearance",
      "customs declaration",
      "clear customs",
      "customs officer"
    ],
    "t": "Logistique"
  },
  {
    "w": "import",
    "ipa": "noun /ˈɪm.pɔːt/ · verb /ɪmˈpɔːt/",
    "fr": "importation ; importer",
    "ex": "Imports from Asia increased last year.",
    "col": [
      "import duties",
      "import licence",
      "import goods"
    ],
    "t": "Logistique"
  },
  {
    "w": "export",
    "ipa": "noun /ˈek.spɔːt/ · verb /ɪkˈspɔːt/",
    "fr": "exportation ; exporter",
    "ex": "Exports increased by 10% this year.",
    "col": [
      "export market",
      "export licence",
      "export goods"
    ],
    "t": "Logistique"
  },
  {
    "w": "correspondence",
    "ipa": "/ˌkɒr.ɪˈspɒn.dəns/",
    "fr": "correspondance",
    "ex": "All correspondence should be kept on file.",
    "col": [
      "business correspondence",
      "official correspondence"
    ],
    "t": "E-mails"
  },
  {
    "w": "recipient",
    "ipa": "/rɪˈsɪp.i.ənt/",
    "fr": "destinataire",
    "ex": "The recipient confirmed receipt of the email.",
    "col": [
      "email recipient",
      "intended recipient",
      "list of recipients"
    ],
    "t": "E-mails"
  },
  {
    "w": "sender",
    "ipa": "/ˈsen.dər/",
    "fr": "expéditeur",
    "ex": "The sender requested additional information.",
    "col": [
      "original sender",
      "sender information"
    ],
    "t": "E-mails"
  },
  {
    "w": "enquiry / inquiry",
    "ipa": "/ɪnˈkwaɪə.ri/",
    "fr": "demande de renseignements",
    "ex": "We received an enquiry about the product.",
    "col": [
      "customer enquiry",
      "handle an enquiry",
      "respond to an enquiry"
    ],
    "t": "E-mails"
  },
  {
    "w": "request",
    "ipa": "/rɪˈkwest/",
    "fr": "demande",
    "ex": "Your request has been approved.",
    "col": [
      "submit a request",
      "request information",
      "special request"
    ],
    "t": "E-mails"
  },
  {
    "w": "confirmation",
    "ipa": "/ˌkɒn.fəˈmeɪ.ʃən/",
    "fr": "confirmation",
    "ex": "Please send confirmation by email.",
    "col": [
      "booking confirmation",
      "confirmation email"
    ],
    "t": "E-mails"
  },
  {
    "w": "notification",
    "ipa": "/ˌnəʊ.tɪ.fɪˈkeɪ.ʃən/",
    "fr": "notification",
    "ex": "Customers received a notification.",
    "col": [
      "email notification",
      "automatic notification"
    ],
    "t": "E-mails"
  },
  {
    "w": "reminder",
    "ipa": "/rɪˈmaɪn.dər/",
    "fr": "rappel",
    "ex": "This is a reminder regarding your appointment.",
    "col": [
      "payment reminder",
      "reminder email"
    ],
    "t": "E-mails"
  },
  {
    "w": "attachment",
    "ipa": "/əˈtætʃ.mənt/",
    "fr": "pièce jointe",
    "ex": "The attachment contains the report.",
    "col": [
      "attached document",
      "email attachment",
      "open an attachment"
    ],
    "t": "E-mails"
  },
  {
    "w": "forward",
    "ipa": "/ˈfɔː.wəd/",
    "fr": "transférer",
    "ex": "Please forward the email to the finance department.",
    "col": [
      "forward an email",
      "forward information",
      "forward a message"
    ],
    "t": "E-mails"
  },
  {
    "w": "reply",
    "ipa": "/rɪˈplaɪ/",
    "fr": "répondre",
    "ex": "Please reply by Friday.",
    "col": [
      "reply promptly",
      "reply to an email",
      "await a reply",
      "prompt reply"
    ],
    "t": "E-mails"
  },
  {
    "w": "enclosure",
    "ipa": "/ɪnˈkləʊ.ʒər/",
    "fr": "document joint",
    "ex": "Please see the enclosed brochure.",
    "col": [
      "enclosed document",
      "enclosed form"
    ],
    "t": "E-mails"
  },
  {
    "w": "brochure",
    "ipa": "/ˈbrəʊ.ʃər/",
    "fr": "brochure",
    "ex": "The brochure describes our services.",
    "col": [
      "promotional brochure",
      "information brochure"
    ],
    "t": "E-mails"
  },
  {
    "w": "announcement",
    "ipa": "/əˈnaʊns.mənt/",
    "fr": "annonce",
    "ex": "The company made an important announcement.",
    "col": [
      "official announcement",
      "public announcement"
    ],
    "t": "E-mails"
  },
  {
    "w": "newsletter",
    "ipa": "/ˈnjuːzˌlet.ər/",
    "fr": "lettre d'information",
    "ex": "Employees receive a monthly newsletter.",
    "col": [
      "company newsletter",
      "monthly newsletter"
    ],
    "t": "E-mails"
  },
  {
    "w": "subscription",
    "ipa": "/səbˈskrɪp.ʃən/",
    "fr": "abonnement",
    "ex": "The subscription expires next month.",
    "col": [
      "annual subscription",
      "subscription fee"
    ],
    "t": "E-mails"
  },
  {
    "w": "complaint",
    "ipa": "/kəmˈpleɪnt/",
    "fr": "réclamation",
    "ex": "The customer filed a complaint.",
    "col": [
      "customer complaint",
      "complaint procedure"
    ],
    "t": "E-mails"
  },
  {
    "w": "refund request",
    "ipa": "/ˈriː.fʌnd rɪˈkwest/",
    "fr": "demande de remboursement",
    "ex": "The refund request was approved.",
    "col": [
      "process a refund request",
      "submit a refund request"
    ],
    "t": "E-mails"
  },
  {
    "w": "follow-up",
    "ipa": "/ˈfɒl.əʊ ʌp/",
    "fr": "suivi",
    "ex": "I am writing as a follow-up to our meeting.",
    "col": [
      "follow-up email",
      "follow-up call"
    ],
    "t": "E-mails"
  },
  {
    "w": "deadline extension",
    "ipa": "/ˈded.laɪn ɪkˈsten.ʃən/",
    "fr": "prolongation de délai",
    "ex": "The deadline extension was approved.",
    "col": [
      "request an extension",
      "grant an extension"
    ],
    "t": "E-mails"
  },
  {
    "w": "bank account",
    "ipa": "/bæŋk əˈkaʊnt/",
    "fr": "compte bancaire",
    "ex": "The salary will be deposited into your bank account.",
    "col": [
      "current account",
      "bank account number",
      "business account"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "deposit",
    "ipa": "/dɪˈpɒz.ɪt/",
    "fr": "dépôt",
    "ex": "The deposit was credited immediately.",
    "col": [
      "security deposit",
      "cash deposit",
      "deposit funds",
      "pay a deposit",
      "deposit account"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "withdrawal",
    "ipa": "/wɪðˈdrɔː.əl/",
    "fr": "retrait",
    "ex": "ATM withdrawals are limited.",
    "col": [
      "cash withdrawal",
      "withdrawal limit",
      "make a withdrawal"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "balance",
    "ipa": "/ˈbæl.əns/",
    "fr": "solde",
    "ex": "Please check your account balance.",
    "col": [
      "account balance",
      "available balance"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "transfer",
    "ipa": "/ˈtræns.fɜːr/",
    "fr": "virement",
    "ex": "The transfer was completed successfully.",
    "col": [
      "bank transfer",
      "wire transfer",
      "international transfer"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "mortgage",
    "ipa": "/ˈmɔː.ɡɪdʒ/",
    "fr": "prêt immobilier",
    "ex": "They applied for a mortgage.",
    "col": [
      "mortgage payment",
      "mortgage application"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "premium",
    "ipa": "/ˈpriː.mi.əm/",
    "fr": "prime d'assurance",
    "ex": "Insurance premiums increased.",
    "col": [
      "annual premium",
      "insurance premium",
      "pay a premium"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "insurance policy",
    "ipa": "/ɪnˈʃʊə.rəns ˈpɒl.ə.si/",
    "fr": "contrat d'assurance",
    "ex": "The policy covers theft and fire.",
    "col": [
      "insurance policy",
      "policy holder"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "claim",
    "ipa": "/kleɪm/",
    "fr": "déclaration de sinistre",
    "ex": "The customer filed a claim.",
    "col": [
      "insurance claim",
      "claim form",
      "claim settlement"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "compensation",
    "ipa": "/ˌkɒm.penˈseɪ.ʃən/",
    "fr": "indemnisation",
    "ex": "Compensation was granted.",
    "col": [
      "financial compensation",
      "compensation package"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "coverage",
    "ipa": "/ˈkʌv.ər.ɪdʒ/",
    "fr": "couverture",
    "ex": "The policy offers full coverage.",
    "col": [
      "insurance coverage",
      "full coverage",
      "extend coverage"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "policyholder",
    "ipa": "/ˈpɒl.ə.siˌhəʊl.dər/",
    "fr": "assuré",
    "ex": "The policyholder contacted the insurer.",
    "col": [
      "policyholder information",
      "policyholder benefits"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "beneficiary",
    "ipa": "/ˌben.ɪˈfɪʃ.ər.i/",
    "fr": "bénéficiaire",
    "ex": "The beneficiary received payment.",
    "col": [
      "designated beneficiary",
      "beneficiary information"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "interest",
    "ipa": "/ˈɪn.trəst/",
    "fr": "intérêt",
    "ex": "The account earns interest.",
    "col": [
      "interest rate",
      "compound interest"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "credit",
    "ipa": "/ˈkred.ɪt/",
    "fr": "crédit",
    "ex": "The bank approved the credit application.",
    "col": [
      "credit card",
      "credit limit",
      "credit score"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "debit",
    "ipa": "/ˈdeb.ɪt/",
    "fr": "débit",
    "ex": "The debit appeared on the statement.",
    "col": [
      "debit card",
      "direct debit"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "statement",
    "ipa": "/ˈsteɪt.mənt/",
    "fr": "relevé",
    "ex": "The monthly statement is available online.",
    "col": [
      "bank statement",
      "account statement"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "fraud",
    "ipa": "/frɔːd/",
    "fr": "fraude",
    "ex": "The bank detected fraud.",
    "col": [
      "credit card fraud",
      "fraud investigation"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "financial adviser",
    "ipa": "/faɪˈnæn.ʃəl ədˈvaɪ.zər/",
    "fr": "conseiller financier",
    "ex": "The financial adviser reviewed the portfolio.",
    "col": [
      "independent financial adviser",
      "financial advice"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "portfolio",
    "ipa": "/pɔːtˈfəʊ.li.əʊ/",
    "fr": "portefeuille d'investissements",
    "ex": "The portfolio performed well.",
    "col": [
      "investment portfolio",
      "diversified portfolio",
      "manage a portfolio"
    ],
    "t": "Banque & assurance"
  },
  {
    "w": "accurate",
    "ipa": "/ˈæk.jə.rət/",
    "fr": "précis, exact",
    "ex": "The report contains accurate information.",
    "col": [
      "accurate data",
      "accurate information"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "appropriate",
    "ipa": "/əˈprəʊ.pri.ət/",
    "fr": "approprié",
    "ex": "Please wear appropriate clothing.",
    "col": [
      "appropriate action",
      "appropriate response"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "beneficial",
    "ipa": "/ˌben.ɪˈfɪʃ.əl/",
    "fr": "bénéfique",
    "ex": "The changes were beneficial.",
    "col": [
      "beneficial effect",
      "mutually beneficial"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "capable",
    "ipa": "/ˈkeɪ.pə.bəl/",
    "fr": "capable",
    "ex": "She is capable of managing the project.",
    "col": [
      "capable employee",
      "fully capable"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "consistent",
    "ipa": "/kənˈsɪs.tənt/",
    "fr": "constant, cohérent",
    "ex": "Sales showed consistent growth.",
    "col": [
      "consistent quality",
      "consistent performance"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "current",
    "ipa": "/ˈkʌr.ənt/",
    "fr": "actuel",
    "ex": "Please provide your current address.",
    "col": [
      "current employee",
      "current situation"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "diverse",
    "ipa": "/daɪˈvɜːs/",
    "fr": "diversifié",
    "ex": "The company has a diverse workforce.",
    "col": [
      "diverse team",
      "diverse background"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "durable",
    "ipa": "/ˈdjʊə.rə.bəl/",
    "fr": "durable, résistant",
    "ex": "The equipment is highly durable.",
    "col": [
      "durable product",
      "durable materials"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "essential",
    "ipa": "/ɪˈsen.ʃəl/",
    "fr": "essentiel",
    "ex": "Communication skills are essential.",
    "col": [
      "essential requirement",
      "essential information"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "external",
    "ipa": "/ɪkˈstɜː.nəl/",
    "fr": "externe",
    "ex": "External consultants were hired.",
    "col": [
      "external supplier",
      "external audit"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "internal",
    "ipa": "/ɪnˈtɜː.nəl/",
    "fr": "interne",
    "ex": "The vacancy was filled internally.",
    "col": [
      "internal communication",
      "internal policy"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "mandatory",
    "ipa": "/ˈmæn.də.tər.i/",
    "fr": "obligatoire",
    "ex": "Attendance is mandatory.",
    "col": [
      "mandatory training",
      "mandatory attendance"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "mutual",
    "ipa": "/ˈmjuː.tʃu.əl/",
    "fr": "mutuel",
    "ex": "The agreement was mutually beneficial.",
    "col": [
      "mutual agreement",
      "mutual understanding"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "nationwide",
    "ipa": "/ˌneɪ.ʃənˈwaɪd/",
    "fr": "à l'échelle nationale",
    "ex": "The campaign was launched nationwide.",
    "col": [
      "nationwide service",
      "nationwide network"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "outstanding",
    "ipa": "/aʊtˈstæn.dɪŋ/",
    "fr": "impayé, en suspens ; remarquable, excellent",
    "ex": "Several outstanding invoices remain unpaid.",
    "col": [
      "outstanding balance",
      "outstanding invoice",
      "outstanding performance"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "potential",
    "ipa": "/pəˈten.ʃəl/",
    "fr": "potentiel",
    "ex": "The company contacted potential clients.",
    "col": [
      "potential customer",
      "potential risk"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "previous",
    "ipa": "/ˈpriː.vi.əs/",
    "fr": "précédent",
    "ex": "Please refer to our previous email.",
    "col": [
      "previous experience",
      "previous version"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "relevant",
    "ipa": "/ˈrel.ə.vənt/",
    "fr": "pertinent",
    "ex": "Please provide relevant information.",
    "col": [
      "relevant experience",
      "relevant skills"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "secure",
    "ipa": "/sɪˈkjʊər/",
    "fr": "sécurisé",
    "ex": "The system is secure.",
    "col": [
      "secure payment",
      "secure access"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "unique",
    "ipa": "/juːˈniːk/",
    "fr": "unique",
    "ex": "The company offers a unique service.",
    "col": [
      "unique opportunity",
      "unique feature"
    ],
    "t": "Adjectifs"
  },
  {
    "w": "because",
    "ipa": "/bɪˈkɒz/",
    "fr": "parce que",
    "ex": "The meeting was cancelled because the manager was ill.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "because of",
    "ipa": "/bɪˈkɒz əv/",
    "fr": "à cause de",
    "ex": "The meeting was cancelled because of the storm.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "although",
    "ipa": "/ɔːlˈðəʊ/",
    "fr": "bien que",
    "ex": "Although sales declined, profits remained stable.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "however",
    "ipa": "/haʊˈev.ər/",
    "fr": "cependant",
    "ex": "Sales declined. However, profits remained stable.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "despite",
    "ipa": "/dɪˈspaɪt/",
    "fr": "malgré",
    "ex": "Despite the delay, the project succeeded.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "in spite of",
    "ipa": "/ɪn spaɪt əv/",
    "fr": "malgré",
    "ex": "In spite of the rain, the event continued.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "therefore",
    "ipa": "/ˈðeə.fɔːr/",
    "fr": "par conséquent",
    "ex": "Demand increased; therefore, production was expanded.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "consequently",
    "ipa": "/ˈkɒn.sɪ.kwənt.li/",
    "fr": "par conséquent",
    "ex": "Costs rose. Consequently, prices increased.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "furthermore",
    "ipa": "/ˌfɜː.ðəˈmɔːr/",
    "fr": "de plus",
    "ex": "The proposal is cost-effective. Furthermore, it is easy to implement.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "moreover",
    "ipa": "/mɔːˈrəʊ.vər/",
    "fr": "de plus",
    "ex": "The product is affordable. Moreover, it is durable.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "whereas",
    "ipa": "/weərˈæz/",
    "fr": "alors que",
    "ex": "Sales increased, whereas costs decreased.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "while",
    "ipa": "/waɪl/",
    "fr": "alors que, pendant que",
    "ex": "While profits increased, expenses remained stable.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "during",
    "ipa": "/ˈdjʊə.rɪŋ/",
    "fr": "pendant",
    "ex": "The incident occurred during the meeting.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "since",
    "ipa": "/sɪns/",
    "fr": "depuis / puisque",
    "ex": "She has worked here since 2022.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "for",
    "ipa": "/fɔːr/",
    "fr": "pendant",
    "ex": "She has worked here for three years.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "by",
    "ipa": "/baɪ/",
    "fr": "d'ici",
    "ex": "Please submit the report by Friday.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "until",
    "ipa": "/ənˈtɪl/",
    "fr": "jusqu'à",
    "ex": "The office will remain closed until Monday.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "due to",
    "ipa": "/djuː tuː/",
    "fr": "en raison de",
    "ex": "The flight was delayed due to bad weather.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "owing to",
    "ipa": "/ˈəʊ.ɪŋ tuː/",
    "fr": "en raison de",
    "ex": "The event was cancelled owing to technical issues.",
    "t": "Prépositions & connecteurs",
    "col": []
  },
  {
    "w": "carry out",
    "ipa": "/ˈkæri aʊt/",
    "fr": "effectuer, mener à bien",
    "ex": "The company carried out a survey.",
    "col": [
      "carry out research",
      "carry out an audit",
      "carry out an investigation"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "set up",
    "ipa": "/set ʌp/",
    "fr": "mettre en place",
    "ex": "The IT department set up the new system.",
    "col": [
      "set up a meeting",
      "set up an account",
      "set up equipment"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "take over",
    "ipa": "/teɪk ˈəʊvə/",
    "fr": "reprendre, racheter",
    "ex": "A larger company took over the business.",
    "col": [
      "take over a company",
      "take over responsibilities"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "put off",
    "ipa": "/pʊt ɒf/",
    "fr": "reporter",
    "ex": "The meeting was put off until next week.",
    "col": [
      "put off a meeting",
      "put off a decision"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "fill out",
    "ipa": "/fɪl aʊt/",
    "fr": "remplir (un formulaire)",
    "ex": "Please fill out the application form.",
    "col": [
      "fill out a form",
      "fill out an application"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "hand in",
    "ipa": "/hænd ɪn/",
    "fr": "remettre",
    "ex": "Employees must hand in expense reports.",
    "col": [
      "hand in a report",
      "hand in an application"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "follow up",
    "ipa": "/ˈfɒləʊ ʌp/",
    "fr": "faire un suivi",
    "ex": "The sales team followed up with the client.",
    "col": [
      "follow up on a request",
      "follow up with a customer"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "look into",
    "ipa": "/lʊk ˈɪntuː/",
    "fr": "examiner",
    "ex": "Management will look into the complaint.",
    "col": [
      "look into a problem",
      "look into an issue"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "turn down",
    "ipa": "/tɜːn daʊn/",
    "fr": "refuser",
    "ex": "She turned down the job offer.",
    "col": [
      "turn down an offer",
      "turn down a proposal"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "go over",
    "ipa": "/ɡəʊ ˈəʊvə/",
    "fr": "passer en revue",
    "ex": "Let's go over the report together.",
    "col": [
      "go over a document",
      "go over details"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "bring up",
    "ipa": "/brɪŋ ʌp/",
    "fr": "aborder un sujet",
    "ex": "The issue was brought up during the meeting.",
    "col": [
      "bring up a concern",
      "bring up an issue"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "call off",
    "ipa": "/kɔːl ɒf/",
    "fr": "annuler",
    "ex": "The event was called off.",
    "col": [
      "call off a meeting",
      "call off negotiations"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "find out",
    "ipa": "/faɪnd aʊt/",
    "fr": "découvrir",
    "ex": "We found out about the delay yesterday.",
    "col": [
      "find out information",
      "find out why"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "work out",
    "ipa": "/wɜːk aʊt/",
    "fr": "résoudre, fonctionner",
    "ex": "We worked out a solution.",
    "col": [
      "work out a problem",
      "work out details"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "point out",
    "ipa": "/pɔɪnt aʊt/",
    "fr": "signaler",
    "ex": "The auditor pointed out several issues.",
    "col": [
      "point out a mistake",
      "point out a problem"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "take on",
    "ipa": "/teɪk ɒn/",
    "fr": "prendre en charge",
    "ex": "The department will take on new responsibilities.",
    "col": [
      "take on staff",
      "take on a project"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "back up",
    "ipa": "/bæk ʌp/",
    "fr": "sauvegarder",
    "ex": "Please back up all files.",
    "col": [
      "back up data",
      "back up information"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "check in",
    "ipa": "/tʃek ɪn/",
    "fr": "s'enregistrer",
    "ex": "Passengers must check in online.",
    "col": [
      "check in at a hotel",
      "check in for a flight"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "check out",
    "ipa": "/tʃek aʊt/",
    "fr": "quitter / vérifier",
    "ex": "Guests must check out by noon.",
    "col": [
      "check out of a hotel",
      "check out a website"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "log in",
    "ipa": "/lɒɡ ɪn/",
    "fr": "se connecter",
    "ex": "Users must log in to access the system.",
    "col": [
      "log in to an account",
      "log in securely"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "hand over",
    "ipa": "/hænd ˈəʊvə/",
    "fr": "remettre, transmettre",
    "ex": "He handed over the documents.",
    "col": [
      "hand over responsibilities"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "deal with",
    "ipa": "/diːl wɪð/",
    "fr": "gérer, traiter",
    "ex": "Customer service deals with complaints.",
    "col": [
      "deal with a problem"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "come up with",
    "ipa": "/kʌm ʌp wɪð/",
    "fr": "trouver (une idée)",
    "ex": "The team came up with a solution.",
    "col": [
      "come up with an idea"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "run out of",
    "ipa": "/rʌn aʊt əv/",
    "fr": "être à court de",
    "ex": "The store ran out of stock.",
    "col": [
      "run out of time",
      "run out of stock"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "pick up",
    "ipa": "/pɪk ʌp/",
    "fr": "récupérer",
    "ex": "I will pick up the package.",
    "col": [
      "pick up an order"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "drop off",
    "ipa": "/drɒp ɒf/",
    "fr": "déposer",
    "ex": "The driver dropped off the goods.",
    "col": [
      "drop off a parcel"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "step down",
    "ipa": "/step daʊn/",
    "fr": "démissionner (d'un poste)",
    "ex": "The CEO stepped down.",
    "col": [
      "step down as director"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "sign up for",
    "ipa": "/saɪn ʌp fɔː/",
    "fr": "s'inscrire à",
    "ex": "Staff signed up for workshops.",
    "col": [
      "sign up for a course"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "look forward to",
    "ipa": "/lʊk ˈfɔː.wəd tuː/",
    "fr": "avoir hâte de",
    "ex": "We look forward to hearing from you.",
    "col": [
      "look forward to your reply"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "get back to",
    "ipa": "/ɡet bæk tuː/",
    "fr": "recontacter",
    "ex": "We will get back to you soon.",
    "col": [
      "get back to a client"
    ],
    "t": "Phrasal verbs"
  },
  {
    "w": "ambiguous",
    "fr": "ambigu",
    "ex": "The instructions were ambiguous.",
    "t": "Vocabulaire avancé",
    "ipa": "/æmˈbɪɡ.ju.əs/",
    "col": [
      "ambiguous wording",
      "ambiguous instructions"
    ]
  },
  {
    "w": "benchmark",
    "fr": "référence, étalon",
    "ex": "The company became an industry benchmark.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈbentʃ.mɑːk/",
    "col": [
      "industry benchmark",
      "set a benchmark",
      "benchmark performance"
    ]
  },
  {
    "w": "compensate",
    "fr": "compenser, indemniser",
    "ex": "Employees were compensated for overtime.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈkɒm.pen.seɪt/",
    "col": [
      "compensate employees",
      "compensate for a loss"
    ]
  },
  {
    "w": "confidential",
    "fr": "confidentiel",
    "ex": "This information is confidential.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˌkɒn.fɪˈden.ʃəl/",
    "col": [
      "confidential information",
      "strictly confidential"
    ]
  },
  {
    "w": "constraint",
    "fr": "contrainte",
    "ex": "Budget constraints limited expansion.",
    "t": "Vocabulaire avancé",
    "ipa": "/kənˈstreɪnt/",
    "col": [
      "budget constraint",
      "time constraint"
    ]
  },
  {
    "w": "deteriorate",
    "fr": "se détériorer",
    "ex": "Market conditions deteriorated.",
    "t": "Vocabulaire avancé",
    "ipa": "/dɪˈtɪə.ri.ə.reɪt/",
    "col": [
      "conditions deteriorate",
      "deteriorate rapidly"
    ]
  },
  {
    "w": "drawback",
    "fr": "inconvénient",
    "ex": "One drawback is the high cost.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈdrɔː.bæk/",
    "col": [
      "major drawback",
      "main drawback"
    ]
  },
  {
    "w": "endorse",
    "fr": "approuver, soutenir",
    "ex": "The proposal was endorsed by management.",
    "t": "Vocabulaire avancé",
    "ipa": "/ɪnˈdɔːs/",
    "col": [
      "endorse a proposal",
      "officially endorse"
    ]
  },
  {
    "w": "forecast",
    "fr": "prévision ; prévoir",
    "ex": "Analysts forecast higher sales.",
    "t": "Marketing & ventes",
    "ipa": "/ˈfɔː.kɑːst/",
    "col": [
      "sales forecast",
      "forecast demand",
      "revenue forecast"
    ]
  },
  {
    "w": "hinder",
    "fr": "entraver",
    "ex": "Delays hindered progress.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈhɪn.dər/",
    "col": [
      "hinder progress",
      "hinder growth"
    ]
  },
  {
    "w": "leverage",
    "fr": "tirer parti de",
    "ex": "We can leverage our experience.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈliː.vər.ɪdʒ/",
    "col": [
      "leverage expertise",
      "leverage technology"
    ]
  },
  {
    "w": "offset",
    "fr": "compenser",
    "ex": "Savings offset increased costs.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈɒf.set/",
    "col": [
      "offset costs",
      "offset losses"
    ]
  },
  {
    "w": "outsource",
    "fr": "externaliser",
    "ex": "The company outsourced IT services.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈaʊt.sɔːs/",
    "col": [
      "outsource services",
      "outsource production"
    ]
  },
  {
    "w": "redundancy",
    "fr": "suppression de poste",
    "ex": "Several redundancies were announced.",
    "t": "RH & recrutement",
    "ipa": "/rɪˈdʌn.dən.si/",
    "col": [
      "redundancy package",
      "make an employee redundant",
      "make redundant"
    ]
  },
  {
    "w": "viable",
    "fr": "viable",
    "ex": "The proposal is financially viable.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈvaɪ.ə.bəl/",
    "col": [
      "financially viable",
      "viable option"
    ]
  },
  {
    "w": "alleviate",
    "fr": "atténuer",
    "ex": "Measures alleviated concerns.",
    "t": "Vocabulaire avancé",
    "ipa": "/əˈliː.vi.eɪt/",
    "col": [
      "alleviate concerns",
      "alleviate pressure"
    ]
  },
  {
    "w": "apparent",
    "fr": "évident, manifeste ; apparent, qui semble être (selon le contexte)",
    "ex": "The problem became apparent.",
    "t": "Vocabulaire avancé",
    "ipa": "/əˈpær.ənt/",
    "col": [
      "become apparent",
      "apparent reason"
    ]
  },
  {
    "w": "backlog",
    "fr": "arriéré, retard accumulé",
    "ex": "The company reduced its backlog.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈbæk.lɒɡ/",
    "col": [
      "clear a backlog",
      "order backlog"
    ]
  },
  {
    "w": "compelling",
    "fr": "convaincant",
    "ex": "The report presents compelling evidence.",
    "t": "Vocabulaire avancé",
    "ipa": "/kəmˈpel.ɪŋ/",
    "col": [
      "compelling evidence",
      "compelling argument"
    ]
  },
  {
    "w": "controversial",
    "fr": "controversé",
    "ex": "The decision was controversial.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˌkɒn.trəˈvɜː.ʃəl/",
    "col": [
      "controversial decision",
      "highly controversial"
    ]
  },
  {
    "w": "deficit",
    "fr": "déficit",
    "ex": "The budget showed a deficit.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈdef.ɪ.sɪt/",
    "col": [
      "budget deficit",
      "trade deficit"
    ]
  },
  {
    "w": "surplus",
    "fr": "excédent",
    "ex": "The company reported a surplus.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈsɜː.pləs/",
    "col": [
      "budget surplus",
      "surplus stock"
    ]
  },
  {
    "w": "diversify",
    "fr": "diversifier",
    "ex": "The company diversified its activities.",
    "t": "Vocabulaire avancé",
    "ipa": "/daɪˈvɜː.sɪ.faɪ/",
    "col": [
      "diversify operations",
      "diversify a portfolio"
    ]
  },
  {
    "w": "eliminate",
    "fr": "supprimer",
    "ex": "The company eliminated inefficiencies.",
    "t": "Vocabulaire avancé",
    "ipa": "/ɪˈlɪm.ɪ.neɪt/",
    "col": [
      "eliminate errors",
      "eliminate waste"
    ]
  },
  {
    "w": "emerge",
    "fr": "émerger, apparaître",
    "ex": "New competitors emerged.",
    "t": "Vocabulaire avancé",
    "ipa": "/ɪˈmɜːdʒ/",
    "col": [
      "new issues emerge",
      "emerging market"
    ]
  },
  {
    "w": "exclusive",
    "fr": "exclusif",
    "ex": "Exclusive benefits are offered.",
    "t": "Vocabulaire avancé",
    "ipa": "/ɪkˈskluː.sɪv/",
    "col": [
      "exclusive offer",
      "exclusive rights"
    ]
  },
  {
    "w": "franchise",
    "fr": "franchise",
    "ex": "The restaurant operates as a franchise.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈfræn.tʃaɪz/",
    "col": [
      "franchise agreement",
      "franchise owner"
    ]
  },
  {
    "w": "implementation",
    "fr": "mise en œuvre",
    "ex": "Implementation will begin next month.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˌɪm.plɪ.menˈteɪ.ʃən/",
    "col": [
      "successful implementation",
      "implementation plan"
    ]
  },
  {
    "w": "inevitable",
    "fr": "inévitable",
    "ex": "Some delays were inevitable.",
    "t": "Vocabulaire avancé",
    "ipa": "/ɪˈnev.ɪ.tə.bəl/",
    "col": [
      "inevitable delay",
      "seem inevitable"
    ]
  },
  {
    "w": "innovative",
    "fr": "innovant",
    "ex": "The company launched an innovative product.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈɪn.ə.və.tɪv/",
    "col": [
      "innovative solution",
      "innovative product"
    ]
  },
  {
    "w": "insight",
    "fr": "éclairage, compréhension, enseignement",
    "ex": "The survey provided valuable insights into customer behaviour.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈɪn.saɪt/",
    "col": [
      "valuable insight",
      "gain insight into"
    ]
  },
  {
    "w": "lucrative",
    "fr": "lucratif",
    "ex": "It was a lucrative contract.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈluː.krə.tɪv/",
    "col": [
      "lucrative market",
      "lucrative contract"
    ]
  },
  {
    "w": "minimise",
    "fr": "minimiser",
    "ex": "The goal is to minimise costs.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈmɪn.ɪ.maɪz/",
    "col": [
      "minimise costs",
      "minimise risk"
    ]
  },
  {
    "w": "monopoly",
    "fr": "monopole",
    "ex": "The company held a monopoly.",
    "t": "Vocabulaire avancé",
    "ipa": "/məˈnɒp.əl.i/",
    "col": [
      "hold a monopoly",
      "market monopoly"
    ]
  },
  {
    "w": "obstacle",
    "fr": "obstacle",
    "ex": "Funding was a major obstacle.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈɒb.stə.kəl/",
    "col": [
      "major obstacle",
      "overcome an obstacle"
    ]
  },
  {
    "w": "optimise",
    "fr": "optimiser",
    "ex": "The software optimises performance.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈɒp.tɪ.maɪz/",
    "col": [
      "optimise performance",
      "optimise processes"
    ]
  },
  {
    "w": "prestigious",
    "fr": "prestigieux",
    "ex": "She works for a prestigious firm.",
    "t": "Vocabulaire avancé",
    "ipa": "/preˈstɪdʒ.əs/",
    "col": [
      "prestigious firm",
      "prestigious award"
    ]
  },
  {
    "w": "sustainable",
    "fr": "durable",
    "ex": "The company adopted sustainable practices.",
    "t": "Vocabulaire avancé",
    "ipa": "/səˈsteɪ.nə.bəl/",
    "col": [
      "sustainable growth",
      "sustainable practices"
    ]
  },
  {
    "w": "compliance",
    "fr": "conformité (réglementaire)",
    "ex": "The company must ensure compliance with safety regulations.",
    "t": "Vocabulaire avancé",
    "ipa": "/kəmˈplaɪ.əns/",
    "col": [
      "regulatory compliance",
      "ensure compliance",
      "compliance requirements"
    ]
  },
  {
    "w": "stakeholder",
    "fr": "partie prenante",
    "ex": "All stakeholders were consulted.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈsteɪkˌhəʊl.dər/",
    "col": [
      "key stakeholder",
      "stakeholder engagement"
    ]
  },
  {
    "w": "turnover",
    "fr": "rotation du personnel ; chiffre d'affaires",
    "ex": "Employee turnover has decreased.",
    "t": "Finance & RH",
    "ipa": "/ˈtɜːnˌəʊ.vər/",
    "col": [
      "staff turnover",
      "employee turnover",
      "annual turnover"
    ]
  },
  {
    "w": "streamline",
    "fr": "rationaliser",
    "ex": "The company streamlined its operations.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈstriːm.laɪn/",
    "col": [
      "streamline operations",
      "streamline a process"
    ]
  },
  {
    "w": "waiver",
    "fr": "renonciation, dérogation",
    "ex": "Participants signed a waiver.",
    "t": "Vocabulaire avancé",
    "ipa": "/ˈweɪ.vər/",
    "col": [
      "sign a waiver",
      "waiver of liability"
    ]
  },
  {
    "w": "agenda",
    "ipa": "/əˈdʒen.də/",
    "fr": "ordre du jour",
    "ex": "Please review the agenda before the meeting.",
    "col": [
      "meeting agenda",
      "agenda item",
      "set the agenda",
      "on the agenda"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "minutes",
    "ipa": "/ˈmɪn.ɪts/",
    "fr": "compte rendu (de réunion)",
    "ex": "The secretary took the minutes.",
    "col": [
      "meeting minutes",
      "take the minutes",
      "circulate the minutes"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "venue",
    "ipa": "/ˈven.juː/",
    "fr": "lieu (d'un événement)",
    "ex": "The venue was changed at the last minute.",
    "col": [
      "conference venue",
      "change the venue",
      "book a venue"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "adjourn",
    "ipa": "/əˈdʒɜːn/",
    "fr": "lever la séance",
    "ex": "The meeting was adjourned until Monday.",
    "col": [
      "adjourn a meeting",
      "adjourn until"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "keynote",
    "ipa": "/ˈkiː.nəʊt/",
    "fr": "discours principal",
    "ex": "She gave the keynote speech.",
    "col": [
      "keynote speaker",
      "keynote address"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "handout",
    "ipa": "/ˈhænd.aʊt/",
    "fr": "document distribué",
    "ex": "Handouts were given to all participants.",
    "col": [
      "distribute handouts",
      "distribute a handout",
      "training handout"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "attendee",
    "ipa": "/ə.tenˈdiː/",
    "fr": "participant·e",
    "ex": "All attendees received a badge.",
    "col": [
      "conference attendee",
      "meeting attendee",
      "list of attendees"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "schedule",
    "ipa": "/ˈʃed.juːl/",
    "fr": "planning, emploi du temps",
    "ex": "The schedule is very tight this week.",
    "col": [
      "busy schedule",
      "ahead of schedule"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "postpone",
    "ipa": "/pəˈspəʊn/",
    "fr": "reporter",
    "ex": "The launch was postponed.",
    "col": [
      "postpone a meeting",
      "postpone a decision"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "chair",
    "ipa": "/tʃeər/",
    "fr": "présider",
    "ex": "She chaired the committee.",
    "col": [
      "chair a meeting"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "itinerary",
    "ipa": "/aɪˈtɪn.ər.ər.i/",
    "fr": "itinéraire",
    "ex": "The travel itinerary was sent by email.",
    "col": [
      "travel itinerary",
      "detailed itinerary",
      "change an itinerary"
    ],
    "t": "Voyages d'affaires"
  },
  {
    "w": "boarding pass",
    "ipa": "/ˈbɔː.dɪŋ pɑːs/",
    "fr": "carte d'embarquement",
    "ex": "Please have your boarding pass ready.",
    "col": [
      "print a boarding pass",
      "mobile boarding pass"
    ],
    "t": "Voyages d'affaires"
  },
  {
    "w": "layover",
    "ipa": "/ˈleɪˌəʊ.vər/",
    "fr": "escale",
    "ex": "There is a two-hour layover in Frankfurt.",
    "col": [
      "short layover",
      "long layover"
    ],
    "t": "Voyages d'affaires"
  },
  {
    "w": "reimbursement",
    "ipa": "/ˌriː.ɪmˈbɜːs.mənt/",
    "fr": "remboursement (de frais)",
    "ex": "Submit receipts for reimbursement.",
    "col": [
      "expense reimbursement",
      "claim reimbursement",
      "reimbursement form"
    ],
    "t": "Voyages d'affaires"
  },
  {
    "w": "accommodation",
    "ipa": "/əˌkɒm.əˈdeɪ.ʃən/",
    "fr": "hébergement",
    "ex": "Accommodation is provided for staff.",
    "col": [
      "hotel accommodation",
      "book accommodation",
      "overnight accommodation"
    ],
    "t": "Voyages d'affaires"
  },
  {
    "w": "fare",
    "ipa": "/feər/",
    "fr": "tarif (transport)",
    "ex": "The train fare increased.",
    "col": [
      "train fare",
      "airfare"
    ],
    "t": "Voyages d'affaires"
  },
  {
    "w": "reservation",
    "ipa": "/ˌrez.əˈveɪ.ʃən/",
    "fr": "réservation",
    "ex": "I would like to make a reservation.",
    "col": [
      "hotel reservation",
      "cancel a reservation"
    ],
    "t": "Voyages d'affaires"
  },
  {
    "w": "departure",
    "ipa": "/dɪˈpɑː.tʃər/",
    "fr": "départ",
    "ex": "The departure was delayed.",
    "col": [
      "departure time",
      "departure gate",
      "departure lounge"
    ],
    "t": "Voyages d'affaires"
  },
  {
    "w": "luggage",
    "ipa": "/ˈlʌɡ.ɪdʒ/",
    "fr": "bagages",
    "ex": "Please collect your luggage.",
    "col": [
      "hand luggage",
      "luggage allowance"
    ],
    "t": "Voyages d'affaires"
  },
  {
    "w": "brand",
    "ipa": "/brænd/",
    "fr": "marque",
    "ex": "The brand is well known.",
    "col": [
      "brand awareness",
      "brand image"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "campaign",
    "ipa": "/kæmˈpeɪn/",
    "fr": "campagne",
    "ex": "The advertising campaign was successful.",
    "col": [
      "marketing campaign",
      "launch a campaign"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "discount",
    "ipa": "/ˈdɪs.kaʊnt/",
    "fr": "remise, réduction",
    "ex": "Customers receive a 10% discount.",
    "col": [
      "offer a discount",
      "discount price",
      "bulk discount",
      "seasonal discount"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "retail",
    "ipa": "/ˈriː.teɪl/",
    "fr": "vente au détail",
    "ex": "The product is sold at retail price.",
    "col": [
      "retail store",
      "retail price"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "wholesale",
    "ipa": "/ˈhəʊl.seɪl/",
    "fr": "vente en gros",
    "ex": "They buy at wholesale prices.",
    "col": [
      "wholesale price"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "launch",
    "ipa": "/lɔːntʃ/",
    "fr": "lancement ; lancer",
    "ex": "The product launch is next month.",
    "col": [
      "product launch",
      "launch date"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "quota",
    "ipa": "/ˈkwəʊ.tə/",
    "fr": "quota, objectif",
    "ex": "The sales team met its quota.",
    "col": [
      "sales quota",
      "meet a quota"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "target market",
    "ipa": "/ˈtɑː.ɡɪt ˈmɑː.kɪt/",
    "fr": "marché cible",
    "ex": "Young adults are our target market.",
    "col": [
      "identify a target market",
      "define a target market",
      "reach a target market"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "market share",
    "ipa": "/ˈmɑː.kɪt ʃeər/",
    "fr": "part de marché",
    "ex": "The company gained market share.",
    "col": [
      "increase market share"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "software",
    "ipa": "/ˈsɒft.weər/",
    "fr": "logiciel",
    "ex": "The software needs an update.",
    "col": [
      "software update",
      "accounting software"
    ],
    "t": "Technologie"
  },
  {
    "w": "hardware",
    "ipa": "/ˈhɑːd.weər/",
    "fr": "matériel informatique",
    "ex": "The hardware is outdated.",
    "col": [
      "computer hardware"
    ],
    "t": "Technologie"
  },
  {
    "w": "upgrade",
    "ipa": "noun /ˈʌp.ɡreɪd/ · verb /ʌpˈɡreɪd/",
    "fr": "mise à niveau ; mettre à niveau",
    "ex": "The software upgrade improved performance.",
    "col": [
      "software upgrade",
      "system upgrade",
      "upgrade the software"
    ],
    "t": "Technologie"
  },
  {
    "w": "password",
    "ipa": "/ˈpɑːs.wɜːd/",
    "fr": "mot de passe",
    "ex": "Please reset your password.",
    "col": [
      "strong password",
      "reset a password"
    ],
    "t": "Technologie"
  },
  {
    "w": "database",
    "ipa": "/ˈdeɪ.tə.beɪs/",
    "fr": "base de données",
    "ex": "Customer data is stored in a database.",
    "col": [
      "customer database",
      "update a database"
    ],
    "t": "Technologie"
  },
  {
    "w": "downtime",
    "ipa": "/ˈdaʊn.taɪm/",
    "fr": "temps d'arrêt",
    "ex": "The maintenance caused some downtime.",
    "col": [
      "server downtime",
      "scheduled downtime"
    ],
    "t": "Technologie"
  },
  {
    "w": "breakdown",
    "ipa": "/ˈbreɪk.daʊn/",
    "fr": "panne",
    "ex": "A breakdown delayed production.",
    "col": [
      "equipment breakdown"
    ],
    "t": "Technologie"
  },
  {
    "w": "install",
    "ipa": "/ɪnˈstɔːl/",
    "fr": "installer",
    "ex": "Please install the latest version.",
    "col": [
      "install software"
    ],
    "t": "Technologie"
  },
  {
    "w": "defect",
    "ipa": "/ˈdiː.fekt/",
    "fr": "défaut",
    "ex": "The product had a defect.",
    "col": [
      "manufacturing defect",
      "defect rate",
      "product defect"
    ],
    "t": "Production & qualité"
  },
  {
    "w": "quality control",
    "ipa": "/ˈkwɒl.ə.ti kənˈtrəʊl/",
    "fr": "contrôle qualité",
    "ex": "Quality control rejected the batch.",
    "col": [
      "quality control check"
    ],
    "t": "Production & qualité"
  },
  {
    "w": "maintenance",
    "ipa": "/ˈmeɪn.tən.əns/",
    "fr": "entretien, maintenance",
    "ex": "Regular maintenance is required.",
    "col": [
      "routine maintenance",
      "maintenance costs"
    ],
    "t": "Production & qualité"
  },
  {
    "w": "manufacturer",
    "ipa": "/ˌmæn.jəˈfæk.tʃər.ər/",
    "fr": "fabricant",
    "ex": "The manufacturer issued a recall.",
    "col": [
      "leading manufacturer"
    ],
    "t": "Production & qualité"
  },
  {
    "w": "warranty",
    "ipa": "/ˈwɒr.ən.ti/",
    "fr": "garantie",
    "ex": "The product comes with a warranty.",
    "col": [
      "under warranty",
      "extend a warranty",
      "warranty period"
    ],
    "t": "Production & qualité"
  },
  {
    "w": "recall",
    "ipa": "/rɪˈkɔːl/",
    "fr": "rappel (produit)",
    "ex": "The company issued a product recall.",
    "col": [
      "product recall",
      "issue a recall",
      "recall a product"
    ],
    "t": "Production & qualité"
  },
  {
    "w": "output",
    "ipa": "/ˈaʊt.pʊt/",
    "fr": "production, rendement",
    "ex": "Output increased this quarter.",
    "col": [
      "increase output",
      "production output",
      "daily output",
      "total output"
    ],
    "t": "Production & qualité"
  },
  {
    "w": "specification",
    "ipa": "/ˌspes.ɪ.fɪˈkeɪ.ʃən/",
    "fr": "cahier des charges, spécification",
    "ex": "The product meets all specifications.",
    "col": [
      "technical specifications"
    ],
    "t": "Production & qualité"
  },
  {
    "w": "contract",
    "ipa": "/ˈkɒn.trækt/",
    "fr": "contrat",
    "ex": "Both parties signed the contract.",
    "col": [
      "sign a contract",
      "contract terms"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "clause",
    "ipa": "/klɔːz/",
    "fr": "clause",
    "ex": "The contract contains a confidentiality clause.",
    "col": [
      "contract clause",
      "confidentiality clause",
      "penalty clause"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "agreement",
    "ipa": "/əˈɡriː.mənt/",
    "fr": "accord",
    "ex": "They reached an agreement.",
    "col": [
      "reach an agreement",
      "trade agreement"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "breach",
    "ipa": "/briːtʃ/",
    "fr": "rupture, violation",
    "ex": "This is a breach of contract.",
    "col": [
      "breach of contract"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "liable",
    "ipa": "/ˈlaɪ.ə.bəl/",
    "fr": "responsable (juridiquement)",
    "ex": "The company is liable for damages.",
    "col": [
      "liable for damages",
      "be liable for",
      "held liable"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "terminate",
    "ipa": "/ˈtɜː.mɪ.neɪt/",
    "fr": "résilier, mettre fin à",
    "ex": "Either party may terminate the agreement.",
    "col": [
      "terminate a contract",
      "terminate employment"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "renew",
    "ipa": "/rɪˈnjuː/",
    "fr": "renouveler",
    "ex": "We renewed the contract for a year.",
    "col": [
      "renew a contract",
      "renew a subscription"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "amendment",
    "ipa": "/əˈmend.mənt/",
    "fr": "avenant, modification",
    "ex": "An amendment was added to the contract.",
    "col": [
      "make an amendment",
      "contract amendment"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "obligation",
    "ipa": "/ˌɒb.lɪˈɡeɪ.ʃən/",
    "fr": "obligation",
    "ex": "Both sides met their obligations.",
    "col": [
      "legal obligation",
      "meet an obligation"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "valid",
    "ipa": "/ˈvæl.ɪd/",
    "fr": "valable, valide",
    "ex": "The offer is valid until Friday.",
    "col": [
      "valid until",
      "valid contract"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "feedback",
    "ipa": "/ˈfiːd.bæk/",
    "fr": "retour, avis",
    "ex": "We welcome customer feedback.",
    "col": [
      "customer feedback",
      "positive feedback",
      "gather feedback"
    ],
    "t": "Service client"
  },
  {
    "w": "loyalty",
    "ipa": "/ˈlɔɪ.əl.ti/",
    "fr": "fidélité",
    "ex": "The programme rewards customer loyalty.",
    "col": [
      "customer loyalty",
      "loyalty programme",
      "build loyalty"
    ],
    "t": "Service client"
  },
  {
    "w": "assistance",
    "ipa": "/əˈsɪs.təns/",
    "fr": "aide, assistance",
    "ex": "Thank you for your assistance.",
    "col": [
      "technical assistance",
      "provide assistance"
    ],
    "t": "Service client"
  },
  {
    "w": "representative",
    "ipa": "/ˌrep.rɪˈzen.tə.tɪv/",
    "fr": "représentant·e",
    "ex": "A sales representative will call you.",
    "col": [
      "sales representative",
      "customer representative"
    ],
    "t": "Service client"
  },
  {
    "w": "resolve",
    "ipa": "/rɪˈzɒlv/",
    "fr": "résoudre",
    "ex": "We resolved the issue quickly.",
    "col": [
      "resolve an issue",
      "resolve a complaint"
    ],
    "t": "Service client"
  },
  {
    "w": "satisfaction",
    "ipa": "/ˌsæt.ɪsˈfæk.ʃən/",
    "fr": "satisfaction",
    "ex": "Customer satisfaction is our priority.",
    "col": [
      "customer satisfaction"
    ],
    "t": "Service client"
  },
  {
    "w": "courteous",
    "ipa": "/ˈkɜː.ti.əs/",
    "fr": "courtois, poli",
    "ex": "The staff were very courteous.",
    "col": [
      "courteous service"
    ],
    "t": "Service client"
  },
  {
    "w": "emissions",
    "ipa": "/ɪˈmɪʃ.ənz/",
    "fr": "émissions",
    "ex": "The company reduced its emissions.",
    "col": [
      "carbon emissions",
      "reduce emissions",
      "emission levels"
    ],
    "t": "Environnement & RSE"
  },
  {
    "w": "waste",
    "ipa": "/weɪst/",
    "fr": "déchets ; gaspiller",
    "ex": "The factory reduced its waste.",
    "col": [
      "waste management",
      "reduce waste"
    ],
    "t": "Environnement & RSE"
  },
  {
    "w": "recycling",
    "ipa": "/ˌriːˈsaɪ.klɪŋ/",
    "fr": "recyclage",
    "ex": "The office introduced a recycling programme.",
    "col": [
      "recycling programme",
      "recycling bin"
    ],
    "t": "Environnement & RSE"
  },
  {
    "w": "renewable",
    "ipa": "/rɪˈnjuː.ə.bəl/",
    "fr": "renouvelable",
    "ex": "They invested in renewable energy.",
    "col": [
      "renewable energy",
      "renewable sources"
    ],
    "t": "Environnement & RSE"
  },
  {
    "w": "carbon footprint",
    "ipa": "/ˈkɑː.bən ˈfʊt.prɪnt/",
    "fr": "empreinte carbone",
    "ex": "We aim to reduce our carbon footprint.",
    "col": [
      "reduce a carbon footprint",
      "measure a carbon footprint"
    ],
    "t": "Environnement & RSE"
  },
  {
    "w": "conservation",
    "ipa": "/ˌkɒn.səˈveɪ.ʃən/",
    "fr": "préservation, économie",
    "ex": "Energy conservation saves money.",
    "col": [
      "energy conservation"
    ],
    "t": "Environnement & RSE"
  },
  {
    "w": "premises",
    "ipa": "/ˈprem.ɪs.ɪz/",
    "fr": "locaux",
    "ex": "Smoking is not allowed on the premises.",
    "col": [
      "business premises",
      "on the premises",
      "commercial premises"
    ],
    "t": "Immobilier & locaux"
  },
  {
    "w": "lease",
    "ipa": "/liːs/",
    "fr": "bail ; louer",
    "ex": "The company signed a five-year lease.",
    "col": [
      "sign a lease",
      "commercial lease",
      "renew a lease",
      "lease agreement"
    ],
    "t": "Immobilier & locaux"
  },
  {
    "w": "tenant",
    "ipa": "/ˈten.ənt/",
    "fr": "locataire",
    "ex": "The tenant pays rent monthly.",
    "col": [
      "commercial tenant",
      "tenant agreement"
    ],
    "t": "Immobilier & locaux"
  },
  {
    "w": "rent",
    "ipa": "/rent/",
    "fr": "loyer ; louer",
    "ex": "The monthly rent increased.",
    "col": [
      "pay rent",
      "rent an office"
    ],
    "t": "Immobilier & locaux"
  },
  {
    "w": "facility",
    "ipa": "/fəˈsɪl.ə.ti/",
    "fr": "installation, établissement",
    "ex": "The new facility opens in June.",
    "col": [
      "production facility",
      "sports facility"
    ],
    "t": "Immobilier & locaux"
  },
  {
    "w": "relocate",
    "ipa": "/ˌriːˈləʊ.keɪt/",
    "fr": "déménager (une entreprise)",
    "ex": "The company relocated to Lyon.",
    "col": [
      "relocate offices"
    ],
    "t": "Immobilier & locaux"
  },
  {
    "w": "safety",
    "ipa": "/ˈseɪf.ti/",
    "fr": "sécurité",
    "ex": "Safety is everyone's responsibility.",
    "col": [
      "safety regulations",
      "workplace safety"
    ],
    "t": "Santé & sécurité"
  },
  {
    "w": "hazard",
    "ipa": "/ˈhæz.əd/",
    "fr": "danger, risque",
    "ex": "Report any safety hazard.",
    "col": [
      "fire hazard",
      "health hazard",
      "safety hazard"
    ],
    "t": "Santé & sécurité"
  },
  {
    "w": "precaution",
    "ipa": "/prɪˈkɔː.ʃən/",
    "fr": "précaution",
    "ex": "Take all necessary precautions.",
    "col": [
      "safety precaution",
      "take precautions",
      "necessary precaution"
    ],
    "t": "Santé & sécurité"
  },
  {
    "w": "emergency",
    "ipa": "/ɪˈmɜː.dʒən.si/",
    "fr": "urgence",
    "ex": "Know the emergency exits.",
    "col": [
      "emergency exit",
      "emergency procedure"
    ],
    "t": "Santé & sécurité"
  },
  {
    "w": "evacuation",
    "ipa": "/ɪˌvæk.juˈeɪ.ʃən/",
    "fr": "évacuation",
    "ex": "An evacuation drill is scheduled.",
    "col": [
      "evacuation plan",
      "emergency evacuation",
      "evacuation route"
    ],
    "t": "Santé & sécurité"
  },
  {
    "w": "injury",
    "ipa": "/ˈɪn.dʒər.i/",
    "fr": "blessure",
    "ex": "Report any workplace injury.",
    "col": [
      "workplace injury",
      "prevent injury",
      "serious injury",
      "work-related injury"
    ],
    "t": "Santé & sécurité"
  },
  {
    "w": "regulation",
    "ipa": "/ˌreɡ.jəˈleɪ.ʃən/",
    "fr": "réglementation",
    "ex": "New safety regulations apply.",
    "col": [
      "safety regulations",
      "comply with regulations"
    ],
    "t": "Santé & sécurité"
  },
  {
    "w": "inspection",
    "ipa": "/ɪnˈspek.ʃən/",
    "fr": "inspection, contrôle",
    "ex": "The facility passed inspection.",
    "col": [
      "safety inspection",
      "routine inspection",
      "quality inspection",
      "fail an inspection"
    ],
    "t": "Santé & sécurité"
  },
  {
    "w": "implement",
    "ipa": "/ˈɪm.plɪ.ment/",
    "fr": "mettre en œuvre",
    "ex": "We implemented a new policy.",
    "col": [
      "implement a policy",
      "implement changes"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "ensure",
    "ipa": "/ɪnˈʃɔːr/",
    "fr": "garantir, s'assurer",
    "ex": "Please ensure all forms are signed.",
    "col": [
      "ensure quality",
      "ensure compliance"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "provide",
    "ipa": "/prəˈvaɪd/",
    "fr": "fournir",
    "ex": "We provide training to new staff.",
    "col": [
      "provide support",
      "provide information"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "obtain",
    "ipa": "/əbˈteɪn/",
    "fr": "obtenir",
    "ex": "You must obtain approval first.",
    "col": [
      "obtain approval",
      "obtain a licence"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "maintain",
    "ipa": "/meɪnˈteɪn/",
    "fr": "maintenir, entretenir",
    "ex": "We maintain high standards.",
    "col": [
      "maintain equipment",
      "maintain standards"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "conduct",
    "ipa": "/kənˈdʌkt/",
    "fr": "mener, réaliser",
    "ex": "We conducted a survey.",
    "col": [
      "conduct research",
      "conduct an interview"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "submit",
    "ipa": "/səbˈmɪt/",
    "fr": "soumettre, remettre",
    "ex": "Please submit your application online.",
    "col": [
      "submit a report",
      "submit a request"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "approve",
    "ipa": "/əˈpruːv/",
    "fr": "approuver",
    "ex": "The budget was approved.",
    "col": [
      "approve a request",
      "approve a budget"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "exceed",
    "ipa": "/ɪkˈsiːd/",
    "fr": "dépasser",
    "ex": "Sales exceeded expectations.",
    "col": [
      "exceed expectations",
      "exceed a limit"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "negotiate",
    "ipa": "/nɪˈɡəʊ.ʃi.eɪt/",
    "fr": "négocier",
    "ex": "They negotiated a better price.",
    "col": [
      "negotiate a contract",
      "negotiate terms"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "purchase",
    "ipa": "/ˈpɜː.tʃəs/",
    "fr": "acheter ; achat",
    "ex": "The company purchased new equipment.",
    "col": [
      "purchase order",
      "make a purchase"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "distribute",
    "ipa": "/dɪˈstrɪb.juːt/",
    "fr": "distribuer",
    "ex": "Brochures were distributed to clients.",
    "col": [
      "distribute documents"
    ],
    "t": "Verbes fréquents"
  },
  {
    "w": "approximately",
    "ipa": "/əˈprɒk.sɪ.mət.li/",
    "fr": "environ, approximativement",
    "ex": "The flight takes approximately two hours.",
    "col": [
      "approximately equal"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "recently",
    "ipa": "/ˈriː.sənt.li/",
    "fr": "récemment",
    "ex": "The policy was recently updated.",
    "col": [
      "recently hired"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "temporarily",
    "ipa": "/ˈtem.pər.ər.ə.li/",
    "fr": "temporairement",
    "ex": "The service is temporarily unavailable.",
    "col": [
      "temporarily closed"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "significantly",
    "ipa": "/sɪɡˈnɪf.ɪ.kənt.li/",
    "fr": "de façon significative",
    "ex": "Sales increased significantly.",
    "col": [
      "significantly higher"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "eligible",
    "ipa": "/ˈel.ɪ.dʒə.bəl/",
    "fr": "admissible, éligible",
    "ex": "Employees are eligible for a bonus.",
    "col": [
      "eligible for",
      "eligible candidate"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "prompt",
    "ipa": "/prɒmpt/",
    "fr": "rapide, ponctuel",
    "ex": "Thank you for your prompt reply.",
    "col": [
      "prompt response",
      "prompt payment"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "reasonable",
    "ipa": "/ˈriː.zən.ə.bəl/",
    "fr": "raisonnable",
    "ex": "The price is reasonable.",
    "col": [
      "reasonable price",
      "reasonable request"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "sufficient",
    "ipa": "/səˈfɪʃ.ənt/",
    "fr": "suffisant",
    "ex": "We have sufficient supplies.",
    "col": [
      "sufficient funds",
      "sufficient time"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "reluctant",
    "ipa": "/rɪˈlʌk.tənt/",
    "fr": "réticent",
    "ex": "Customers were reluctant to change.",
    "col": [
      "reluctant to accept"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "willing",
    "ipa": "/ˈwɪl.ɪŋ/",
    "fr": "disposé, prêt à",
    "ex": "She is willing to relocate.",
    "col": [
      "willing to help"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "per diem",
    "ipa": "/ˌpɜː ˈdiː.əm/",
    "fr": "indemnité journalière",
    "ex": "Employees receive a per diem for meals.",
    "col": [
      "daily per diem",
      "per diem allowance"
    ],
    "t": "Voyages d'affaires"
  },
  {
    "w": "brand awareness",
    "ipa": "/brænd əˈweə.nəs/",
    "fr": "notoriété de la marque",
    "ex": "The campaign boosted brand awareness.",
    "col": [
      "raise brand awareness",
      "build brand awareness"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "retailer",
    "ipa": "/ˈriː.teɪ.lər/",
    "fr": "détaillant",
    "ex": "Major retailers stock our products.",
    "col": [
      "online retailer",
      "leading retailer"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "endorsement",
    "ipa": "/ɪnˈdɔːs.mənt/",
    "fr": "recommandation, caution",
    "ex": "The product received a celebrity endorsement.",
    "col": [
      "celebrity endorsement",
      "public endorsement"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "competitor",
    "ipa": "/kəmˈpet.ɪ.tər/",
    "fr": "concurrent",
    "ex": "Our main competitor lowered its prices.",
    "col": [
      "main competitor",
      "direct competitor",
      "outperform a competitor"
    ],
    "t": "Marketing & ventes"
  },
  {
    "w": "backup",
    "ipa": "/ˈbæk.ʌp/",
    "fr": "sauvegarde",
    "ex": "Always keep a backup of your files.",
    "col": [
      "create a backup",
      "backup copy",
      "automatic backup"
    ],
    "t": "Technologie"
  },
  {
    "w": "data breach",
    "ipa": "/ˈdeɪ.tə briːtʃ/",
    "fr": "violation de données",
    "ex": "The company reported a data breach.",
    "col": [
      "a major data breach",
      "prevent a data breach"
    ],
    "t": "Technologie"
  },
  {
    "w": "glitch",
    "ipa": "/ɡlɪtʃ/",
    "fr": "bug, anomalie",
    "ex": "A technical glitch delayed the launch.",
    "col": [
      "technical glitch",
      "software glitch",
      "minor glitch"
    ],
    "t": "Technologie"
  },
  {
    "w": "bandwidth",
    "ipa": "/ˈbænd.wɪdθ/",
    "fr": "bande passante",
    "ex": "Streaming uses a lot of bandwidth.",
    "col": [
      "limited bandwidth",
      "increase bandwidth"
    ],
    "t": "Technologie"
  },
  {
    "w": "device",
    "ipa": "/dɪˈvaɪs/",
    "fr": "appareil",
    "ex": "The app works on any mobile device.",
    "col": [
      "mobile device",
      "electronic device",
      "connect a device"
    ],
    "t": "Technologie"
  },
  {
    "w": "troubleshoot",
    "ipa": "/ˈtrʌb.əl.ʃuːt/",
    "fr": "diagnostiquer, dépanner",
    "ex": "IT will troubleshoot the network issue.",
    "col": [
      "troubleshoot a problem",
      "troubleshoot errors"
    ],
    "t": "Technologie"
  },
  {
    "w": "encryption",
    "ipa": "/ɪnˈkrɪp.ʃən/",
    "fr": "chiffrement",
    "ex": "All data is protected by encryption.",
    "col": [
      "data encryption",
      "strong encryption"
    ],
    "t": "Technologie"
  },
  {
    "w": "protective equipment",
    "ipa": "/prəˈtek.tɪv ɪˈkwɪp.mənt/",
    "fr": "équipement de protection",
    "ex": "Wear protective equipment in the workshop.",
    "col": [
      "personal protective equipment",
      "protective gear"
    ],
    "t": "Santé & sécurité"
  },
  {
    "w": "first aid",
    "ipa": "/ˌfɜːst ˈeɪd/",
    "fr": "premiers secours",
    "ex": "Every floor has a first aid kit.",
    "col": [
      "first aid kit",
      "administer first aid"
    ],
    "t": "Santé & sécurité"
  },
  {
    "w": "assembly line",
    "ipa": "/əˈsem.bli laɪn/",
    "fr": "chaîne de montage",
    "ex": "The assembly line was modernised.",
    "col": [
      "on the assembly line",
      "assembly line worker"
    ],
    "t": "Production & qualité"
  },
  {
    "w": "batch",
    "ipa": "/bætʃ/",
    "fr": "lot",
    "ex": "The faulty batch was recalled.",
    "col": [
      "a batch of",
      "batch number",
      "production batch"
    ],
    "t": "Production & qualité"
  },
  {
    "w": "landlord",
    "ipa": "/ˈlænd.lɔːd/",
    "fr": "propriétaire (bailleur)",
    "ex": "The landlord raised the rent.",
    "col": [
      "contact the landlord",
      "landlord's permission"
    ],
    "t": "Immobilier & locaux"
  },
  {
    "w": "relocation",
    "ipa": "/ˌriː.ləʊˈkeɪ.ʃən/",
    "fr": "déménagement",
    "ex": "The office relocation is planned for June.",
    "col": [
      "office relocation",
      "relocation costs",
      "staff relocation"
    ],
    "t": "Immobilier & locaux"
  },
  {
    "w": "facilities",
    "ipa": "/fəˈsɪl.ə.tiz/",
    "fr": "installations, équipements",
    "ex": "The building offers modern facilities.",
    "col": [
      "office facilities",
      "shared facilities",
      "facilities management"
    ],
    "t": "Immobilier & locaux"
  },
  {
    "w": "sustainability",
    "ipa": "/səˌsteɪ.nəˈbɪl.ə.ti/",
    "fr": "durabilité",
    "ex": "Sustainability is central to our strategy.",
    "col": [
      "environmental sustainability",
      "sustainability goals"
    ],
    "t": "Environnement & RSE"
  },
  {
    "w": "donation",
    "ipa": "/dəʊˈneɪ.ʃən/",
    "fr": "don",
    "ex": "The firm made a donation to charity.",
    "col": [
      "charitable donation",
      "make a donation"
    ],
    "t": "Environnement & RSE"
  },
  {
    "w": "profit margin",
    "ipa": "/ˈprɒf.ɪt ˈmɑː.dʒɪn/",
    "fr": "marge bénéficiaire",
    "ex": "The profit margin narrowed last year.",
    "col": [
      "increase the profit margin",
      "narrow profit margin"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "audit",
    "ipa": "/ˈɔː.dɪt/",
    "fr": "audit",
    "ex": "An external firm conducted the audit.",
    "col": [
      "financial audit",
      "internal audit",
      "carry out an audit"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "onboarding",
    "ipa": "/ˈɒnˌbɔː.dɪŋ/",
    "fr": "intégration (des nouveaux)",
    "ex": "The onboarding process lasts two weeks.",
    "col": [
      "employee onboarding",
      "onboarding process"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "appraisal",
    "ipa": "/əˈpreɪ.zəl/",
    "fr": "évaluation (de performance)",
    "ex": "Annual appraisals are held in December.",
    "col": [
      "performance appraisal",
      "staff appraisal"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "promote",
    "ipa": "/prəˈməʊt/",
    "fr": "promouvoir (un employé)",
    "ex": "He was promoted to team leader.",
    "col": [
      "be promoted",
      "promote an employee"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "workforce",
    "ipa": "/ˈwɜːk.fɔːs/",
    "fr": "effectif, main-d'œuvre",
    "ex": "The company has a global workforce.",
    "col": [
      "skilled workforce",
      "reduce the workforce"
    ],
    "t": "RH & recrutement"
  },
  {
    "w": "enclose",
    "ipa": "/ɪnˈkləʊz/",
    "fr": "joindre (à un courrier)",
    "ex": "Please find enclosed the signed contract.",
    "col": [
      "enclose a document",
      "please find enclosed"
    ],
    "t": "E-mails"
  },
  {
    "w": "consignment",
    "ipa": "/kənˈsaɪn.mənt/",
    "fr": "envoi, cargaison",
    "ex": "The consignment arrived a day early.",
    "col": [
      "a consignment of",
      "incoming consignment"
    ],
    "t": "Logistique"
  },
  {
    "w": "outstanding balance",
    "ipa": "/aʊtˈstæn.dɪŋ ˈbæl.əns/",
    "fr": "solde restant dû",
    "ex": "Please pay the outstanding balance by Friday.",
    "col": [
      "settle an outstanding balance",
      "outstanding balance due"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "waive",
    "ipa": "/weɪv/",
    "fr": "renoncer à percevoir (des frais)",
    "ex": "The hotel agreed to waive the cancellation fee.",
    "col": [
      "waive a fee",
      "waive a charge"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "reimburse",
    "ipa": "/ˌriː.ɪmˈbɜːs/",
    "fr": "rembourser des dépenses",
    "ex": "We will reimburse employees for travel expenses.",
    "col": [
      "reimburse expenses",
      "reimburse someone for costs"
    ],
    "t": "Finance & comptabilité"
  },
  {
    "w": "back order",
    "ipa": "/ˈbæk ˌɔː.dər/",
    "fr": "commande en attente de réapprovisionnement (backorder / back order)",
    "ex": "The replacement part is on back order.",
    "col": [
      "on back order",
      "place a back order"
    ],
    "t": "Logistique"
  },
  {
    "w": "lead time",
    "ipa": "/ˈliːd ˌtaɪm/",
    "fr": "délai entre commande et livraison ou production",
    "ex": "The supplier quoted a two-week lead time.",
    "col": [
      "reduce lead time",
      "production lead time"
    ],
    "t": "Logistique"
  },
  {
    "w": "comply",
    "ipa": "/kəmˈplaɪ/",
    "fr": "se conformer",
    "ex": "All contractors must comply with safety regulations.",
    "col": [
      "comply with regulations",
      "comply with requirements"
    ],
    "t": "Droit & contrats"
  },
  {
    "w": "tentative",
    "ipa": "/ˈten.tə.tɪv/",
    "fr": "provisoire, non confirmé",
    "ex": "We have set a tentative date for the meeting.",
    "col": [
      "tentative date",
      "tentative agreement"
    ],
    "t": "Bureau & réunions"
  },
  {
    "w": "eventually",
    "ipa": "/ɪˈven.tʃu.ə.li/",
    "fr": "finalement, à terme (et non éventuellement)",
    "ex": "The supplier eventually delivered the missing items.",
    "col": [
      "eventually arrive",
      "eventually agree"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "actually",
    "ipa": "/ˈæk.tʃu.ə.li/",
    "fr": "en fait (et non actuellement)",
    "ex": "The invoice is actually due next week.",
    "col": [
      "actually need",
      "actually cost"
    ],
    "t": "Adverbes & adjectifs"
  },
  {
    "w": "comprehensive",
    "ipa": "/ˌkɒm.prɪˈhen.sɪv/",
    "fr": "complet, exhaustif (et non compréhensif)",
    "ex": "The auditor prepared a comprehensive report.",
    "col": [
      "comprehensive review",
      "comprehensive report"
    ],
    "t": "Adjectifs"
  }
];
window.TOEIC_BANK.QUESTIONS = [
  {
    "id": "A01-001",
    "dom": "Grammaire",
    "skill": "Subject-Verb Agreement",
    "stem": "The manager ____ responsible for the project.",
    "opts": [
      "is",
      "are",
      "were",
      "have been"
    ],
    "a": 0,
    "why": "Le sujet singulier the manager exige is.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Are s’accorde avec un sujet pluriel ou you, non the manager."
      },
      "2": {
        "t": "temps",
        "note": "Were n’est pas le prétérit ordinaire d’un sujet singulier ; il faudrait was."
      },
      "3": {
        "t": "temps",
        "note": "Have been exige un sujet pluriel ou I/you ; au present perfect avec ce sujet, ce serait has been."
      }
    }
  },
  {
    "id": "A01-003",
    "dom": "Grammaire",
    "skill": "Subject-Verb Agreement",
    "stem": "The list of applicants ____ available online.",
    "opts": [
      "are",
      "is",
      "were",
      "have"
    ],
    "a": 1,
    "why": "Is s’accorde avec le noyau singulier list.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Are est pluriel ; le sujet est the list et non applicants."
      },
      "2": {
        "t": "forme",
        "note": "Were est une forme passée plurielle ; une affirmation au passé avec the list demanderait was."
      },
      "3": {
        "t": "temps",
        "note": "Have ne peut pas introduire à lui seul l’adjectif available ; un perfect copulatif demanderait has been."
      }
    }
  },
  {
    "id": "A03-001",
    "dom": "Grammaire",
    "skill": "Each / Every",
    "stem": "Each employee ____ a company badge.",
    "opts": [
      "have",
      "are having",
      "has",
      "having"
    ],
    "a": 2,
    "why": "Has s’accorde avec each employee, sujet singulier.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Have ne s’accorde pas avec each employee, sujet singulier."
      },
      "1": {
        "t": "sens",
        "note": "Are est pluriel ; en outre, have au sens de possession s’emploie normalement au présent simple."
      },
      "3": {
        "t": "forme",
        "note": "Having n’est pas un verbe conjugué ; la phrase principale en exige un."
      }
    }
  },
  {
    "id": "A05-002",
    "dom": "Grammaire",
    "skill": "The number of",
    "stem": "The number of complaints ____ increasing.",
    "opts": [
      "are",
      "were",
      "have been",
      "is"
    ],
    "a": 3,
    "why": "Is s’accorde avec the number of complaints, dont le noyau est number.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Are ne s’accorde pas avec the number, singulier."
      },
      "1": {
        "t": "forme",
        "note": "Were serait pluriel dans une déclaration au passé ; le sujet est the number."
      },
      "2": {
        "t": "forme",
        "note": "Have been est pluriel ; la forme singulière serait has been."
      }
    }
  },
  {
    "id": "B01-001",
    "dom": "Grammaire",
    "skill": "Gérondif après préposition",
    "stem": "Thank you for ____ the meeting.",
    "opts": [
      "attending",
      "attend",
      "attended",
      "attends"
    ],
    "a": 0,
    "why": "Attending est la forme en -ing exigée après la préposition for.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Attend est une base verbale, non la forme nominale attendue après for."
      },
      "2": {
        "t": "temps",
        "note": "Attended est un participe passé/prétérit, non un gérondif."
      },
      "3": {
        "t": "forme",
        "note": "Attends est une forme conjuguée de troisième personne ; on ne conjugue pas ainsi après for."
      }
    }
  },
  {
    "id": "B05-001",
    "dom": "Grammaire",
    "skill": "Infinitif après decide",
    "stem": "The company decided ____ a new supplier.",
    "opts": [
      "hire",
      "to hire",
      "hiring",
      "hired"
    ],
    "a": 1,
    "why": "Decide to + base verbale est la construction correcte.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Decide ne se construit pas directement avec la base hire."
      },
      "2": {
        "t": "forme",
        "note": "Decide n’est pas suivi directement d’un gérondif pour annoncer une décision d’agir."
      },
      "3": {
        "t": "forme",
        "note": "Hired est du passé/participe ; le complément de decided doit être un infinitif."
      }
    }
  },
  {
    "id": "C01-001",
    "dom": "Grammaire",
    "skill": "Voix passive",
    "stem": "The report ____ yesterday.",
    "opts": [
      "submitted",
      "submitting",
      "was submitted",
      "has submit"
    ],
    "a": 2,
    "why": "Was submitted est le passif au prétérit : le rapport a été remis hier.",
    "dx": {
      "0": {
        "t": "temps",
        "note": "Submitted seul est un prétérit actif qui ferait du rapport l’auteur de la soumission."
      },
      "1": {
        "t": "forme",
        "note": "Submitting est une forme non conjuguée ; il manque le verbe qui porte le temps et la voix."
      },
      "3": {
        "t": "temps",
        "note": "Has submit est incorrect : le perfect exige un participe passé, et le passif has been submitted."
      }
    }
  },
  {
    "id": "C02-001",
    "dom": "Grammaire",
    "skill": "Modal passif",
    "stem": "The form must ____ by every applicant before Friday.",
    "opts": [
      "complete",
      "completed",
      "be complete",
      "be completed"
    ],
    "a": 3,
    "why": "Must be completed = modal + be + participe passé ; every applicant est l’agent.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Must complete est actif : le formulaire ne peut pas remplir lui-même quelque chose et by every applicant indique l’agent."
      },
      "1": {
        "t": "forme",
        "note": "Must completed omet be et met un participe après le modal au lieu d’une base verbale."
      },
      "2": {
        "t": "forme",
        "note": "Be complete décrit un état ; by every applicant exige une action effectuée par chacun, non cet adjectif."
      }
    }
  },
  {
    "id": "D03-001",
    "dom": "Connecteurs",
    "skill": "By vs Until",
    "stem": "Please submit your application ____ Friday.",
    "opts": [
      "by",
      "until",
      "during",
      "since"
    ],
    "a": 0,
    "why": "By fixe la date limite : au plus tard vendredi.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Until marque la durée continue jusqu’à vendredi ; submit est un événement ponctuel."
      },
      "2": {
        "t": "sens",
        "note": "During demande une période et signifie pendant ; il ne signifie pas au plus tard."
      },
      "3": {
        "t": "sens",
        "note": "Since exprime un point de départ dans le passé, pas une échéance future."
      }
    }
  },
  {
    "id": "D05-001",
    "dom": "Connecteurs",
    "skill": "Despite vs Although",
    "stem": "____ the delay, the project was completed.",
    "opts": [
      "Although",
      "Despite",
      "Because",
      "While"
    ],
    "a": 1,
    "why": "Despite introduit le nom the delay et exprime la concession.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Although introduit une proposition avec sujet et verbe, pas le groupe nominal the delay."
      },
      "2": {
        "t": "sens",
        "note": "Because demande une proposition : because the project was delayed ; devant un nom, because of."
      },
      "3": {
        "t": "forme",
        "note": "While demande une proposition ; il ne peut pas introduire the delay seul."
      }
    }
  },
  {
    "id": "D06-001",
    "dom": "Connecteurs",
    "skill": "Because vs Because of",
    "stem": "The flight was cancelled ____ bad weather.",
    "opts": [
      "because",
      "although",
      "because of",
      "while"
    ],
    "a": 2,
    "why": "Because of + nom exprime la cause de l’annulation.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Because doit être suivi d’une proposition complète, par exemple because the weather was bad."
      },
      "1": {
        "t": "forme",
        "note": "Although introduit une concession et nécessite sujet et verbe."
      },
      "3": {
        "t": "sens",
        "note": "While introduit une proposition temporelle ou contrastive, non bad weather seul."
      }
    }
  },
  {
    "id": "E04-001",
    "dom": "Collocations",
    "skill": "Meetings",
    "stem": "The board will ____ a meeting next week.",
    "opts": [
      "catch",
      "realise",
      "support",
      "hold"
    ],
    "a": 3,
    "why": "Hold a meeting signifie tenir/organiser une réunion.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Catch signifie attraper ou prendre un transport ; on ne catch pas une réunion."
      },
      "1": {
        "t": "sens",
        "note": "Realise signifie prendre conscience ou réaliser un projet, pas organiser une réunion."
      },
      "2": {
        "t": "sens",
        "note": "Support signifie soutenir ; il ne signifie pas tenir une réunion."
      }
    }
  },
  {
    "id": "E08-001",
    "dom": "Collocations",
    "skill": "Logistique",
    "stem": "The shipment arrived ahead of ____.",
    "opts": [
      "schedule",
      "planning",
      "organisation",
      "programme"
    ],
    "a": 0,
    "why": "Ahead of schedule signifie avant l’échéance prévue.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Planning désigne la planification, non l’expression de l’avance sur un calendrier."
      },
      "2": {
        "t": "sens",
        "note": "Organisation désigne une structure ou l’organisation d’une activité."
      },
      "3": {
        "t": "sens",
        "note": "Programme désigne un programme d’activités, non la locution usuelle pour une livraison en avance."
      }
    }
  },
  {
    "id": "E09-001",
    "dom": "Collocations",
    "skill": "Service client",
    "stem": "A dissatisfied customer requested a solution by submitting a formal ____ about the poor service.",
    "opts": [
      "compliment",
      "complaint",
      "dissatisfaction",
      "regret"
    ],
    "a": 1,
    "why": "Submit a complaint signifie déposer une réclamation.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Compliment désigne un éloge ; ce client mécontent demande au contraire une solution à un problème."
      },
      "2": {
        "t": "sens",
        "note": "Dissatisfaction désigne le mécontentement ; on l’exprime, on dépose une complaint."
      },
      "3": {
        "t": "sens",
        "note": "Regret désigne le regret ; submit a regret n’est pas l’expression d’une réclamation."
      }
    },
    "legacyStem": "A customer submitted a ____."
  },
  {
    "id": "E10-001",
    "dom": "Collocations",
    "skill": "Décisions",
    "stem": "After reviewing all the evidence, the committee will ____ its final decision.",
    "opts": [
      "perform",
      "conduct",
      "make",
      "attend"
    ],
    "a": 2,
    "why": "Make a decision signifie prendre une décision (take a decision est aussi possible en anglais britannique).",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Perform s’emploie avec une tâche, une opération ou une performance, pas une décision."
      },
      "1": {
        "t": "sens",
        "note": "Conduct s’emploie notamment avec an investigation ou a survey."
      },
      "3": {
        "t": "sens",
        "note": "Attend signifie assister à un événement, non prendre une décision."
      }
    }
  },
  {
    "id": "E10-002",
    "dom": "Collocations",
    "skill": "Responsabilité",
    "stem": "Managers must ____ responsibility for their teams when problems arise.",
    "opts": [
      "perform",
      "attend",
      "raise",
      "take"
    ],
    "a": 3,
    "why": "Take responsibility for signifie assumer la responsabilité de.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Perform signifie effectuer une tâche ; on assume une responsabilité plutôt qu’on ne l’effectue."
      },
      "1": {
        "t": "sens",
        "note": "Attend signifie être présent à un événement ou s’occuper de quelqu’un avec to."
      },
      "2": {
        "t": "sens",
        "note": "Raise signifie soulever ou augmenter ; il ne signifie pas assumer la responsabilité."
      }
    }
  },
  {
    "id": "E11-001",
    "dom": "Collocations",
    "skill": "Délais",
    "stem": "The team worked overtime to ____ the deadline and submit the bid on time.",
    "opts": [
      "meet",
      "perform",
      "attend",
      "conduct"
    ],
    "a": 0,
    "why": "Meet a deadline signifie respecter une échéance.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Perform signifie effectuer une tâche ; une échéance n’est pas une tâche à exécuter."
      },
      "2": {
        "t": "sens",
        "note": "Attend signifie assister à un événement ; le délai doit être respecté."
      },
      "3": {
        "t": "sens",
        "note": "Conduct signifie mener une activité ou une enquête, non respecter une échéance."
      }
    }
  },
  {
    "id": "E11-002",
    "dom": "Collocations",
    "skill": "Négociation",
    "stem": "After long talks, both sides finally ____ an agreement.",
    "opts": [
      "performed",
      "reached",
      "attended",
      "delivered"
    ],
    "a": 1,
    "why": "Reach an agreement signifie parvenir à un accord.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Perform signifie exécuter une tâche, pas parvenir à un accord."
      },
      "2": {
        "t": "sens",
        "note": "Attend signifie assister à un événement ; un accord n’est pas une réunion."
      },
      "3": {
        "t": "sens",
        "note": "Deliver signifie livrer/remettre quelque chose, non parvenir à un compromis."
      }
    }
  },
  {
    "id": "E12-001",
    "dom": "Collocations",
    "skill": "Commandes",
    "stem": "The customer would like to ____ an order for 200 units.",
    "opts": [
      "attend",
      "reach",
      "place",
      "conduct"
    ],
    "a": 2,
    "why": "Place an order signifie passer une commande.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Attend signifie assister à un événement, pas commander."
      },
      "1": {
        "t": "sens",
        "note": "Reach signifie atteindre un objectif ou un accord, pas passer une commande."
      },
      "3": {
        "t": "sens",
        "note": "Conduct signifie mener une activité, une enquête ou une expérience."
      }
    }
  },
  {
    "id": "E12-002",
    "dom": "Collocations",
    "skill": "Communication",
    "stem": "The campaign aims to ____ awareness of the new policy.",
    "opts": [
      "reach",
      "attend",
      "conduct",
      "raise"
    ],
    "a": 3,
    "why": "Raise awareness of signifie faire mieux connaître ou sensibiliser à.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Reach signifie atteindre une cible ; on accroît la prise de conscience avec raise."
      },
      "1": {
        "t": "sens",
        "note": "Attend signifie assister à un événement, non sensibiliser."
      },
      "2": {
        "t": "sens",
        "note": "Conduct signifie mener une enquête ou une activité."
      }
    }
  },
  {
    "id": "E13-001",
    "dom": "Collocations",
    "skill": "Études de marché",
    "stem": "Next month, the marketing team will ____ a survey of existing clients to measure satisfaction.",
    "opts": [
      "conduct",
      "raise",
      "attend",
      "reach"
    ],
    "a": 0,
    "why": "Conduct a survey signifie réaliser une enquête.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Raise s’emploie avec awareness, funds ou a question, non pour mener une enquête."
      },
      "2": {
        "t": "sens",
        "note": "Attend signifie assister à un événement ; l’équipe mène ici l’enquête."
      },
      "3": {
        "t": "sens",
        "note": "Reach signifie atteindre une cible, non administrer une enquête."
      }
    }
  },
  {
    "id": "E13-002",
    "dom": "Collocations",
    "skill": "Produits",
    "stem": "The company plans to ____ a new product next quarter.",
    "opts": [
      "raise",
      "launch",
      "throw",
      "lift"
    ],
    "a": 1,
    "why": "Launch a product signifie lancer un produit sur le marché.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Raise signifie augmenter ou soulever ; on raise funds, pas un nouveau produit."
      },
      "2": {
        "t": "sens",
        "note": "Throw signifie jeter ou lancer physiquement, non commercialiser."
      },
      "3": {
        "t": "sens",
        "note": "Lift signifie soulever ou lever ; il ne signifie pas mettre un produit sur le marché."
      }
    }
  },
  {
    "id": "E14-001",
    "dom": "Collocations",
    "skill": "Clientèle",
    "stem": "Lower prices help ____ new customers.",
    "opts": [
      "call",
      "invite",
      "attract",
      "gather"
    ],
    "a": 2,
    "why": "Attract customers signifie attirer des clients grâce à un avantage commercial.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Call signifie appeler ; les prix bas ne téléphonent pas aux clients."
      },
      "1": {
        "t": "sens",
        "note": "Invite signifie inviter explicitement ; le mécanisme des prix est d’attirer des acheteurs."
      },
      "3": {
        "t": "sens",
        "note": "Gather signifie rassembler ; le contexte concerne l’attrait commercial, non un rassemblement."
      }
    }
  },
  {
    "id": "E14-002",
    "dom": "Collocations",
    "skill": "Service client",
    "stem": "Customer-service staff are trained to ____ complaints professionally and find a solution.",
    "opts": [
      "hold",
      "reach",
      "attend",
      "handle"
    ],
    "a": 3,
    "why": "Handle complaints signifie gérer les réclamations et chercher une solution.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Hold signifie tenir ou détenir ; les réclamations doivent être traitées."
      },
      "1": {
        "t": "sens",
        "note": "Reach signifie atteindre ; il ne décrit pas la gestion d’une réclamation."
      },
      "2": {
        "t": "sens",
        "note": "Attend seul signifie assister à ; attend to a complaint serait possible, mais to manque ici."
      }
    }
  },
  {
    "id": "E15-001",
    "dom": "Collocations",
    "skill": "Événements",
    "stem": "Over 300 delegates are expected to ____ the annual conference in person.",
    "opts": [
      "attend",
      "assist",
      "schedule",
      "postpone"
    ],
    "a": 0,
    "why": "Attend a conference signifie assister à une conférence.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Assist signifie aider ; en anglais, assister à un événement se traduit par attend."
      },
      "2": {
        "t": "sens",
        "note": "Schedule signifie programmer ; les 300 délégués viennent en personne, ils ne fixent pas la date."
      },
      "3": {
        "t": "sens",
        "note": "Postpone signifie reporter ; ce n’est pas le rôle de délégués qui viennent assister à l’événement."
      }
    }
  },
  {
    "id": "E15-002",
    "dom": "Collocations",
    "skill": "Présentations",
    "stem": "She will ____ a presentation to the board on Monday.",
    "opts": [
      "tell",
      "give",
      "say",
      "speak"
    ],
    "a": 1,
    "why": "Give a presentation signifie faire une présentation.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Tell introduit une personne ou un récit : tell a story, mais non tell a presentation."
      },
      "2": {
        "t": "sens",
        "note": "Say introduit des paroles ou un propos, non une présentation en tant qu’activité."
      },
      "3": {
        "t": "sens",
        "note": "Speak s’emploie par exemple dans speak to the board, pas speak a presentation."
      }
    }
  },
  {
    "id": "E16-001",
    "dom": "Collocations",
    "skill": "Contrats",
    "stem": "After the final legal review, both parties are ready to ____ the contract.",
    "opts": [
      "attend",
      "conduct",
      "sign",
      "reach"
    ],
    "a": 2,
    "why": "Sign a contract signifie apposer sa signature pour formaliser le contrat.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Attend signifie assister ; un contrat n’est pas un événement auquel on assiste."
      },
      "1": {
        "t": "sens",
        "note": "Conduct signifie mener une activité, non signer un document."
      },
      "3": {
        "t": "sens",
        "note": "Reach s’emploie avec an agreement, mais sign avec le document contractuel final."
      }
    }
  },
  {
    "id": "E16-002",
    "dom": "Collocations",
    "skill": "Recrutement",
    "stem": "We need to ____ the vacant position before the new project starts.",
    "opts": [
      "finish",
      "arrange",
      "attend",
      "fill"
    ],
    "a": 3,
    "why": "Fill a vacant position signifie pourvoir un poste vacant.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Finish signifie terminer un travail ; un poste vacant doit être pourvu."
      },
      "1": {
        "t": "sens",
        "note": "Arrange signifie organiser une activité, non recruter pour un poste vacant."
      },
      "2": {
        "t": "sens",
        "note": "Attend signifie assister à un événement."
      }
    }
  },
  {
    "id": "E17-001",
    "dom": "Collocations",
    "skill": "Ventes",
    "stem": "The promotion is designed to ____ sales.",
    "opts": [
      "boost",
      "grow up",
      "raise up",
      "high"
    ],
    "a": 0,
    "why": "Boost sales signifie stimuler fortement les ventes.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Grow up signifie grandir au sens de devenir adulte ; grow sales, sans up, serait possible."
      },
      "2": {
        "t": "sens",
        "note": "Raise up signifie soulever ou élever physiquement ; raise sales sans up serait plus envisageable."
      },
      "3": {
        "t": "sens",
        "note": "High est un adjectif ou adverbe, non un verbe transitif ici."
      }
    }
  },
  {
    "id": "E17-002",
    "dom": "Collocations",
    "skill": "Coûts",
    "stem": "The new process will help the firm ____ costs.",
    "opts": [
      "lower down",
      "cut",
      "decrease down",
      "short"
    ],
    "a": 1,
    "why": "Cut costs signifie réduire les coûts.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Lower down désigne plutôt un déplacement vers le bas ; lower costs sans down serait correct."
      },
      "2": {
        "t": "sens",
        "note": "Decrease costs serait possible sans down ; decrease down costs n’est pas la construction."
      },
      "3": {
        "t": "sens",
        "note": "Short est un adjectif ; short costs ne signifie pas réduire les coûts."
      }
    }
  },
  {
    "id": "E18-001",
    "dom": "Collocations",
    "skill": "Adjectif + nom",
    "stem": "Allow extra travel time because of ____ traffic.",
    "opts": [
      "strong",
      "big",
      "heavy",
      "large"
    ],
    "a": 2,
    "why": "Heavy traffic signifie une circulation dense, susceptible de ralentir le trajet.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Strong qualifie par exemple un vent ou un argument, pas la densité de la circulation."
      },
      "1": {
        "t": "sens",
        "note": "Big ne s’emploie pas normalement pour quantifier du trafic routier."
      },
      "3": {
        "t": "sens",
        "note": "Large qualifie une taille ou un ensemble ; on dit heavy traffic ou a large volume of traffic."
      }
    }
  },
  {
    "id": "E18-002",
    "dom": "Collocations",
    "skill": "Adjectif + nom",
    "stem": "Our company offers ____ prices to stay ahead.",
    "opts": [
      "concurrent",
      "competing",
      "rival",
      "competitive"
    ],
    "a": 3,
    "why": "Competitive prices sont des prix suffisamment attractifs par rapport à la concurrence.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Concurrent signifie simultané, non avantageux face à la concurrence."
      },
      "1": {
        "t": "sens",
        "note": "Competing décrit des offres qui sont en concurrence entre elles ; le prix attractif est competitive."
      },
      "2": {
        "t": "sens",
        "note": "Rival qualifie un concurrent ou son offre, pas le caractère avantageux des prix."
      }
    }
  },
  {
    "id": "E18-003",
    "dom": "Collocations",
    "skill": "Adjectif + nom",
    "stem": "Check that your passport has not expired. It must be ____ before you travel.",
    "opts": [
      "valid",
      "valuable",
      "available",
      "value"
    ],
    "a": 0,
    "why": "Valid signifie en cours de validité, donc non expiré.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Valuable signifie précieux ou de grande valeur, pas en cours de validité."
      },
      "2": {
        "t": "sens",
        "note": "Available signifie disponible ; cela ne garantit pas que le passeport soit encore valable."
      },
      "3": {
        "t": "sens",
        "note": "Value est un nom ou un verbe ; après be on attend ici un adjectif."
      }
    },
    "legacyStem": "Make sure your passport is ____ before travelling."
  },
  {
    "id": "E18-004",
    "dom": "Collocations",
    "skill": "Adjectif + nom",
    "stem": "There is no spare time between tasks: we are working to a very ____ schedule this month.",
    "opts": [
      "narrow",
      "tight",
      "loose",
      "wide"
    ],
    "a": 1,
    "why": "Tight schedule signifie un calendrier serré, sans marge de temps.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Narrow signifie étroit, mais ne décrit pas usuellement un calendrier chargé."
      },
      "2": {
        "t": "sens",
        "note": "Loose schedule signifierait un programme flexible, contraire à no spare time."
      },
      "3": {
        "t": "sens",
        "note": "Wide signifie large au sens de largeur ou d’étendue, pas serré dans le temps."
      }
    },
    "legacyStem": "We are working to a very ____ schedule this month."
  },
  {
    "id": "E19-001",
    "dom": "Collocations",
    "skill": "Expressions figées",
    "stem": "Please confirm your attendance ____ advance.",
    "opts": [
      "on",
      "at",
      "in",
      "by"
    ],
    "a": 2,
    "why": "In advance signifie avant le moment prévu, à l’avance.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "On advance n’est pas la locution signifiant à l’avance."
      },
      "1": {
        "t": "sens",
        "note": "At advance n’est pas la locution idiomatique."
      },
      "3": {
        "t": "sens",
        "note": "By advance n’est pas la locution usuelle ; by introduit généralement une échéance précise."
      }
    }
  },
  {
    "id": "E19-002",
    "dom": "Collocations",
    "skill": "Expressions figées",
    "stem": "Mr. Diaz is ____ charge of the logistics team.",
    "opts": [
      "on",
      "at",
      "under",
      "in"
    ],
    "a": 3,
    "why": "In charge of signifie responsable de.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "On charge of n’est pas l’expression correcte."
      },
      "1": {
        "t": "sens",
        "note": "At charge of n’est pas une expression anglaise usuelle."
      },
      "2": {
        "t": "sens",
        "note": "Under the charge of signifierait sous la responsabilité de, mais under charge of ne décrit pas le responsable."
      }
    }
  },
  {
    "id": "E19-003",
    "dom": "Collocations",
    "skill": "Expressions figées",
    "stem": "I'm writing ____ behalf of the marketing department.",
    "opts": [
      "on",
      "for",
      "at",
      "by"
    ],
    "a": 0,
    "why": "On behalf of signifie au nom de ou pour le compte de.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "For behalf of n’est pas une locution standard ; for the marketing department serait une autre construction."
      },
      "2": {
        "t": "sens",
        "note": "At behalf of n’est pas la locution standard."
      },
      "3": {
        "t": "sens",
        "note": "By behalf of n’est pas la construction idiomatique."
      }
    }
  },
  {
    "id": "E19-004",
    "dom": "Collocations",
    "skill": "Expressions figées",
    "stem": "The delivery arrived right ____ schedule.",
    "opts": [
      "in",
      "on",
      "at",
      "by"
    ],
    "a": 1,
    "why": "On schedule signifie conformément au calendrier prévu.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "In schedule n’est pas l’expression pour arriver dans les temps."
      },
      "2": {
        "t": "sens",
        "note": "At schedule n’est pas l’expression usuelle."
      },
      "3": {
        "t": "sens",
        "note": "By schedule n’est pas la locution idiomatique pour une arrivée dans les temps."
      }
    }
  },
  {
    "id": "E20-001",
    "dom": "Collocations",
    "skill": "Réunions",
    "stem": "Could you ____ the minutes during the meeting, recording the decisions as they are made?",
    "opts": [
      "make",
      "bring",
      "take",
      "hold"
    ],
    "a": 2,
    "why": "Take the minutes signifie rédiger le compte rendu officiel d’une réunion.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Make the minutes n’est pas la tournure standard pour prendre les notes officielles."
      },
      "1": {
        "t": "sens",
        "note": "Bring the minutes signifierait apporter un compte rendu existant, non consigner les décisions en cours."
      },
      "3": {
        "t": "sens",
        "note": "Hold signifie tenir une réunion, mais il ne s’emploie pas pour consigner ses décisions."
      }
    },
    "legacyStem": "Could you ____ the minutes during the meeting?"
  },
  {
    "id": "E20-002",
    "dom": "Collocations",
    "skill": "Finance",
    "stem": "The startup managed to ____ funds from several investors for its expansion.",
    "opts": [
      "attend",
      "hold",
      "conduct",
      "raise"
    ],
    "a": 3,
    "why": "Raise funds signifie lever des fonds auprès de sources de financement.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Attend signifie assister à un événement, non obtenir de l’argent."
      },
      "1": {
        "t": "sens",
        "note": "Hold funds signifie détenir des fonds, pas les obtenir auprès d’investisseurs."
      },
      "2": {
        "t": "sens",
        "note": "Conduct signifie mener une activité ou une enquête."
      }
    }
  },
  {
    "id": "E20-003",
    "dom": "Collocations",
    "skill": "Objectifs",
    "stem": "The sales team easily ____ their targets this year.",
    "opts": [
      "met",
      "reached up",
      "arrived",
      "gained"
    ],
    "a": 0,
    "why": "Meet a target signifie atteindre un objectif ; met est le prétérit de meet.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Reach a target serait correct sans up ; reached up their targets ne convient pas."
      },
      "2": {
        "t": "sens",
        "note": "Arrive est normalement intransitif et introduit un lieu avec at/in."
      },
      "3": {
        "t": "sens",
        "note": "Gain signifie acquérir quelque chose, mais ne désigne pas le respect d’un objectif chiffré."
      }
    }
  },
  {
    "id": "E20-004",
    "dom": "Collocations",
    "skill": "Rendez-vous",
    "stem": "I'd like to ____ an appointment with Dr. Khan.",
    "opts": [
      "take",
      "make",
      "do",
      "give"
    ],
    "a": 1,
    "why": "Make an appointment signifie prendre rendez-vous.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Take an appointment n’est pas la tournure standard en anglais britannique pour prendre rendez-vous."
      },
      "2": {
        "t": "sens",
        "note": "Do an appointment ne signifie pas fixer un rendez-vous."
      },
      "3": {
        "t": "sens",
        "note": "Give an appointment pourrait désigner le fait d’attribuer un rendez-vous à quelqu’un ; l’usager souhaite ici en prendre un."
      }
    }
  },
  {
    "id": "F04-001",
    "dom": "Phrasal verbs",
    "skill": "Put off",
    "stem": "The meeting was ____ until next week.",
    "opts": [
      "carried out",
      "looked into",
      "put off",
      "set up"
    ],
    "a": 2,
    "why": "Put off signifie reporter à plus tard.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Carry out signifie effectuer ; until next week indique ici un report, pas une exécution."
      },
      "1": {
        "t": "sens",
        "note": "Look into signifie examiner un problème, non déplacer la date d’une réunion."
      },
      "3": {
        "t": "sens",
        "note": "Set up signifie organiser ou instaurer, mais ne signifie pas repousser une date à la semaine suivante."
      }
    }
  },
  {
    "id": "F05-001",
    "dom": "Phrasal verbs",
    "skill": "Call off",
    "stem": "The conference was ____ due to bad weather.",
    "opts": [
      "backed up",
      "filled out",
      "logged in",
      "called off"
    ],
    "a": 3,
    "why": "Call off signifie annuler ; called off est ici le participe passé au passif.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Back up signifie sauvegarder ou soutenir, non annuler."
      },
      "1": {
        "t": "sens",
        "note": "Fill out signifie remplir un formulaire."
      },
      "2": {
        "t": "sens",
        "note": "Log in signifie se connecter à un système."
      }
    }
  },
  {
    "id": "F06-001",
    "dom": "Phrasal verbs",
    "skill": "Carry out",
    "stem": "The engineers will ____ the safety tests, recording the results before approval is granted.",
    "opts": [
      "carry out",
      "put off",
      "look into",
      "set up"
    ],
    "a": 0,
    "why": "Carry out signifie effectuer les essais et non simplement les préparer.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Put off signifie reporter, ce qui ne permet pas de relever les résultats avant l’autorisation."
      },
      "2": {
        "t": "sens",
        "note": "Look into signifie enquêter sur un problème, non réaliser les essais eux-mêmes."
      },
      "3": {
        "t": "sens",
        "note": "Set up signifie mettre en place le matériel ou le dispositif, pas exécuter les essais et noter leurs résultats."
      }
    },
    "legacyStem": "The engineers will ____ a series of safety tests."
  },
  {
    "id": "F07-001",
    "dom": "Phrasal verbs",
    "skill": "Set up",
    "stem": "IT will ____ your new account this afternoon.",
    "opts": [
      "fill out",
      "set up",
      "take over",
      "hand in"
    ],
    "a": 1,
    "why": "Set up signifie créer ou configurer un nouveau compte.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Fill out signifie compléter un formulaire, pas configurer un compte."
      },
      "2": {
        "t": "sens",
        "note": "Take over signifie prendre le contrôle d’une activité existante."
      },
      "3": {
        "t": "sens",
        "note": "Hand in signifie remettre un document."
      }
    }
  },
  {
    "id": "F08-001",
    "dom": "Phrasal verbs",
    "skill": "Fill in",
    "stem": "Please ____ this form before the interview.",
    "opts": [
      "bring up",
      "back up",
      "fill in",
      "run out"
    ],
    "a": 2,
    "why": "Fill in signifie remplir un formulaire en anglais britannique ; fill out est aussi courant, notamment aux États-Unis.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Bring up signifie évoquer un sujet ou élever un enfant."
      },
      "1": {
        "t": "sens",
        "note": "Back up signifie sauvegarder ou soutenir."
      },
      "3": {
        "t": "sens",
        "note": "Run out signifie être à court ou s’épuiser, et prend of devant le produit manquant."
      }
    }
  },
  {
    "id": "F09-001",
    "dom": "Phrasal verbs",
    "skill": "Look into",
    "stem": "We will ____ the complaint and reply within 48 hours.",
    "opts": [
      "put off",
      "call off",
      "take off",
      "look into"
    ],
    "a": 3,
    "why": "Look into signifie examiner/enquêter sur une réclamation.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Put off signifie reporter ; le service annonce une investigation suivie d’une réponse."
      },
      "1": {
        "t": "sens",
        "note": "Call off signifie annuler un événement, non enquêter sur une réclamation."
      },
      "2": {
        "t": "sens",
        "note": "Take off signifie décoller, enlever ou connaître un démarrage rapide."
      }
    }
  },
  {
    "id": "F10-001",
    "dom": "Phrasal verbs",
    "skill": "Turn down",
    "stem": "She had to ____ the job offer because of the location.",
    "opts": [
      "turn down",
      "hand out",
      "set up",
      "log in"
    ],
    "a": 0,
    "why": "Turn down a job offer signifie refuser une offre d’emploi.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Hand out signifie distribuer des documents ou objets, non refuser."
      },
      "2": {
        "t": "sens",
        "note": "Set up signifie créer ou organiser, non décliner une offre."
      },
      "3": {
        "t": "sens",
        "note": "Log in signifie se connecter à un compte informatique."
      }
    }
  },
  {
    "id": "F11-001",
    "dom": "Phrasal verbs",
    "skill": "Take over",
    "stem": "The sale has been agreed: a larger firm will ____ the company next year and become its new owner.",
    "opts": [
      "take off",
      "take over",
      "look into",
      "carry out"
    ],
    "a": 1,
    "why": "Take over signifie prendre le contrôle ou racheter l’entreprise.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Take off signifie décoller ou retirer quelque chose, non reprendre une entreprise."
      },
      "2": {
        "t": "sens",
        "note": "Look into signifie examiner ou enquêter ; cela n’implique pas l’acquisition."
      },
      "3": {
        "t": "sens",
        "note": "Carry out signifie effectuer une tâche ou une opération, non prendre possession de l’entreprise."
      }
    },
    "legacyStem": "A larger firm will ____ the company next year."
  },
  {
    "id": "F12-001",
    "dom": "Phrasal verbs",
    "skill": "Lay off",
    "stem": "To reduce staffing costs after the merger, the factory had to ____ 50 workers.",
    "opts": [
      "hand in",
      "back up",
      "lay off",
      "go over"
    ],
    "a": 2,
    "why": "Lay off signifie licencier pour des raisons économiques, notamment de réduction des coûts.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Hand in signifie remettre un document, non licencier du personnel."
      },
      "1": {
        "t": "sens",
        "note": "Back up signifie soutenir ou sauvegarder ; la réduction des effectifs vise au contraire des suppressions de postes."
      },
      "3": {
        "t": "sens",
        "note": "Go over signifie revoir ou passer en revue, non supprimer des postes."
      }
    },
    "legacyStem": "The factory had to ____ 50 workers after the merger."
  },
  {
    "id": "F13-001",
    "dom": "Phrasal verbs",
    "skill": "Hand in",
    "stem": "Trainees must ____ their reports by Friday.",
    "opts": [
      "hand out",
      "run out",
      "check in",
      "hand in"
    ],
    "a": 3,
    "why": "Hand in signifie remettre un document avant la date limite.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Hand out signifie distribuer ; les stagiaires doivent remettre leur propre travail."
      },
      "1": {
        "t": "sens",
        "note": "Run out signifie manquer de quelque chose et prend of devant le nom."
      },
      "2": {
        "t": "sens",
        "note": "Check in signifie s’enregistrer, notamment à l’hôtel ou à l’aéroport."
      }
    }
  },
  {
    "id": "F14-001",
    "dom": "Phrasal verbs",
    "skill": "Hand out",
    "stem": "Volunteers will ____ brochures at the entrance.",
    "opts": [
      "hand out",
      "bring up",
      "fill out",
      "sign up"
    ],
    "a": 0,
    "why": "Hand out signifie distribuer les brochures aux visiteurs.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Bring up signifie évoquer un sujet ; une brochure doit être distribuée."
      },
      "2": {
        "t": "sens",
        "note": "Fill out signifie compléter un formulaire, et non donner une brochure au public."
      },
      "3": {
        "t": "sens",
        "note": "Sign up signifie s’inscrire à une activité, généralement avec for."
      }
    }
  },
  {
    "id": "F15-001",
    "dom": "Phrasal verbs",
    "skill": "Run out of",
    "stem": "We cannot print any documents because the office has ____ printer paper again.",
    "opts": [
      "cut back on",
      "run out of",
      "catch up on",
      "put up with"
    ],
    "a": 1,
    "why": "Run out of signifie ne plus avoir de papier du tout.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Cut back on signifie réduire l’utilisation ; cela n’implique pas une absence totale de papier."
      },
      "2": {
        "t": "sens",
        "note": "Catch up on signifie rattraper un retard, non épuiser des fournitures."
      },
      "3": {
        "t": "sens",
        "note": "Put up with signifie supporter une situation désagréable, pas être à court de fournitures."
      }
    },
    "legacyStem": "The office has ____ printer paper again."
  },
  {
    "id": "F16-001",
    "dom": "Phrasal verbs",
    "skill": "Go over",
    "stem": "Let's ____ the figures one more time before the meeting.",
    "opts": [
      "come up with",
      "drop off",
      "go over",
      "take off"
    ],
    "a": 2,
    "why": "Go over signifie examiner à nouveau les chiffres.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Come up with signifie inventer ou proposer ; one more time indique ici une relecture, pas une création."
      },
      "1": {
        "t": "sens",
        "note": "Drop off signifie déposer quelque chose."
      },
      "3": {
        "t": "sens",
        "note": "Take off signifie décoller ou retirer quelque chose, non relire des chiffres."
      }
    }
  },
  {
    "id": "F17-001",
    "dom": "Phrasal verbs",
    "skill": "Bring up",
    "stem": "She ____ an important point during the discussion.",
    "opts": [
      "set up",
      "filled out",
      "logged in",
      "brought up"
    ],
    "a": 3,
    "why": "Brought up signifie soulevé ou évoqué un point lors de la discussion.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Set up signifie créer ou organiser ; ce n’est pas l’expression pour évoquer un point."
      },
      "1": {
        "t": "sens",
        "note": "Filled out signifie rempli un formulaire."
      },
      "2": {
        "t": "sens",
        "note": "Logged in signifie s’est connecté à un système."
      }
    }
  },
  {
    "id": "F18-001",
    "dom": "Phrasal verbs",
    "skill": "Back up",
    "stem": "Always ____ your files before updating the system.",
    "opts": [
      "back up",
      "check out",
      "turn down",
      "carry out"
    ],
    "a": 0,
    "why": "Back up signifie sauvegarder une copie des fichiers avant une opération risquée.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Check out signifie vérifier, examiner ou quitter un hôtel ; examiner ne crée pas de copie."
      },
      "2": {
        "t": "sens",
        "note": "Turn down signifie refuser ou réduire un réglage."
      },
      "3": {
        "t": "sens",
        "note": "Carry out signifie effectuer une tâche, mais ne signifie pas copier des fichiers pour les protéger."
      }
    }
  },
  {
    "id": "F19-001",
    "dom": "Phrasal verbs",
    "skill": "Drop off",
    "stem": "These documents are ready to be delivered. Could you ____ them at reception?",
    "opts": [
      "pick up",
      "drop off",
      "run out",
      "go over"
    ],
    "a": 1,
    "why": "Drop off signifie déposer les documents à destination.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Pick up signifie récupérer ; les documents sont déjà prêts à être déposés à l’accueil."
      },
      "2": {
        "t": "sens",
        "note": "Run out signifie manquer de quelque chose et ne peut pas prendre them ainsi."
      },
      "3": {
        "t": "sens",
        "note": "Go over signifie examiner ou relire, non livrer."
      }
    },
    "legacyStem": "Could you ____ these documents at reception?"
  },
  {
    "id": "F20-001",
    "dom": "Phrasal verbs",
    "skill": "Pick up",
    "stem": "I'll ____ the visitors from the airport at noon.",
    "opts": [
      "bring up",
      "fill out",
      "pick up",
      "hand in"
    ],
    "a": 2,
    "why": "Pick up signifie aller chercher quelqu’un à un point de rendez-vous.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Bring up signifie évoquer un sujet ou élever un enfant ; il ne décrit pas le trajet depuis l’aéroport."
      },
      "1": {
        "t": "sens",
        "note": "Fill out signifie remplir un formulaire."
      },
      "3": {
        "t": "sens",
        "note": "Hand in signifie remettre un document, non aller chercher des visiteurs."
      }
    }
  },
  {
    "id": "F21-001",
    "dom": "Phrasal verbs",
    "skill": "Check in",
    "stem": "Guests can ____ at the hotel after 3 p.m.",
    "opts": [
      "take over",
      "lay off",
      "look into",
      "check in"
    ],
    "a": 3,
    "why": "Check in signifie s’enregistrer à l’arrivée à l’hôtel.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Take over signifie reprendre le contrôle d’une activité."
      },
      "1": {
        "t": "sens",
        "note": "Lay off signifie licencier du personnel."
      },
      "2": {
        "t": "sens",
        "note": "Look into signifie enquêter sur quelque chose et requiert un complément."
      }
    }
  },
  {
    "id": "F22-001",
    "dom": "Phrasal verbs",
    "skill": "Get back to",
    "stem": "I'll ____ you as soon as I have the details.",
    "opts": [
      "get back to",
      "catch up on",
      "put up with",
      "cut back on"
    ],
    "a": 0,
    "why": "Get back to someone signifie recontacter quelqu’un une fois les informations obtenues.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Catch up on signifie rattraper un retard accumulé ; on catch up on work, pas on you dans ce sens."
      },
      "2": {
        "t": "sens",
        "note": "Put up with signifie supporter quelqu’un ou quelque chose, non répondre."
      },
      "3": {
        "t": "sens",
        "note": "Cut back on signifie réduire une consommation ou une dépense."
      }
    }
  },
  {
    "id": "F23-001",
    "dom": "Phrasal verbs",
    "skill": "Catch up on",
    "stem": "After the holidays, I need to ____ my emails.",
    "opts": [
      "come up with",
      "catch up on",
      "sign up for",
      "turn down"
    ],
    "a": 1,
    "why": "Catch up on signifie rattraper le retard pris dans ses courriels.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Come up with signifie inventer une idée ou solution, non traiter une boîte de réception en retard."
      },
      "2": {
        "t": "sens",
        "note": "Sign up for signifie s’inscrire à un service ou programme."
      },
      "3": {
        "t": "sens",
        "note": "Turn down signifie refuser ou réduire un réglage, pas rattraper des courriels."
      }
    }
  },
  {
    "id": "F24-001",
    "dom": "Phrasal verbs",
    "skill": "Cut back on",
    "stem": "To save money, the firm decided to ____ travel expenses.",
    "opts": [
      "carry out",
      "hand out",
      "cut back on",
      "set up"
    ],
    "a": 2,
    "why": "Cut back on signifie réduire les dépenses de déplacement.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Carry out signifie effectuer une tâche ; les frais ne sont pas une opération à réaliser."
      },
      "1": {
        "t": "sens",
        "note": "Hand out signifie distribuer quelque chose, non réaliser des économies."
      },
      "3": {
        "t": "sens",
        "note": "Set up signifie créer ou mettre en place, pas diminuer."
      }
    }
  },
  {
    "id": "F25-001",
    "dom": "Phrasal verbs",
    "skill": "Come up with",
    "stem": "The team needs to ____ a completely new marketing strategy from scratch.",
    "opts": [
      "go over",
      "drop off",
      "check in",
      "come up with"
    ],
    "a": 3,
    "why": "Come up with signifie élaborer ou trouver une nouvelle idée ou solution.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Go over signifie revoir une stratégie existante ; from scratch indique qu’elle reste à créer."
      },
      "1": {
        "t": "sens",
        "note": "Drop off signifie déposer un objet."
      },
      "2": {
        "t": "sens",
        "note": "Check in signifie s’enregistrer ou prendre des nouvelles, non concevoir une stratégie."
      }
    }
  },
  {
    "id": "F26-001",
    "dom": "Phrasal verbs",
    "skill": "Point out",
    "stem": "The auditor ____ several errors in the report.",
    "opts": [
      "pointed out",
      "handed in",
      "backed up",
      "ran out"
    ],
    "a": 0,
    "why": "Pointed out signifie a signalé les erreurs repérées.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Handed in signifie a remis un document, non signalé des erreurs."
      },
      "2": {
        "t": "sens",
        "note": "Backed up signifie a étayé ou sauvegardé quelque chose, non identifié des erreurs."
      },
      "3": {
        "t": "sens",
        "note": "Ran out signifie s’est épuisé ; il faudrait ran out of suivi de ce qui manque."
      }
    }
  },
  {
    "id": "F27-001",
    "dom": "Phrasal verbs",
    "skill": "Sort out",
    "stem": "The customer needs the error corrected, not merely discussed. Could you ____ this billing issue?",
    "opts": [
      "take off",
      "sort out",
      "bring up",
      "sign up"
    ],
    "a": 1,
    "why": "Sort out signifie régler le problème et rétablir une facturation correcte.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Take off signifie décoller ou retirer quelque chose ; il ne signifie pas résoudre une erreur de facturation."
      },
      "2": {
        "t": "sens",
        "note": "Bring up signifie évoquer le problème ; la consigne demande de le résoudre, pas seulement d’en parler."
      },
      "3": {
        "t": "sens",
        "note": "Sign up signifie s’inscrire, et ne décrit pas la résolution d’un problème."
      }
    },
    "legacyStem": "Could you ____ this billing issue for the client?"
  },
  {
    "id": "F28-001",
    "dom": "Phrasal verbs",
    "skill": "Follow up",
    "stem": "You have already submitted your application. Remember to ____ on it next week to ask about the outcome.",
    "opts": [
      "catch up",
      "fill out",
      "follow up",
      "turn down"
    ],
    "a": 2,
    "why": "Follow up on signifie relancer pour obtenir des informations sur la suite.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Catch up on signifie rattraper un retard ; l’inscription est déjà envoyée et il faut prendre des nouvelles."
      },
      "1": {
        "t": "sens",
        "note": "Fill out signifie remplir ; fill out on it est incorrect et le formulaire est déjà envoyé."
      },
      "3": {
        "t": "sens",
        "note": "Turn down signifie refuser ; turn down on it n’est pas la construction."
      }
    },
    "legacyStem": "Remember to ____ on your application next week."
  },
  {
    "id": "F29-001",
    "dom": "Phrasal verbs",
    "skill": "Sign up for",
    "stem": "To reserve a place, employees must ____ the new training programme online before Friday.",
    "opts": [
      "hand in",
      "look into",
      "lay off",
      "sign up for"
    ],
    "a": 3,
    "why": "Sign up for signifie s’inscrire à un programme de formation.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Hand in signifie remettre un document, pas réserver une place dans une formation."
      },
      "1": {
        "t": "sens",
        "note": "Look into signifie se renseigner ; cela ne suffit pas pour garantir une place."
      },
      "2": {
        "t": "sens",
        "note": "Lay off signifie licencier."
      }
    }
  },
  {
    "id": "F30-001",
    "dom": "Phrasal verbs",
    "skill": "Find out",
    "stem": "We do not yet know the reason for last month's fall in sales. We need to ____ why sales dropped.",
    "opts": [
      "find out",
      "put off",
      "go over",
      "check in"
    ],
    "a": 0,
    "why": "Find out signifie découvrir l’information encore inconnue.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Put off signifie reporter, non découvrir une cause."
      },
      "2": {
        "t": "sens",
        "note": "Go over signifie revoir ou examiner une information déjà disponible ; ici on cherche la cause inconnue."
      },
      "3": {
        "t": "sens",
        "note": "Check in signifie s’enregistrer ou prendre des nouvelles ; il n’introduit pas une interrogation indirecte ainsi."
      }
    },
    "legacyStem": "We need to ____ why sales dropped last month."
  },
  {
    "id": "F31-001",
    "dom": "Phrasal verbs",
    "skill": "Take off",
    "stem": "Orders tripled after the advertising campaign: sales really began to ____ afterwards.",
    "opts": [
      "break down",
      "take off",
      "hand out",
      "drop off"
    ],
    "a": 1,
    "why": "Take off signifie décoller, connaître une augmentation rapide des ventes.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Break down signifie tomber en panne ou se décomposer, non augmenter fortement."
      },
      "2": {
        "t": "sens",
        "note": "Hand out signifie distribuer quelque chose ; les ventes ne distribuent pas d’objets."
      },
      "3": {
        "t": "sens",
        "note": "Drop off signifie diminuer ; le succès de la campagne indique au contraire une hausse."
      }
    },
    "legacyStem": "Sales really began to ____ after the ad campaign."
  },
  {
    "id": "F32-001",
    "dom": "Phrasal verbs",
    "skill": "Break down",
    "stem": "The delivery van ____ on the motorway.",
    "opts": [
      "checked in",
      "handed out",
      "broke down",
      "signed up"
    ],
    "a": 2,
    "why": "Broke down signifie est tombé en panne.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Checked in signifie s’est enregistré ; un véhicule ne s’enregistre pas sur l’autoroute ainsi."
      },
      "1": {
        "t": "sens",
        "note": "Handed out signifie a distribué quelque chose et exige un objet."
      },
      "3": {
        "t": "sens",
        "note": "Signed up signifie s’est inscrit à une activité ou un service."
      }
    }
  },
  {
    "id": "F33-001",
    "dom": "Phrasal verbs",
    "skill": "Turn out",
    "stem": "The event ____ to be a great success.",
    "opts": [
      "ran out",
      "filled out",
      "logged in",
      "turned out"
    ],
    "a": 3,
    "why": "Turned out to be signifie s’est finalement avéré être.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Ran out signifie s’est épuisé ou a manqué de quelque chose ; ne se construit pas avec to be ainsi."
      },
      "1": {
        "t": "sens",
        "note": "Filled out signifie a complété un formulaire."
      },
      "2": {
        "t": "sens",
        "note": "Logged in signifie s’est connecté à un système."
      }
    }
  },
  {
    "id": "G06-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "In “The shipment arrived a day early”, “shipment” is closest to:",
    "opts": [
      "consignment",
      "payment",
      "supplier",
      "invoice"
    ],
    "a": 0,
    "why": "Consignment désigne un envoi de marchandises, comme shipment dans cette phrase.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Payment désigne un paiement, pas le contenu expédié."
      },
      "2": {
        "t": "sens",
        "note": "Supplier désigne le fournisseur, non l’envoi."
      },
      "3": {
        "t": "sens",
        "note": "Invoice désigne la facture qui peut accompagner l’envoi."
      }
    }
  },
  {
    "id": "G10-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« The event has been postponed » signifie :",
    "opts": [
      "cancelled",
      "delayed",
      "organised",
      "reduced"
    ],
    "a": 1,
    "why": "Delayed signifie retardé/reporté, comme postponed dans ce contexte.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Cancelled signifie annulé définitivement ou supprimé, non simplement reporté."
      },
      "2": {
        "t": "sens",
        "note": "Organised signifie organisé, sans notion de report."
      },
      "3": {
        "t": "sens",
        "note": "Reduced signifie réduit, sans changement de date nécessaire."
      }
    }
  },
  {
    "id": "G11-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« purchase » est le plus proche de :",
    "opts": [
      "sell",
      "return",
      "buy",
      "store"
    ],
    "a": 2,
    "why": "Buy signifie acheter, comme purchase.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Sell signifie vendre, l’action inverse de buy."
      },
      "1": {
        "t": "sens",
        "note": "Return signifie rendre ou retourner un produit."
      },
      "3": {
        "t": "sens",
        "note": "Store signifie entreposer ou stocker."
      }
    }
  },
  {
    "id": "G12-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« assist » est le plus proche de :",
    "opts": [
      "attend",
      "watch",
      "replace",
      "help"
    ],
    "a": 3,
    "why": "Help signifie aider, comme assist.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Attend signifie assister à un événement, faux ami d’assist pour un francophone."
      },
      "1": {
        "t": "sens",
        "note": "Watch signifie regarder ou surveiller."
      },
      "2": {
        "t": "sens",
        "note": "Replace signifie remplacer."
      }
    }
  },
  {
    "id": "G13-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "In “This job requires experience”, “requires” is closest in meaning to:",
    "opts": [
      "needs",
      "offers",
      "reduces",
      "accepts"
    ],
    "a": 0,
    "why": "Needs signifie nécessite ; le poste exige de l’expérience.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Offers signifie propose ou offre, non exige."
      },
      "2": {
        "t": "sens",
        "note": "Reduces signifie réduit, et ne désigne pas une condition nécessaire."
      },
      "3": {
        "t": "sens",
        "note": "Accepts signifie accepte ; cela ne signifie pas que l’expérience est exigée."
      }
    },
    "legacyStem": "« require » est le plus proche de :"
  },
  {
    "id": "G14-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« obtain » est le plus proche de :",
    "opts": [
      "lose",
      "get",
      "share",
      "send"
    ],
    "a": 1,
    "why": "Get signifie obtenir, comme obtain.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Lose signifie perdre, sens opposé d’obtenir."
      },
      "2": {
        "t": "sens",
        "note": "Share signifie partager."
      },
      "3": {
        "t": "sens",
        "note": "Send signifie envoyer, non obtenir."
      }
    }
  },
  {
    "id": "G15-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« modify » est le plus proche de :",
    "opts": [
      "cancel",
      "approve",
      "change",
      "repeat"
    ],
    "a": 2,
    "why": "Change signifie modifier ou changer, comme modify.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Cancel signifie annuler ; modify conserve l’objet en le modifiant."
      },
      "1": {
        "t": "sens",
        "note": "Approve signifie approuver."
      },
      "3": {
        "t": "sens",
        "note": "Repeat signifie répéter sans nécessairement modifier."
      }
    }
  },
  {
    "id": "G16-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "In “The meeting will resume at 2 p.m.”, “resume” is closest to:",
    "opts": [
      "finish",
      "summarise",
      "reduce",
      "continue"
    ],
    "a": 3,
    "why": "Continue signifie continuer après une interruption, le sens de resume ici.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Finish signifie terminer, alors que la réunion va reprendre."
      },
      "1": {
        "t": "sens",
        "note": "Summarise signifie résumer ; le verbe resume ne signifie pas faire un résumé."
      },
      "2": {
        "t": "sens",
        "note": "Reduce signifie réduire."
      }
    }
  },
  {
    "id": "G17-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« sufficient » est le plus proche de :",
    "opts": [
      "enough",
      "extra",
      "limited",
      "empty"
    ],
    "a": 0,
    "why": "Enough signifie suffisant, comme sufficient.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Extra signifie supplémentaire, au-delà d’une quantité déjà définie."
      },
      "2": {
        "t": "sens",
        "note": "Limited signifie limité, pas nécessairement suffisant."
      },
      "3": {
        "t": "sens",
        "note": "Empty signifie vide, sans contenu."
      }
    }
  },
  {
    "id": "G18-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "In “Guests receive complimentary breakfast”, “complimentary” is closest to:",
    "opts": [
      "expensive",
      "free",
      "optional",
      "damaged"
    ],
    "a": 1,
    "why": "Free signifie gratuit dans ce contexte : le petit-déjeuner est offert.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Expensive signifie coûteux, opposé à offert."
      },
      "2": {
        "t": "sens",
        "note": "Optional signifie facultatif ; le mot ne précise pas le prix."
      },
      "3": {
        "t": "sens",
        "note": "Damaged signifie endommagé."
      }
    }
  },
  {
    "id": "G19-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "In “Thank you for your prompt reply”, “prompt” is closest to:",
    "opts": [
      "late",
      "careful",
      "quick",
      "polite"
    ],
    "a": 2,
    "why": "Quick signifie rapide ; prompt reply est une réponse donnée sans délai.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Late signifie tardif, contraire à prompt."
      },
      "1": {
        "t": "sens",
        "note": "Careful signifie soigneux, sans idée de rapidité."
      },
      "3": {
        "t": "sens",
        "note": "Polite signifie poli, sans préciser le délai de réponse."
      }
    }
  },
  {
    "id": "G20-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« reliable » est le plus proche de :",
    "opts": [
      "cheap",
      "modern",
      "temporary",
      "dependable"
    ],
    "a": 3,
    "why": "Dependable signifie digne de confiance, fiable, comme reliable.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Cheap signifie bon marché, pas nécessairement fiable."
      },
      "1": {
        "t": "sens",
        "note": "Modern signifie moderne, sans indication de fiabilité."
      },
      "2": {
        "t": "sens",
        "note": "Temporary signifie temporaire."
      }
    }
  },
  {
    "id": "G21-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« mandatory » est le plus proche de :",
    "opts": [
      "compulsory",
      "optional",
      "occasional",
      "temporary"
    ],
    "a": 0,
    "why": "Compulsory signifie obligatoire, comme mandatory.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Optional signifie facultatif, contraire d’obligatoire."
      },
      "2": {
        "t": "sens",
        "note": "Occasional signifie occasionnel, et n’exprime pas une obligation."
      },
      "3": {
        "t": "sens",
        "note": "Temporary signifie temporaire."
      }
    }
  },
  {
    "id": "G22-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« additional » est le plus proche de :",
    "opts": [
      "fewer",
      "extra",
      "missing",
      "final"
    ],
    "a": 1,
    "why": "Extra signifie supplémentaire, comme additional.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Fewer signifie moins d’éléments dénombrables, non davantage."
      },
      "2": {
        "t": "sens",
        "note": "Missing signifie manquant."
      },
      "3": {
        "t": "sens",
        "note": "Final signifie dernier ou définitif, non supplémentaire."
      }
    }
  },
  {
    "id": "G23-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "In “a brief meeting”, “brief” is closest to:",
    "opts": [
      "detailed",
      "loud",
      "short",
      "official"
    ],
    "a": 2,
    "why": "Short signifie de courte durée, le sens de brief meeting.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Detailed signifie détaillé, et n’implique pas une réunion courte."
      },
      "1": {
        "t": "sens",
        "note": "Loud signifie bruyant."
      },
      "3": {
        "t": "sens",
        "note": "Official signifie officiel, sans précision de durée."
      }
    }
  },
  {
    "id": "G24-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« annual » est le plus proche de :",
    "opts": [
      "monthly",
      "daily",
      "weekly",
      "yearly"
    ],
    "a": 3,
    "why": "Yearly signifie annuel, tous les ans, comme annual.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Monthly signifie mensuel, tous les mois."
      },
      "1": {
        "t": "sens",
        "note": "Daily signifie quotidien, tous les jours."
      },
      "2": {
        "t": "sens",
        "note": "Weekly signifie hebdomadaire, toutes les semaines."
      }
    }
  },
  {
    "id": "G25-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« expand » est le plus proche de :",
    "opts": [
      "grow",
      "reduce",
      "close",
      "move"
    ],
    "a": 0,
    "why": "Grow signifie se développer ou grandir, comme expand.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Reduce signifie réduire, sens opposé."
      },
      "2": {
        "t": "sens",
        "note": "Close signifie fermer, non agrandir."
      },
      "3": {
        "t": "sens",
        "note": "Move signifie déplacer, sans nécessairement étendre."
      }
    }
  },
  {
    "id": "G26-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "In “We are recruiting for a vacant position”, “vacant” is closest to:",
    "opts": [
      "busy",
      "unfilled",
      "new",
      "clean"
    ],
    "a": 1,
    "why": "Unfilled signifie non pourvu : personne n’occupe encore le poste.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Busy signifie occupé ou animé, pas vacant."
      },
      "2": {
        "t": "sens",
        "note": "New signifie nouveau ; un poste existant peut également être vacant."
      },
      "3": {
        "t": "sens",
        "note": "Clean signifie propre, sans rapport avec le recrutement."
      }
    }
  },
  {
    "id": "G27-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« durable » est le plus proche de :",
    "opts": [
      "fragile",
      "cheap",
      "long-lasting",
      "heavy"
    ],
    "a": 2,
    "why": "Long-lasting signifie qui dure longtemps, comme durable.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Fragile signifie facilement cassable, contraire de durable."
      },
      "1": {
        "t": "sens",
        "note": "Cheap signifie peu cher, sans garantie de durée de vie."
      },
      "3": {
        "t": "sens",
        "note": "Heavy signifie lourd, pas durable."
      }
    }
  },
  {
    "id": "G28-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« confidential » est le plus proche de :",
    "opts": [
      "public",
      "official",
      "urgent",
      "private"
    ],
    "a": 3,
    "why": "Private signifie non destiné à être rendu public, le synonyme le plus proche ici.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Public signifie accessible au public, contrairement à confidential."
      },
      "1": {
        "t": "sens",
        "note": "Official signifie officiel ; une information officielle peut être publique ou confidentielle."
      },
      "2": {
        "t": "sens",
        "note": "Urgent signifie urgent, sans indication de confidentialité."
      }
    }
  },
  {
    "id": "G29-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« terminate » est le plus proche de :",
    "opts": [
      "end",
      "renew",
      "extend",
      "begin"
    ],
    "a": 0,
    "why": "End signifie mettre fin à, comme terminate.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Renew signifie renouveler, donc prolonger ou recommencer."
      },
      "2": {
        "t": "sens",
        "note": "Extend signifie prolonger."
      },
      "3": {
        "t": "sens",
        "note": "Begin signifie commencer, sens opposé."
      }
    }
  },
  {
    "id": "G30-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« competent » est le plus proche de :",
    "opts": [
      "unavailable",
      "capable",
      "friendly",
      "available"
    ],
    "a": 1,
    "why": "Capable signifie apte/compétent, comme competent.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Unavailable signifie indisponible, sans rapport avec les compétences."
      },
      "2": {
        "t": "sens",
        "note": "Friendly signifie aimable, pas nécessairement compétent."
      },
      "3": {
        "t": "sens",
        "note": "Available signifie disponible, non qualifié."
      }
    }
  },
  {
    "id": "G31-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« relevant » est le plus proche de :",
    "opts": [
      "useless",
      "outdated",
      "pertinent",
      "recent"
    ],
    "a": 2,
    "why": "Pertinent signifie directement en rapport avec le sujet, comme relevant.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Useless signifie inutile ; relevant signifie en rapport avec le sujet."
      },
      "1": {
        "t": "sens",
        "note": "Outdated signifie dépassé ou obsolète, non sans rapport avec le sujet."
      },
      "3": {
        "t": "sens",
        "note": "Recent signifie récent ; une information récente n’est pas nécessairement pertinente."
      }
    }
  },
  {
    "id": "G32-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« fee » est le plus proche de :",
    "opts": [
      "refund",
      "discount",
      "bonus",
      "charge"
    ],
    "a": 3,
    "why": "Charge signifie montant facturé, le synonyme le plus proche de fee (frais).",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Refund signifie remboursement, argent rendu."
      },
      "1": {
        "t": "sens",
        "note": "Discount signifie réduction de prix."
      },
      "2": {
        "t": "sens",
        "note": "Bonus signifie prime ou avantage supplémentaire."
      }
    }
  },
  {
    "id": "G33-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "“Innovative” is closest to:",
    "opts": [
      "new and original",
      "traditional",
      "cheap",
      "reliable"
    ],
    "a": 0,
    "why": "New and original décrit une idée ou méthode novatrice.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Traditional signifie traditionnel, souvent opposé à innovant."
      },
      "2": {
        "t": "sens",
        "note": "Cheap signifie bon marché, sans rapport avec l’innovation."
      },
      "3": {
        "t": "sens",
        "note": "Reliable signifie fiable, non nécessairement innovant."
      }
    }
  },
  {
    "id": "G34-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« approximately » est le plus proche de :",
    "opts": [
      "exactly",
      "roughly",
      "barely",
      "rarely"
    ],
    "a": 1,
    "why": "Roughly signifie environ, comme approximately.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Exactly signifie exactement, contraire de l’approximation."
      },
      "2": {
        "t": "sens",
        "note": "Barely signifie à peine et ne désigne pas une approximation autour d’une valeur."
      },
      "3": {
        "t": "sens",
        "note": "Rarely signifie rarement et indique la fréquence."
      }
    }
  },
  {
    "id": "G35-001",
    "dom": "Synonymes",
    "skill": "Paraphrases de phrases",
    "stem": "« Seating is limited » signifie :",
    "opts": [
      "Seats are free of charge",
      "Standing is not allowed",
      "The number of seats is restricted",
      "The room is very large"
    ],
    "a": 2,
    "why": "Limited signifie que le nombre de places assises est limité, sans préciser combien restent libres.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "La phrase concerne la capacité, pas le prix."
      },
      "1": {
        "t": "sens",
        "note": "Elle ne précise pas si les places debout sont autorisées."
      },
      "3": {
        "t": "sens",
        "note": "La phrase ne précise pas la taille de la salle."
      }
    }
  },
  {
    "id": "G36-001",
    "dom": "Synonymes",
    "skill": "Paraphrases de phrases",
    "stem": "« Refreshments will be provided » signifie :",
    "opts": [
      "Guests must bring their own food",
      "The café will be closed",
      "An extra fee will be charged",
      "Drinks or light snacks will be available."
    ],
    "a": 3,
    "why": "Refreshments désigne des boissons et éventuellement de petites collations prévues pour les participants.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Provided signifie que l’organisateur les met à disposition, non que les invités apportent leur nourriture."
      },
      "1": {
        "t": "sens",
        "note": "La phrase ne donne aucune information sur la fermeture d’un café."
      },
      "2": {
        "t": "sens",
        "note": "La phrase ne précise pas si les rafraîchissements sont facturés séparément."
      }
    }
  },
  {
    "id": "G37-001",
    "dom": "Synonymes",
    "skill": "Paraphrases de phrases",
    "stem": "« The position requires extensive travel » signifie :",
    "opts": [
      "A lot of travel is needed",
      "No travel is needed",
      "Travel is only occasional",
      "Travel is not allowed"
    ],
    "a": 0,
    "why": "Extensive travel signifie des déplacements nombreux ou importants exigés par le poste.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "No travel contredit l’exigence explicite de déplacements."
      },
      "2": {
        "t": "sens",
        "note": "Occasional signifie occasionnel, contraire à extensive dans ce contexte."
      },
      "3": {
        "t": "sens",
        "note": "Not allowed signifie interdit, alors que requires signifie exige."
      }
    }
  },
  {
    "id": "G38-001",
    "dom": "Synonymes",
    "skill": "Paraphrases de phrases",
    "stem": "« Prices are subject to change » signifie :",
    "opts": [
      "Prices are fixed forever",
      "Prices may change",
      "Prices will be reduced",
      "Prices include tax"
    ],
    "a": 1,
    "why": "Subject to change signifie susceptible d’être modifié.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Fixed forever contredit la possibilité de modification."
      },
      "2": {
        "t": "sens",
        "note": "La phrase ne garantit pas une réduction : les prix peuvent augmenter ou diminuer."
      },
      "3": {
        "t": "sens",
        "note": "La phrase ne précise rien concernant la taxe."
      }
    }
  },
  {
    "id": "H01-001",
    "dom": "Faux amis",
    "skill": "False friends",
    "stem": "« I attended the meeting » signifie :",
    "opts": [
      "j'ai attendu la réunion",
      "j'ai annulé la réunion",
      "j'ai assisté à la réunion",
      "j'ai organisé la réunion"
    ],
    "a": 2,
    "why": "Attended the meeting signifie a assisté à la réunion.",
    "dx": {
      "0": {
        "t": "fauxami",
        "note": "Wait signifie attendre ; attended est un faux ami pour un francophone."
      },
      "1": {
        "t": "fauxami",
        "note": "Cancel signifie annuler."
      },
      "3": {
        "t": "fauxami",
        "note": "Organised signifie a organisé, sans nécessairement y avoir assisté."
      }
    }
  },
  {
    "id": "H02-001",
    "dom": "Faux amis",
    "skill": "False friends",
    "stem": "« Actually » se traduit par :",
    "opts": [
      "actuellement",
      "finalement",
      "éventuellement",
      "en fait"
    ],
    "a": 3,
    "why": "Actually signifie en fait, à vrai dire.",
    "dx": {
      "0": {
        "t": "fauxami",
        "note": "Actuellement se traduit par currently ou at present."
      },
      "1": {
        "t": "fauxami",
        "note": "Finalement se traduit souvent par eventually ou in the end."
      },
      "2": {
        "t": "fauxami",
        "note": "Éventuellement se traduit selon le contexte par possibly ou if necessary."
      }
    }
  },
  {
    "id": "I08-001",
    "dom": "Stratégie",
    "skill": "Réponse indirecte — entraînement Part 2",
    "stem": "« Is the report finished? » → meilleure réponse :",
    "opts": [
      "I've already sent the final version to her.",
      "Yes, the report.",
      "On the desk every day.",
      "She is a manager."
    ],
    "a": 0,
    "why": "L’envoi de la version finale implique que le rapport est terminé : réponse indirecte pertinente.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Yes, the report est incomplet et n’indique pas clairement si le travail est achevé."
      },
      "2": {
        "t": "sens",
        "note": "La réponse évoque une fréquence ou un lieu, pas l’état d’avancement."
      },
      "3": {
        "t": "sens",
        "note": "La fonction de la personne n’indique rien sur l’achèvement du rapport."
      }
    }
  },
  {
    "id": "J03-002",
    "dom": "Stratégie",
    "skill": "Inférence — entraînement Part 7",
    "stem": "« Your replacement order has been dispatched at no extra charge. We apologise for any inconvenience caused. » On peut déduire :",
    "opts": [
      "The company changed ownership.",
      "There was a problem with the original order.",
      "Prices increased.",
      "A new manager was hired."
    ],
    "a": 1,
    "why": "L’envoi d’une commande de remplacement et les excuses permettent d’inférer un problème avec la commande initiale ; la cause exacte n’est pas donnée.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Aucun élément ne concerne un changement de propriétaire."
      },
      "2": {
        "t": "sens",
        "note": "Aucun changement de prix n’est mentionné."
      },
      "3": {
        "t": "sens",
        "note": "Aucun recrutement de responsable n’est mentionné."
      }
    },
    "legacyStem": "« We apologise for any inconvenience caused. » On peut déduire :"
  },
  {
    "id": "C07-001",
    "dom": "Grammaire",
    "skill": "Premier conditionnel",
    "stem": "If demand increases next month, production ____ immediately, as set out in our expansion plan.",
    "opts": [
      "increased",
      "would increase",
      "will increase",
      "increasing"
    ],
    "a": 2,
    "why": "Will increase exprime la conséquence future de la condition présentée au présent.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Increased place la conséquence au passé, incompatible avec next month."
      },
      "1": {
        "t": "temps",
        "note": "Would increase présente une conséquence hypothétique ; le plan décrit ici une conséquence future prévue."
      },
      "3": {
        "t": "forme",
        "note": "Increasing n’est pas un verbe conjugué ; la proposition principale en exige un."
      }
    },
    "legacyStem": "If demand increases, production ____."
  },
  {
    "id": "L08-001",
    "dom": "Stratégie",
    "skill": "Toujours répondre",
    "stem": "Au TOEIC, que vaut-il mieux faire si tu hésites entre plusieurs réponses ?",
    "opts": [
      "Laisser la case vide",
      "Sauter toute la partie",
      "Répondre deux fois",
      "Choisir quand même une réponse"
    ],
    "a": 3,
    "why": "Choisir la réponse la plus plausible : une erreur n’entraîne pas de pénalité supplémentaire par rapport à une absence de réponse.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Une case vide ne peut pas rapporter de point."
      },
      "1": {
        "t": "sens",
        "note": "Sauter toute la partie renonce inutilement à des réponses potentiellement correctes."
      },
      "2": {
        "t": "sens",
        "note": "Deux réponses au même QCM ne constituent pas une réponse valide."
      }
    }
  },
  {
    "id": "C04-001",
    "dom": "Grammaire",
    "skill": "Relative whose",
    "stem": "The employee ____ application was accepted has already started work.",
    "opts": [
      "whose",
      "who",
      "which",
      "where"
    ],
    "a": 0,
    "why": "Whose marque la possession : la candidature de l’employé.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Who serait sujet d’une relative, mais application est déjà le sujet de was accepted."
      },
      "2": {
        "t": "forme",
        "note": "Which ne marque pas la possession de l’employé."
      },
      "3": {
        "t": "forme",
        "note": "Where introduit une relative de lieu ; aucun lieu n’est recherché."
      }
    }
  },
  {
    "id": "B02-001",
    "dom": "Grammaire",
    "skill": "Gérondif après recommend",
    "stem": "The company recommends ____ safety procedures carefully.",
    "opts": [
      "follow",
      "following",
      "followed",
      "to follow"
    ],
    "a": 1,
    "why": "Following est le gérondif employé après recommend lorsque l’on recommande une action en général.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Recommend ne prend pas directement la base follow."
      },
      "2": {
        "t": "temps",
        "note": "Followed est un participe/prétérit, pas le complément nominal attendu."
      },
      "3": {
        "t": "forme",
        "note": "Recommend to follow n’est pas la construction standard dans ce contexte ; on dit recommend following ou recommend that someone follow."
      }
    }
  },
  {
    "id": "C03-001",
    "dom": "Grammaire",
    "skill": "Relative réduite -ing",
    "stem": "Employees ____ in the workshop must register online.",
    "opts": [
      "participated",
      "participate",
      "participating",
      "participation"
    ],
    "a": 2,
    "why": "Participating réduit who are participating ; les employés participent eux-mêmes.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Participated est une forme passée/participe ; elle ne peut pas former seule une relative active devant must."
      },
      "1": {
        "t": "forme",
        "note": "Participate introduirait un second verbe conjugué sans pronom relatif ou coordination."
      },
      "3": {
        "t": "forme",
        "note": "Participation est un nom ; il ne peut pas modifier employees de cette façon."
      }
    }
  },
  {
    "id": "C05-001",
    "dom": "Grammaire",
    "skill": "Participe -ed/-ing",
    "stem": "Customers were ____ by the delay.",
    "opts": [
      "frustrating",
      "frustrate",
      "frustration",
      "frustrated"
    ],
    "a": 3,
    "why": "Frustrated décrit l’émotion ressentie ou le résultat de l’action : les clients ont été frustrés par le retard.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Frustrating signifie qui provoque la frustration ; by the delay indique ce qui a affecté les clients."
      },
      "1": {
        "t": "forme",
        "note": "Frustrate est une base verbale et ne suit pas were dans cette construction."
      },
      "2": {
        "t": "forme",
        "note": "Frustration est un nom ; il ne décrit pas l’état des clients après were."
      }
    }
  },
  {
    "id": "C06-001",
    "dom": "Grammaire",
    "skill": "Participe -ed/-ing",
    "stem": "The delay was ____.",
    "opts": [
      "frustrating",
      "frustrated",
      "frustrate",
      "frustration"
    ],
    "a": 0,
    "why": "Frustrating signifie que le retard provoquait de la frustration.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Frustrated décrit normalement l’être qui ressent la frustration, et non le retard qui la cause."
      },
      "2": {
        "t": "forme",
        "note": "Frustrate est une base verbale ; après was il faut ici un adjectif ou un participe."
      },
      "3": {
        "t": "forme",
        "note": "Frustration est un nom ; la construction attend un adjectif caractérisant le retard."
      }
    }
  },
  {
    "id": "C08-001",
    "dom": "Grammaire",
    "skill": "2e conditionnel",
    "stem": "If I were the manager, I ____ the proposal.",
    "opts": [
      "approve",
      "would approve",
      "approved",
      "will approve"
    ],
    "a": 1,
    "why": "Would approve exprime la conséquence imaginaire de If I were the manager.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Approve seul ne donne pas la conséquence hypothétique visée."
      },
      "2": {
        "t": "temps",
        "note": "Approved place arbitrairement l’action au passé au lieu d’exprimer l’hypothèse."
      },
      "3": {
        "t": "temps",
        "note": "Will approve exprime une conséquence future réelle, incompatible avec l’irréel If I were the manager."
      }
    }
  },
  {
    "id": "C09-001",
    "dom": "Grammaire",
    "skill": "3e conditionnel",
    "stem": "They lost the contract last month. If they had prepared better, they ____ it.",
    "opts": [
      "win",
      "would win",
      "would have won",
      "won"
    ],
    "a": 2,
    "why": "Would have won exprime la conséquence passée qui ne s’est pas réalisée.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Win au présent ne décrit pas une conséquence irréelle passée."
      },
      "1": {
        "t": "temps",
        "note": "Would win conviendrait à une conséquence présente/future, mais le contrat a déjà été perdu le mois dernier."
      },
      "3": {
        "t": "forme",
        "note": "Won affirme un événement passé, alors que le contexte précise qu’ils ont perdu le contrat."
      }
    },
    "legacyStem": "If they had prepared better, they ____ the contract."
  },
  {
    "id": "P01-001",
    "dom": "Connecteurs",
    "skill": "Préposition comply",
    "stem": "Employees must comply ____ company policy.",
    "opts": [
      "in",
      "on",
      "at",
      "with"
    ],
    "a": 3,
    "why": "Comply with signifie se conformer à une règle.",
    "dx": {
      "0": {
        "t": "prepo",
        "note": "Comply in n’est pas la construction pour se conformer à une règle."
      },
      "1": {
        "t": "prepo",
        "note": "Comply on n’introduit pas la règle à respecter."
      },
      "2": {
        "t": "prepo",
        "note": "Comply at n’introduit pas une norme ou une politique."
      }
    }
  },
  {
    "id": "P02-001",
    "dom": "Connecteurs",
    "skill": "Préposition agree",
    "stem": "The customer reluctantly agreed ____ pay an additional delivery fee.",
    "opts": [
      "to",
      "with",
      "on",
      "for"
    ],
    "a": 0,
    "why": "Agree to + infinitif signifie consentir à faire quelque chose.",
    "dx": {
      "1": {
        "t": "prepo",
        "note": "Agree with introduit une personne ou une opinion, pas la base pay."
      },
      "2": {
        "t": "prepo",
        "note": "Agree on signifie se mettre d’accord sur un sujet et prend un groupe nominal."
      },
      "3": {
        "t": "prepo",
        "note": "Agree for pay ne constitue pas un complément infinitif valide."
      }
    },
    "legacyStem": "The customer agreed ____ the new terms."
  },
  {
    "id": "A06-001",
    "dom": "Grammaire",
    "skill": "Familles de mots",
    "stem": "The report was completed ____.",
    "opts": [
      "success",
      "successfully",
      "successful",
      "succeed"
    ],
    "a": 1,
    "why": "Successfully est l’adverbe qui indique comment le rapport a été terminé.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Success est un nom ; il ne modifie pas directement completed."
      },
      "2": {
        "t": "forme",
        "note": "Successful est un adjectif ; il qualifierait un nom ou un sujet après be, non l’action completed."
      },
      "3": {
        "t": "forme",
        "note": "Succeed est un verbe ; il ne peut pas être placé après completed ainsi."
      }
    }
  },
  {
    "id": "D10-001",
    "dom": "Connecteurs",
    "skill": "Between vs Among",
    "stem": "There was a general feeling of unease ____ staff as a whole after the announcement.",
    "opts": [
      "between",
      "beside",
      "among",
      "into"
    ],
    "a": 2,
    "why": "Among désigne un sentiment partagé au sein de l’ensemble du personnel.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Between peut relier plusieurs personnes ou groupes distincts ; as a whole indique ici un groupe envisagé collectivement, d’où among."
      },
      "1": {
        "t": "sens",
        "note": "Beside signifie à côté de, relation spatiale sans rapport avec le sentiment collectif."
      },
      "3": {
        "t": "sens",
        "note": "Into indique un mouvement vers l’intérieur ou une transformation, pas un sentiment au sein du groupe."
      }
    },
    "legacyStem": "The prize money was distributed ____ all members of the winning team."
  },
  {
    "id": "D11-001",
    "dom": "Connecteurs",
    "skill": "Since vs For",
    "stem": "She has worked here ____ 2021.",
    "opts": [
      "for",
      "during",
      "by",
      "since"
    ],
    "a": 3,
    "why": "Since fixe le point de départ passé d’une situation prolongée jusqu’au présent.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "For introduit une durée, par exemple for five years, pas un point de départ daté."
      },
      "1": {
        "t": "sens",
        "note": "During situe un événement à l’intérieur d’une période ; il ne signifie pas depuis 2021."
      },
      "2": {
        "t": "sens",
        "note": "By fixe une limite à respecter avant ou au plus tard à une date."
      }
    }
  },
  {
    "id": "V01-001",
    "dom": "Vocabulaire",
    "skill": "Vocabulaire en contexte",
    "stem": "We need to ____ the meeting to next week.",
    "opts": [
      "postpone",
      "attend",
      "assist",
      "resume"
    ],
    "a": 0,
    "why": "Postpone to next week signifie reporter la réunion à la semaine suivante.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Attend signifie assister à une réunion, mais ne permet pas de modifier sa date avec to."
      },
      "2": {
        "t": "sens",
        "note": "Assist signifie aider ; c’est un faux ami d’assister à."
      },
      "3": {
        "t": "sens",
        "note": "Resume signifie reprendre après une interruption, non reporter à une nouvelle date."
      }
    }
  },
  {
    "id": "V02-001",
    "dom": "Vocabulaire",
    "skill": "Vocabulaire en contexte",
    "stem": "Please ____ the attached document carefully.",
    "opts": [
      "assist",
      "review",
      "regard",
      "attend"
    ],
    "a": 1,
    "why": "Review signifie examiner ou relire attentivement le document.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Assist signifie aider ; on ne vient pas en aide à un document."
      },
      "2": {
        "t": "sens",
        "note": "Regard signifie considérer quelque chose d’une certaine manière ou regarder ; ce n’est pas l’action de relire un document."
      },
      "3": {
        "t": "sens",
        "note": "Attend signifie assister à un événement ; attend to signifierait s’occuper de, mais to manque."
      }
    }
  },
  {
    "id": "D12-001",
    "dom": "Connecteurs",
    "skill": "Due to",
    "stem": "The flight was delayed ____ a storm.",
    "opts": [
      "because",
      "although",
      "due to",
      "as"
    ],
    "a": 2,
    "why": "Due to + nom introduit la cause du retard : la tempête.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Because introduit une proposition avec sujet et verbe ; a storm est un nom."
      },
      "1": {
        "t": "forme",
        "note": "Although introduit une concession et exige une proposition."
      },
      "3": {
        "t": "forme",
        "note": "As, dans un emploi causal, doit introduire une proposition, par exemple as there was a storm."
      }
    }
  },
  {
    "id": "A07-001",
    "dom": "Grammaire",
    "skill": "Comparatif",
    "stem": "This model is ____ than the previous one.",
    "opts": [
      "efficient",
      "most efficient",
      "efficiently",
      "more efficient"
    ],
    "a": 3,
    "why": "More efficient est le comparatif de l’adjectif efficient.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Efficient est l’adjectif simple ; than appelle ici le comparatif."
      },
      "1": {
        "t": "forme",
        "note": "Most efficient est un superlatif, qui compare au groupe plutôt qu’à un modèle précis avec than."
      },
      "2": {
        "t": "forme",
        "note": "Efficiently est un adverbe ; le verbe be attend ici un adjectif qualificatif."
      }
    }
  },
  {
    "id": "A08-001",
    "dom": "Grammaire",
    "skill": "Superlatif",
    "stem": "Of all ten available options, this one is the ____.",
    "opts": [
      "most affordable",
      "affordable",
      "more affordable",
      "affordably"
    ],
    "a": 0,
    "why": "Most affordable exprime le prix le plus accessible parmi les dix options.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Affordable est l’adjectif simple ; le groupe of all ten demande un superlatif."
      },
      "2": {
        "t": "forme",
        "note": "More affordable est un comparatif ; il ne désigne pas le maximum parmi les dix."
      },
      "3": {
        "t": "forme",
        "note": "Affordably est un adverbe ; la construction exige ici un adjectif au superlatif."
      }
    },
    "legacyStem": "It is the ____ option available."
  },
  {
    "id": "A09-001",
    "dom": "Grammaire",
    "skill": "Much / Many",
    "stem": "We don't have ____ time before the deadline.",
    "opts": [
      "many",
      "much",
      "few",
      "a number of"
    ],
    "a": 1,
    "why": "Much quantifie le nom indénombrable time dans une phrase négative.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Many quantifie les noms dénombrables pluriels, pas time au sens de durée."
      },
      "2": {
        "t": "forme",
        "note": "Few quantifie un petit nombre d’éléments dénombrables pluriels."
      },
      "3": {
        "t": "forme",
        "note": "A number of doit être suivi d’un nom dénombrable pluriel."
      }
    }
  },
  {
    "id": "A10-001",
    "dom": "Grammaire",
    "skill": "Few / Little",
    "stem": "____ employees attended the optional session.",
    "opts": [
      "Little",
      "Much",
      "Few",
      "A little"
    ],
    "a": 2,
    "why": "Few indique un petit nombre de personnes et convient au pluriel employees.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Little quantifie un nom indénombrable ; employees est dénombrable pluriel."
      },
      "1": {
        "t": "forme",
        "note": "Much quantifie une quantité indénombrable, non un nombre d’employés."
      },
      "3": {
        "t": "forme",
        "note": "A little quantifie un nom indénombrable, non employees."
      }
    }
  },
  {
    "id": "C10-001",
    "dom": "Grammaire",
    "skill": "Present perfect",
    "stem": "She still works at this office; she ____ here for five years.",
    "opts": [
      "works",
      "worked",
      "is working",
      "has worked"
    ],
    "a": 3,
    "why": "Has worked relie les cinq années passées à la situation qui continue aujourd’hui.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Works décrit une habitude mais ne relie pas correctement une durée déjà écoulée au présent."
      },
      "1": {
        "t": "forme",
        "note": "Worked présenterait une période révolue ; still works confirme qu’elle y travaille encore."
      },
      "2": {
        "t": "forme",
        "note": "Is working décrit une action en cours mais n’exprime pas à lui seul les cinq années déjà écoulées."
      }
    },
    "legacyStem": "She ____ here for five years."
  },
  {
    "id": "C11-001",
    "dom": "Grammaire",
    "skill": "Discours rapporté",
    "stem": "Last month, he said he ____ finish the report by the following Friday, and he did.",
    "opts": [
      "would",
      "would have",
      "is",
      "has"
    ],
    "a": 0,
    "why": "Would exprime le futur vu depuis le moment passé où il a parlé.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Would have devrait être suivi du participe passé finished, non finish."
      },
      "2": {
        "t": "forme",
        "note": "Is suivi de finish est impossible ; un progressif exigerait finishing."
      },
      "3": {
        "t": "temps",
        "note": "Has suivi de finish est incorrect ; le perfect exigerait finished."
      }
    },
    "legacyStem": "Yesterday, he said he ____ finish the report by the following Friday."
  },
  {
    "id": "C12-001",
    "dom": "Grammaire",
    "skill": "Relative which",
    "stem": "The product, ____ was launched in May, sold well.",
    "opts": [
      "who",
      "which",
      "whose",
      "where"
    ],
    "a": 1,
    "why": "Which reprend le produit et est sujet de was launched.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Who reprend généralement une personne, alors que l’antécédent est the product."
      },
      "2": {
        "t": "forme",
        "note": "Whose marque la possession et doit être suivi d’un nom dans cette construction."
      },
      "3": {
        "t": "forme",
        "note": "Where introduit un lieu ; il ne peut pas être sujet de was launched."
      }
    }
  },
  {
    "id": "P03-001",
    "dom": "Connecteurs",
    "skill": "Préposition responsible",
    "stem": "She is responsible ____ the new project.",
    "opts": [
      "of",
      "to",
      "for",
      "with"
    ],
    "a": 2,
    "why": "Responsible for signifie être responsable de quelque chose.",
    "dx": {
      "0": {
        "t": "prepo",
        "note": "Responsible of n’est pas la construction standard pour le projet dont une personne est chargée."
      },
      "1": {
        "t": "prepo",
        "note": "Responsible to signifie rendre des comptes à une personne ou une instance, non être chargé d’un projet."
      },
      "3": {
        "t": "prepo",
        "note": "Responsible with ne désigne pas la responsabilité d’un projet."
      }
    }
  },
  {
    "id": "D13-001",
    "dom": "Connecteurs",
    "skill": "However (contraste)",
    "stem": "The product is very popular; ____, its high price means many customers cannot afford it.",
    "opts": [
      "therefore",
      "moreover",
      "because",
      "however"
    ],
    "a": 3,
    "why": "However introduit la réserve qui contraste avec la popularité.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Therefore indiquerait que la popularité entraîne l’impossibilité de l’acheter ; le texte oppose ces faits."
      },
      "1": {
        "t": "sens",
        "note": "Moreover ajoute une idée dans la même direction ; ici le second fait nuance la popularité."
      },
      "2": {
        "t": "sens",
        "note": "Because introduit une cause avec une proposition et ne s’emploie pas isolé entre point-virgule et virgule."
      }
    },
    "legacyStem": "The product is very popular; ____, it is quite expensive."
  },
  {
    "id": "D14-001",
    "dom": "Connecteurs",
    "skill": "Therefore (conséquence)",
    "stem": "Sales rose sharply; ____, the company hired more staff.",
    "opts": [
      "therefore",
      "however",
      "although",
      "despite"
    ],
    "a": 0,
    "why": "Therefore introduit la conséquence de l’augmentation des ventes : l’embauche.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "However marquerait une opposition ; l’embauche découle naturellement de la hausse."
      },
      "2": {
        "t": "forme",
        "note": "Although introduit une proposition subordonnée concessive, et non un adverbe de liaison isolé."
      },
      "3": {
        "t": "forme",
        "note": "Despite est une préposition et nécessite un nom ou un gérondif."
      }
    }
  },
  {
    "id": "D15-001",
    "dom": "Connecteurs",
    "skill": "Moreover (addition)",
    "stem": "The hotel offers two advantages: it is very central. ____, breakfast is included.",
    "opts": [
      "Otherwise",
      "Moreover",
      "Because",
      "However"
    ],
    "a": 1,
    "why": "Moreover ajoute le second avantage du logement.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Otherwise signifie sinon et introduirait une conséquence en cas contraire."
      },
      "2": {
        "t": "forme",
        "note": "Because ne peut pas être isolé avec une virgule pour introduire ce second avantage."
      },
      "3": {
        "t": "sens",
        "note": "However marque une opposition ; les deux faits sont présentés comme des avantages."
      }
    },
    "legacyStem": "The hotel is very central. ____, breakfast is included."
  },
  {
    "id": "D16-001",
    "dom": "Connecteurs",
    "skill": "Nevertheless (concession)",
    "stem": "It was raining heavily; ____, the outdoor event went ahead.",
    "opts": [
      "therefore",
      "moreover",
      "nevertheless",
      "so"
    ],
    "a": 2,
    "why": "Nevertheless signifie néanmoins : l’événement a eu lieu malgré la pluie.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Therefore indique une conséquence logique ; la pluie ne conduit pas normalement au maintien de l’événement en plein air."
      },
      "1": {
        "t": "sens",
        "note": "Moreover ajouterait un fait dans la même direction ; ici il faut marquer la concession."
      },
      "3": {
        "t": "sens",
        "note": "So indique une conséquence et ne marque pas la concession."
      }
    }
  },
  {
    "id": "D17-001",
    "dom": "Connecteurs",
    "skill": "In addition to + nom",
    "stem": "____ his salary, he receives an annual bonus.",
    "opts": [
      "Moreover",
      "However",
      "Therefore",
      "In addition to"
    ],
    "a": 3,
    "why": "In addition to + nom indique ce qui s’ajoute au salaire.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Moreover est un adverbe de liaison, pas une préposition devant his salary."
      },
      "1": {
        "t": "forme",
        "note": "However marque le contraste et ne peut pas directement introduire his salary."
      },
      "2": {
        "t": "sens",
        "note": "Therefore marque la conséquence et ne se construit pas avec his salary."
      }
    }
  },
  {
    "id": "D18-001",
    "dom": "Connecteurs",
    "skill": "As a result",
    "stem": "The flight was cancelled; ____, we missed the meeting.",
    "opts": [
      "as a result",
      "even though",
      "on the other hand",
      "in addition"
    ],
    "a": 0,
    "why": "As a result annonce la conséquence de l’annulation du vol : la réunion manquée.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Even though introduit une proposition concessive avec sujet et verbe, pas un lien isolé."
      },
      "2": {
        "t": "sens",
        "note": "On the other hand oppose deux points de vue ; les faits sont reliés par une conséquence."
      },
      "3": {
        "t": "sens",
        "note": "In addition ajoute une information ; ici le fait de manquer la réunion découle de l’annulation."
      }
    }
  },
  {
    "id": "D19-001",
    "dom": "Connecteurs",
    "skill": "On the other hand",
    "stem": "The low price of the first option is a clear advantage. ____, it involves a significant safety risk.",
    "opts": [
      "Therefore",
      "On the other hand",
      "Moreover",
      "As a result"
    ],
    "a": 1,
    "why": "On the other hand introduit précisément l’inconvénient opposé à l’avantage.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Therefore établirait une conséquence entre l’avantage et le risque ; la phrase met en balance deux aspects opposés."
      },
      "2": {
        "t": "sens",
        "note": "Moreover ajoute une information dans la même direction argumentative ; le risque nuance ici l’avantage."
      },
      "3": {
        "t": "sens",
        "note": "As a result exprime une conséquence, alors que le risque est présenté comme un autre aspect du choix."
      }
    },
    "legacyStem": "The first option is cheap. ____, it is rather risky."
  },
  {
    "id": "D20-001",
    "dom": "Connecteurs",
    "skill": "Whereas (opposition)",
    "stem": "The two markets were affected by unrelated factors. Sales increased in Asia, ____ they fell in Europe.",
    "opts": [
      "therefore",
      "moreover",
      "whereas",
      "because"
    ],
    "a": 2,
    "why": "Whereas relie deux propositions pour opposer les ventes en Asie et en Europe.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Therefore est un adverbe de conséquence ; il ne relie pas ainsi deux propositions par une simple virgule et le sens est contrastif."
      },
      "1": {
        "t": "sens",
        "note": "Moreover ajoute une information et ne forme pas une conjonction de subordination."
      },
      "3": {
        "t": "sens",
        "note": "Because ferait de la baisse européenne la cause de la hausse asiatique, alors que les facteurs sont explicitement indépendants."
      }
    }
  },
  {
    "id": "D21-001",
    "dom": "Connecteurs",
    "skill": "Unless (condition)",
    "stem": "A receipt is required for every refund. You won't get a refund ____ you keep the receipt.",
    "opts": [
      "although",
      "because",
      "despite",
      "unless"
    ],
    "a": 3,
    "why": "Unless signifie sauf si : sans reçu, pas de remboursement.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Although exprime une concession et ne formule pas la condition obligatoire."
      },
      "1": {
        "t": "sens",
        "note": "Because présenterait le fait de garder le reçu comme la raison du refus, contraire à la règle."
      },
      "2": {
        "t": "forme",
        "note": "Despite exige un nom ou un gérondif, pas une proposition conjuguée."
      }
    },
    "legacyStem": "You won't get a refund ____ you keep the receipt."
  },
  {
    "id": "D22-001",
    "dom": "Connecteurs",
    "skill": "In order to + verbe",
    "stem": "The deadline was extended ____ give staff more time.",
    "opts": [
      "in order to",
      "due to",
      "because of",
      "as a result"
    ],
    "a": 0,
    "why": "In order to + base verbale exprime le but de la prolongation.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Due to exprime une cause et exige un groupe nominal."
      },
      "2": {
        "t": "forme",
        "note": "Because of exprime une cause et exige un groupe nominal ou gérondif."
      },
      "3": {
        "t": "forme",
        "note": "As a result est un lien de conséquence et ne peut pas introduire give directement."
      }
    }
  },
  {
    "id": "D23-001",
    "dom": "Connecteurs",
    "skill": "So that + proposition",
    "stem": "Please arrive early ____ we can start the meeting on time.",
    "opts": [
      "due to",
      "so that",
      "because of",
      "in spite of"
    ],
    "a": 1,
    "why": "So that introduit le but de la demande d’arriver tôt.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Due to exige un groupe nominal ; we can start est une proposition."
      },
      "2": {
        "t": "forme",
        "note": "Because of exige un groupe nominal, non une proposition conjuguée."
      },
      "3": {
        "t": "forme",
        "note": "In spite of marque la concession et exige un groupe nominal, non une proposition conjuguée."
      }
    }
  },
  {
    "id": "D24-001",
    "dom": "Connecteurs",
    "skill": "Even though + proposition",
    "stem": "The price rise was expected to reduce demand. ____ the price increased, demand stayed high.",
    "opts": [
      "Because",
      "Therefore",
      "Even though",
      "So"
    ],
    "a": 2,
    "why": "Even though exprime la concession : la demande reste forte malgré la hausse.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Because présenterait l’augmentation comme la cause de la demande élevée, contrairement à l’attente indiquée."
      },
      "1": {
        "t": "forme",
        "note": "Therefore est un adverbe de conséquence et ne subordonne pas the price increased à demand stayed high."
      },
      "3": {
        "t": "forme",
        "note": "So exprime une conséquence et ne peut pas introduire cette subordonnée initiale."
      }
    },
    "legacyStem": "____ the price increased, demand stayed high."
  },
  {
    "id": "D25-001",
    "dom": "Connecteurs",
    "skill": "In spite of + nom",
    "stem": "____ the delay, the project was completed on budget.",
    "opts": [
      "Although",
      "Even though",
      "Because",
      "In spite of"
    ],
    "a": 3,
    "why": "In spite of + nom exprime le fait que le budget a été respecté malgré le retard.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Although demande une proposition conjuguée ; the delay est un nom."
      },
      "1": {
        "t": "sens",
        "note": "Even though demande également une proposition avec sujet et verbe."
      },
      "2": {
        "t": "forme",
        "note": "Because exige une proposition ; devant un nom, because of."
      }
    }
  },
  {
    "id": "D26-001",
    "dom": "Connecteurs",
    "skill": "Provided that (condition)",
    "stem": "Company policy requires the report to be finished before any leave. You can take Friday off ____ you finish the report first.",
    "opts": [
      "provided that",
      "although",
      "however",
      "therefore"
    ],
    "a": 0,
    "why": "Provided that introduit la condition nécessaire pour prendre congé.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Although exprime la concession, pas la condition requise par la règle."
      },
      "2": {
        "t": "sens",
        "note": "However est un adverbe de contraste, pas une conjonction de condition."
      },
      "3": {
        "t": "forme",
        "note": "Therefore exprime une conséquence et ne subordonne pas la dernière proposition."
      }
    },
    "legacyStem": "You can take Friday off ____ you finish the report first."
  },
  {
    "id": "D27-001",
    "dom": "Connecteurs",
    "skill": "Otherwise",
    "stem": "Submit the form today; ____, you'll miss the deadline.",
    "opts": [
      "therefore",
      "otherwise",
      "moreover",
      "however"
    ],
    "a": 1,
    "why": "Otherwise signifie sinon : sans dépôt aujourd’hui, l’échéance sera manquée.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Therefore exprimerait le résultat du dépôt aujourd’hui ; manquer la date est au contraire le risque si on ne dépose pas."
      },
      "2": {
        "t": "sens",
        "note": "Moreover ajoute un argument, mais ne formule pas ce scénario alternatif."
      },
      "3": {
        "t": "sens",
        "note": "However oppose des faits et ne signifie pas faute de quoi."
      }
    }
  },
  {
    "id": "D28-001",
    "dom": "Connecteurs",
    "skill": "Meanwhile",
    "stem": "The manager was attending a conference overseas; ____, back at headquarters the team kept working.",
    "opts": [
      "therefore",
      "although",
      "meanwhile",
      "because"
    ],
    "a": 2,
    "why": "Meanwhile signifie pendant ce temps et situe l’action simultanée au siège.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Therefore présenterait le travail de l’équipe comme la conséquence du voyage ; les deux actions sont simplement simultanées."
      },
      "1": {
        "t": "forme",
        "note": "Although introduit une subordonnée concessive et ne peut pas être isolé ainsi."
      },
      "3": {
        "t": "sens",
        "note": "Because introduit une proposition causale et ne s’emploie pas isolément entre les deux propositions."
      }
    },
    "legacyStem": "The manager was abroad; ____, the team kept working."
  },
  {
    "id": "D29-001",
    "dom": "Connecteurs",
    "skill": "Consequently",
    "stem": "Production costs rose sharply; ____, prices were increased.",
    "opts": [
      "However",
      "Moreover",
      "Although",
      "Consequently"
    ],
    "a": 3,
    "why": "Consequently signifie par conséquent et relie la hausse des coûts à celle des prix.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "However marque un contraste ; une augmentation des prix est une conséquence logique de la hausse des coûts."
      },
      "1": {
        "t": "sens",
        "note": "Moreover ajoute un fait sans expliciter la relation de conséquence."
      },
      "2": {
        "t": "forme",
        "note": "Although introduit une proposition subordonnée, pas un connecteur isolé suivi d’une virgule."
      }
    }
  },
  {
    "id": "D30-001",
    "dom": "Connecteurs",
    "skill": "While (contraste)",
    "stem": "____ some clients prefer email, others prefer phone calls.",
    "opts": [
      "While",
      "Due to",
      "Because of",
      "Therefore"
    ],
    "a": 0,
    "why": "While introduit la première proposition et marque le contraste entre deux préférences.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Due to demande un groupe nominal, non some clients prefer email."
      },
      "2": {
        "t": "forme",
        "note": "Because of exige un groupe nominal ou un gérondif."
      },
      "3": {
        "t": "sens",
        "note": "Therefore indique une conséquence et ne forme pas la subordination initiale."
      }
    }
  },
  {
    "id": "D31-001",
    "dom": "Connecteurs",
    "skill": "As long as (condition)",
    "stem": "Safety goggles are compulsory. You may use the laboratory ____ you wear safety goggles.",
    "opts": [
      "despite",
      "as long as",
      "however",
      "therefore"
    ],
    "a": 1,
    "why": "As long as introduit la condition d’utilisation du laboratoire.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Despite est suivi d’un nom ou d’une forme en -ing et signifie malgré."
      },
      "2": {
        "t": "forme",
        "note": "However indique un contraste et ne subordonne pas la condition."
      },
      "3": {
        "t": "sens",
        "note": "Therefore indique une conséquence et ne formule pas l’autorisation conditionnelle."
      }
    },
    "legacyStem": "You may use the laboratory ____ you wear safety goggles."
  },
  {
    "id": "D32-001",
    "dom": "Connecteurs",
    "skill": "Although + proposition",
    "stem": "____ the team was small, it met all of its targets.",
    "opts": [
      "Because of",
      "Due to",
      "Although",
      "Despite"
    ],
    "a": 2,
    "why": "Although introduit la concession : la petite équipe a tout de même atteint ses objectifs.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Because of exprime une cause suivie d’un nom, non the team was small."
      },
      "1": {
        "t": "forme",
        "note": "Due to demande aussi un groupe nominal et non une proposition conjuguée."
      },
      "3": {
        "t": "forme",
        "note": "Despite exprime la concession mais exige un nom/gérondif ; on dirait despite its small size."
      }
    }
  },
  {
    "id": "D33-001",
    "dom": "Connecteurs",
    "skill": "Despite + nom",
    "stem": "____ the high cost, the firm purchased the new software.",
    "opts": [
      "Although",
      "Because",
      "Therefore",
      "Despite"
    ],
    "a": 3,
    "why": "Despite + nom exprime l’achat malgré le coût élevé.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Although doit introduire une proposition ; on pourrait dire although the cost was high."
      },
      "1": {
        "t": "sens",
        "note": "Because demande une proposition ; devant the high cost, il faudrait because of."
      },
      "2": {
        "t": "sens",
        "note": "Therefore indique une conséquence mais ne prend pas de groupe nominal après lui."
      }
    }
  },
  {
    "id": "D34-001",
    "dom": "Connecteurs",
    "skill": "Such as (exemples)",
    "stem": "The kit includes accessories ____ cables and a charger.",
    "opts": [
      "such as",
      "so that",
      "in order to",
      "as a result"
    ],
    "a": 0,
    "why": "Such as introduit les exemples concrets d’accessoires.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "So that introduit une proposition de but ou conséquence ; cables and a charger n’a pas de verbe."
      },
      "2": {
        "t": "sens",
        "note": "In order to introduit un infinitif de but, pas une liste de noms."
      },
      "3": {
        "t": "sens",
        "note": "As a result relie une conséquence à une cause ; ce ne sont ici que des exemples."
      }
    }
  },
  {
    "id": "D35-001",
    "dom": "Connecteurs",
    "skill": "In contrast",
    "stem": "The situation has changed dramatically. Last year was difficult. ____, this year looks very promising.",
    "opts": [
      "Therefore",
      "In contrast",
      "So",
      "Moreover"
    ],
    "a": 1,
    "why": "In contrast oppose clairement l’année difficile à l’année prometteuse.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Therefore donnerait la difficulté de l’an dernier comme cause directe des perspectives positives."
      },
      "2": {
        "t": "sens",
        "note": "So indique une conséquence et non le contraste demandé."
      },
      "3": {
        "t": "sens",
        "note": "Moreover ajoute un fait dans la même direction ; ici le changement de situation est explicite."
      }
    },
    "legacyStem": "Last year was difficult. ____, this year looks very promising."
  },
  {
    "id": "D36-001",
    "dom": "Connecteurs",
    "skill": "Since (cause)",
    "stem": "____ the report was incomplete, the meeting was postponed.",
    "opts": [
      "Despite",
      "However",
      "Since",
      "Therefore"
    ],
    "a": 2,
    "why": "Since introduit ici la cause : le rapport étant incomplet, la réunion est reportée.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Despite exige un groupe nominal ou gérondif, non the report was incomplete."
      },
      "1": {
        "t": "forme",
        "note": "However est un adverbe de liaison qui ne peut pas subordonner cette proposition à la principale."
      },
      "3": {
        "t": "forme",
        "note": "Therefore serait un adverbe de conséquence et ne permet pas la construction à deux propositions présentée."
      }
    }
  },
  {
    "id": "D37-001",
    "dom": "Connecteurs",
    "skill": "Furthermore (addition)",
    "stem": "The plan is too expensive. ____, it is completely unrealistic.",
    "opts": [
      "However",
      "Otherwise",
      "Because",
      "Furthermore"
    ],
    "a": 3,
    "why": "Furthermore ajoute un second défaut du plan.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "However marque une opposition, alors que les deux appréciations sont négatives."
      },
      "1": {
        "t": "sens",
        "note": "Otherwise signifie sinon et demanderait une condition ou une alternative."
      },
      "2": {
        "t": "forme",
        "note": "Because introduit une proposition causale et ne se place pas isolé suivi d’une virgule."
      }
    }
  },
  {
    "id": "D38-001",
    "dom": "Connecteurs",
    "skill": "Now that (cause)",
    "stem": "____ the system has been updated, you can log in again.",
    "opts": [
      "Now that",
      "Despite",
      "However",
      "In spite of"
    ],
    "a": 0,
    "why": "Now that introduit le changement désormais réalisé qui rend la connexion possible.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Despite exige un groupe nominal ou un gérondif ; ce n’est pas un lien causal."
      },
      "2": {
        "t": "forme",
        "note": "However est un adverbe de liaison et ne subordonne pas la première proposition."
      },
      "3": {
        "t": "forme",
        "note": "In spite of exprime une concession et ne prend pas directement une proposition conjuguée."
      }
    }
  },
  {
    "id": "D39-001",
    "dom": "Connecteurs",
    "skill": "Either … or",
    "stem": "You can pay ____ by card or in cash.",
    "opts": [
      "neither",
      "either",
      "both",
      "not only"
    ],
    "a": 1,
    "why": "Either … or présente deux modes de paiement possibles.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Neither doit être associé à nor ; il exclurait les deux modes."
      },
      "2": {
        "t": "forme",
        "note": "Both doit être associé à and et impliquerait les deux modes, non un choix."
      },
      "3": {
        "t": "sens",
        "note": "Not only s’associe à but also, non or."
      }
    }
  },
  {
    "id": "D40-001",
    "dom": "Connecteurs",
    "skill": "Whether (question indirecte)",
    "stem": "Please let me know ____ or not you can attend the workshop.",
    "opts": [
      "unless",
      "despite",
      "whether",
      "although"
    ],
    "a": 2,
    "why": "Whether or not introduit une question indirecte binaire sur la participation.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Unless introduit une exception, pas une question indirecte avec or not."
      },
      "1": {
        "t": "forme",
        "note": "Despite exige un groupe nominal, pas une interrogation indirecte."
      },
      "3": {
        "t": "sens",
        "note": "Although exprime une concession et ne forme pas une interrogation indirecte."
      }
    },
    "legacyStem": "Please let me know ____ you can attend the workshop."
  },
  {
    "id": "A11-001",
    "dom": "Grammaire",
    "skill": "So / Such",
    "stem": "It was ____ a busy day that we skipped lunch.",
    "opts": [
      "so",
      "very",
      "too",
      "such"
    ],
    "a": 3,
    "why": "Such + a + adjectif + nom introduit le degré qui explique la conséquence.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "So + adjectif seul convient à so busy that ; avec a busy day l’ordre serait so busy a day."
      },
      "1": {
        "t": "forme",
        "note": "Very ne se place pas devant a busy day dans cette structure ; il faudrait a very busy day."
      },
      "2": {
        "t": "forme",
        "note": "Too indique un excès et ne se construit pas ici sous la forme too a busy day that."
      }
    }
  },
  {
    "id": "A12-001",
    "dom": "Grammaire",
    "skill": "Enough",
    "stem": "The candidate was experienced ____ for the role.",
    "opts": [
      "enough",
      "too",
      "very",
      "much"
    ],
    "a": 0,
    "why": "Enough se place après l’adjectif et signifie suffisamment expérimenté pour le poste.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Too doit précéder l’adjectif : too experienced."
      },
      "2": {
        "t": "forme",
        "note": "Very doit précéder l’adjectif : very experienced."
      },
      "3": {
        "t": "forme",
        "note": "Much ne se place pas après experienced pour exprimer le degré suffisant."
      }
    }
  },
  {
    "id": "V03-001",
    "dom": "Vocabulaire",
    "skill": "Vocabulaire en contexte",
    "stem": "Attendance at the safety training is compulsory. All employees are ____ to attend, rather than merely invited.",
    "opts": [
      "permitted",
      "required",
      "acquired",
      "inquired"
    ],
    "a": 1,
    "why": "Required signifie tenus de participer : compulsory l’indique clairement.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Permitted signifie autorisés ; une permission n’est pas une obligation."
      },
      "2": {
        "t": "sens",
        "note": "Acquired signifie acquis ou obtenu, non obligé."
      },
      "3": {
        "t": "sens",
        "note": "Inquired signifie s’est renseigné ; be inquired to attend n’est pas une construction valide."
      }
    },
    "legacyStem": "Attendance at the safety training is mandatory, so all employees are ____ to attend."
  },
  {
    "id": "X01-001",
    "dom": "Grammaire",
    "skill": "Comparatif",
    "stem": "This year's results are ____ than last year's.",
    "opts": [
      "good",
      "best",
      "better",
      "well"
    ],
    "a": 2,
    "why": "Better est le comparatif irrégulier de good, suivi ici de than.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Good est l’adjectif simple ; than appelle sa forme comparative."
      },
      "1": {
        "t": "forme",
        "note": "Best est le superlatif de good, non le comparatif."
      },
      "3": {
        "t": "forme",
        "note": "Well est un adverbe/adjectif de santé ; ce n’est pas le comparatif requis."
      }
    }
  },
  {
    "id": "X01-002",
    "dom": "Grammaire",
    "skill": "Superlatif",
    "stem": "Of all the presentations at the conference, hers was the ____.",
    "opts": [
      "impressive",
      "more impressive",
      "impressively",
      "most impressive"
    ],
    "a": 3,
    "why": "Most impressive est le superlatif de l’adjectif long impressive.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Impressive est l’adjectif simple ; of all demande le superlatif."
      },
      "1": {
        "t": "forme",
        "note": "More impressive est le comparatif de deux éléments ou groupes."
      },
      "2": {
        "t": "forme",
        "note": "Impressively est un adverbe ; après the on attend ici un superlatif adjectival."
      }
    },
    "legacyStem": "It was the ____ presentation of the whole conference."
  },
  {
    "id": "X02-001",
    "dom": "Grammaire",
    "skill": "Present perfect (since)",
    "stem": "She ____ for this company since 2015.",
    "opts": [
      "has worked",
      "works",
      "worked",
      "is working"
    ],
    "a": 0,
    "why": "Has worked présente une activité commencée en 2015 et encore pertinente au présent.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Works ne relie pas la période commencée en 2015 au présent comme l’exige since."
      },
      "2": {
        "t": "temps",
        "note": "Worked présente normalement un passé révolu ; since 2015 sans autre borne passée appelle ici le perfect."
      },
      "3": {
        "t": "forme",
        "note": "Is working décrit une activité en cours sans exprimer le lien avec le point de départ de 2015."
      }
    }
  },
  {
    "id": "X02-002",
    "dom": "Grammaire",
    "skill": "Prétérit (marqueur passé)",
    "stem": "The shipment ____ last Tuesday.",
    "opts": [
      "arrives",
      "arrived",
      "has arrived",
      "is arriving"
    ],
    "a": 1,
    "why": "Arrived est au prétérit, approprié avec un moment passé défini.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Arrives est au présent ; last Tuesday situe l’arrivée passée."
      },
      "2": {
        "t": "forme",
        "note": "Has arrived ne s’emploie pas normalement avec last Tuesday, date passée terminée."
      },
      "3": {
        "t": "forme",
        "note": "Is arriving décrit une action en cours ou planifiée, non l’arrivée passée."
      }
    }
  },
  {
    "id": "X02-003",
    "dom": "Grammaire",
    "skill": "Présent simple pour horaire futur",
    "stem": "According to the published opening schedule, the new branch ____ next month, on 3 September.",
    "opts": [
      "opened",
      "opening",
      "opens",
      "has opened"
    ],
    "a": 2,
    "why": "Opens est le présent simple utilisé pour un événement à date fixée dans un calendrier officiel.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Opened situe l’ouverture dans le passé, incompatible avec next month."
      },
      "1": {
        "t": "forme",
        "note": "Opening est une forme non conjuguée ; il manque is pour en faire un progressif."
      },
      "3": {
        "t": "forme",
        "note": "Has opened décrit une ouverture déjà accomplie, incompatible avec next month."
      }
    },
    "legacyStem": "According to the published opening schedule, the new branch ____ on 3 September."
  },
  {
    "id": "X03-001",
    "dom": "Grammaire",
    "skill": "Premier conditionnel",
    "stem": "If you confirm this booking today, we ____ you a 10% discount on this order.",
    "opts": [
      "offered",
      "would offer",
      "have offered",
      "will offer"
    ],
    "a": 3,
    "why": "Will offer exprime la conséquence future dans cette condition réelle.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Offered situe la remise dans le passé, mais elle dépend d’une confirmation aujourd’hui."
      },
      "1": {
        "t": "temps",
        "note": "Would offer correspondrait à une hypothèse plus distante ; l’offre annoncée dépend d’une condition réelle."
      },
      "2": {
        "t": "forme",
        "note": "Have offered annonce une offre déjà faite, et non une remise accordée une fois la réservation confirmée."
      }
    }
  },
  {
    "id": "X03-002",
    "dom": "Grammaire",
    "skill": "Gérondif après préposition",
    "stem": "She is responsible for ____ the schedule.",
    "opts": [
      "preparing",
      "prepare",
      "prepares",
      "prepared"
    ],
    "a": 0,
    "why": "Preparing est le gérondif requis après for.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Prepare est une base verbale ; après for on attend une forme nominale ou -ing."
      },
      "2": {
        "t": "forme",
        "note": "Prepares est un verbe conjugué, incompatible avec le complément de for."
      },
      "3": {
        "t": "temps",
        "note": "Prepared est un participe/prétérit, non le gérondif attendu."
      }
    }
  },
  {
    "id": "X03-003",
    "dom": "Grammaire",
    "skill": "Infinitif de but",
    "stem": "He called the supplier in order ____ the delivery date.",
    "opts": [
      "confirm",
      "to confirm",
      "confirming",
      "confirmed"
    ],
    "a": 1,
    "why": "To confirm complète correctement in order to + base verbale.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Confirm seul omet to dans l’expression de but in order to."
      },
      "2": {
        "t": "forme",
        "note": "Confirming ne forme pas l’expression de but in order to."
      },
      "3": {
        "t": "forme",
        "note": "Confirmed est une forme passée/participe ; le complément de but exige l’infinitif."
      }
    }
  },
  {
    "id": "X04-001",
    "dom": "Grammaire",
    "skill": "Modal d'obligation",
    "stem": "Company rules make wearing a badge compulsory. Visitors ____ wear one at all times.",
    "opts": [
      "might",
      "would",
      "must",
      "could"
    ],
    "a": 2,
    "why": "Must exprime l’obligation indiquée par compulsory.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Might exprime une possibilité, pas une obligation."
      },
      "1": {
        "t": "temps",
        "note": "Would exprime une hypothèse ou une habitude passée, pas l’obligation explicitement imposée."
      },
      "3": {
        "t": "forme",
        "note": "Could exprime une possibilité ou une capacité, pas une règle obligatoire."
      }
    },
    "legacyStem": "Visitors ____ wear a badge at all times."
  },
  {
    "id": "X04-002",
    "dom": "Grammaire",
    "skill": "Quantifieur (dénombrable)",
    "stem": "There were ____ applicants for the position.",
    "opts": [
      "much",
      "a little",
      "a great deal of",
      "many"
    ],
    "a": 3,
    "why": "Many quantifie un grand nombre de noms dénombrables pluriels.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Much quantifie les noms indénombrables."
      },
      "1": {
        "t": "forme",
        "note": "A little quantifie une petite quantité indénombrable."
      },
      "2": {
        "t": "forme",
        "note": "A great deal of s’emploie avec un nom indénombrable, pas applicants."
      }
    }
  },
  {
    "id": "X04-003",
    "dom": "Grammaire",
    "skill": "Article a / an",
    "stem": "She is ____ honest and reliable employee.",
    "opts": [
      "an",
      "a",
      "many",
      "much"
    ],
    "a": 0,
    "why": "An précède un son voyelle ; le h de honest est muet.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "A précède un son consonne ; honest commence phonétiquement par une voyelle."
      },
      "2": {
        "t": "forme",
        "note": "Many quantifie des noms dénombrables pluriels ; employee est singulier."
      },
      "3": {
        "t": "forme",
        "note": "Much quantifie des noms indénombrables ; employee est dénombrable."
      }
    }
  },
  {
    "id": "X05-001",
    "dom": "Grammaire",
    "skill": "Adjectif vs adverbe",
    "stem": "The team worked ____ to meet the deadline.",
    "opts": [
      "hardly",
      "hard",
      "hardness",
      "hard-working"
    ],
    "a": 1,
    "why": "Hard est ici un adverbe signifiant avec beaucoup d’effort.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Hardly signifie à peine et ne veut pas dire avec beaucoup d’effort."
      },
      "2": {
        "t": "forme",
        "note": "Hardness est un nom signifiant dureté ; il ne modifie pas worked."
      },
      "3": {
        "t": "forme",
        "note": "Hard-working est un adjectif qui qualifie une personne ou une équipe, pas le verbe worked."
      }
    }
  },
  {
    "id": "X05-002",
    "dom": "Grammaire",
    "skill": "Voix passive (passé)",
    "stem": "The contract ____ by both parties last week.",
    "opts": [
      "signed",
      "has signing",
      "was signed",
      "is signing"
    ],
    "a": 2,
    "why": "Was signed est le passif au prétérit imposé par last week.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Signed seul ferait du contrat le sujet actif de la signature ; by both parties indique l’agent du passif."
      },
      "1": {
        "t": "temps",
        "note": "Has signing n’est pas une construction verbale valide ; le perfect demande un participe passé."
      },
      "3": {
        "t": "forme",
        "note": "Is signing est un progressif actif au présent incompatible avec le sens et last week."
      }
    }
  },
  {
    "id": "X05-003",
    "dom": "Grammaire",
    "skill": "So + that",
    "stem": "The instructions were ____ clear that no one had questions.",
    "opts": [
      "such",
      "very",
      "too",
      "so"
    ],
    "a": 3,
    "why": "So + adjectif + that exprime le degré entraînant la conséquence.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Such doit généralement précéder un groupe nominal : such clear instructions."
      },
      "1": {
        "t": "forme",
        "note": "Very intensifie clear mais n’introduit pas la conséquence avec that."
      },
      "2": {
        "t": "forme",
        "note": "Too indique un excès et s’emploierait ici avec une construction en to plutôt qu’avec that."
      }
    }
  },
  {
    "id": "X05-004",
    "dom": "Grammaire",
    "skill": "Used to",
    "stem": "We ____ to hold meetings on Mondays, but now they're on Tuesdays.",
    "opts": [
      "used",
      "use",
      "are used",
      "using"
    ],
    "a": 0,
    "why": "Used to + base verbale décrit une habitude passée abandonnée.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Use to seul est incorrect dans une phrase affirmative au passé."
      },
      "2": {
        "t": "forme",
        "note": "Are used to exprime l’habitude actuelle et se construit avec un nom ou une forme -ing."
      },
      "3": {
        "t": "forme",
        "note": "Using to hold ne constitue pas un verbe conjugué adapté à cette phrase."
      }
    }
  },
  {
    "id": "X05-005",
    "dom": "Grammaire",
    "skill": "Accord sujet-verbe",
    "stem": "Neither option ____ suitable for the client.",
    "opts": [
      "are",
      "is",
      "were",
      "have"
    ],
    "a": 1,
    "why": "Is s’accorde avec neither option.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Are est pluriel ; neither option se construit avec un nom singulier."
      },
      "2": {
        "t": "forme",
        "note": "Were serait pluriel dans une affirmation ordinaire au passé ; il faudrait was."
      },
      "3": {
        "t": "temps",
        "note": "Have ne peut pas introduire suitable seul ; le perfect copulatif demanderait has been."
      }
    }
  },
  {
    "id": "X06-001",
    "dom": "Connecteurs",
    "skill": "Despite + nom",
    "stem": "____ the rain, the outdoor event was held as planned.",
    "opts": [
      "Although",
      "Because",
      "Despite",
      "So"
    ],
    "a": 2,
    "why": "Despite + nom marque la concession : la manifestation a eu lieu malgré la pluie.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Although nécessite une proposition avec sujet et verbe, pas the rain."
      },
      "1": {
        "t": "forme",
        "note": "Because nécessite une proposition ; because of conviendrait devant un nom, mais exprimerait la cause."
      },
      "3": {
        "t": "sens",
        "note": "So signifie donc et n’introduit pas the rain comme complément prépositionnel."
      }
    }
  },
  {
    "id": "X06-002",
    "dom": "Connecteurs",
    "skill": "As soon as",
    "stem": "Please call me ____ you arrive at the airport.",
    "opts": [
      "despite",
      "in spite of",
      "due to",
      "as soon as"
    ],
    "a": 3,
    "why": "As soon as + proposition situe l’appel immédiatement après l’arrivée.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Despite exige un nom ou un gérondif ; la proposition you arrive est conjuguée."
      },
      "1": {
        "t": "forme",
        "note": "In spite of exige également un groupe nominal/gérondif et marque la concession."
      },
      "2": {
        "t": "forme",
        "note": "Due to exprime une cause et exige un groupe nominal."
      }
    }
  },
  {
    "id": "X06-003",
    "dom": "Connecteurs",
    "skill": "Because of + nom",
    "stem": "The event was postponed ____ the storm.",
    "opts": [
      "because of",
      "because",
      "although",
      "whereas"
    ],
    "a": 0,
    "why": "Because of + nom exprime la cause du report : la tempête.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Because exige une proposition conjuguée, par exemple because there was a storm."
      },
      "2": {
        "t": "forme",
        "note": "Although exprime une concession et exige une proposition."
      },
      "3": {
        "t": "forme",
        "note": "Whereas oppose deux propositions conjuguées, pas un nom."
      }
    }
  },
  {
    "id": "X06-004",
    "dom": "Connecteurs",
    "skill": "In order to",
    "stem": "We hired two assistants ____ handle the extra work.",
    "opts": [
      "so that",
      "in order to",
      "because",
      "despite"
    ],
    "a": 1,
    "why": "In order to + base verbale exprime le but de l’embauche.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "So that introduit une proposition comportant un sujet et un verbe : so that they can handle."
      },
      "2": {
        "t": "sens",
        "note": "Because introduit une proposition causale, pas une base verbale seule."
      },
      "3": {
        "t": "forme",
        "note": "Despite exige un groupe nominal ou un gérondif et marque la concession."
      }
    }
  },
  {
    "id": "X06-005",
    "dom": "Connecteurs",
    "skill": "However (opposition)",
    "stem": "The plan is risky; ____, the board approved it.",
    "opts": [
      "therefore",
      "because",
      "however",
      "so"
    ],
    "a": 2,
    "why": "However marque la décision d’approuver malgré le risque.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Therefore ferait de l’existence du risque une raison logique d’approuver le plan, alors qu’on marque une réserve."
      },
      "1": {
        "t": "forme",
        "note": "Because demande une proposition causale et ne se place pas ainsi isolé."
      },
      "3": {
        "t": "sens",
        "note": "So marque la conséquence, non l’opposition."
      }
    }
  },
  {
    "id": "X06-006",
    "dom": "Connecteurs",
    "skill": "Whereas (contraste)",
    "stem": "Regional results were independent of one another. Sales rose in the north ____ they fell in the south.",
    "opts": [
      "because",
      "therefore",
      "so that",
      "whereas"
    ],
    "a": 3,
    "why": "Whereas oppose les évolutions dans les deux régions.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Because établirait un lien de cause à effet alors que le texte précise que les résultats sont indépendants."
      },
      "1": {
        "t": "forme",
        "note": "Therefore est un adverbe de conséquence qui ne peut pas relier directement ces deux propositions ainsi."
      },
      "2": {
        "t": "sens",
        "note": "So that présenterait la baisse dans le sud comme un but ou résultat de la hausse, non un contraste géographique."
      }
    }
  },
  {
    "id": "X06-007",
    "dom": "Connecteurs",
    "skill": "As long as (condition)",
    "stem": "Only permit holders may use this car park. You can park here ____ you have a valid permit.",
    "opts": [
      "as long as",
      "unless",
      "despite",
      "however"
    ],
    "a": 0,
    "why": "As long as signifie à condition que : le permis est obligatoire.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Unless signifierait sauf si vous avez un permis, inverse de la règle."
      },
      "2": {
        "t": "forme",
        "note": "Despite demande un nom ou gérondif, pas une proposition conjuguée."
      },
      "3": {
        "t": "sens",
        "note": "However marque le contraste, pas une condition d’autorisation."
      }
    },
    "legacyStem": "You can park here ____ you have a valid permit."
  },
  {
    "id": "X06-008",
    "dom": "Connecteurs",
    "skill": "Unless",
    "stem": "The order won't ship ____ payment is received.",
    "opts": [
      "although",
      "unless",
      "because",
      "whereas"
    ],
    "a": 1,
    "why": "Unless signifie sauf si : il faut recevoir le paiement pour expédier.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Although indique une concession, pas la condition nécessaire à l’expédition."
      },
      "2": {
        "t": "sens",
        "note": "Because présenterait la réception du paiement comme la cause du refus, contrairement à la logique de la condition."
      },
      "3": {
        "t": "sens",
        "note": "Whereas oppose deux faits ; il n’introduit pas une condition de paiement."
      }
    }
  },
  {
    "id": "X07-001",
    "dom": "Collocations",
    "skill": "Décisions",
    "stem": "After two hours of discussion, the committee finally ____ a decision.",
    "opts": [
      "did",
      "held",
      "reached",
      "put"
    ],
    "a": 2,
    "why": "Reach a decision signifie parvenir à une décision après discussion.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Do a decision n’est pas idiomatique ; on peut make ou reach a decision."
      },
      "1": {
        "t": "sens",
        "note": "Hold signifie tenir une réunion, non prendre une décision."
      },
      "3": {
        "t": "sens",
        "note": "Put ne signifie pas prendre une décision dans cette construction."
      }
    }
  },
  {
    "id": "X07-002",
    "dom": "Collocations",
    "skill": "Rendez-vous",
    "stem": "Could you ____ an appointment with the dentist for next Tuesday?",
    "opts": [
      "take",
      "do",
      "put",
      "schedule"
    ],
    "a": 3,
    "why": "Schedule an appointment signifie programmer un rendez-vous à une date donnée.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Take an appointment n’est pas la tournure standard britannique pour fixer un rendez-vous."
      },
      "1": {
        "t": "sens",
        "note": "Do ne s’emploie pas avec appointment dans ce sens."
      },
      "2": {
        "t": "sens",
        "note": "Put peut s’employer dans put an appointment in the diary, mais non seul pour fixer un rendez-vous."
      }
    }
  },
  {
    "id": "X07-003",
    "dom": "Collocations",
    "skill": "Expand into",
    "stem": "The firm plans to expand ____ the Asian market next year.",
    "opts": [
      "into",
      "at",
      "on",
      "for"
    ],
    "a": 0,
    "why": "Expand into a market signifie étendre son activité à un nouveau marché.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "At situe un point ou un niveau et ne désigne pas la pénétration d’un marché."
      },
      "2": {
        "t": "sens",
        "note": "On dans expand on signifie développer une idée déjà évoquée, non entrer sur un marché."
      },
      "3": {
        "t": "sens",
        "note": "For exprime la destination ou le but dans d’autres constructions, pas l’expansion vers un marché."
      }
    }
  },
  {
    "id": "X07-004",
    "dom": "Collocations",
    "skill": "Coûts",
    "stem": "We need to ____ costs without cutting quality.",
    "opts": [
      "fall",
      "reduce",
      "decline",
      "go down"
    ],
    "a": 1,
    "why": "Reduce est transitif : reduce costs signifie diminuer les coûts.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Fall est intransitif au sens de baisser : costs fall, pas we fall costs."
      },
      "2": {
        "t": "sens",
        "note": "Decline est intransitif au sens de diminuer ; transitivement, decline signifie notamment refuser."
      },
      "3": {
        "t": "sens",
        "note": "Go down est intransitif : costs go down, pas we go down costs."
      }
    }
  },
  {
    "id": "X07-005",
    "dom": "Collocations",
    "skill": "Formation",
    "stem": "The manager will ____ the new hires to use the company's software on Monday.",
    "opts": [
      "learn",
      "teach about",
      "train",
      "study"
    ],
    "a": 2,
    "why": "Train someone to do something signifie former quelqu’un à effectuer une tâche.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Learn signifie apprendre soi-même, non former quelqu’un d’autre."
      },
      "1": {
        "t": "sens",
        "note": "Teach about signifie enseigner au sujet de quelque chose ; teach the new hires to use serait possible sans about."
      },
      "3": {
        "t": "sens",
        "note": "Study signifie étudier ; on n’étudie pas les nouveaux employés pour leur enseigner le logiciel."
      }
    },
    "legacyStem": "The manager will ____ the new hires on Monday."
  },
  {
    "id": "X07-006",
    "dom": "Collocations",
    "skill": "Attention",
    "stem": "Please ____ attention to the safety instructions.",
    "opts": [
      "make",
      "put",
      "take",
      "pay"
    ],
    "a": 3,
    "why": "Pay attention to signifie faire attention à quelque chose.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Make attention n’est pas l’expression anglaise correspondant à faire attention."
      },
      "1": {
        "t": "sens",
        "note": "Put attention n’est pas la collocation usuelle ; put emphasis on a un autre emploi."
      },
      "2": {
        "t": "sens",
        "note": "Take attention ne convient pas ; take note of est une expression différente."
      }
    }
  },
  {
    "id": "X07-007",
    "dom": "Collocations",
    "skill": "Délais",
    "stem": "Because of the customs delay, the supplier ____ the deadline.",
    "opts": [
      "missed",
      "lost",
      "failed",
      "overdue"
    ],
    "a": 0,
    "why": "Miss a deadline signifie ne pas respecter une date limite.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Lose signifie perdre quelque chose ; une date limite est manquée, pas perdue."
      },
      "2": {
        "t": "sens",
        "note": "Fail demanderait to meet the deadline, non the deadline directement dans ce sens."
      },
      "3": {
        "t": "sens",
        "note": "Overdue est un adjectif ; il faudrait be overdue pour indiquer un retard."
      }
    }
  },
  {
    "id": "X07-008",
    "dom": "Collocations",
    "skill": "Sensibilisation",
    "stem": "Our goal is to ____ customer satisfaction.",
    "opts": [
      "rise",
      "improve",
      "improvement",
      "become"
    ],
    "a": 1,
    "why": "Improve customer satisfaction signifie accroître la satisfaction des clients.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Rise est intransitif : customer satisfaction can rise, mais on ne rise pas satisfaction."
      },
      "2": {
        "t": "sens",
        "note": "Improvement est un nom, et to introduit ici un infinitif après is."
      },
      "3": {
        "t": "sens",
        "note": "Become est un verbe de changement d’état et ne signifie pas améliorer un objet direct."
      }
    }
  },
  {
    "id": "X07-009",
    "dom": "Collocations",
    "skill": "Événements",
    "stem": "The company will ____ a press conference tomorrow.",
    "opts": [
      "do",
      "make",
      "hold",
      "take"
    ],
    "a": 2,
    "why": "Hold a press conference signifie tenir une conférence de presse.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Do a press conference n’est pas l’expression standard pour l’organiser."
      },
      "1": {
        "t": "sens",
        "note": "Make s’emploie avec an announcement ou a statement, pas pour tenir une conférence de presse."
      },
      "3": {
        "t": "sens",
        "note": "Take ne s’emploie pas pour organiser une conférence de presse dans cette construction."
      }
    }
  },
  {
    "id": "X07-010",
    "dom": "Collocations",
    "skill": "Contrats",
    "stem": "After the final negotiations, both parties ____ the contract in front of a witness.",
    "opts": [
      "attended",
      "conducted",
      "reached",
      "signed"
    ],
    "a": 3,
    "why": "Signed signifie ont signé le contrat devant un témoin.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Attend s’emploie avec un événement, pas un contrat."
      },
      "1": {
        "t": "sens",
        "note": "Conduct signifie mener une activité, non apposer une signature."
      },
      "2": {
        "t": "sens",
        "note": "Reach s’emploie avec an agreement ; la présence d’un témoin indique ici la signature du document."
      }
    }
  },
  {
    "id": "X07-011",
    "dom": "Collocations",
    "skill": "Conformité",
    "stem": "Staff must ____ with the new safety regulations even if they disagree with them.",
    "opts": [
      "comply",
      "agree",
      "accept",
      "approve"
    ],
    "a": 0,
    "why": "Comply with signifie respecter la réglementation, même sans être d’accord.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Agree with signifie être d’accord ; even if they disagree exclut cette interprétation."
      },
      "2": {
        "t": "sens",
        "note": "Accept peut prendre regulations directement, mais pas accept with regulations."
      },
      "3": {
        "t": "sens",
        "note": "Approve peut prendre regulations directement ou of, mais pas approve with regulations."
      }
    }
  },
  {
    "id": "X07-012",
    "dom": "Collocations",
    "skill": "Avantage",
    "stem": "We should ____ advantage of the early-bird discount.",
    "opts": [
      "make",
      "take",
      "do",
      "get"
    ],
    "a": 1,
    "why": "Take advantage of signifie profiter de l’avantage ou de la réduction.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Make advantage of n’est pas l’expression standard ; make use of est une autre collocation."
      },
      "2": {
        "t": "sens",
        "note": "Do advantage of n’est pas une construction idiomatique."
      },
      "3": {
        "t": "sens",
        "note": "Get advantage of n’est pas la locution usuelle ; gain an advantage over signifie prendre l’avantage sur."
      }
    }
  },
  {
    "id": "X08-001",
    "dom": "Vocabulaire",
    "skill": "Eligible for",
    "stem": "Only full-time staff are ____ for the travel allowance.",
    "opts": [
      "required",
      "available",
      "eligible",
      "reliable"
    ],
    "a": 2,
    "why": "Eligible for signifie remplir les conditions pour bénéficier d’un avantage.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Required signifie tenu de ; l’expression serait required to do something, pas eligible aux indemnités."
      },
      "1": {
        "t": "sens",
        "note": "Available signifie disponible, mais ne détermine pas un droit à l’indemnité."
      },
      "3": {
        "t": "sens",
        "note": "Reliable signifie fiable, sans rapport avec l’admissibilité."
      }
    }
  },
  {
    "id": "X08-002",
    "dom": "Vocabulaire",
    "skill": "Expressions",
    "stem": "The new policy will ____ next month.",
    "opts": [
      "take place",
      "take part",
      "take care",
      "take effect"
    ],
    "a": 3,
    "why": "Take effect signifie entrer en vigueur à la date prévue.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Take place signifie avoir lieu pour un événement, et non entrer en vigueur pour une politique."
      },
      "1": {
        "t": "sens",
        "note": "Take part signifie participer à une activité."
      },
      "2": {
        "t": "sens",
        "note": "Take care signifie prendre soin ou faire attention."
      }
    }
  },
  {
    "id": "X08-003",
    "dom": "Vocabulaire",
    "skill": "Formulaires",
    "stem": "Please ____ the form and return it by Friday.",
    "opts": [
      "complete",
      "compose",
      "conclude",
      "confirm"
    ],
    "a": 0,
    "why": "Complete a form signifie remplir toutes les rubriques du formulaire.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Compose signifie rédiger ou composer, mais on remplit ici un formulaire existant."
      },
      "2": {
        "t": "sens",
        "note": "Conclude signifie conclure ou terminer un accord, pas remplir ses rubriques."
      },
      "3": {
        "t": "sens",
        "note": "Confirm signifie confirmer une information, non remplir le formulaire."
      }
    }
  },
  {
    "id": "X08-004",
    "dom": "Vocabulaire",
    "skill": "Reschedule",
    "stem": "The meeting was originally set for Monday. The manager asked us to ____ it for next Thursday instead.",
    "opts": [
      "cancel",
      "reschedule",
      "attend",
      "assist"
    ],
    "a": 1,
    "why": "Reschedule signifie fixer une nouvelle date ou un nouvel horaire.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Cancel signifie annuler, alors que la réunion doit avoir lieu jeudi à la place."
      },
      "2": {
        "t": "sens",
        "note": "Attend signifie assister à la réunion, non la déplacer."
      },
      "3": {
        "t": "sens",
        "note": "Assist signifie aider et ne veut pas dire assister à ou reprogrammer."
      }
    },
    "legacyStem": "The manager asked us to ____ the meeting for next Thursday."
  },
  {
    "id": "X08-005",
    "dom": "Vocabulaire",
    "skill": "Garantie",
    "stem": "The warranty does not ____ accidental damage.",
    "opts": [
      "reach",
      "meet",
      "cover",
      "hold"
    ],
    "a": 2,
    "why": "Cover signifie prendre en charge un risque ou un dommage sous la garantie.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Reach signifie atteindre un objectif ou un lieu, non prendre en charge des dommages."
      },
      "1": {
        "t": "sens",
        "note": "Meet signifie rencontrer ou satisfaire une condition ; une garantie couvre ou non les dommages."
      },
      "3": {
        "t": "sens",
        "note": "Hold signifie tenir ou détenir, non assurer cette couverture."
      }
    }
  },
  {
    "id": "X08-006",
    "dom": "Vocabulaire",
    "skill": "Adjectif dérivé",
    "stem": "Our prices are very ____ compared to our rivals'.",
    "opts": [
      "competition",
      "competitor",
      "compete",
      "competitive"
    ],
    "a": 3,
    "why": "Competitive est l’adjectif signifiant compétitif.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Competition est un nom signifiant concurrence, pas l’adjectif qualifiant les prix."
      },
      "1": {
        "t": "sens",
        "note": "Competitor est un nom désignant un concurrent."
      },
      "2": {
        "t": "sens",
        "note": "Compete est un verbe signifiant être en concurrence."
      }
    }
  },
  {
    "id": "X08-007",
    "dom": "Vocabulaire",
    "skill": "Réparation",
    "stem": "The technician has identified the fault and will ____ the printer to make it work again this afternoon.",
    "opts": [
      "repair",
      "raise",
      "review",
      "remind"
    ],
    "a": 0,
    "why": "Repair signifie réparer pour remettre l’appareil en fonctionnement.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Raise signifie soulever ou augmenter, non réparer."
      },
      "2": {
        "t": "sens",
        "note": "Review signifie examiner ; la panne est déjà identifiée et il faut la réparer."
      },
      "3": {
        "t": "sens",
        "note": "Remind signifie rappeler quelque chose à quelqu’un, non réparer une imprimante."
      }
    },
    "legacyStem": "The technician will ____ the faulty printer this afternoon."
  },
  {
    "id": "X08-008",
    "dom": "Vocabulaire",
    "skill": "Rise vs raise",
    "stem": "Sales have ____ significantly this quarter.",
    "opts": [
      "raised",
      "risen",
      "arisen",
      "aroused"
    ],
    "a": 1,
    "why": "Risen est le participe de rise, verbe intransitif signifiant augmenter.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Raised est le participe de raise, verbe transitif qui prend un objet ; les ventes augmentent ici d’elles-mêmes."
      },
      "2": {
        "t": "sens",
        "note": "Arisen est le participe de arise, qui signifie survenir ou apparaître, non augmenter en quantité."
      },
      "3": {
        "t": "sens",
        "note": "Aroused signifie a suscité (par exemple de l’intérêt), et exige un objet."
      }
    }
  },
  {
    "id": "X08-009",
    "dom": "Vocabulaire",
    "skill": "Nom dérivé",
    "stem": "The report provides a detailed ____ of the market.",
    "opts": [
      "analyse",
      "analytical",
      "analysis",
      "analyst"
    ],
    "a": 2,
    "why": "Analysis est le nom singulier désignant l’examen détaillé du marché.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Analyse est le verbe en anglais britannique ; il faut ici un nom après a detailed."
      },
      "1": {
        "t": "sens",
        "note": "Analytical est un adjectif, pas le nom de l’étude."
      },
      "3": {
        "t": "sens",
        "note": "Analyst désigne la personne qui fait l’analyse, non l’analyse elle-même."
      }
    }
  },
  {
    "id": "X08-010",
    "dom": "Vocabulaire",
    "skill": "Préposition figée",
    "stem": "Employees are entitled ____ 25 days of paid leave.",
    "opts": [
      "for",
      "with",
      "of",
      "to"
    ],
    "a": 3,
    "why": "Entitled to signifie avoir droit à.",
    "dx": {
      "0": {
        "t": "prepo",
        "note": "Entitled for n’est pas la construction standard pour exprimer un droit."
      },
      "1": {
        "t": "prepo",
        "note": "Entitled with n’introduit pas le droit dont bénéficie quelqu’un."
      },
      "2": {
        "t": "prepo",
        "note": "Entitled of n’est pas la construction idiomatique."
      }
    }
  },
  {
    "id": "X08-011",
    "dom": "Vocabulaire",
    "skill": "Faux ami",
    "stem": "Over 300 delegates are expected to ____ the trade fair.",
    "opts": [
      "attend",
      "assist",
      "assert",
      "attempt"
    ],
    "a": 0,
    "why": "Attend the trade fair signifie assister au salon professionnel.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Assist signifie aider ; il ne signifie pas assister à un événement."
      },
      "2": {
        "t": "sens",
        "note": "Assert signifie affirmer ou faire valoir, pas assister à un salon."
      },
      "3": {
        "t": "sens",
        "note": "Attempt signifie tenter ; il ne signifie pas participer en tant que visiteur."
      }
    }
  },
  {
    "id": "X08-012",
    "dom": "Vocabulaire",
    "skill": "Faux ami",
    "stem": "Please ____ your CV to the application email.",
    "opts": [
      "attend",
      "attach",
      "attain",
      "attract"
    ],
    "a": 1,
    "why": "Attach your CV to the email signifie joindre ton CV au courriel.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Attend signifie assister à un événement, non joindre un fichier."
      },
      "2": {
        "t": "sens",
        "note": "Attain signifie atteindre un objectif ou un niveau."
      },
      "3": {
        "t": "sens",
        "note": "Attract signifie attirer l’attention ou des personnes."
      }
    }
  },
  {
    "id": "X09-001",
    "dom": "Vocabulaire",
    "skill": "Collocation",
    "stem": "After deducting your initial deposit, please settle the outstanding ____ shown on your final invoice.",
    "opts": [
      "budget",
      "salary",
      "balance",
      "deposit"
    ],
    "a": 2,
    "why": "Outstanding balance signifie solde restant dû ; settle signifie le régler.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Budget désigne une enveloppe budgétaire, pas la somme restant à payer."
      },
      "1": {
        "t": "sens",
        "note": "Salary signifie salaire, non dette figurant sur une facture."
      },
      "3": {
        "t": "sens",
        "note": "Deposit désigne l’acompte déjà déduit ; le montant qu’il reste à régler est le solde (balance)."
      }
    }
  },
  {
    "id": "X09-002",
    "dom": "Vocabulaire",
    "skill": "Collocation",
    "stem": "As a goodwill gesture, the airline agreed to ____ the cancellation fee.",
    "opts": [
      "raise",
      "charge",
      "collect",
      "waive"
    ],
    "a": 3,
    "why": "Waive the fee signifie renoncer à facturer ou percevoir les frais.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Raise the fee signifie augmenter les frais, non les supprimer par geste commercial."
      },
      "1": {
        "t": "sens",
        "note": "Charge the fee signifie facturer les frais."
      },
      "2": {
        "t": "sens",
        "note": "Collect the fee signifie percevoir les frais."
      }
    }
  },
  {
    "id": "X09-003",
    "dom": "Vocabulaire",
    "skill": "Préposition figée",
    "stem": "The company will reimburse staff ____ approved travel expenses.",
    "opts": [
      "for",
      "at",
      "with",
      "on"
    ],
    "a": 0,
    "why": "Reimburse someone for expenses signifie rembourser quelqu’un de ses dépenses.",
    "dx": {
      "1": {
        "t": "prepo",
        "note": "At introduirait éventuellement un taux ou un lieu, non la dépense remboursée."
      },
      "2": {
        "t": "prepo",
        "note": "With pourrait introduire un moyen dans d’autres expressions, mais pas la dépense après reimburse staff."
      },
      "3": {
        "t": "prepo",
        "note": "On ne s’emploie pas ici pour introduire ce qui est remboursé."
      }
    }
  },
  {
    "id": "X09-004",
    "dom": "Vocabulaire",
    "skill": "Collocation",
    "stem": "The item is temporarily unavailable and is currently on back ____.",
    "opts": [
      "delivery",
      "order",
      "stock",
      "supply"
    ],
    "a": 1,
    "why": "On back order signifie commandé mais temporairement indisponible, en attente de réapprovisionnement.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Back delivery n’est pas l’expression des commandes en attente de stock."
      },
      "2": {
        "t": "sens",
        "note": "Back stock peut désigner des stocks rangés en réserve, mais on back stock ne signifie pas une commande en attente."
      },
      "3": {
        "t": "sens",
        "note": "Back supply n’est pas la locution commerciale attendue."
      }
    }
  },
  {
    "id": "X09-005",
    "dom": "Vocabulaire",
    "skill": "Collocation",
    "stem": "The supplier needs six weeks between order placement and delivery. This is the ____.",
    "opts": [
      "overtime",
      "opening time",
      "lead time",
      "turnover"
    ],
    "a": 2,
    "why": "Lead time signifie le délai entre la commande et la livraison ou la mise à disposition.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Overtime signifie heures supplémentaires, pas délai de livraison."
      },
      "1": {
        "t": "sens",
        "note": "Opening time désigne l’heure d’ouverture."
      },
      "3": {
        "t": "sens",
        "note": "Turnover signifie notamment chiffre d’affaires ou rotation du personnel."
      }
    }
  },
  {
    "id": "X09-006",
    "dom": "Vocabulaire",
    "skill": "Préposition figée",
    "stem": "All visitors must comply ____ the laboratory safety rules.",
    "opts": [
      "to",
      "at",
      "for",
      "with"
    ],
    "a": 3,
    "why": "Comply with signifie respecter, se conformer à.",
    "dx": {
      "0": {
        "t": "prepo",
        "note": "Comply to n’est pas la préposition standard pour se conformer à des règles."
      },
      "1": {
        "t": "prepo",
        "note": "At n’introduit pas les règles à respecter."
      },
      "2": {
        "t": "prepo",
        "note": "For n’est pas la préposition requise après comply dans ce sens."
      }
    }
  },
  {
    "id": "X09-007",
    "dom": "Vocabulaire",
    "skill": "Vocabulaire en contexte",
    "stem": "The meeting date is still ____ and will be confirmed tomorrow.",
    "opts": [
      "tentative",
      "permanent",
      "mandatory",
      "final"
    ],
    "a": 0,
    "why": "Tentative signifie provisoire, pas encore fixé définitivement.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Permanent signifie permanent, incompatible avec une date qui reste à confirmer."
      },
      "2": {
        "t": "sens",
        "note": "Mandatory signifie obligatoire ; il ne décrit pas le degré de confirmation d’une date."
      },
      "3": {
        "t": "sens",
        "note": "Final signifie définitif, contraire à l’information selon laquelle la date sera confirmée demain."
      }
    }
  },
  {
    "id": "X09-008",
    "dom": "Vocabulaire",
    "skill": "Faux ami",
    "stem": "After several unsuccessful attempts, the technician ____ restored the network.",
    "opts": [
      "currently",
      "eventually",
      "initially",
      "occasionally"
    ],
    "a": 1,
    "why": "Eventually signifie finalement, après plusieurs tentatives.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Currently signifie actuellement, non le résultat final d’une série de tentatives passées."
      },
      "2": {
        "t": "sens",
        "note": "Initially signifie au départ, pas après les échecs précédents."
      },
      "3": {
        "t": "sens",
        "note": "Occasionally signifie occasionnellement, non le résultat obtenu à la fin."
      }
    }
  },
  {
    "id": "X09-009",
    "dom": "Vocabulaire",
    "skill": "Faux ami",
    "stem": "I thought the fee was $50, but the official invoice confirms that it is ____ $75.",
    "opts": [
      "eventually",
      "formerly",
      "actually",
      "potentially"
    ],
    "a": 2,
    "why": "Actually signifie en fait : le document officiel corrige le montant supposé.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Eventually signifie finalement au terme d’un processus, non une rectification d’un prix constaté."
      },
      "1": {
        "t": "sens",
        "note": "Formerly signifie autrefois ; l’expression it is parle du prix actuel."
      },
      "3": {
        "t": "sens",
        "note": "Potentially signifie potentiellement ; le prix est confirmé, pas hypothétique."
      }
    },
    "legacyStem": "I thought the fee was $50, but it is ____ $75."
  },
  {
    "id": "X09-010",
    "dom": "Vocabulaire",
    "skill": "Faux ami",
    "stem": "The report covers every aspect of the merger and is therefore ____.",
    "opts": [
      "comprehensible",
      "compulsory",
      "comparable",
      "comprehensive"
    ],
    "a": 3,
    "why": "Comprehensive signifie complet ou exhaustif, puisque le rapport couvre tous les aspects.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Comprehensible signifie compréhensible ; la couverture de tous les aspects ne garantit pas la clarté."
      },
      "1": {
        "t": "sens",
        "note": "Compulsory signifie obligatoire, non exhaustif."
      },
      "2": {
        "t": "sens",
        "note": "Comparable signifie comparable à autre chose, sans indication d’exhaustivité."
      }
    }
  },
  {
    "id": "X09-011",
    "dom": "Vocabulaire",
    "skill": "Collocation",
    "stem": "The customer requested a full ____ after receiving a damaged product.",
    "opts": [
      "refund",
      "revenue",
      "receipt",
      "salary"
    ],
    "a": 0,
    "why": "Refund signifie remboursement ; full refund désigne le remboursement intégral du prix.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Revenue signifie recettes ou chiffre d’affaires, non somme rendue au client."
      },
      "2": {
        "t": "sens",
        "note": "Receipt signifie reçu ou justificatif d’achat, non restitution de l’argent."
      },
      "3": {
        "t": "sens",
        "note": "Salary signifie salaire, sans rapport avec une réclamation client."
      }
    }
  },
  {
    "id": "X09-012",
    "dom": "Vocabulaire",
    "skill": "Préposition figée",
    "stem": "The new policy applies ____ all employees, including temporary staff.",
    "opts": [
      "for",
      "to",
      "with",
      "on"
    ],
    "a": 1,
    "why": "Apply to signifie s’appliquer à toutes les personnes concernées.",
    "dx": {
      "0": {
        "t": "prepo",
        "note": "Apply for signifie demander ou postuler à quelque chose, par exemple apply for a job."
      },
      "2": {
        "t": "prepo",
        "note": "Apply with peut introduire des éléments d’une candidature dans d’autres constructions, pas le champ d’application d’une politique."
      },
      "3": {
        "t": "prepo",
        "note": "Apply on ne désigne pas les personnes auxquelles une règle s’applique."
      }
    }
  },
  {
    "id": "P5N-001",
    "dom": "Grammaire",
    "skill": "Familles de mots",
    "stem": "The board questioned the ____ of the supplier's cost estimates.",
    "opts": [
      "accurate",
      "accurately",
      "accuracy",
      "inaccurate"
    ],
    "a": 2,
    "why": "Après the et avant of, il faut le nom accuracy (exactitude).",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Accurate est adjectif : il ne peut servir ici de noyau nominal."
      },
      "1": {
        "t": "forme",
        "note": "Accurately est un adverbe ; il ne désigne pas une qualité."
      },
      "3": {
        "t": "forme",
        "note": "Inaccurate est adjectif, et non le nom inaccuracy."
      }
    }
  },
  {
    "id": "P5N-002",
    "dom": "Grammaire",
    "skill": "Familles de mots",
    "stem": "The revised packaging is fully ____ with the new recycling guidelines.",
    "opts": [
      "compliant",
      "compliance",
      "comply",
      "compliantly"
    ],
    "a": 0,
    "why": "Après is fully, compliant est l'adjectif attendu ; compliant with = conforme à.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Compliance est un nom ; il faudrait une structure comme in compliance with."
      },
      "2": {
        "t": "forme",
        "note": "Comply est un verbe à la base ; il ne peut suivre is dans cette structure."
      },
      "3": {
        "t": "forme",
        "note": "Compliantly est un adverbe ; il ne constitue pas un attribut adjectival."
      }
    }
  },
  {
    "id": "P5N-003",
    "dom": "Grammaire",
    "skill": "Familles de mots",
    "stem": "The delivery van was damaged, but ____ none of the equipment inside was affected.",
    "opts": [
      "fortune",
      "fortunately",
      "fortunate",
      "fortunes"
    ],
    "a": 1,
    "why": "Fortunately est un adverbe de phrase : il signifie heureusement et porte sur toute la proposition.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Fortune est un nom et ne peut modifier la proposition de cette manière."
      },
      "2": {
        "t": "forme",
        "note": "Fortunate est un adjectif ; il faudrait par exemple it was fortunate that."
      },
      "3": {
        "t": "forme",
        "note": "Fortunes est un nom pluriel, pas un adverbe."
      }
    }
  },
  {
    "id": "P5N-004",
    "dom": "Grammaire",
    "skill": "Familles de mots",
    "stem": "All ____ for the apprenticeship must provide two references.",
    "opts": [
      "apply",
      "applicable",
      "application",
      "applicants"
    ],
    "a": 3,
    "why": "Le sujet humain pluriel, applicants (candidats), s'accorde avec all et provide.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Apply est un verbe ; il ne peut désigner les personnes ici."
      },
      "1": {
        "t": "forme",
        "note": "Applicable qualifie ce qui s'applique ; il ne désigne pas les candidats."
      },
      "2": {
        "t": "forme",
        "note": "Application désigne la candidature et non la personne qui fournit les références."
      }
    }
  },
  {
    "id": "P5N-005",
    "dom": "Grammaire",
    "skill": "Complément verbal",
    "stem": "To prevent duplicate orders, avoid ____ the same request more than once.",
    "opts": [
      "submitting",
      "to submit",
      "submit",
      "submitted"
    ],
    "a": 0,
    "why": "Avoid est suivi d'un gérondif : avoid submitting.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "Avoid ne se construit pas avec to + infinitif."
      },
      "2": {
        "t": "forme",
        "note": "La base verbale seule ne complète pas avoid."
      },
      "3": {
        "t": "forme",
        "note": "Submitted est un participe passé, pas le gérondif requis ici."
      }
    }
  },
  {
    "id": "P5N-006",
    "dom": "Grammaire",
    "skill": "Complément verbal",
    "stem": "The supervisor reminded the interns ____ their timesheets before leaving.",
    "opts": [
      "uploading",
      "uploaded",
      "to upload",
      "upload"
    ],
    "a": 2,
    "why": "Remind someone to do something : rappeler à quelqu'un de faire quelque chose.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Remind someone uploading n'est pas cette construction ; on peut dire remind someone of doing something dans un autre sens."
      },
      "1": {
        "t": "forme",
        "note": "Uploaded est un participe passé sans construction appropriée ici."
      },
      "3": {
        "t": "forme",
        "note": "Remind n'autorise pas l'infinitif nu après le complément."
      }
    }
  },
  {
    "id": "P5N-007",
    "dom": "Grammaire",
    "skill": "Complément verbal",
    "stem": "The agency is considering ____ its office to a less expensive location.",
    "opts": [
      "to relocate",
      "relocating",
      "relocate",
      "relocated"
    ],
    "a": 1,
    "why": "Consider est suivi de la forme en -ing lorsqu'on envisage une action.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Consider ne prend pas ici to + infinitif."
      },
      "2": {
        "t": "forme",
        "note": "La base verbale seule n'est pas admise comme complément de consider."
      },
      "3": {
        "t": "forme",
        "note": "Relocated est un participe passé, pas l'action envisagée."
      }
    }
  },
  {
    "id": "P5N-008",
    "dom": "Grammaire",
    "skill": "Complément verbal",
    "stem": "The new booking system enables customers ____ their appointments online.",
    "opts": [
      "changing",
      "changed",
      "change",
      "to change"
    ],
    "a": 3,
    "why": "Enable someone to do something : permettre à quelqu'un de faire quelque chose.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Enable customers changing n'est pas la construction voulue."
      },
      "1": {
        "t": "forme",
        "note": "Changed est un participe passé et ne convient pas après customers."
      },
      "2": {
        "t": "forme",
        "note": "L'infinitif nu change nécessite notamment let ou make, pas enable."
      }
    }
  },
  {
    "id": "P5N-009",
    "dom": "Grammaire",
    "skill": "Pronoms et déterminants",
    "stem": "The two consultants prepared the report ____ without any assistance from our staff.",
    "opts": [
      "them",
      "theirs",
      "themselves",
      "their"
    ],
    "a": 2,
    "why": "Themselves est un pronom réfléchi employé ici pour insister sur le fait qu'ils l'ont préparé eux-mêmes.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Them est un pronom complément, pas une forme d'insistance sur le sujet."
      },
      "1": {
        "t": "forme",
        "note": "Theirs est un pronom possessif : leur(s)."
      },
      "3": {
        "t": "forme",
        "note": "Their est un déterminant possessif qui doit précéder un nom."
      }
    }
  },
  {
    "id": "P5N-010",
    "dom": "Grammaire",
    "skill": "Pronoms et déterminants",
    "stem": "We received three proposals. Two met our requirements; ____ was incomplete.",
    "opts": [
      "other",
      "the other",
      "others",
      "each other"
    ],
    "a": 1,
    "why": "Il reste exactement une proposition dans l'ensemble défini de trois : the other.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Other seul n'introduit pas un élément singulier déterminé : il faut the other."
      },
      "2": {
        "t": "forme",
        "note": "Others est pluriel et ne s'accorde pas avec was."
      },
      "3": {
        "t": "forme",
        "note": "Each other exprime la réciprocité et non un élément restant."
      }
    }
  },
  {
    "id": "P5N-011",
    "dom": "Grammaire",
    "skill": "Pronoms et déterminants",
    "stem": "The signed agreement is stored in the shared folder, alongside ____ supporting documents.",
    "opts": [
      "its",
      "it",
      "it's",
      "itself"
    ],
    "a": 0,
    "why": "Its est le déterminant possessif neutre devant supporting documents.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "It est un pronom sujet ou complément ; il ne détermine pas documents."
      },
      "2": {
        "t": "forme",
        "note": "It's est la contraction de it is ou it has, pas un possessif."
      },
      "3": {
        "t": "forme",
        "note": "Itself est un pronom réfléchi et ne peut déterminer documents."
      }
    }
  },
  {
    "id": "P5N-012",
    "dom": "Grammaire",
    "skill": "Pronoms et déterminants",
    "stem": "Applicants ____ have already submitted their references need not send them again.",
    "opts": [
      "whose",
      "whom",
      "which",
      "who"
    ],
    "a": 3,
    "why": "Who est le pronom relatif sujet de have submitted et renvoie à des personnes.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Whose marque la possession et doit introduire un nom."
      },
      "1": {
        "t": "forme",
        "note": "Whom est un relatif complément, pas sujet de have submitted."
      },
      "2": {
        "t": "forme",
        "note": "Which renvoie normalement à des choses, pas aux personnes ici."
      }
    }
  },
  {
    "id": "P5N-013",
    "dom": "Grammaire",
    "skill": "Temps et aspect",
    "stem": "By the time the auditor arrived yesterday, the finance team ____ all the missing receipts.",
    "opts": [
      "has located",
      "locates",
      "will locate",
      "had located"
    ],
    "a": 3,
    "why": "Le past perfect marque une action déjà accomplie avant un repère passé (the auditor arrived yesterday).",
    "dx": {
      "0": {
        "t": "temps",
        "note": "Has located utilise un repère présent, incompatible avec la chronologie passée."
      },
      "1": {
        "t": "temps",
        "note": "Locates est le présent simple, pas une action antérieure à yesterday."
      },
      "2": {
        "t": "temps",
        "note": "Will locate indique un futur, incompatible avec le repère passé."
      }
    }
  },
  {
    "id": "P5N-014",
    "dom": "Grammaire",
    "skill": "Temps et aspect",
    "stem": "Please do not enter the testing facility: at this very moment, the engineering team ____ a new prototype.",
    "opts": [
      "tested",
      "is testing",
      "has tested",
      "will have tested"
    ],
    "a": 1,
    "why": "At present et la situation d'activité en cours appellent is testing.",
    "dx": {
      "0": {
        "t": "temps",
        "note": "Tested renvoie à une action passée et terminée."
      },
      "2": {
        "t": "temps",
        "note": "Has tested indique un bilan d'action accomplie, pas l'activité actuellement en cours."
      },
      "3": {
        "t": "temps",
        "note": "Will have tested suppose un repère futur absent de la phrase."
      }
    }
  },
  {
    "id": "P5N-015",
    "dom": "Grammaire",
    "skill": "Temps et aspect",
    "stem": "The original contract ____ on 31 March last year.",
    "opts": [
      "expired",
      "expires",
      "has expired",
      "will expire"
    ],
    "a": 0,
    "why": "Last year situe une date terminée : prétérit expired.",
    "dx": {
      "1": {
        "t": "temps",
        "note": "Expires correspondrait à une expiration habituelle ou prévue."
      },
      "2": {
        "t": "temps",
        "note": "Has expired ne se combine pas normalement avec un repère passé entièrement révolu."
      },
      "3": {
        "t": "temps",
        "note": "Will expire est un futur incompatible avec last year."
      }
    }
  },
  {
    "id": "P5N-016",
    "dom": "Grammaire",
    "skill": "Modal passif",
    "stem": "Visitors must ____ by a member of staff while inside the production area.",
    "opts": [
      "accompany",
      "accompanied",
      "be accompanied",
      "have accompanied"
    ],
    "a": 2,
    "why": "Les visiteurs subissent l'action : modal + be + participe passé.",
    "dx": {
      "0": {
        "t": "forme",
        "note": "Accompany est actif : ce seraient les visiteurs qui accompagneraient quelqu'un."
      },
      "1": {
        "t": "forme",
        "note": "Accompanied sans be n'est pas une forme verbale correcte après must."
      },
      "3": {
        "t": "forme",
        "note": "Have accompanied forme un modal perfect actif. Ici, les visiteurs sont accompagnés par un membre du personnel : il faut le passif."
      }
    }
  },
  {
    "id": "P5N-017",
    "dom": "Connecteurs",
    "skill": "Préposition figée",
    "stem": "Please direct any questions ____ the revised pension scheme to Human Resources.",
    "opts": [
      "among",
      "against",
      "regarding",
      "throughout"
    ],
    "a": 2,
    "why": "Regarding = au sujet de ; il introduit le thème des questions.",
    "dx": {
      "0": {
        "t": "prepo",
        "note": "Among signifie parmi plusieurs éléments ; la phrase vise un sujet."
      },
      "1": {
        "t": "prepo",
        "note": "Against signifie contre ; il ne marque pas ici le thème d'une question."
      },
      "3": {
        "t": "prepo",
        "note": "Throughout signifie partout dans ou tout au long de."
      }
    }
  },
  {
    "id": "P5N-018",
    "dom": "Connecteurs",
    "skill": "Préposition figée",
    "stem": "The office is closed ____ further notice while the electrical fault is being investigated.",
    "opts": [
      "until",
      "during",
      "by",
      "since"
    ],
    "a": 0,
    "why": "Until further notice = jusqu'à nouvel ordre, sans date de réouverture fixée.",
    "dx": {
      "1": {
        "t": "prepo",
        "note": "During introduit une période ou un événement, pas cette locution."
      },
      "2": {
        "t": "prepo",
        "note": "By further notice ne forme pas une expression temporelle idiomatique."
      },
      "3": {
        "t": "prepo",
        "note": "Since marque un point de départ passé, et non la fin indéterminée."
      }
    }
  },
  {
    "id": "P5N-019",
    "dom": "Connecteurs",
    "skill": "Connecteur de remplacement",
    "stem": "The supplier could not provide the requested colour; ____, it offered the customer a different shade.",
    "opts": [
      "likewise",
      "in other words",
      "otherwise",
      "instead"
    ],
    "a": 3,
    "why": "Instead signale la solution de remplacement : une autre teinte.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Likewise marque une similitude, pas une alternative."
      },
      "1": {
        "t": "sens",
        "note": "In other words introduit une reformulation équivalente, pas une proposition de remplacement."
      },
      "2": {
        "t": "sens",
        "note": "Otherwise exprime une conséquence alternative (« sinon »), pas le remplacement déjà effectué."
      }
    }
  },
  {
    "id": "P5N-020",
    "dom": "Connecteurs",
    "skill": "Condition et délai",
    "stem": "Employees must reserve a locker ____ they require secure storage for personal belongings.",
    "opts": [
      "unless",
      "if",
      "until",
      "although"
    ],
    "a": 1,
    "why": "If introduit la condition : la réservation est obligatoire pour les personnes ayant besoin de rangement sécurisé.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Unless signifie sauf si et inverserait cette règle."
      },
      "2": {
        "t": "sens",
        "note": "Until introduit une limite temporelle, pas la condition de besoin."
      },
      "3": {
        "t": "sens",
        "note": "Although indique une concession, alors qu'il n'y a pas d'opposition logique."
      }
    }
  },
  {
    "id": "P5N-021",
    "dom": "Vocabulaire",
    "skill": "Collocation",
    "stem": "The accountant identified a ____ between the amount charged and the amount shown on the invoice.",
    "opts": [
      "discrepancy",
      "subscription",
      "revenue",
      "duration"
    ],
    "a": 0,
    "why": "A discrepancy between two amounts est un écart ou une incohérence entre deux montants.",
    "dx": {
      "1": {
        "t": "sens",
        "note": "Subscription désigne un abonnement, non un écart."
      },
      "2": {
        "t": "sens",
        "note": "Revenue désigne le chiffre d'affaires ou des recettes, non la différence entre deux montants."
      },
      "3": {
        "t": "sens",
        "note": "Duration désigne une durée et non un écart comptable."
      }
    }
  },
  {
    "id": "P5N-022",
    "dom": "Vocabulaire",
    "skill": "Collocation",
    "stem": "The company will conduct a thorough ____ of the incident to determine its cause.",
    "opts": [
      "appointment",
      "allowance",
      "investigation",
      "accommodation"
    ],
    "a": 2,
    "why": "Conduct an investigation = mener une enquête ; determine its cause explicite son objectif.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Appointment signifie rendez-vous ou nomination."
      },
      "1": {
        "t": "sens",
        "note": "Allowance désigne une allocation, une indemnité ou une autorisation de quantité."
      },
      "3": {
        "t": "sens",
        "note": "Accommodation désigne un hébergement ou un aménagement, pas une enquête."
      }
    }
  },
  {
    "id": "P5N-023",
    "dom": "Vocabulaire",
    "skill": "Vocabulaire en contexte",
    "stem": "Due to a shortage of qualified staff, the clinic is operating at reduced ____ and can accept only half its usual number of patients.",
    "opts": [
      "frequency",
      "liability",
      "reputation",
      "capacity"
    ],
    "a": 3,
    "why": "Operating at reduced capacity = fonctionner avec une capacité réduite, confirmée par le nombre de patients.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "Frequency désigne la fréquence de répétition, pas le nombre de patients pouvant être accueillis."
      },
      "1": {
        "t": "sens",
        "note": "Liability désigne une responsabilité ou un passif financier."
      },
      "2": {
        "t": "sens",
        "note": "Reputation désigne la réputation, qui ne se mesure pas par le nombre de places disponibles."
      }
    }
  },
  {
    "id": "P5N-024",
    "dom": "Vocabulaire",
    "skill": "Vocabulaire en contexte",
    "stem": "The supplier issued a ____ note for the goods we returned, reducing the outstanding invoice balance.",
    "opts": [
      "debit",
      "credit",
      "delivery",
      "reminder"
    ],
    "a": 1,
    "why": "A credit note est un avoir : il réduit le montant restant dû après retour des marchandises.",
    "dx": {
      "0": {
        "t": "sens",
        "note": "A debit note sert à notifier un débit et ne décrit pas l'avoir émis ici."
      },
      "2": {
        "t": "sens",
        "note": "A delivery note est un bon de livraison qui documente les biens livrés."
      },
      "3": {
        "t": "sens",
        "note": "A reminder note rappelle une échéance ou une action ; elle ne réduit pas la facture."
      }
    }
  }
];
