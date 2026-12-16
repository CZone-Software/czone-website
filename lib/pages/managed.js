import { pageMeta } from "../seo";

export const managedMeta = pageMeta({
  title: "Managed IT Operations: SOC, NOC & FinOps India | CZone",
  description:
    "24x7 SOC and NOC monitoring, cloud FinOps, SRE, L1–L3 service desk and ServiceNow operations from India. Run IT reliably, securely and cost-effectively.",
  path: "/managed-it-operations",
  ogTitle: "Managed IT Operations — SOC, NOC, FinOps & Service Desk | CZone",
  ogDescription:
    "24x7 security and network operations, cloud cost optimisation across AWS, Azure and GCP, SRE, L1–L3 service desk and ITSM/ServiceNow operations.",
  keywords: [
    "managed IT operations services in India",
    "SOC services India",
    "24x7 security monitoring India",
    "NOC services India",
    "FinOps consulting India",
    "cloud cost optimization services India",
    "managed service desk India",
    "ServiceNow managed services India",
    "SRE services India",
  ],
  image: true,
});

export const managedPage = {
  hero: {
    h1: "Managed IT Operations Services in India: SOC, NOC & FinOps",
    line: "Always watched. Always secure. Never overspent.",
    sub: "CZone Software runs the day-to-day operations that keep your business online and protected — 24x7 security and network monitoring, cloud cost control, reliability engineering, service desk and ITSM — so your internal team can focus on what moves the business forward.",
    ctas: [{ label: "Talk to our operations team", href: "/contact" }],
    proof:
      "[Add number of environments/endpoints monitored] monitored · [Add uptime or response-time SLA] · [Add cloud spend under management or savings delivered — only if verified]",
  },
  images: [
    { alt: "CZone operations engineers monitoring security and network dashboards in a 24x7 operations centre" },
    { alt: "Security operations workflow: monitor, triage SIEM alerts, respond and report" },
    { alt: "Network operations dashboard showing LAN, WAN, SD-WAN and firewall uptime" },
    { alt: "Cloud cost dashboard showing spend by team across AWS, Azure and GCP with savings opportunities" },
  ],
  sections: [
    {
      h2: "Operations that never switch off",
      paragraphs: [
        "Threats, outages and runaway cloud bills don't keep office hours. Building round-the-clock coverage in-house means hiring, training and retaining people for every shift. We provide that coverage as a managed service, with clear SLAs and reporting you can take to your leadership and auditors.",
      ],
    },
    {
      h2: "Security Operations (SOC)",
      layout: "cards",
      items: [
        {
          h3: "24x7 security monitoring",
          body: "Continuous monitoring of your environment, with analysts watching for suspicious activity around the clock. [Confirm coverage model, e.g. in-house 24x7 team or follow-the-sun]",
        },
        {
          h3: "SIEM alert triage",
          body: "We review, enrich and prioritise alerts from your SIEM, filter out noise, and escalate genuine threats with context and recommended actions. [List SIEM platforms supported]",
        },
        {
          h3: "Incident response support",
          body: "When an incident happens, we help contain it, coordinate with your team, gather evidence and support recovery and post-incident review.",
        },
        {
          h3: "Vulnerability management",
          body: "Regular scanning, risk-based prioritisation and remediation tracking, so the most serious exposures are fixed first.",
        },
        {
          h3: "Identity and access operations",
          body: "User provisioning and deprovisioning, access reviews, privileged access hygiene and MFA support — keeping the right people in and the wrong people out.",
        },
      ],
    },
    {
      h2: "Network Operations (NOC)",
      layout: "cards",
      items: [
        {
          h3: "24x7 network monitoring",
          body: "Proactive monitoring of devices, links and services, with alerts acted on before users notice.",
        },
        {
          h3: "LAN, WAN, SD-WAN and firewall operations",
          body: "Day-to-day operation of your network and perimeter: configuration, troubleshooting, rule changes and vendor coordination.",
        },
        {
          h3: "Change and patch management",
          body: "Planned, approved and documented changes and firmware patching, scheduled to avoid disruption.",
        },
        {
          h3: "Uptime reporting",
          body: "Clear monthly reports on availability, incidents, root causes and improvement actions.",
        },
      ],
    },
    {
      h2: "Cloud FinOps",
      intro:
        "Cloud spend grows quietly. Our FinOps service gives you visibility, accountability and steady savings across AWS, Azure and GCP.",
      layout: "cards",
      items: [
        {
          h3: "Cost visibility and allocation",
          body: "See exactly who is spending what, by team, product, project or customer.",
        },
        {
          h3: "Tagging governance",
          body: "Tagging standards and enforcement so every resource can be traced to an owner and a budget.",
        },
        {
          h3: "Rightsizing",
          body: "Identify idle and oversized resources and right-size them safely with your engineering teams.",
        },
        {
          h3: "Reserved instances and savings plans",
          body: "Commitment planning that balances savings with flexibility, reviewed as your usage changes.",
        },
        {
          h3: "Budgets and anomaly alerts",
          body: "Budgets per team or project, and alerts when spend moves unexpectedly — so surprises are caught in days, not at month-end.",
        },
        {
          h3: "Monthly optimisation reviews",
          body: "A regular review with your finance and engineering leads covering spend trends, savings delivered and the next actions.",
        },
      ],
    },
    {
      h2: "Related operations services",
      layout: "cards",
      items: [
        {
          h3: "Cloud and infrastructure operations and SRE",
          body: "Day-to-day operation of cloud and hybrid platforms, with site reliability practices — SLOs, on-call, incident management and post-incident reviews — to keep services reliable.",
        },
        {
          h3: "24x7 L1–L3 service desk",
          body: "A single point of contact for your users and systems, from first-line requests to advanced technical resolution, measured against agreed SLAs.",
        },
        {
          h3: "ITSM and ServiceNow operations",
          body: "Running your ITSM processes — incident, problem, change and request — and administering ServiceNow so your workflows, catalogues and reports stay healthy.",
        },
      ],
    },
    {
      h2: "How Managed IT Operations differs from Application & Infrastructure Support",
      paragraphs: [
        [
          "Managed IT Operations keeps your environment watched, secure and cost-efficient around the clock: SOC, NOC, FinOps, SRE, service desk and ITSM. ",
          { href: "/application-infrastructure-support", label: "Application & Infrastructure Support" },
          " keeps your applications and the systems beneath them maintained and improving: bug fixes, upgrades, AMS, servers, backups and DevOps pipelines. Many clients use both, under a single agreement.",
        ],
      ],
    },
    {
      h2: "How we onboard you",
      layout: "steps",
      items: [
        { h3: "1. Assess", body: "We review your current environment, tools, processes and risks." },
        {
          h3: "2. Design",
          body: "We agree on scope, SLAs, escalation paths, runbooks and reporting.",
        },
        {
          h3: "3. Transition",
          body: "Access, monitoring and documentation set up, with a parallel run alongside your team.",
        },
        {
          h3: "4. Operate and improve",
          body: "Steady-state operations with monthly service reviews and continuous improvement.",
        },
      ],
    },
    {
      h2: "At a glance",
      bullets: [
        "24x7 security and network monitoring without building shifts in-house",
        "SIEM alerts triaged and escalated with context, not noise",
        "Cloud cost visibility and steady savings across AWS, Azure and GCP",
        "L1–L3 service desk and ServiceNow operations under one roof",
        "Clear SLAs, runbooks and monthly service reviews",
        "Works with your existing tools and teams",
      ],
    },
    {
      h2: "Frequently asked questions",
      layout: "faq",
      items: [
        {
          h3: "What does your SOC service include?",
          body: "24x7 security monitoring, SIEM alert triage, incident response support, vulnerability management and identity and access operations, with escalation paths and reporting agreed upfront.",
        },
        {
          h3: "Do we need to buy new security or monitoring tools?",
          body: "Not necessarily. We work with your existing SIEM, monitoring and ITSM tools wherever possible and recommend changes only where there is a clear gap. [List platforms supported]",
        },
        {
          h3: "How does Cloud FinOps reduce our cloud bill?",
          body: "We make spend visible and owned through allocation and tagging, remove waste through rightsizing, optimise commitments with reserved instances and savings plans, and catch overspend early with budgets and anomaly alerts. A monthly review keeps savings on track.",
        },
        {
          h3: "Which clouds do you support for FinOps?",
          body: "AWS, Azure and GCP, including multi-cloud environments.",
        },
        {
          h3: "What SLAs do you offer?",
          body: "SLAs are agreed per service and priority level during onboarding, covering response and resolution times and uptime reporting. [Add standard SLA ranges]",
        },
      ],
    },
    {
      h2: "Related services",
      layout: "related",
      items: [
        {
          href: "/application-infrastructure-support",
          label: "Application & Infrastructure Support",
          note: "Need application fixes, upgrades, DevOps pipelines or server and backup support? See Application & Infrastructure Support.",
        },
        {
          href: "/back-office-services",
          label: "Back Office Services",
          note: "Only need first-line end-user helpdesk? See Back Office Services.",
        },
        {
          href: "/it-staffing-services",
          label: "Staffing & Sourcing",
          note: "Prefer to hire your own security, network or cloud engineers? See Staffing & Sourcing.",
        },
        {
          href: "/project-management-as-a-service",
          label: "Project Management as a Service",
          note: "Setting up a new SOC, NOC or ServiceNow programme? Add a CZone PM — see PMaaS.",
        },
      ],
    },
    {
      kind: "cta",
      h2: "Want your IT operations watched around the clock?",
      body: "Tell us about your environment and where the gaps are. We'll propose a scope, SLAs and pricing — no obligation, no jargon.",
      button: "Talk to our operations team",
      href: "/contact",
    },
  ],
};
