export interface ProblemStatement {
  id: string;
  title: string;
  problem: string;
  description: string;
  objectives: string[];
  features: string[];
  outcome: string;
}

const hackigniteProblemStatements: ProblemStatement[] = [
  {
    id: "PS01",
    title: "PS01: Smart Email Triage & Action Board System",
    problem:
      "Teams and professionals lose critical deadlines and action items buried inside high-volume inboxes and disorganized email threads.",
    description:
      "An intelligent email triage and Kanban action-board platform that classifies incoming messages, extracts actionable tasks with deadlines, and organizes follow-ups automatically.",
    objectives: [
      "Eliminate missed action items across busy inboxes",
      "Automatically prioritize urgent threads over noise",
      "Turn unstructured emails into trackable board tasks",
    ],
    features: [
      "Priority & intent classification",
      "Action-item and deadline extraction",
      "Drag-and-drop Kanban action board",
      "Smart reply drafts & follow-up reminders",
    ],
    outcome:
      "A streamlined productivity hub that turns cluttered inboxes into clear, executable workflows.",
  },
  {
    id: "PS02",
    title: "PS02: Agricultural Supply-Demand Mismatch & Price Volatility Prediction Engine",
    problem:
      "Farmers and agricultural markets experience severe price crashes and spoilage due to sudden supply-demand imbalances and lack of predictive visibility.",
    description:
      "A data-driven forecasting and market intelligence engine that predicts regional crop supply-demand gaps and price volatility to guide planting, storage, and distribution decisions.",
    objectives: [
      "Forecast regional commodity price swings early",
      "Highlight surplus and deficit zones across mandis",
      "Help farmers and buyers optimize timing and logistics",
    ],
    features: [
      "Historical & seasonal price trend analytics",
      "Regional supply-demand mismatch heatmap",
      "Volatility alerts & crop-routing recommendations",
      "Farmer-friendly dashboard with actionable insights",
    ],
    outcome:
      "A resilient agricultural decision-support platform that reduces post-harvest loss and stabilizes farmer returns.",
  },
  {
    id: "PS03",
    title: "PS03: Suspicious URL & Forwarded Message Risk Verifier",
    problem:
      "Users frequently fall victim to phishing links, spoofed domains, and viral misleading forwards shared across messaging apps and email.",
    description:
      "A real-time verification platform that inspects suspicious URLs and forwarded messages for phishing patterns, domain spoofing, scam signatures, and factual risk indicators.",
    objectives: [
      "Detect phishing URLs and lookalike domains instantly",
      "Flag high-risk scam patterns in forwarded text",
      "Explain why a link or message is unsafe in plain language",
    ],
    features: [
      "URL lexical, domain-age, and redirect risk scoring",
      "Forwarded-message scam & urgency pattern detection",
      "Clear Safe / Caution / High-Risk verdict breakdown",
      "Shareable verification report & blocklist alerts",
    ],
    outcome:
      "An accessible digital safety tool that empowers everyday users to verify suspicious links and forwards before clicking.",
  },
  {
    id: "PS04",
    title: "PS04: Personal Emergency SOS & Trusted Responder Coordination App",
    problem:
      "During personal emergencies, victims often struggle to alert trusted contacts simultaneously with live location, context, and clear responder coordination.",
    description:
      "A rapid-response personal safety application that triggers one-tap SOS alerts, shares live telemetry with trusted circles, and coordinates responders until the user is safe.",
    objectives: [
      "Minimize time between distress and responder notification",
      "Maintain continuous live location and status visibility",
      "Prevent duplicated or uncoordinated responder efforts",
    ],
    features: [
      "One-tap & silent SOS trigger modes",
      "Live GPS breadcrumb sharing & battery status",
      "Responder acknowledgment and ETA coordination",
      "Safe check-in timer with automatic escalation",
    ],
    outcome:
      "A reliable emergency coordination companion connecting individuals in distress with verified responders in seconds.",
  },
  {
    id: "PS05",
    title: "PS05: Offline-First Merchant Credit Ledger & Inventory App",
    problem:
      "Small local merchants in low-connectivity areas rely on error-prone paper ledgers to track customer credit (udhaar) and stock levels.",
    description:
      "An offline-first merchant management application that records credit transactions, stock movements, and payment reminders seamlessly without internet and syncs reliably once online.",
    objectives: [
      "Operate reliably with zero or intermittent connectivity",
      "Replace error-prone paper credit books with auditable records",
      "Alert merchants early on low stock and overdue balances",
    ],
    features: [
      "Local offline storage with conflict-safe cloud sync",
      "Customer credit/debit khata ledger & receipts",
      "Real-time inventory tracking with low-stock alerts",
      "Automated payment due reminders & daily summaries",
    ],
    outcome:
      "A dependable digital bookkeeping and inventory tool tailored for small retailers regardless of network availability.",
  },
  {
    id: "PS06",
    title: "PS06: Financial Transaction Reconciliation & Settlement Discrepancy Detection",
    problem:
      "Businesses handling multi-gateway payments spend hours manually matching bank settlements, gateway reports, and internal ledgers to catch missing or mismatched funds.",
    description:
      "An automated financial reconciliation engine that ingests internal transaction logs, gateway payouts, and bank statements to detect fee mismatches, duplicates, and missing settlements.",
    objectives: [
      "Automate multi-source payment and settlement matching",
      "Detect missing payouts, partial settlements, and fee drift",
      "Provide a clear audit trail for finance teams",
    ],
    features: [
      "CSV/JSON statement & ledger ingestion pipeline",
      "Fuzzy & exact transaction matching across timestamps/fees",
      "Discrepancy categorization (missing, duplicate, amount drift)",
      "Reconciliation summary dashboard & exportable audit report",
    ],
    outcome:
      "A high-precision financial operations platform that eliminates manual spreadsheet reconciliation and catches revenue leakage early.",
  },
];

export const problemStatements: Record<string, ProblemStatement[]> = {
  Web: hackigniteProblemStatements,
  App: hackigniteProblemStatements,
};

export const domains = Object.keys(problemStatements);
