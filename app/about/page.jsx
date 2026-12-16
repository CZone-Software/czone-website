import Link from "next/link";
import ImageSlot from "../../components/ImageSlot";
import Offices from "../../components/Offices";
import { Rich } from "../../components/RichText";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({
  title: "About CZone Software | IT Services Partner in India",
  description:
    "CZone Software India Pvt. Ltd. is an IT services, staffing and operations partner with offices in Bengaluru and Hyderabad, serving clients across India.",
  path: "/about",
  ogTitle: "About CZone Software — IT Services, Staffing & Operations",
  ogDescription:
    "An India-based IT services, staffing and operations partner, with offices in Indiranagar, Bengaluru and Madhapur, Hyderabad.",
  keywords: [
    "CZone Software",
    "IT services company in Bengaluru",
    "IT services company in Hyderabad",
    "IT staffing and operations partner India",
  ],
});

const principles = [
  {
    h3: "The people who advise you are accountable for delivery",
    body: "There is no hand-off from a sales team to a delivery team you've never met. The people who scope the work are responsible for making it work.",
  },
  {
    h3: "We start with your problem, not our catalogue",
    body: "We listen first, recommend only what you need, and tell you plainly when something isn't a fit.",
  },
  {
    h3: "We measure success by outcomes",
    body: "Roles filled and retained, SLAs met, projects landed, processes running cleanly: that's how we judge ourselves.",
  },
  {
    h3: "Plain language, always",
    body: "No jargon in our proposals, our reports or our conversations.",
  },
];

const glance = [
  ["Head office", "Indiranagar, Bengaluru"],
  ["Hyderabad", "Madhapur"],
  ["Coverage", "Pan-India"],
  [
    "Services",
    "Staffing & Sourcing · Managed IT Operations · Application & Infrastructure Support · PMaaS · Back Office · Web & Digital",
  ],
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-paper">
        <div className="dots dots-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <h1 className="max-w-4xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            An India-based IT services, staffing and operations partner
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-ink/75">
            <p>
              CZone Software India Pvt. Ltd. helps companies across India get the technology talent,
              operations and support they need to run and grow, without the cost and delay of
              building every capability in-house.
            </p>
            <p>
              We bring six services under one roof: IT staffing and sourcing, managed IT operations,
              application and infrastructure support, project management as a service, back office
              services, and web and digital services. Clients engage us for one, or combine them and
              work with a single accountable partner.
            </p>
          </div>
          <p className="mt-6 text-sm">
            <Rich value="[Add OG image, 1200x630]" />
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">How we work</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {principles.map((item) => (
            <article key={item.h3} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-card">
              <h3 className="font-display text-lg font-bold text-royal">{item.h3}</h3>
              <p className="mt-3 leading-relaxed text-ink/70">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Where we are</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink/75">
              Our head office is in Indiranagar, Bengaluru, and our Hyderabad team is based in
              Madhapur. Between India&apos;s two deepest technology markets, we serve clients across
              the country.
            </p>
            <div className="mt-8">
              <Offices />
            </div>
          </div>
          <div className="grid gap-4">
            <ImageSlot
              alt="CZone Software office in Indiranagar, Bengaluru"
              note="[Add photos]"
            />
            <ImageSlot alt="CZone Software team in Madhapur, Hyderabad" note="[Add photos]" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">At a glance</h2>
        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          {glance.map(([label, value]) => (
            <div key={label} className="rounded-2xl bg-tint p-6">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">{label}</dt>
              <dd className="mt-2 font-display text-lg font-bold leading-snug">{value}</dd>
            </div>
          ))}
          <div className="rounded-2xl bg-tint p-6">
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">Founded</dt>
            <dd className="mt-2 font-display text-lg font-bold">
              <Rich value="[Add year founded]" />
            </dd>
          </div>
          <div className="rounded-2xl bg-tint p-6">
            <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-royal">Team</dt>
            <dd className="mt-2 font-display text-lg font-bold">
              <Rich value="[Add team size]" />
            </dd>
          </div>
        </dl>
        <p className="mt-6 text-sm">
          <Rich value="[Add foundingDate once confirmed]" />
        </p>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">Leadership</h2>
          <p className="mt-5 text-lg leading-relaxed">
            <Rich value="[Add leadership names, photos and short bios, only if Srini wants them public]" />
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-royal py-16 text-white sm:py-20">
        <div className="dots-dense absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{"Let's talk"}</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/90">
            Tell us what you&apos;re trying to get done. We&apos;ll tell you honestly whether and how
            we can help. No obligation, no jargon.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-amber px-8 py-4 text-sm font-bold text-ink shadow-lift transition hover:brightness-105"
          >
            Talk to us
          </Link>
        </div>
      </section>
    </>
  );
}
