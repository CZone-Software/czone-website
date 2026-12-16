"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { serviceLinks } from "../lib/nav";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef(null);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" aria-label="CZone Software home">
          <Image
            src="/czone-mark.png"
            alt=""
            width={52}
            height={40}
            priority
            className="h-9 w-auto"
          />
          <span className="font-display text-lg font-bold leading-none tracking-tight">
            CZone <span className="text-royal">Software</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
          <div
            className="relative"
            ref={servicesRef}
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className="inline-flex items-center gap-1 text-sm font-medium text-ink/80 transition hover:text-royal"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              aria-controls="services-menu"
              onClick={() => setServicesOpen((value) => !value)}
            >
              Services
              <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
            {servicesOpen ? (
              <div className="absolute left-0 top-full z-50 pt-2">
                <ul
                  id="services-menu"
                  className="w-80 rounded-2xl border border-ink/10 bg-white p-2 shadow-lift"
                >
                  {serviceLinks.map((service) => (
                    <li key={service.href}>
                      <Link
                        href={service.href}
                        className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink/80 transition hover:bg-tint hover:text-royal"
                      >
                        {service.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>

          <Link href="/#industries" className="text-sm font-medium text-ink/80 transition hover:text-royal">
            Industries
          </Link>
          <Link href="/about" className="text-sm font-medium text-ink/80 transition hover:text-royal">
            About
          </Link>
          <Link href="/contact" className="text-sm font-medium text-ink/80 transition hover:text-royal">
            Contact
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-royal px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-deepblue"
          >
            Talk to us
          </Link>
        </nav>

        <button
          className="lg:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open ? (
        <nav className="border-t border-ink/10 bg-white px-4 pb-4 pt-2 lg:hidden" aria-label="Mobile">
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-lg px-2 py-3 text-left text-sm font-medium text-ink/80 hover:bg-tint"
            aria-expanded={servicesOpen}
            onClick={() => setServicesOpen((value) => !value)}
          >
            Services
            <span aria-hidden="true">{servicesOpen ? "−" : "+"}</span>
          </button>
          {servicesOpen ? (
            <ul className="pb-1 pl-3">
              {serviceLinks.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-2 py-2.5 text-sm font-medium text-ink/80 hover:bg-tint"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          {[
            ["/ #industries", "Industries", "/#industries"],
            ["/about", "About", "/about"],
            ["/contact", "Contact", "/contact"],
          ].map(([key, label, href]) => (
            <Link
              key={key}
              href={href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-2 py-3 text-sm font-medium text-ink/80 hover:bg-tint"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-royal px-5 py-3 text-center text-sm font-semibold text-white"
          >
            Talk to us
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
