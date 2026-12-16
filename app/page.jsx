import Link from "next/link";
import Image from "next/image";
import JsonLd from "../components/JsonLd";
import ProofStat from "../components/ProofStat";
import { contact, industries, serviceLinks } from "../lib/nav";
import { pageMeta } from "../lib/seo";
import organization from "../lib/schema/organization.json";

export const metadata = pageMeta({
  title: "CZone Software | IT Staffing & Managed IT Services India",
  description:
    "IT staffing, managed IT operations, application support, project management, back office and web services from Bengaluru and Hyderabad, across India.",
  path: "/",
  ogTitle: "CZone Software — IT Services, Staffing & Operations Partner in India",
  ogDescription:
    "Vetted IT talent, 24x7 IT operations, application and infrastructure support, PMaaS, back office and web services — one accountable partner, across India.",
  keywords: [
    "IT staffing and managed IT services in India",
    "IT services company in Bengaluru",
    "IT services company in Hyderabad",
    "IT staffing company in India",
    "managed IT services India",
    "application support services India",
    "project management as a service India",
    "back office outsourcing India",
  ],
  image: true,
});

const why = [
  {
    h3: "One partner, six capabilities",
    body: "Staffing, IT operations, application support, project management, back office and web: use one, or combine them with a single point of accountability.",
  },
  {
    h3: "Teams in Bengaluru and Hyderabad",
    body: "Offices in Indiranagar, Bengaluru and Madhapur, Hyderabad, serving clients across India.",
  },
  {
    h3: "Engagement models that fit how you buy",
    body: "Contract, dedicated team, shared pool, SLA-based, FTE or per-transaction: commercials that suit your procurement process.",
  },
  {
    h3: "Plain English, real accountability",
    body: "Honest advice, clear SLAs and reporting your leadership can actually use. We measure success by outcomes, not invoices.",
  },
];

const steps = [
  {
    h3: "1. Discover",
    body: "We take the time to understand your goals, constraints and where things are stuck.",
  },
  {
    h3: "2. Design",
    body: "You get a clear plan: the right people, model, SLAs and commercials.",
  },
  {
    h3: "3. Deliver",
    body: "We mobilise quickly and report honestly, against measures agreed upfront.",
  },
  {
    h3: "4. Improve",
    body: "Regular reviews, so the service gets better and scales with you.",
  },
];

export default function Home() {
  return (
    <>
      <JsonLd data={organization} />

      <section className="relative overflow-hidden bg-paper">
        <div className="dots dots-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24">
          <div>
            <p className="eyebrow">IT services · Staffing · Operations</p>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              IT Staffing, Managed IT and Support Services in India
            </h1>
            <p className="mt-5 font-display text-2xl font-semibold leading-snug text-royal sm:text-3xl">
              Get into the zone where IT just works.
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70">
              CZone Software helps companies across India hire vetted technology talent, run IT
              operations around the clock, keep applications and infrastructure healthy, and get
              projects and back office work done right, from our offices in Bengaluru and Hyderabad.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#services"
                className="rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:bg-deepblue"
              >
                Explore our services
              </Link>
              <Link
                href="/contact"
                className="rounded-full border-2 border-ink/15 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-royal hover:text-royal"
              >
                Talk to us
              </Link>
            </div>
            <ProofStat className="mt-6" />
            </div>
          <div className="relative aspect-video w-full overflow-hidden rounded-3xl shadow-lift ring-1 ring-ink/5">
            <Image
              src="/czone-hero.jpg"
              alt="IT professionals collaborating on cloud and infrastructure dashboards in a modern office, with the CZone Software logo on the glass wall"
              fill
              priority
              sizes="(min-width: 768px) 540px, 100vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Six services, one accountable partner
        </h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/70">
          Engage us for one service or combine several. Either way, you get one team that is
          accountable for the outcome.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {serviceLinks.map((service, index) => (
            <article
              key={service.href}
              className="flex flex-col rounded-2xl border border-ink/10 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
            >
              <span
                role="img"
                aria-label={`${service.label} icon`}
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-tint font-display text-lg font-bold text-royal"
              >
                {index + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold">{service.h3}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{service.blurb}</p>
              <Link
                href={service.href}
                className="mt-5 text-sm font-semibold text-royal hover:underline"
              >
                {service.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Why CZone</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {why.map((item) => (
              <article key={item.h3} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-card">
                <h3 className="font-display text-lg font-bold text-royal">{item.h3}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{item.body}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <ProofStat />
          </div>
        </div>
      </section>

      <section id="solved" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">What we have solved</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/70">
          Work we have done for customers, told by sector. No client names, and no figures. Each
          story sits on the service page it belongs to.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["/it-staffing-services#use-cases", "Staffing & Sourcing", "Screened cloud, SAP and ServiceNow hires for an NBFC, a retail GCC, a pharma plant and an IT services firm."],
            ["/managed-it-operations#use-cases", "Managed IT Operations", "SIEM triage, plant networks, cloud-spend reviews and a ServiceNow queue for banks, manufacturers, retail and insurance."],
            ["/application-infrastructure-support#use-cases", "Application & Infrastructure Support", "Product sustenance, plant databases, lending-app releases and storefront support."],
            ["/project-management-as-a-service#use-cases", "Project Management as a Service", "Programme RAID, a new PMO, a stalled squad and a multi-vendor cutover."],
            ["/back-office-services#use-cases", "Back Office Services", "A retail close, pharma payroll workings, a GCC helpdesk and an NBFC document file."],
          ].map(([href, title, body]) => (
            <li key={href}>
              <Link href={href} className="block h-full rounded-2xl border border-ink/10 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift">
                <h3 className="font-display text-lg font-bold text-royal">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{body}</p>
                <span className="mt-4 inline-block text-sm font-semibold text-royal">Read the use cases →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="industries" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Industries we serve</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/70">
          We work with technology, operations and HR leaders across India&apos;s fastest-moving
          sectors, and we understand the pace, compliance expectations and hiring realities of each
          one.
        </p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <article key={industry.title} className="rounded-2xl bg-tint p-6">
              <h3 className="font-display text-lg font-bold">{industry.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{industry.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">How we work</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.h3} className="rounded-2xl bg-white p-6 shadow-card">
                <h3 className="font-display text-lg font-bold">{step.h3}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-royal py-16 text-white sm:py-20">
        <div className="dots-dense absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Tell us where it hurts.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
            Whether you need one engineer, a 24x7 operations team or a back office process taken off
            your plate, a short conversation is usually enough to see whether CZone is the right
            fit. No obligation, no jargon.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact"
              className="rounded-full bg-amber px-8 py-4 text-sm font-bold text-ink shadow-lift transition hover:brightness-105"
            >
              Talk to us
            </Link>
            <a href={`mailto:${contact.email}`} className="text-sm font-semibold underline">
              {contact.email}
            </a>
            <a href={contact.phoneHref} className="text-sm font-semibold underline">
              {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
