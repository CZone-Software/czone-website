import Link from "next/link";
import { Rich } from "../../components/RichText";
import { serviceLinks } from "../../lib/nav";
import { pageMeta } from "../../lib/seo";

export const metadata = pageMeta({
  title: "Zoho Services Now Delivered by ZLogica | CZone Software",
  description:
    "Looking for Zoho services? CZone's Zoho practice is now with ZLogica. Visit ZLogica, or explore CZone's IT staffing, operations and support services.",
  path: "/zoho",
  ogTitle: "Zoho Services Now Delivered by ZLogica | CZone Software",
  ogDescription:
    "Looking for Zoho services? CZone's Zoho practice is now with ZLogica. Visit ZLogica, or explore CZone's IT staffing, operations and support services.",
});

export default function ZohoPage() {
  return (
    <>
      <section className="bg-amber text-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:px-6 md:flex-row md:items-center md:justify-between">
          <p className="text-sm leading-relaxed sm:text-base">
            <strong>Zoho services are now delivered by ZLogica</strong>
            {" — CZone's Zoho practice has moved to ZLogica."}
          </p>
          <a
            href="https://www.zlogica.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/90"
          >
            Visit ZLogica →
          </a>
        </div>
      </section>
      <div className="space-y-2 bg-amber/40 px-4 py-3 text-center text-sm sm:px-6">
        <p>
          <Rich value="[Confirm whether CZone can use the same descriptor; if yes, swap it in for the tail above]" />
        </p>
        <p>
          <Rich value="[Confirm: if Srini wants a true 1:1 mirror with Zoho content kept under the banner, say so; that would bring back claims he has asked to remove]" />
        </p>
      </div>

      <section className="relative overflow-hidden bg-paper">
        <div className="dots dots-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-20">
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Looking for Zoho services?
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-ink/75">
            CZone Software&apos;s Zoho practice is now with ZLogica. For anything Zoho-related, please
            visit ZLogica.
          </p>
          <p className="mt-4 text-base leading-relaxed">
            <Rich value="[Add how existing CZone Zoho clients should get support during the transition, if anything needs saying publicly]" />
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="https://www.zlogica.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:bg-deepblue"
            >
              Visit ZLogica
            </a>
            <Link
              href="/#services"
              className="rounded-full border-2 border-ink/15 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-royal hover:text-royal"
            >
              Explore CZone&apos;s services
            </Link>
          </div>
          <p className="mt-6 text-sm">
            <Rich value="[Add OG image, 1200x630]" />
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">What CZone does today</h2>
        <p className="mt-4 text-lg leading-relaxed text-ink/75">
          CZone continues to serve businesses across India with IT staffing and sourcing, managed IT
          operations, application and infrastructure support, project management as a service, back
          office services, and web and digital services.
        </p>
        <ul className="mt-8 space-y-3">
          {serviceLinks.map((service) => (
            <li key={service.href}>
              <Link href={service.href} className="font-semibold text-royal hover:underline">
                {service.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
