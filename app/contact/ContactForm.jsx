"use client";

import { useState } from "react";
import Script from "next/script";
import Offices from "../../components/Offices";
import { Rich } from "../../components/RichText";
import { contact } from "../../lib/nav";

/*
  CRM web-to-lead integration.
  Submissions still post to the existing CRM endpoint. Hidden field values come
  from the generated web form — if the form is regenerated, update these values.
*/
const CRM_ENDPOINT = "https://crm.zoho.in/crm/WebToLeadForm";
const CRM_HIDDEN = {
  xnQsjsdp:
    "05583a8bd780714a2e763613485ddca65f94219d4e602e255e2bc9b0c6315d67",
  xmIwtLD:
    "76a20123714a69c965529efdb23f54a76071446d94fbe07a4cef0782b57a1837ae4e810f53196e7efc502fd6c27a72ff",
  actionType: "TGVhZHM=",
  returnURL: "null",
};

const ZLOGICA_OPTION = "Zoho (now with ZLogica)";

const services = [
  "Staffing & Sourcing",
  "Managed IT Operations",
  "Application & Infrastructure Support",
  "Project Management as a Service",
  "Back Office Services",
  "Web & Digital",
  "Something else",
  ZLOGICA_OPTION,
];

const inputCls =
  "mt-2 w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 font-normal outline-none transition focus:border-royal";

export default function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [splash, setSplash] = useState("");
  const [interest, setInterest] = useState("-None-");
  const zlogicaSelected = interest === ZLOGICA_OPTION;

  const submit = async (e) => {
    e.preventDefault();
    if (zlogicaSelected) return;

    const formEl = e.currentTarget;
    setStatus("sending");
    try {
      const fd = new FormData(formEl);
      Object.entries(CRM_HIDDEN).forEach(([k, v]) => fd.append(k, v));
      fd.append("zc_gad", "");
      fd.append("Lead Source", "Website");
      fd.append("aG9uZXlwb3Q", "");

      const res = await fetch(CRM_ENDPOINT, {
        method: "POST",
        body: fd,
        cache: "no-cache",
      });
      const contentType = res.headers.get("Content-Type") || "";
      const data = contentType.includes("application/json")
        ? await res.json()
        : await res.text();

      if (typeof data === "object" && data.actionsubmit === "error_msg") {
        setStatus("error");
        setSplash(data.message || "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setSplash(
        (typeof data === "object" && data.actionvalue) ||
          "Thank you! Your message has been sent — we'll be in touch shortly."
      );
      formEl.reset();
      setInterest("-None-");
    } catch {
      setStatus("error");
      setSplash(
        `We couldn't send your message. Please email us directly at ${contact.email}.`
      );
    }
  };

  return (
    <>
      <Script
        id="wf_anal"
        strategy="afterInteractive"
        src="https://crm.zohopublic.in/crm/WebFormAnalyticsServeServlet?rid=ce36e9c30f79e4e91f01ba059e2a16fce55d239819a6088f1aecabfad4d90d093ac6cd10cb80093802a6116171cb4288gida6bde677cf4b40c85ba0814de3c22eb517d9a2127d564d675a6bfa2c3e42869dgid723a9020c9d789a7a2fe134bec1f9c15768b3234dee125a09ee74cfe0cdd6173gidf12c42b8389e608ba8477f4dde2cfcf20557bbebbd666329d5132d95127e5388&tw=c2d8bf41bf259e1a5a37f0acbff705e6587e5bf585f4fb1d9d3a1a831e29aaf9"
      />

      <section className="relative overflow-hidden bg-paper">
        <div className="dots dots-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Tell us where it hurts
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-ink/70">
            A short conversation is usually enough to see whether CZone is the right fit. No
            obligation, no jargon.
          </p>
          <p className="mt-4 text-sm">
            <Rich value="[Add OG image, 1200x630]" />
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          {status === "success" ? (
            <div
              role="status"
              className="rounded-3xl border border-ink/10 bg-white p-10 text-center shadow-card"
            >
              <span
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-royal text-2xl text-white"
                aria-hidden="true"
              >
                ✓
              </span>
              <h2 className="mt-5 font-display text-2xl font-bold">Message sent</h2>
              <p className="mx-auto mt-3 max-w-md text-ink/70">{splash}</p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-full border-2 border-royal px-6 py-2.5 text-sm font-semibold text-royal transition hover:bg-royal hover:text-white"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={submit}
              className="rounded-3xl border border-ink/10 bg-white p-6 shadow-card sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  First name <span className="text-red-600">*</span>
                  <input
                    required
                    name="First Name"
                    maxLength={40}
                    className={inputCls}
                    placeholder="First name"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  Last name <span className="text-red-600">*</span>
                  <input
                    required
                    name="Last Name"
                    maxLength={80}
                    className={inputCls}
                    placeholder="Last name"
                  />
                </label>
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  Email <span className="text-red-600">*</span>
                  <input
                    required
                    type="email"
                    name="Email"
                    maxLength={100}
                    className={inputCls}
                    placeholder="you@company.com"
                  />
                </label>
                <label className="block text-sm font-semibold">
                  Phone <span className="text-red-600">*</span>
                  <input
                    required
                    type="tel"
                    name="Phone"
                    maxLength={30}
                    className={inputCls}
                    placeholder="+91 ..."
                  />
                </label>
              </div>
              <label className="mt-5 block text-sm font-semibold">
                Company <span className="text-red-600">*</span>
                <input
                  required
                  name="Company"
                  maxLength={200}
                  className={inputCls}
                  placeholder="Company name"
                />
              </label>
              <label className="mt-5 block text-sm font-semibold">
                Which service are you interested in?
                <select
                  name="LEADCF2"
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-ink/15 bg-paper px-4 py-3 font-normal outline-none transition focus:border-royal"
                >
                  <option value="-None-">Select a service</option>
                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>

              {zlogicaSelected ? (
                <div className="mt-5 rounded-2xl bg-amber px-4 py-4 text-sm leading-relaxed text-ink">
                  <p>
                    <strong>Zoho services are now delivered by ZLogica</strong>
                    {" — CZone's Zoho practice has moved to ZLogica."}
                  </p>
                  <a
                    href="https://www.zlogica.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white"
                  >
                    Visit ZLogica →
                  </a>
                </div>
              ) : (
                <label className="mt-5 block text-sm font-semibold">
                  How can we help?
                  <textarea
                    name="Description"
                    rows={5}
                    className={inputCls}
                    placeholder="Tell us about your business and what you're trying to fix or build…"
                  />
                </label>
              )}

              {status === "error" && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                >
                  {splash}
                </p>
              )}

              {zlogicaSelected ? null : (
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="mt-6 w-full rounded-full bg-royal px-8 py-4 text-sm font-semibold text-white shadow-lift transition hover:bg-deepblue disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
              )}
            </form>
          )}
        </div>

        <aside>
          <div className="rounded-3xl bg-tint p-7">
            <h2 className="font-display text-lg font-bold">Prefer email or a call?</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/80">
              <a href={`mailto:${contact.email}`} className="font-semibold text-royal hover:underline">
                {contact.email}
              </a>
              {" · "}
              <a href={contact.phoneHref} className="font-semibold text-royal hover:underline">
                {contact.phoneDisplay}
              </a>
            </p>
            <div className="mt-6">
              <Offices />
            </div>
          </div>
        </aside>
      </section>
    </>
  );
}
