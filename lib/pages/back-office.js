import { pageMeta } from "../seo";

export const backOfficeMeta = pageMeta({
  title: "Back Office Outsourcing Services in India | CZone",
  description:
    "Bookkeeping, AP/AR, GST/TDS support, payroll, data management, customer support and IT helpdesk from India. Secure, accurate, FTE or per-transaction.",
  path: "/back-office-services",
  ogTitle: "Back Office Outsourcing Services in India | CZone Software",
  ogDescription:
    "Finance and accounting, payroll and HR ops, data processing, customer support and IT helpdesk — delivered securely from India on FTE or transaction pricing.",
  keywords: [
    "back office outsourcing services in India",
    "finance and accounting outsourcing India",
    "bookkeeping services Bengaluru",
    "accounts payable outsourcing India",
    "GST and TDS compliance support",
    "payroll outsourcing services India",
    "data entry outsourcing India",
    "customer support outsourcing India",
    "IT helpdesk outsourcing India",
  ],
  image: true,
});

export const backOfficePage = {
  hero: {
    h1: "Back Office Outsourcing Services in India",
    line: "Your back office, run accurately — so your team can focus on the business.",
    sub: "CZone Software takes on the routine but critical work that keeps a business running: bookkeeping, payables and receivables, GST/TDS support, payroll, data processing, customer support and IT helpdesk. Delivered securely from India, priced per FTE or per transaction.",
    ctas: [{ label: "Get a back office quote", href: "/contact" }],
    proof:
      "42+ years combined leadership experience in IT consulting. Documented processes, a maker-checker on critical work, and a handover that runs beside your team before we take it.",
  },
  images: [
    {
      scene: "backoffice-hero",
      alt: "Illustration of a back office team working on finance and payroll at their desks",
    },
    {
      scene: "backoffice-areas",
      alt: "Illustration of five back office areas: finance, payroll, data, customer support and IT helpdesk",
    },
    {
      scene: "backoffice-lock",
      alt: "Illustration of a padlock for confidential, access-controlled processing",
    },
    {
      scene: "backoffice-pricing",
      alt: "Illustration comparing per-person and per-transaction pricing, without figures",
    },
  ],
  sections: [
    {
      h2: "Routine work, done right, every time",
      paragraphs: [
        "Month-end closes, payroll runs and ticket queues don't wait. When they slip, everyone feels it — vendors, employees, customers and auditors. We take ownership of the process, document it, measure it and hand you clean, on-time output.",
      ],
    },
    {
      h2: "What we handle",
      layout: "cards",
      items: [
        {
          h3: "Finance and accounting support",
          body: "Bookkeeping, accounts payable and receivable, bank and vendor reconciliations, expense processing and month-end support. We prepare GST and TDS working data and reconciliations so your chartered accountant can file. We do not describe ourselves as the filer.",
        },
        {
          h3: "Payroll and HR operations",
          body: "Monthly payroll processing, attendance and leave inputs, statutory deductions (PF, ESI, PT, TDS), payslips, employee onboarding and exit paperwork, and HR data maintenance.",
        },
        {
          h3: "Data entry, data management and document processing",
          body: "Accurate data capture, cleansing, migration and indexing — from invoices and forms to product catalogues and CRM records. Scanned documents are processed, verified and filed so they are easy to find.",
        },
        {
          h3: "Customer support",
          body: "Email, chat and phone support in your brand voice, on the channels and hours written into the statement of work, with a clear escalation back to your team.",
        },
        {
          h3: "IT helpdesk / service desk",
          body: [
            "First-line support for your employees: password resets, access requests, device and software issues, and ticket logging and routing. For round-the-clock L1–L3 technical support, see ",
            { href: "/managed-it-operations", label: "Managed IT Operations" },
            ".",
          ],
        },
      ],
    },
    {
      h2: "How we deliver",
      layout: "cards",
      items: [
        {
          h3: "Dedicated or shared team",
          body: "Choose a dedicated team that works only on your account, or a shared team for lower volumes. Both follow your documented processes.",
        },
        {
          h3: "Your tools or ours",
          body: "We work in the systems you already use — Tally, Zoho Books, Zoho Payroll, Zoho Desk, QuickBooks, and the HR or ticketing tool the account already runs — or we help you settle on one of those.",
        },
        {
          h3: "Structured transition",
          body: "We document your current process, run in parallel with your team, then take over in stages — so nothing breaks during handover.",
        },
        {
          h3: "Clear reporting",
          body: "Agreed SLAs and KPIs, with regular reports on volumes, turnaround times, accuracy and open items.",
        },
      ],
    },
    {
      h2: "Quality you can check",
      paragraphs: [
        "Every process has a written standard operating procedure, maker-checker review for critical tasks, and a named lead accountable for your account. We review errors and turnaround with you against the targets agreed for that process. We do not quote a certification we have not stated.",
      ],
    },
    {
      h2: "Security and confidentiality",
      paragraphs: [
        "Your financial, employee and customer data is handled under signed NDAs, with role-based access and controlled systems. Access is limited to the people on your account and is removed when roles change.",
      ],
    },
    {
      h2: "Flexible pricing",
      layout: "cards",
      items: [
        {
          h3: "FTE-based",
          body: "A fixed monthly fee per full-time team member. Best for steady, ongoing work and dedicated teams.",
        },
        {
          h3: "Transaction-based",
          body: "Pay per invoice, payslip, record or ticket processed. Best for variable volumes or when you want costs that move with the business.",
        },
      ],
      outro:
        "Not sure which fits? We'll recommend a model after a short look at your volumes.",
    },
    {
      h2: "Technologies we work with",
      intro:
        "Back office work sits in the finance, payroll and ticketing systems the client already has. These are the ones we run day to day.",
      layout: "cards",
      items: [
        {
          h3: "Finance systems",
          body: "Tally, Zoho Books and QuickBooks for bookkeeping, payables, receivables and reconciliations.",
        },
        {
          h3: "Payroll and HR operations",
          body: "Zoho Payroll and the attendance inputs the client already uses, with PF, ESI, PT and TDS workings prepared for the client's chartered accountant.",
        },
        {
          h3: "Customer support and helpdesk",
          body: "Zoho Desk for customer queues, and a first-line IT helpdesk that logs and routes into the client's own ticketing tool.",
        },
        {
          h3: "How the work is controlled",
          body: "Written procedures, a maker-checker on critical tasks, and access limited to the people on that account.",
        },
      ],
    },
    {
      h2: "At a glance",
      bullets: [
        "One partner for finance, payroll, data, support and helpdesk",
        "Documented processes with maker-checker quality review",
        "NDA-backed, access-controlled handling of sensitive data",
        "Works in the accounting, HR and ticketing tools you already use",
        "FTE or per-transaction pricing",
        "Staged transition with no disruption to your business",
      ],
    },
    {
      h2: "Frequently asked questions",
      layout: "faq",
      items: [
        {
          h3: "Which back office processes can we outsource to CZone?",
          body: "Bookkeeping, AP/AR, reconciliations, GST/TDS support, payroll and HR operations, data entry and document processing, customer support and first-line IT helpdesk. You can start with one process and add others later.",
        },
        {
          h3: "Do you file GST and TDS returns?",
          body: "We prepare the working data, reconciliations and reports that your filings depend on, and work alongside your chartered accountant. Filing stays with your accountant unless that is separately agreed.",
        },
        {
          h3: "How do you keep our data secure and confidential?",
          body: "All work is covered by NDAs, with role-based access limited to your account team and controlled systems.",
        },
        {
          h3: "How does pricing work?",
          body: "Choose FTE-based pricing (a fixed monthly fee per team member) or transaction-based pricing (per invoice, payslip, record or ticket). We'll recommend the better fit once we understand your volumes.",
        },
        {
          h3: "How long does it take to get started?",
          body: "Each transition includes process documentation and a parallel run with your team before we take over fully. How long that takes follows the process and the volumes, and we say so after we have seen them.",
        },
      ],
    },
    {
      id: "use-cases",
      h2: "Use cases we have delivered",
      intro: "Told by sector only. No client names, and no volumes.",
      layout: "stories",
      items: [
        {
          h3: "A retail close that had a routine",
          challenge:
            "A retail company in Bengaluru was closing the books late because payables, receipts and bank lines lived in different hands.",
          did: "We documented the close, ran bookkeeping and reconciliations in Zoho Books, and put a maker-checker on the steps that move money.",
          outcome:
            "Month-end became a routine the founders could follow, instead of a scramble that waited on whoever was free.",
        },
        {
          h3: "Payroll that did not sit with one person",
          challenge:
            "A pharma company in Hyderabad ran payroll from a single inbox, with statutory workings piled up for the chartered accountant.",
          did: "We took attendance and leave inputs through to payslips and prepared the PF, ESI, PT and TDS workings their accountant files from.",
          outcome:
            "Payday no longer waited on one person being at their desk. We prepare the workings. The accountant files.",
        },
        {
          h3: "An employee helpdesk for a GCC",
          challenge:
            "A global capability centre in Pune was losing engineer time to password resets and access requests.",
          did: "We put a first-line IT helpdesk in front of those requests, with a written route into the client's ticketing tool and an escalation back to their team.",
          outcome: "Engineers stopped being the helpdesk for everyday access.",
        },
        {
          h3: "A document file for an NBFC",
          challenge:
            "A mid-sized NBFC in Mumbai had invoices and loan files waiting to be captured, checked and filed.",
          did: "We processed the documents into the system they already used, with a second check on the fields that affect a balance.",
          outcome: "Operations had a current file instead of a growing pile of scans.",
        },
      ],
    },
    {
      h2: "Related services",
      layout: "related",
      items: [
        {
          href: "/managed-it-operations",
          label: "Managed IT Operations",
          note: "Need a 24x7 L1–L3 technical service desk rather than end-user helpdesk? See Managed IT Operations.",
        },
        {
          href: "/project-management-as-a-service",
          label: "Project Management as a Service",
          note: "Moving a process to us? A CZone project manager can run the transition — see PMaaS.",
        },
        {
          href: "/it-staffing-services",
          label: "Staffing & Sourcing",
          note: "Prefer to hire your own team? See Staffing & Sourcing.",
        },
        {
          href: "/application-infrastructure-support",
          label: "Application & Infrastructure Support",
          note: "Need your finance or HR applications maintained and supported? See Application & Infrastructure Support.",
        },
      ],
    },
    {
      kind: "cta",
      h2: "Ready to take routine work off your team's plate?",
      body: "Tell us which processes are slowing you down. We'll suggest a delivery model and a clear price — no obligation, no jargon.",
      button: "Get a back office quote",
      href: "/contact",
    },
  ],
};
