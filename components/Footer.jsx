import Link from "next/link";
import Image from "next/image";
import { contact, offices, serviceLinks } from "../lib/nav";
import { Rich } from "./RichText";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/czonesoftware" },
  { label: "Facebook", href: "https://www.facebook.com/czonesoftware" },
  { label: "X", href: "https://x.com/czonesoftware" },
  { label: "YouTube", href: "https://www.youtube.com/@czonesoftware" },
  { label: "Instagram", href: "https://www.instagram.com/czonesoftware" },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="dots-dense dots-fade h-3 w-full opacity-60" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-white p-1.5">
              <Image src="/czone-mark.png" alt="" width={47} height={36} className="h-8 w-auto" />
            </span>
            <span className="font-display text-lg font-bold">CZone Software</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            IT staffing, managed IT operations, application support, project management, back
            office and web services, from Bengaluru and Hyderabad, across India.
          </p>
        </div>

        <nav aria-label="Footer services">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/50">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {serviceLinks.map((service) => (
              <li key={service.href}>
                <Link href={service.href} className="text-white/80 transition hover:text-amber">
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer company">
          <p className="text-sm font-semibold uppercase tracking-wider text-white/50">Company</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/about" className="text-white/80 transition hover:text-amber">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-white/80 transition hover:text-amber">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/zoho" className="text-white/80 transition hover:text-amber">
                Zoho
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            Looking for Zoho services? CZone&apos;s Zoho practice is now with ZLogica.{" "}
            <a
              href="https://www.zlogica.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber hover:underline"
            >
              Visit ZLogica →
            </a>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            <Link href="/#solved" className="text-white/80 transition hover:text-amber">
              What we have solved
            </Link>
          </p>
        </nav>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white/50">Offices</p>
          <div className="mt-4 space-y-4">
            {offices.map((office) => (
              <div key={office.name}>
                <p className="text-sm font-semibold text-white">{office.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-white/70">{office.address}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white/50">Reach out</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`mailto:${contact.email}`} className="text-white/80 hover:text-amber">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className="text-white/80 hover:text-amber">
                {contact.phoneDisplay}
              </a>
            </li>
          </ul>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-white/50">Socials</p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/80 transition hover:text-amber"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs leading-relaxed text-white/50 sm:px-6">
        <p>© 2026 CZone Software India Pvt. Ltd. All rights reserved. Zoho is a trademark of Zoho Corporation.</p>
        <p className="mt-2">
          <Rich value="[Confirm the exact registered company name for schema]" />
        </p>
      </div>
    </footer>
  );
}
