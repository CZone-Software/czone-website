import { pageMeta } from "../seo";

export const staffingMeta = pageMeta({
  title: "IT Staffing Services in Hyderabad & Bengaluru | CZone",
  description:
    "Contract, contract-to-hire and permanent IT staffing across India. Technically screened talent from Hyderabad and Bengaluru, with full compliance.",
  path: "/it-staffing-services",
  ogTitle: "IT Staffing & Sourcing Services in India | CZone Software",
  ogDescription:
    "Vetted, technically screened IT professionals for GCCs, IT services, BFSI, pharma, manufacturing and retail. Contract, C2H, permanent and dedicated teams.",
  keywords: [
    "IT staffing services in India",
    "IT staffing company in Hyderabad",
    "IT staffing company in Bengaluru",
    "contract staffing Bengaluru",
    "contract to hire IT staffing India",
    "permanent IT recruitment India",
    "IT staffing for GCCs India",
    "offshore dedicated team India",
    "MSP VMS staffing vendor India",
  ],
  image: true,
});

export const staffingPage = {
  hero: {
    h1: "IT Staffing & Sourcing Services in India",
    line: "Vetted IT talent, submitted fast and hired right.",
    sub: "CZone Software sources, technically screens and deploys IT professionals for GCCs, IT services and product companies, BFSI, pharma, manufacturing and retail businesses — from our hubs in Hyderabad and Bengaluru, serving clients across India.",
    ctas: [
      { label: "Share a requirement", href: "/contact" },
      { label: "Talk to our staffing team", href: "/contact" },
    ],
    proof:
      "42+ years combined leadership experience in IT consulting. Shortlists shaped to the brief, and a timeline said when the brief is confirmed.",
  },
  images: [
    {
      scene: "staffing-hero",
      alt: "Illustration of a recruiter and a hiring manager reviewing a shortlist of candidates",
    },
    {
      scene: "staffing-models",
      alt: "Illustration of five staffing engagement models: contract, contract-to-hire, permanent, dedicated teams and vendor empanelment",
    },
    {
      scene: "staffing-process",
      alt: "Illustration of a six-step hiring process from intake to support",
    },
    {
      scene: "staffing-map",
      alt: "Illustration of hiring coverage centred on Hyderabad and Bengaluru, across India",
    },
  ],
  sections: [
    {
      h2: "Hiring is hard enough. Your staffing partner shouldn't add to it.",
      paragraphs: [
        "Most TA teams don't struggle to find resumes. They struggle to find people who can actually do the job, turn up on day one and stay. We do the filtering before a profile reaches your inbox — so your hiring managers interview fewer people and close more of them.",
      ],
    },
    {
      h2: "Engagement models that fit how you hire",
      intro:
        "Choose one model or mix them across roles and projects. We'll recommend what fits your timelines, budgets and headcount rules.",
      layout: "cards",
      items: [
        {
          h3: "Contract staffing",
          body: "Skilled professionals on our payroll, deployed on your projects for as long as you need them. Ideal for project spikes, niche skills and roles that sit outside your headcount plan.",
        },
        {
          h3: "Contract-to-hire",
          body: "Start on contract, convert to your payroll when you're confident. You see real on-the-job performance before making a permanent offer. Conversion terms are agreed before the assignment starts.",
        },
        {
          h3: "Permanent placement / direct hire",
          body: "End-to-end recruitment for full-time roles, from individual contributors to leadership. You pay on successful joining. The fee and the replacement window are agreed before the search starts.",
        },
        {
          h3: "Dedicated offshore and onsite teams",
          body: "A ring-fenced team built around your stack and working your hours — offshore from India, onsite at your office, or a hybrid of both. We handle hiring, payroll and retention; you direct the work.",
        },
        {
          h3: "Vendor empanelment and MSP/VMS programmes",
          body: "Already run a vendor panel, MSP or VMS? We work inside your process — rate cards, submission formats, portal workflows and SLAs — and report the way your procurement team needs.",
        },
      ],
    },
    {
      h2: "Skills we hire for",
      intro:
        "We recruit across the modern enterprise technology stack, at junior, mid and senior levels.",
      layout: "cards",
      items: [
        {
          h3: "Cloud and DevOps",
          body: "AWS, Azure and GCP engineers, cloud architects, DevOps and platform engineers.",
        },
        {
          h3: "Data, analytics and AI",
          body: "Data engineers, BI and analytics developers, data scientists and ML/AI engineers.",
        },
        {
          h3: "Full-stack and application development",
          body: "Front-end, back-end, full-stack and mobile developers across popular languages and frameworks.",
        },
        {
          h3: "QA and testing",
          body: "Manual and automation testers, performance testers and QA leads.",
        },
        {
          h3: "SAP and ERP",
          body: "Functional and technical consultants across SAP and other leading ERP platforms.",
        },
        {
          h3: "Cybersecurity",
          body: "Security analysts, engineers and architects across operations, cloud security and governance.",
        },
        {
          h3: "Infrastructure and SRE",
          body: "System, network and storage engineers, site reliability engineers and infrastructure leads.",
        },
        {
          h3: "ServiceNow",
          body: "ServiceNow developers, administrators and functional consultants.",
        },
        {
          h3: "Product and program management",
          body: "Product managers, project and program managers, Scrum Masters and delivery leads.",
        },
      ],
    },
    {
      h2: "Industries we hire for",
      intro:
        "We understand the hiring rules, compliance expectations and pace of each sector we serve.",
      layout: "cards",
      items: [
        {
          h3: "Global Capability Centres (GCCs)",
          body: "Ramp-up hiring and niche skills for new and scaling GCCs, aligned to global standards and local labour compliance.",
        },
        {
          h3: "IT services and product companies",
          body: "Fast, flexible capacity for client projects, bench gaps and product roadmaps.",
        },
        {
          h3: "BFSI",
          body: "Technology talent for banks, NBFCs, insurers and fintechs, screened with the background verification the sector expects.",
        },
        {
          h3: "Pharma and life sciences",
          body: "IT, data and ERP talent for regulated environments where documentation and process discipline matter.",
        },
        {
          h3: "Manufacturing and energy",
          body: "ERP, infrastructure and digital-plant talent for manufacturers and energy businesses.",
        },
        {
          h3: "Retail and e-commerce",
          body: "Engineers, data and platform talent for high-traffic, always-on consumer businesses.",
        },
      ],
    },
    {
      h2: "Hubs in Hyderabad and Bengaluru, hiring across India",
      paragraphs: [
        "Our recruiters work out of Madhapur, Hyderabad and Indiranagar, Bengaluru — India's two deepest technology talent markets — and we place candidates in client locations across India, as well as in remote and hybrid roles.",
      ],
    },
    {
      h2: "How it works",
      intro: "A clear, six-step process — so you always know where every role stands.",
      layout: "steps",
      items: [
        {
          h3: "1. Intake",
          body: "We take a detailed brief with your hiring manager: must-have skills, nice-to-haves, team context, budget and timelines. No guesswork.",
        },
        {
          h3: "2. Sourcing",
          body: "Our recruiters search our network, job boards, referrals and passive talent pools, and pre-qualify interest, notice period and expectations.",
        },
        {
          h3: "3. Technical screening",
          body: "Every shortlisted candidate is technically assessed against your brief before you see them, for the skills, the hands-on work and how they communicate. You can also share your own assessment and we will use it.",
        },
        {
          h3: "4. Client interviews",
          body: "We schedule your interview rounds, collect feedback quickly and keep candidates warm, so good people don't drift away.",
        },
        {
          h3: "5. Onboarding",
          body: "Offer management, documentation, background verification and day-one readiness — handled for you.",
        },
        {
          h3: "6. Support and replacement",
          body: "We stay in touch after joining. If someone isn't working out, we provide a replacement inside the guarantee period agreed at the start.",
        },
      ],
    },
    {
      h2: "Why CZone",
      layout: "cards",
      items: [
        {
          h3: "Speed to submit",
          body: "A focused shortlist, fast — not a flood of resumes. You hear a realistic timing when the brief is confirmed.",
        },
        {
          h3: "Real technical screening",
          body: "Candidates are assessed for skills, not just keyword matches, so your interview-to-offer ratio improves.",
        },
        {
          h3: "Compliance you don't have to chase",
          body: "For contract staff, we manage payroll, statutory compliance (PF, ESI, PT and TDS) and background verification, with documentation ready for your audit and procurement teams.",
        },
        {
          h3: "Flexible commercials",
          body: "Rate-card, markup or fixed-fee options that suit your procurement model — with no surprises on the invoice.",
        },
      ],
    },
    {
      h2: "Technologies we work with",
      intro:
        "These are the stacks we recruit for, from junior through senior. The list follows the work our clients already run.",
      layout: "cards",
      items: [
        {
          h3: "Cloud and platforms",
          body: "AWS, Azure and GCP engineers and architects, plus Kubernetes and platform engineering.",
        },
        {
          h3: "Delivery tooling",
          body: "Terraform, Jenkins, GitHub Actions and GitLab CI, for teams hiring DevOps and platform people.",
        },
        {
          h3: "Observability and security operations",
          body: "Prometheus, Grafana, Datadog, Splunk and ELK, and security monitoring on Microsoft Sentinel and QRadar.",
        },
        {
          h3: "Networks, ITSM and delivery",
          body: "Palo Alto, Fortinet and Cisco, ServiceNow ITSM and SPM, and Jira.",
        },
        {
          h3: "Applications and data",
          body: "SAP, Java, .NET, Python, React and Node, and Oracle, SQL Server, PostgreSQL and MongoDB.",
        },
      ],
    },
    {
      h2: "At a glance",
      bullets: [
        "Technically screened shortlists, not resume dumps",
        "Contract, contract-to-hire, permanent and dedicated team models",
        "Payroll, statutory compliance and background verification handled",
        "Works inside your vendor panel, MSP or VMS process",
        "Recruiters in Hyderabad and Bengaluru, placing across India",
        "Replacement support if a hire doesn't work out",
      ],
    },
    {
      h2: "Frequently asked questions",
      layout: "faq",
      items: [
        {
          h3: "How quickly can you share profiles?",
          body: "For most mainstream IT roles we share a first shortlist once the brief is confirmed. Niche or senior roles take longer, and we give you a realistic timeline at intake.",
        },
        {
          h3: "How do you screen candidates technically?",
          body: "Every candidate is assessed against your brief before submission, covering core skills, hands-on experience and communication. You can also share your own assessment and we will use it.",
        },
        {
          h3: "Who handles payroll and compliance for contract staff?",
          body: "We do. Contract professionals are on CZone's payroll, and we manage salaries, PF, ESI, PT, TDS and background verification. You receive one consolidated invoice.",
        },
        {
          h3: "Can you work with our MSP or VMS?",
          body: "Yes. We are comfortable working through vendor panels, MSPs and VMS portals, following your submission formats, rate cards and SLAs.",
        },
        {
          h3: "What happens if a placed candidate leaves or doesn't perform?",
          body: "We provide a replacement within the guarantee period agreed at the start, at no extra recruitment cost.",
        },
      ],
    },
    {
      id: "use-cases",
      h2: "Use cases we have delivered",
      intro:
        "Told by sector only. These are the kinds of hiring problems we have taken on. No client names.",
      layout: "stories",
      items: [
        {
          h3: "Cloud and Java hiring for a Mumbai NBFC",
          challenge:
            "A mid-sized NBFC in Mumbai needed people who could work on its lending platform. The resumes arriving in the inbox matched keywords and missed the work.",
          did: "We took the hiring manager's brief, sourced AWS and Java candidates, and screened them for hands-on work and communication before a profile was sent.",
          outcome:
            "Hiring managers interviewed a short list and closed the roles that release needed, instead of spending the cycle on unsuitable conversations.",
        },
        {
          h3: "Platform hiring for a retail GCC",
          challenge:
            "A Bengaluru GCC of a US retailer was standing up an India platform team and did not have a recruiting engine ready for Kubernetes and data roles.",
          did: "We ran contract and contract-to-hire searches from our Hyderabad and Bengaluru hubs, inside the GCC's own submission process.",
          outcome:
            "The centre had a team that could take the storefront platform, rather than waiting on a permanent-only search to finish first.",
        },
        {
          h3: "SAP and data talent for a pharma plant",
          challenge:
            "A pharma manufacturer in Hyderabad needed SAP and data people who would cope with a documented, regulated way of working.",
          did: "We screened for the platform and for how candidates talked about process, change and evidence, not only for a list of tools.",
          outcome:
            "The plant IT team hired people who could work inside the way the site already runs.",
        },
        {
          h3: "A delivery bench for an IT services firm",
          challenge:
            "An IT services company in Pune had a client programme that needed ServiceNow and QA capacity it did not have on the bench.",
          did: "We built a dedicated pod against their stack and their client's working hours, and kept payroll and compliance on our side.",
          outcome:
            "The programme stayed staffed, and the firm did not have to pause the client work to recruit one role at a time.",
        },
      ],
    },
    {
      h2: "Related services",
      layout: "related",
      items: [
        {
          href: "/project-management-as-a-service",
          label: "Project Management as a Service",
          note: "Need a project manager or Scrum Master rather than a full team? See Project Management as a Service.",
        },
        {
          href: "/application-infrastructure-support",
          label: "Application & Infrastructure Support",
          note: "Prefer an SLA-backed outcome to individual hires? See Application & Infrastructure Support.",
        },
        {
          href: "/managed-it-operations",
          label: "Managed IT Operations",
          note: "Hiring for SOC, NOC or cloud roles? Compare with our Managed IT Operations service.",
        },
        {
          href: "/back-office-services",
          label: "Back Office Services",
          note: "Non-technical operations roles? See Back Office Services.",
        },
        {
          href: "/web-services",
          label: "Web Design & Digital Marketing",
          note: "Need a careers site or employer-brand campaign? See our Web Services.",
        },
      ],
    },
    {
      kind: "cta",
      h2: "Have a role to fill?",
      body: "Tell us what you're hiring for. We'll come back with a realistic plan, timeline and commercials — no obligation, no jargon.",
      button: "Share a requirement",
      href: "/contact",
    },
  ],
};
