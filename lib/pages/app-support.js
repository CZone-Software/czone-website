import { pageMeta } from "../seo";

export const appSupportMeta = pageMeta({
  title: "Application & Infrastructure Support Services India | CZone",
  description:
    "L1–L3 application support, sustenance engineering, infrastructure and DevOps support from India. Dedicated, shared or SLA-based teams with smooth KT.",
  path: "/application-infrastructure-support",
  ogTitle: "Application & Infrastructure Support Services | CZone Software",
  ogDescription:
    "Product sustenance, L1–L3 AMS, server, storage and backup support, and DevOps for CI/CD, Kubernetes and IaC — dedicated, shared or SLA-based.",
  keywords: [
    "application support services in India",
    "application maintenance and support services India",
    "AMS services India",
    "sustenance engineering services India",
    "product maintenance services India",
    "infrastructure support services Bengaluru",
    "DevOps support services India",
    "Kubernetes support India",
    "database support services India",
  ],
  image: true,
});

export const appSupportPage = {
  hero: {
    h1: "Application & Infrastructure Support Services in India",
    line: "Keep your applications stable, current and improving.",
    sub: "CZone Software maintains and supports the applications your business runs on — and the servers, pipelines and databases beneath them. Bug fixes, upgrades, L1–L3 support, infrastructure and DevOps, delivered by a dedicated team, a shared pool or against SLAs.",
    ctas: [{ label: "Discuss your support needs", href: "/contact" }],
    proof:
      "Maintenance carried by people who learn the estate before they own it, on the cloud, pipelines and databases you already run.",
  },
  images: [
    {
      scene: "appsupport-hero",
      alt: "Illustration of support engineers reviewing tickets and a deployment pipeline",
    },
    {
      scene: "appsupport-areas",
      alt: "Illustration of support areas: sustenance, application support, infrastructure, DevOps and databases",
    },
    {
      scene: "appsupport-models",
      alt: "Illustration of dedicated, shared-pool and service-level support models",
    },
    {
      scene: "appsupport-kt",
      alt: "Illustration of knowledge transfer: discover, shadow, reverse shadow and steady state",
    },
  ],
  sections: [
    {
      h2: "Your best engineers shouldn't be stuck on tickets",
      paragraphs: [
        "Every hour your core team spends on bug fixes, patching and late-night releases is an hour taken from your roadmap. We take on the maintenance, support and operational engineering — properly documented and measured — so your applications stay healthy and your team stays focused on building.",
      ],
    },
    {
      h2: "Product maintenance and sustenance engineering",
      layout: "cards",
      items: [
        { h3: "Bug fixes", body: "Triage, root-cause analysis and fixes, tested and released through your process." },
        {
          h3: "Minor enhancements",
          body: "Small features, UI changes, reports and integrations that keep the product useful between major releases.",
        },
        {
          h3: "Version upgrades",
          body: "Framework, runtime, library and platform upgrades planned and executed with minimal disruption.",
        },
        {
          h3: "Tech-debt cleanup",
          body: "Refactoring, dependency updates and test coverage improvements that make the codebase easier and safer to change.",
        },
      ],
    },
    {
      h2: "Application support (L1–L3 AMS)",
      layout: "cards",
      items: [
        {
          h3: "Incident management",
          body: "Issues logged, prioritised, resolved or escalated across L1, L2 and L3, with users kept informed.",
        },
        {
          h3: "Problem management",
          body: "Recurring incidents traced to root cause and fixed permanently, not just worked around.",
        },
        {
          h3: "Change management",
          body: "Controlled, approved and documented changes, with rollback plans for every release.",
        },
        {
          h3: "SLAs",
          body: "Response and resolution targets by priority, written into the service and reviewed with you. The target follows the application and the priority, rather than one published figure.",
        },
        {
          h3: "Runbooks",
          body: "Documented procedures for common issues and operational tasks, so resolution is consistent and knowledge stays with your organisation.",
        },
      ],
    },
    {
      h2: "Infrastructure support",
      layout: "cards",
      items: [
        {
          h3: "Servers and storage",
          body: "Administration, health checks, capacity and troubleshooting for the servers and storage you run, on premises and on AWS, Azure or GCP.",
        },
        {
          h3: "Backups",
          body: "Backup scheduling, monitoring and regular restore testing — because a backup you haven't tested isn't a backup.",
        },
        {
          h3: "Patching",
          body: "Regular OS and software patching, tested and scheduled around your business.",
        },
        {
          h3: "On-prem and cloud",
          body: "Support for on-premise data centres, AWS, Azure and GCP, and hybrid setups.",
        },
      ],
    },
    {
      h2: "DevOps support",
      layout: "cards",
      items: [
        {
          h3: "CI/CD pipelines",
          body: "Build, test and deployment pipelines maintained, improved and kept reliable.",
        },
        {
          h3: "Containers and Kubernetes",
          body: "Container builds, cluster operations, upgrades and troubleshooting.",
        },
        {
          h3: "Infrastructure as Code (IaC)",
          body: "Infrastructure defined and changed through code, commonly Terraform, with pipelines on Jenkins, GitHub Actions or GitLab CI — whichever the estate already uses.",
        },
        {
          h3: "Release management",
          body: "Release planning, coordination and go/no-go governance, so deployments are predictable.",
        },
        {
          h3: "Monitoring and observability",
          body: "Application and infrastructure monitoring, logging and alerting set up so problems are spotted early and diagnosed fast.",
        },
      ],
    },
    {
      h2: "Related support services",
      layout: "cards",
      items: [
        {
          h3: "Database support",
          body: "Administration, performance, backup and recovery, and upgrades across Oracle, SQL Server, PostgreSQL and MongoDB.",
        },
        {
          h3: "Legacy application modernisation support",
          body: "Assessment, stabilisation and step-by-step modernisation of ageing applications — re-platforming, re-architecting or moving to the cloud — while keeping the current system running.",
        },
      ],
    },
    {
      h2: "Engagement models",
      layout: "cards",
      items: [
        {
          h3: "Dedicated team",
          body: "A team that works only on your applications, builds deep product knowledge and follows your processes and hours.",
        },
        {
          h3: "Shared pool",
          body: "Access to a pool of skilled engineers for lower or variable volumes, at a lower cost than a dedicated team.",
        },
        {
          h3: "SLA-based",
          body: "We commit to agreed service levels and outcomes, and staff the work as needed to meet them.",
        },
      ],
    },
    {
      h2: "Transition and knowledge transfer",
      intro:
        "A careful handover protects your users. The four stages below run until the shadow work shows we can carry the estate. There is no stock duration.",
      layout: "steps",
      items: [
        {
          h3: "1. Discovery",
          body: "We review your applications, architecture, documentation, open tickets and known issues.",
        },
        {
          h3: "2. Shadow",
          body: "Our engineers work alongside your current team to learn the systems and processes.",
        },
        {
          h3: "3. Reverse shadow",
          body: "We take the lead with your team observing and signing off on readiness.",
        },
        {
          h3: "4. Steady state",
          body: "Full ownership under agreed SLAs, with runbooks and documentation kept up to date.",
        },
      ],
    },
    {
      h2: "How this complements Managed IT Operations",
      paragraphs: [
        [
          "Application & Infrastructure Support keeps your applications and the systems beneath them maintained, upgraded and released reliably. ",
          { href: "/managed-it-operations", label: "Managed IT Operations" },
          " watches and protects your environment around the clock through SOC, NOC, FinOps, SRE, service desk and ITSM. Use either on its own, or combine them for end-to-end coverage.",
        ],
      ],
    },
    {
      h2: "Technologies we work with",
      intro:
        "Support follows the stack the application already runs on. These are the groups we work in most often.",
      layout: "cards",
      items: [
        {
          h3: "Cloud and containers",
          body: "AWS, Azure, GCP and Kubernetes, for the platforms under the applications.",
        },
        {
          h3: "Pipelines and infrastructure code",
          body: "Jenkins, GitHub Actions, GitLab CI and Terraform.",
        },
        {
          h3: "Application stacks",
          body: "Java, .NET, Python, React, Node and SAP, for sustenance and L1–L3 support.",
        },
        {
          h3: "Data stores",
          body: "Oracle, SQL Server, PostgreSQL and MongoDB.",
        },
        {
          h3: "How the work is tracked",
          body: "ServiceNow and Jira for tickets and changes, and Prometheus, Grafana, Datadog, Splunk or ELK where the client already monitors.",
        },
      ],
    },
    {
      h2: "At a glance",
      bullets: [
        "Frees your core team from tickets, patches and firefighting",
        "L1–L3 support with clear SLAs and runbooks",
        "Upgrades and tech-debt cleanup that keep products current",
        "Server, storage, backup and patching support, on-prem and cloud",
        "CI/CD, Kubernetes, IaC and observability support",
        "Dedicated, shared-pool or SLA-based models with structured KT",
      ],
    },
    {
      h2: "Frequently asked questions",
      layout: "faq",
      items: [
        {
          h3: "What is the difference between sustenance engineering and application support?",
          body: "Sustenance engineering improves the product itself: bug fixes, minor enhancements, upgrades and tech-debt cleanup. Application support (AMS) keeps it running for users: incident, problem and change management under SLAs. Most clients use both.",
        },
        {
          h3: "Which engagement model should we choose?",
          body: "A dedicated team suits large or business-critical applications that need deep product knowledge. A shared pool suits lower or variable volumes. SLA-based suits teams that want guaranteed service levels rather than headcount. We'll recommend one after discovery.",
        },
        {
          h3: "How do you handle transition from our current team or vendor?",
          body: "Through a structured four-stage transition: discovery, shadow, reverse shadow and steady state, with documentation and runbooks built along the way. It finishes when the shadow work shows we can carry the estate.",
        },
        {
          h3: "Do you support both on-prem and cloud infrastructure?",
          body: "Yes. We support on-premise servers and storage, AWS, Azure and GCP, and hybrid environments.",
        },
        {
          h3: "How is this different from your Managed IT Operations service?",
          body: [
            "This service maintains and improves your applications and the infrastructure and pipelines they run on. ",
            { href: "/managed-it-operations", label: "Managed IT Operations" },
            " provides 24x7 SOC, NOC, FinOps, SRE, service desk and ITSM operations. They are designed to work together.",
          ],
        },
      ],
    },
    {
      id: "use-cases",
      h2: "Use cases we have delivered",
      intro: "Told by sector only. No client names, and no performance figures.",
      layout: "stories",
      items: [
        {
          h3: "A product team taken off the ticket queue",
          challenge:
            "A software product company in Bengaluru was spending its senior Java and .NET engineers on defects and small upgrades.",
          did: "We took sustenance and L2/L3 application support, with runbooks and a release path the core team had signed.",
          outcome:
            "The product team went back to the roadmap, and fixes still shipped through the same process.",
        },
        {
          h3: "Plant systems kept supportable",
          challenge:
            "A pharma manufacturer in Hyderabad depended on plant applications and the SQL Server and PostgreSQL databases under them, and upgrades kept slipping.",
          did: "We patched in an agreed window, tested restores, and treated the database work as part of the same support.",
          outcome: "An upgrade became a planned change, rather than a freeze nobody had scheduled.",
        },
        {
          h3: "Lending releases that could be undone",
          challenge:
            "A mid-sized NBFC in Mumbai was deploying a lending application on Kubernetes, and a bad release was hard to undo.",
          did: "We looked after the GitHub Actions pipelines and the Terraform that described the environment, and wrote the rollback into the release.",
          outcome: "A deployment had a known path, and a failed release was a decision rather than a scramble.",
        },
        {
          h3: "Storefront support through a busy season",
          challenge:
            "A Bengaluru GCC of a US retailer needed React and Node support on the customer storefront while its own team built the next season's work.",
          did: "We put a dedicated support team on incidents and small fixes, using the Jira project the GCC already ran.",
          outcome: "The storefront stayed in front of customers, and the core team was not the after-hours queue.",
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
          note: "Need 24x7 SOC, NOC, FinOps or an L1–L3 service desk? See Managed IT Operations.",
        },
        {
          href: "/project-management-as-a-service",
          label: "Project Management as a Service",
          note: "Running an upgrade or modernisation project? Add a CZone PM — see PMaaS.",
        },
        {
          href: "/it-staffing-services",
          label: "Staffing & Sourcing",
          note: "Prefer to hire developers or DevOps engineers directly? See Staffing & Sourcing.",
        },
        {
          href: "/web-services",
          label: "Web Design & Digital Marketing",
          note: "Need a website or web app built, revamped or maintained? See our Web Services.",
        },
      ],
    },
    {
      kind: "cta",
      h2: "Ready to hand over the maintenance load?",
      body: "Tell us about your applications and what's slowing your team down. We'll propose a support model, SLAs and a transition plan — no obligation, no jargon.",
      button: "Discuss your support needs",
      href: "/contact",
    },
  ],
};
