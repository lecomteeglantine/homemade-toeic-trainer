/* ============================================================
   Homemade TOEIC Trainer — shared TOEIC bank v31
   Consolidated on 2026-12-17.
   Linguistic audit is integrated directly in this source file.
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
    "fr": "inventaire",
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
    "fr": "commande en attente",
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
    "fr": "évident",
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
    "fr": "commande en attente de réapprovisionnement",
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
    "why": "« Manager » est un sujet singulier → verbe singulier → is.",
    "dx": {
      "1": {
        "t": "forme",
        "note": "« are » ne s'accorde pas avec le sujet singulier the manager."
      },
      "2": {
        "t": "temps",
        "note": "Pour une affirmation ordinaire au passé avec un sujet singulier, on attendrait was ; ici aucun contexte ne justifie de toute façon un passé ou un irréel en were."
      },
      "3": {
        "t": "temps",
        "note": "« have been » impose un present perfect inutile ici : le présent simple suffit."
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
    "why": "Le sujet est « the list » (singulier), pas « applicants » → is."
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
    "why": "« Each » est singulier → has."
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
    "why": "« The number of… » prend un verbe singulier → is."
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
    "why": "Après une préposition (for), on utilise le gérondif → attending."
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
    "why": "« decide » est suivi de l'infinitif → to hire."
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
    "why": "Action subie au passé → was submitted."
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
    "why": "Après un modal, le passif se construit avec be + participe passé : must be completed. Le complément by every applicant confirme que le formulaire reçoit l’action."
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
    "why": "« by » = au plus tard (date limite) ; « until » = jusqu'à."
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
    "why": "« Despite » est suivi d'un nom → Despite the delay."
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
    "why": "« because of » + nom ; « because » + sujet et verbe."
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
    "why": "Collocation correcte : hold a meeting."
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
    "why": "Expression figée : ahead of schedule (en avance)."
  },
  {
    "id": "E09-001",
    "dom": "Collocations",
    "skill": "Service client",
    "stem": "A customer submitted a ____.",
    "opts": [
      "accusation",
      "complaint",
      "dissatisfaction",
      "regret"
    ],
    "a": 1,
    "why": "On dit submit/file a complaint."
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
    "why": "Make a decision est la collocation standard. En anglais britannique, take a decision existe aussi : il n'est donc pas utilisé comme distracteur."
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
    "why": "Take responsibility for = assumer la responsabilité de."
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
    "why": "Meet a deadline = respecter une date limite."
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
    "why": "Reach an agreement = parvenir à un accord."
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
    "why": "Place an order = passer une commande."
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
    "why": "Raise awareness = sensibiliser / accroître la sensibilisation."
  },
  {
    "id": "E13-001",
    "dom": "Collocations",
    "skill": "Études de marché",
    "stem": "Next month, the marketing team will ____ a survey of existing clients to measure satisfaction.",
    "opts": [
      "conduct",
      "postpone",
      "attend",
      "reach"
    ],
    "a": 0,
    "why": "Conduct a survey = mener une enquête."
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
    "why": "launch a product = lancer un produit."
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
    "why": "attract customers = attirer des clients."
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
    "why": "Handle a complaint = traiter / gérer une réclamation."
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
    "why": "Attend a conference = assister à une conférence. Assist signifie aider."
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
    "why": "give a presentation = faire une présentation."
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
    "why": "Sign a contract = signer un contrat."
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
    "why": "Fill a vacant position = pourvoir un poste vacant."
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
    "why": "boost sales = doper les ventes."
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
    "why": "cut costs = réduire les coûts."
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
    "why": "heavy traffic = circulation dense."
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
    "why": "competitive prices = prix compétitifs."
  },
  {
    "id": "E18-003",
    "dom": "Collocations",
    "skill": "Adjectif + nom",
    "stem": "Make sure your passport is ____ before travelling.",
    "opts": [
      "valid",
      "valuable",
      "available",
      "value"
    ],
    "a": 0,
    "why": "a valid passport = un passeport en cours de validité."
  },
  {
    "id": "E18-004",
    "dom": "Collocations",
    "skill": "Adjectif + nom",
    "stem": "We are working to a very ____ schedule this month.",
    "opts": [
      "narrow",
      "tight",
      "loose",
      "wide"
    ],
    "a": 1,
    "why": "A tight schedule = un emploi du temps très serré."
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
    "why": "in advance = à l'avance."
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
    "why": "in charge of = responsable de."
  },
  {
    "id": "E19-003",
    "dom": "Collocations",
    "skill": "Expressions figées",
    "stem": "I'm writing ____ behalf of the marketing department.",
    "opts": [
      "on",
      "in",
      "at",
      "by"
    ],
    "a": 0,
    "why": "on behalf of = au nom de."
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
      "to"
    ],
    "a": 1,
    "why": "on schedule = dans les temps."
  },
  {
    "id": "E20-001",
    "dom": "Collocations",
    "skill": "Réunions",
    "stem": "Could you ____ the minutes during the meeting?",
    "opts": [
      "make",
      "bring",
      "take",
      "hold"
    ],
    "a": 2,
    "why": "Take the minutes = rédiger le compte rendu officiel d'une réunion. En anglais britannique, do the minutes existe également : do a donc été retiré des distracteurs."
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
    "why": "Raise funds = lever des fonds."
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
    "why": "meet a target = atteindre un objectif."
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
    "why": "make an appointment = prendre rendez-vous."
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
    "why": "put off = reporter."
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
    "why": "call off = annuler."
  },
  {
    "id": "F06-001",
    "dom": "Phrasal verbs",
    "skill": "Carry out",
    "stem": "The engineers will ____ a series of safety tests.",
    "opts": [
      "carry out",
      "put off",
      "look into",
      "set up"
    ],
    "a": 0,
    "why": "carry out = effectuer, réaliser (une tâche, un test)."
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
    "why": "set up = créer, configurer, mettre en place."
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
    "why": "Fill in a form est la formulation britannique courante ; fill out est également fréquent, notamment en anglais américain."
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
    "why": "look into = examiner, enquêter sur."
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
    "why": "turn down = refuser, décliner."
  },
  {
    "id": "F11-001",
    "dom": "Phrasal verbs",
    "skill": "Take over",
    "stem": "A larger firm will ____ the company next year.",
    "opts": [
      "take off",
      "take over",
      "look into",
      "carry out"
    ],
    "a": 1,
    "why": "take over = reprendre, racheter (une entreprise)."
  },
  {
    "id": "F12-001",
    "dom": "Phrasal verbs",
    "skill": "Lay off",
    "stem": "The factory had to ____ 50 workers after the merger.",
    "opts": [
      "hand in",
      "back up",
      "lay off",
      "go over"
    ],
    "a": 2,
    "why": "lay off = licencier (pour raisons économiques)."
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
    "why": "hand in = rendre, remettre (un document)."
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
    "why": "hand out = distribuer."
  },
  {
    "id": "F15-001",
    "dom": "Phrasal verbs",
    "skill": "Run out of",
    "stem": "The office has ____ printer paper again.",
    "opts": [
      "cut back on",
      "run out of",
      "catch up on",
      "put up with"
    ],
    "a": 1,
    "why": "run out of = être à court de, manquer de."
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
    "why": "go over = passer en revue, revoir."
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
    "why": "bring up = soulever (un sujet, un point)."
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
    "why": "back up = sauvegarder."
  },
  {
    "id": "F19-001",
    "dom": "Phrasal verbs",
    "skill": "Drop off",
    "stem": "Could you ____ these documents at reception?",
    "opts": [
      "pick up",
      "drop off",
      "run out",
      "go over"
    ],
    "a": 1,
    "why": "drop off = déposer (quelque chose quelque part)."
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
    "why": "pick up = aller chercher, récupérer (quelqu'un/quelque chose)."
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
    "why": "check in = s'enregistrer (hôtel, aéroport)."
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
    "why": "get back to (someone) = recontacter, répondre à quelqu'un."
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
    "why": "catch up on = rattraper (du retard sur)."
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
    "why": "cut back on = réduire, diminuer (des dépenses)."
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
    "why": "Come up with = trouver / concevoir une idée ou une solution. From scratch indique qu'il faut la créer, pas simplement la revoir."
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
    "why": "point out = signaler, faire remarquer."
  },
  {
    "id": "F27-001",
    "dom": "Phrasal verbs",
    "skill": "Sort out",
    "stem": "Could you ____ this billing issue for the client?",
    "opts": [
      "take off",
      "sort out",
      "bring up",
      "sign up"
    ],
    "a": 1,
    "why": "sort out = régler, résoudre (un problème)."
  },
  {
    "id": "F28-001",
    "dom": "Phrasal verbs",
    "skill": "Follow up",
    "stem": "Remember to ____ on your application next week.",
    "opts": [
      "catch up",
      "fill out",
      "follow up",
      "turn down"
    ],
    "a": 2,
    "why": "follow up (on) = relancer, faire un suivi."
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
    "why": "Sign up for = s'inscrire à. Le contexte précise qu'il faut réserver une place."
  },
  {
    "id": "F30-001",
    "dom": "Phrasal verbs",
    "skill": "Find out",
    "stem": "We need to ____ why sales dropped last month.",
    "opts": [
      "find out",
      "put off",
      "go over",
      "check in"
    ],
    "a": 0,
    "why": "find out = découvrir, apprendre (une information)."
  },
  {
    "id": "F31-001",
    "dom": "Phrasal verbs",
    "skill": "Take off",
    "stem": "Sales really began to ____ after the ad campaign.",
    "opts": [
      "break down",
      "take off",
      "hand out",
      "drop off"
    ],
    "a": 1,
    "why": "take off = décoller, démarrer fort (ventes, activité)."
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
    "why": "break down = tomber en panne."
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
    "why": "turn out = s'avérer, se révéler (finalement)."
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
    "why": "Dans ce contexte, shipment désigne l'envoi / la cargaison : consignment est le synonyme le plus précis."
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
    "why": "postpone ≈ delay (reporter), pas annuler."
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
    "why": "purchase ≈ buy (acheter)."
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
    "why": "assist ≈ help (aider). Attention : assist ≠ « assister à » (= attend)."
  },
  {
    "id": "G13-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "« require » est le plus proche de :",
    "opts": [
      "need",
      "offer",
      "reduce",
      "accept"
    ],
    "a": 0,
    "why": "require ≈ need (exiger, demander)."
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
    "why": "obtain ≈ get/acquire (obtenir)."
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
    "why": "modify ≈ change/alter (modifier)."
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
    "why": "Comme verbe, resume = continue/restart, reprendre après une interruption. À ne pas confondre avec le nom résumé / CV."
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
    "why": "sufficient ≈ enough (suffisant)."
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
    "why": "Dans ce contexte, complimentary = free of charge, offert. Le mot peut aussi signifier « élogieux » dans d'autres contextes."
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
    "why": "Dans prompt reply, prompt signifie rapide / sans délai."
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
    "why": "reliable ≈ dependable/trustworthy (fiable)."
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
    "why": "mandatory ≈ compulsory/required (obligatoire)."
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
    "why": "additional ≈ extra (supplémentaire)."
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
    "why": "Dans brief meeting, brief = short / concise."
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
    "why": "annual ≈ yearly (annuel)."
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
    "why": "expand ≈ grow/enlarge (se développer, s'agrandir)."
  },
  {
    "id": "G26-001",
    "dom": "Synonymes",
    "skill": "Paraphrases",
    "stem": "In “We are recruiting for a vacant position”, “vacant” is closest to:",
    "opts": [
      "busy",
      "available",
      "new",
      "clean"
    ],
    "a": 1,
    "why": "A vacant position est un poste disponible / non pourvu."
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
    "why": "durable ≈ long-lasting (résistant, durable)."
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
    "why": "confidential ≈ private/secret (confidentiel)."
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
    "why": "terminate ≈ end (mettre fin à, résilier)."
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
    "why": "competent ≈ capable/skilled (compétent)."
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
    "why": "relevant ≈ pertinent/applicable (pertinent)."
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
    "why": "fee ≈ charge/cost (frais, redevance)."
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
    "why": "Innovative décrit quelque chose qui introduit des idées ou méthodes nouvelles et originales."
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
    "why": "approximately ≈ roughly/about (environ)."
  },
  {
    "id": "G35-001",
    "dom": "Synonymes",
    "skill": "Paraphrases de phrases",
    "stem": "« Seating is limited » signifie :",
    "opts": [
      "Seats are free of charge",
      "Standing is not allowed",
      "There are few seats available",
      "The room is very large"
    ],
    "a": 2,
    "why": "limited = en nombre réduit : il reste peu de places."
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
      "Drinks and light snacks will be available"
    ],
    "a": 3,
    "why": "Refreshments désigne des boissons et de petites collations servies lors d'un événement."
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
    "why": "extensive travel = de nombreux déplacements."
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
    "why": "subject to change = susceptible d'être modifié."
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
    "why": "attend = assister à (≠ attendre = wait).",
    "dx": {
      "0": {
        "t": "fauxami",
        "note": "Faux ami : attend ressemble à « attendre », mais signifie « assister à »."
      },
      "1": {
        "t": "sens",
        "note": "« annuler » = cancel / call off : aucun rapport avec attend."
      },
      "3": {
        "t": "sens",
        "note": "« organiser » = organise / hold : ce n'est pas le sens de attend."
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
    "why": "actually = en fait (≠ actuellement = currently).",
    "dx": {
      "0": {
        "t": "fauxami",
        "note": "Actually ne signifie pas « actuellement » (= currently)."
      },
      "1": {
        "t": "sens",
        "note": "« finalement » se traduit selon le contexte par eventually / finally, pas par actually."
      },
      "2": {
        "t": "fauxami",
        "note": "« éventuellement » se traduit généralement par possibly / perhaps, pas par actually."
      }
    }
  },
  {
    "id": "I08-001",
    "dom": "Stratégie",
    "skill": "Réponse indirecte — entraînement Part 2",
    "stem": "« Is the report finished? » → meilleure réponse :",
    "opts": [
      "It's already on her desk.",
      "Yes, the report.",
      "On the desk every day.",
      "She is a manager."
    ],
    "a": 0,
    "why": "Cet item écrit entraîne la logique d'une réponse indirecte de Part 2 ; il ne mesure pas la compréhension orale."
  },
  {
    "id": "J03-002",
    "dom": "Stratégie",
    "skill": "Inférence — entraînement Part 7",
    "stem": "« We apologise for any inconvenience caused. » On peut déduire :",
    "opts": [
      "The company changed ownership.",
      "A problem occurred.",
      "Prices increased.",
      "A new manager was hired."
    ],
    "a": 1,
    "why": "Cet item court entraîne une inférence de lecture ; il ne remplace pas une véritable question Part 7 sur document."
  },
  {
    "id": "C07-001",
    "dom": "Grammaire",
    "skill": "Premier conditionnel",
    "stem": "If demand increases, production ____.",
    "opts": [
      "increased",
      "would increase",
      "will increase",
      "increasing"
    ],
    "a": 2,
    "why": "1er conditionnel : if + présent, … will + base verbale.",
    "dx": {
      "0": {
        "t": "temps",
        "note": "« increased » met la principale au passé : ce n'est pas la structure du premier conditionnel visé ici."
      },
      "1": {
        "t": "temps",
        "note": "« would increase » correspond à une hypothèse de type second conditionnel ; ici le scénario présenté est réel / possible."
      },
      "3": {
        "t": "forme",
        "note": "« increasing » n'est pas une forme verbale conjuguée ici : il manque un auxiliaire."
      }
    }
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
    "why": "Il n'y a pas de pénalité supplémentaire pour une mauvaise réponse : mieux vaut répondre à chaque question que laisser une case vide."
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
    "why": "« whose » marque la possession (dont la candidature)."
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
    "why": "« recommend » est suivi du gérondif → following."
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
    "why": "Relative réduite active → participle en -ing."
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
    "why": "La personne ressent l'émotion → -ed (frustrated)."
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
    "why": "La chose provoque l'émotion → -ing (frustrating)."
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
    "why": "2e conditionnel : if + prétérit, … would + base verbale."
  },
  {
    "id": "C09-001",
    "dom": "Grammaire",
    "skill": "3e conditionnel",
    "stem": "If they had prepared better, they ____ the contract.",
    "opts": [
      "win",
      "would win",
      "would have won",
      "won"
    ],
    "a": 2,
    "why": "3e conditionnel : if + plus-que-parfait, … would have + participe."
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
    "why": "comply with (se conformer à)."
  },
  {
    "id": "P02-001",
    "dom": "Connecteurs",
    "skill": "Préposition agree",
    "stem": "The customer agreed ____ the new terms.",
    "opts": [
      "to",
      "with",
      "on",
      "for"
    ],
    "a": 0,
    "why": "Agree to + nom / proposition (agree to the terms, agree to a proposal) ; agree to + infinitif (agree to pay) ; agree with + personne / opinion."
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
    "why": "Après le verbe, il faut un adverbe → successfully."
  },
  {
    "id": "D10-001",
    "dom": "Connecteurs",
    "skill": "Between vs Among",
    "stem": "The prize money was distributed ____ all members of the winning team.",
    "opts": [
      "between",
      "beside",
      "among",
      "across"
    ],
    "a": 2,
    "why": "Among est naturel pour une distribution au sein d'un groupe. Évite la fausse règle « between = deux seulement » : between peut aussi s'employer avec plus de deux éléments lorsque les relations sont considérées individuellement."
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
    "why": "since + point de départ (2021) ; for + durée."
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
    "why": "postpone = reporter ; attend = assister à."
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
    "why": "review = examiner / relire."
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
      "despite"
    ],
    "a": 2,
    "why": "due to + nom ; because + sujet et verbe."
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
    "why": "Adjectif long → more + adjectif."
  },
  {
    "id": "A08-001",
    "dom": "Grammaire",
    "skill": "Superlatif",
    "stem": "It is the ____ option available.",
    "opts": [
      "most affordable",
      "affordable",
      "more affordable",
      "affordably"
    ],
    "a": 0,
    "why": "Superlatif → the most + adjectif long."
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
    "why": "time est indénombrable → much."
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
    "why": "employees est dénombrable → Few."
  },
  {
    "id": "C10-001",
    "dom": "Grammaire",
    "skill": "Present perfect",
    "stem": "She ____ here for five years.",
    "opts": [
      "works",
      "worked",
      "is working",
      "has worked"
    ],
    "a": 3,
    "why": "Durée jusqu'à maintenant (for five years) → present perfect."
  },
  {
    "id": "C11-001",
    "dom": "Grammaire",
    "skill": "Discours rapporté",
    "stem": "Yesterday, he said he ____ finish the report by the following Friday.",
    "opts": [
      "would",
      "will",
      "is",
      "has"
    ],
    "a": 0,
    "why": "Dans ce récit au passé, le futur vu depuis le passé se formule avec would : will → would."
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
    "why": "Pour une chose, on utilise which."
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
    "why": "responsible for (responsable de)."
  },
  {
    "id": "D13-001",
    "dom": "Connecteurs",
    "skill": "However (contraste)",
    "stem": "The product is very popular; ____, it is quite expensive.",
    "opts": [
      "therefore",
      "moreover",
      "because",
      "however"
    ],
    "a": 3,
    "why": "however = cependant (contraste entre deux idées)."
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
    "why": "therefore = par conséquent (conséquence logique)."
  },
  {
    "id": "D15-001",
    "dom": "Connecteurs",
    "skill": "Moreover (addition)",
    "stem": "The hotel is very central. ____, breakfast is included.",
    "opts": [
      "Otherwise",
      "Moreover",
      "Because",
      "However"
    ],
    "a": 1,
    "why": "moreover = de plus, en outre (ajout d'information)."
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
    "why": "nevertheless = néanmoins, malgré tout."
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
    "why": "in addition to + nom = en plus de (≠ « in addition » employé seul)."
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
    "why": "as a result = en conséquence, du coup."
  },
  {
    "id": "D19-001",
    "dom": "Connecteurs",
    "skill": "On the other hand",
    "stem": "The first option is cheap. ____, it is rather risky.",
    "opts": [
      "Therefore",
      "On the other hand",
      "Moreover",
      "As a result"
    ],
    "a": 1,
    "why": "on the other hand = d'un autre côté (opposition)."
  },
  {
    "id": "D20-001",
    "dom": "Connecteurs",
    "skill": "Whereas (opposition)",
    "stem": "Sales increased in Asia, ____ they fell in Europe.",
    "opts": [
      "therefore",
      "moreover",
      "whereas",
      "because"
    ],
    "a": 2,
    "why": "whereas = tandis que, alors que (oppose deux propositions)."
  },
  {
    "id": "D21-001",
    "dom": "Connecteurs",
    "skill": "Unless (condition)",
    "stem": "You won't get a refund ____ you keep the receipt.",
    "opts": [
      "although",
      "because",
      "despite",
      "unless"
    ],
    "a": 3,
    "why": "unless = à moins que, sauf si (= if not)."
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
    "why": "in order to + base verbale = afin de (but)."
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
    "why": "so that + sujet + verbe = pour que, afin que (but)."
  },
  {
    "id": "D24-001",
    "dom": "Connecteurs",
    "skill": "Even though + proposition",
    "stem": "____ the price increased, demand stayed high.",
    "opts": [
      "Because",
      "Therefore",
      "Even though",
      "So"
    ],
    "a": 2,
    "why": "even though = bien que (concession, suivi d'une proposition)."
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
    "why": "in spite of + nom = malgré (comme « despite »)."
  },
  {
    "id": "D26-001",
    "dom": "Connecteurs",
    "skill": "Provided that (condition)",
    "stem": "You can take Friday off ____ you finish the report first.",
    "opts": [
      "provided that",
      "although",
      "however",
      "therefore"
    ],
    "a": 0,
    "why": "provided that = à condition que."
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
    "why": "otherwise = sinon, faute de quoi."
  },
  {
    "id": "D28-001",
    "dom": "Connecteurs",
    "skill": "Meanwhile",
    "stem": "The manager was abroad; ____, the team kept working.",
    "opts": [
      "therefore",
      "although",
      "meanwhile",
      "because"
    ],
    "a": 2,
    "why": "meanwhile = pendant ce temps."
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
    "why": "consequently = par conséquent."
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
    "why": "while = alors que, tandis que (contraste entre deux faits)."
  },
  {
    "id": "D31-001",
    "dom": "Connecteurs",
    "skill": "As long as (condition)",
    "stem": "You may use the laboratory ____ you wear safety goggles.",
    "opts": [
      "despite",
      "as long as",
      "however",
      "therefore"
    ],
    "a": 1,
    "why": "as long as = tant que, à condition que."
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
    "why": "although + proposition = bien que (≠ despite + nom)."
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
    "why": "despite + nom = malgré (≠ although + proposition)."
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
    "why": "such as = tel(le)s que (introduit des exemples)."
  },
  {
    "id": "D35-001",
    "dom": "Connecteurs",
    "skill": "In contrast",
    "stem": "Last year was difficult. ____, this year looks very promising.",
    "opts": [
      "Therefore",
      "In contrast",
      "So",
      "Moreover"
    ],
    "a": 1,
    "why": "in contrast = en revanche, par contraste."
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
    "why": "since (ici) = puisque, comme (cause)."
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
    "why": "furthermore = de plus, en outre."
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
    "why": "now that = maintenant que (cause liée au présent)."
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
      "whether"
    ],
    "a": 1,
    "why": "either … or = soit … soit."
  },
  {
    "id": "D40-001",
    "dom": "Connecteurs",
    "skill": "Whether (question indirecte)",
    "stem": "Please let me know ____ you can attend the workshop.",
    "opts": [
      "unless",
      "despite",
      "whether",
      "although"
    ],
    "a": 2,
    "why": "Whether introduit une question indirecte oui/non. Une alternative explicite avec or est possible, mais elle n'est pas obligatoire."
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
    "why": "such + (a) + nom ; so + adjectif seul."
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
    "why": "adjectif + enough (assez expérimenté)."
  },
  {
    "id": "V03-001",
    "dom": "Vocabulaire",
    "skill": "Vocabulaire en contexte",
    "stem": "Attendance at the safety training is mandatory, so all employees are ____ to attend.",
    "opts": [
      "requested",
      "required",
      "acquired",
      "inquired"
    ],
    "a": 1,
    "why": "Le contexte mandatory impose be required to = être tenu de."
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
    "why": "Comparatif de good → better, suivi de than."
  },
  {
    "id": "X01-002",
    "dom": "Grammaire",
    "skill": "Superlatif",
    "stem": "It was the ____ presentation of the whole conference.",
    "opts": [
      "impressive",
      "more impressive",
      "impressively",
      "most impressive"
    ],
    "a": 3,
    "why": "Superlatif d'un adjectif long → the most impressive."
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
    "why": "Depuis une date (since) → present perfect → has worked."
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
    "why": "Marqueur de passé daté (last Tuesday) → prétérit → arrived."
  },
  {
    "id": "X02-003",
    "dom": "Grammaire",
    "skill": "Présent simple pour horaire futur",
    "stem": "According to the published opening schedule, the new branch ____ on 3 September.",
    "opts": [
      "opened",
      "will open",
      "opens",
      "has opened"
    ],
    "a": 2,
    "why": "Un horaire ou calendrier officiel peut employer le présent simple pour un événement futur fixé : the branch opens on 3 September."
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
    "why": "Conséquence future réelle et ponctuelle : if + présent, puis will + base verbale."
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
    "why": "Après une préposition (for) → gérondif → preparing."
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
    "why": "Après in order, le but se construit avec to + base verbale : in order to confirm."
  },
  {
    "id": "X04-001",
    "dom": "Grammaire",
    "skill": "Modal d'obligation",
    "stem": "Visitors ____ wear a badge at all times.",
    "opts": [
      "might",
      "would",
      "must",
      "could"
    ],
    "a": 2,
    "why": "Obligation → must."
  },
  {
    "id": "X04-002",
    "dom": "Grammaire",
    "skill": "Quantifieur (dénombrable)",
    "stem": "There were ____ applicants for the position.",
    "opts": [
      "much",
      "a little",
      "less",
      "many"
    ],
    "a": 3,
    "why": "Nom dénombrable pluriel (applicants) → many."
  },
  {
    "id": "X04-003",
    "dom": "Grammaire",
    "skill": "Article a / an",
    "stem": "She is ____ honest and reliable employee.",
    "opts": [
      "an",
      "a",
      "the",
      "some"
    ],
    "a": 0,
    "why": "« honest » commence par un son voyelle (h muet) → an."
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
    "why": "Hard est ici l'adverbe qui signifie « avec beaucoup d'effort ». Hardly signifie « à peine » ; hardness est un nom et hard-working un adjectif."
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
    "why": "Action subie au passé daté → was signed."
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
    "why": "so + adjectif (clear) … that."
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
    "why": "Habitude passée révolue → used to + base verbale."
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
    "why": "Neither, employé seul devant un nom singulier, prend ici un verbe singulier : neither option is suitable."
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
    "why": "despite + nom (the rain) = malgré."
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
    "why": "as soon as = dès que (moment)."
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
    "why": "because of + nom (the storm)."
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
    "why": "in order to + base verbale = afin de."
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
    "why": "however = cependant (opposition)."
  },
  {
    "id": "X06-006",
    "dom": "Connecteurs",
    "skill": "Whereas (contraste)",
    "stem": "Sales rose in the north ____ they fell in the south.",
    "opts": [
      "because",
      "therefore",
      "so that",
      "whereas"
    ],
    "a": 3,
    "why": "whereas = alors que (contraste)."
  },
  {
    "id": "X06-007",
    "dom": "Connecteurs",
    "skill": "As long as (condition)",
    "stem": "You can park here ____ you have a valid permit.",
    "opts": [
      "as long as",
      "unless",
      "despite",
      "however"
    ],
    "a": 0,
    "why": "as long as = à condition que."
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
    "why": "unless = à moins que / sauf si."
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
    "why": "Reach a decision = parvenir à une décision. Cela évite de dupliquer l'item make a decision."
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
    "why": "Schedule an appointment = fixer / programmer un rendez-vous."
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
    "why": "Expand into a market = se développer / pénétrer un nouveau marché."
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
    "why": "Reduce est transitif et peut prendre directement costs comme complément. Fall, decline et go down s'emploient ici sans objet direct."
  },
  {
    "id": "X07-005",
    "dom": "Collocations",
    "skill": "Formation",
    "stem": "The manager will ____ the new hires on Monday.",
    "opts": [
      "learn",
      "teach about",
      "train",
      "study"
    ],
    "a": 2,
    "why": "train new hires = former les nouveaux employés."
  },
  {
    "id": "X07-006",
    "dom": "Collocations",
    "skill": "Attention",
    "stem": "Please ____ attention to the safety instructions.",
    "opts": [
      "make",
      "give",
      "take",
      "pay"
    ],
    "a": 3,
    "why": "pay attention = faire attention."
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
      "passed"
    ],
    "a": 0,
    "why": "Miss a deadline = ne pas respecter / dépasser une date limite."
  },
  {
    "id": "X07-008",
    "dom": "Collocations",
    "skill": "Sensibilisation",
    "stem": "Our goal is to ____ customer satisfaction.",
    "opts": [
      "rise",
      "improve",
      "lift",
      "grow"
    ],
    "a": 1,
    "why": "Improve customer satisfaction est une collocation naturelle en anglais professionnel."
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
    "why": "hold a conference = tenir une conférence."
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
    "why": "Sign a contract = signer un contrat."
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
    "why": "Comply with regulations = se conformer à la réglementation. Le contexte even if they disagree exclut agree with."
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
    "why": "take advantage of = profiter de."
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
    "why": "Be eligible for = avoir droit à / remplir les conditions pour bénéficier de quelque chose."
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
    "why": "take effect = entrer en vigueur."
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
    "why": "complete a form = remplir un formulaire."
  },
  {
    "id": "X08-004",
    "dom": "Vocabulaire",
    "skill": "Reschedule",
    "stem": "The manager asked us to ____ the meeting for next Thursday.",
    "opts": [
      "cancel",
      "reschedule",
      "attend",
      "assist"
    ],
    "a": 1,
    "why": "Reschedule = fixer une nouvelle date ou heure. Postpone, déjà travaillé ailleurs dans la banque, signifie reporter à plus tard."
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
    "why": "the warranty covers = la garantie couvre."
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
    "why": "Un adjectif est requis → competitive (des prix compétitifs)."
  },
  {
    "id": "X08-007",
    "dom": "Vocabulaire",
    "skill": "Réparation",
    "stem": "The technician will ____ the faulty printer this afternoon.",
    "opts": [
      "repair",
      "raise",
      "review",
      "remind"
    ],
    "a": 0,
    "why": "repair = réparer (un appareil)."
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
    "why": "rise-rose-risen (intransitif) → have risen."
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
    "why": "Un nom est requis après « detailed » → analysis."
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
    "why": "be entitled to = avoir droit à."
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
    "why": "attend = assister à (assist = aider, c'est un faux ami)."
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
    "why": "attach = joindre (une pièce)."
  },
  {
    "id": "X09-001",
    "dom": "Vocabulaire",
    "skill": "Collocation",
    "stem": "Please settle the outstanding ____ shown on your invoice.",
    "opts": [
      "budget",
      "salary",
      "balance",
      "deposit"
    ],
    "a": 2,
    "why": "Outstanding balance = solde restant dû ; settle = régler."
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
    "why": "Waive a fee = renoncer à percevoir des frais ; les autres verbes impliquent leur augmentation ou perception."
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
    "why": "Reimburse someone for something = rembourser quelqu’un de ses dépenses."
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
    "why": "On back order = en attente de réapprovisionnement."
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
    "why": "Lead time = délai entre commande et livraison ou production."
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
    "why": "Comply with = se conformer à."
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
    "why": "Tentative = provisoire, non confirmé."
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
    "why": "Eventually = finalement, après un certain temps ; pas éventuellement."
  },
  {
    "id": "X09-009",
    "dom": "Vocabulaire",
    "skill": "Faux ami",
    "stem": "I thought the fee was $50, but it is ____ $75.",
    "opts": [
      "eventually",
      "formerly",
      "actually",
      "potentially"
    ],
    "a": 2,
    "why": "Actually = en fait ; introduit ici une rectification."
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
    "why": "Comprehensive = exhaustif ; comprehensible = compréhensible."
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
    "why": "Request a full refund = demander un remboursement intégral."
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
    "why": "Apply to = s’appliquer à ; apply for = postuler ou demander."
  }
];
