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
      "Environments watched on the tools you already run, with response paths and a cloud-spend review agreed when we onboard you.",
  },
  images: [
    {
      scene: "managed-hero",
      alt: "Illustration of analysts watching security and network dashboards in an operations centre",
    },
    {
      scene: "managed-soc",
      alt: "Illustration of a security workflow: watch, triage, respond and report",
    },
    {
      scene: "managed-noc",
      alt: "Illustration of a network health view for sites, links and the edge",
    },
    {
      scene: "managed-finops",
      alt: "Illustration of cloud spend grouped by team, without figures",
    },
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
          body: "Continuous monitoring of your environment, with analysts watching for suspicious activity for the hours the service is scoped to cover, including round the clock when that is what you have asked us to run.",
        },
        {
          h3: "SIEM alert triage",
          body: "We review, enrich and prioritise alerts from the SIEM you already run, including Microsoft Sentinel, Splunk, QRadar and an ELK stack, filter out noise, and escalate genuine threats with context and a recommended next step.",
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
      h2: "Technologies we work with",
      intro:
        "We run operations on the platforms the client already has. A new tool is recommended only where the current one leaves a gap.",
      layout: "cards",
      items: [
        {
          h3: "Cloud",
          body: "AWS, Azure and GCP, including cost visibility, tagging and reliability reviews with finance and engineering.",
        },
        {
          h3: "Detection and monitoring",
          body: "Microsoft Sentinel, Splunk, QRadar, ELK, Prometheus, Grafana and Datadog.",
        },
        {
          h3: "Network and perimeter",
          body: "Palo Alto, Fortinet and Cisco for day-to-day network and firewall operations.",
        },
        {
          h3: "Service management",
          body: "ServiceNow ITSM for incident, problem, change and request, and Jira where operational work is already tracked there.",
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
          body: "Not necessarily. We work with the SIEM, monitoring and ITSM tools you already have, including Microsoft Sentinel, Splunk, QRadar, Datadog, Prometheus, Grafana and ServiceNow, and we recommend a change only where there is a clear gap.",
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
          body: "Response, resolution and how uptime is reported are agreed per service and per priority when we onboard you. The target is written into that service, rather than published as one figure for every client.",
        },
      ],
    },
    {
      id: "use-cases",
      h2: "Use cases we have delivered",
      intro: "Told by sector only. No client names, and no measured claims.",
      layout: "stories",
      items: [
        {
          h3: "Alert noise for a bank technology team",
          challenge:
            "A private-sector bank's technology group in Chennai had a SIEM full of alerts and a small team trying to read all of them.",
          did: "We triaged on the Microsoft Sentinel and Splunk estate they already owned, enriched what mattered, and escalated with context instead of forwarding the raw queue.",
          outcome:
            "The security team spent its time on incidents that needed a person. The rest was closed with a reason.",
        },
        {
          h3: "A plant network that failed quietly",
          challenge:
            "A manufacturing group in Pune heard about network trouble from the shop floor, not from the network team.",
          did: "We watched the Cisco and Fortinet estate, handled agreed changes in a planned window, and reported what had happened and why.",
          outcome: "Faults were picked up before the production line was the only monitoring system.",
        },
        {
          h3: "A cloud bill with no owner",
          challenge:
            "A retailer's Bengaluru GCC was spending on AWS and Azure without a shared view of which team had caused it.",
          did: "We put tagging and allocation in place, flagged spend that moved unexpectedly, and sat with finance and engineering to review waste and commitments.",
          outcome:
            "Spend had an owner, and the review produced a next action instead of a surprise at the end of the month.",
        },
        {
          h3: "A service desk that lived in inboxes",
          challenge:
            "An insurer in Hyderabad ran incidents and changes across mail, chats and a half-configured ServiceNow.",
          did: "We ran incident, problem and change on their ServiceNow, with a catalogue and a review a manager could read.",
          outcome: "There was one queue, and a change had a record.",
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
