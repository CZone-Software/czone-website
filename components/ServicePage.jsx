import Link from "next/link";
import JsonLd from "./JsonLd";
import BrandIllustration from "./BrandIllustration";
import { Rich } from "./RichText";
import { contact } from "../lib/nav";

function Section({ section, index }) {
  if (section.kind === "cta") {
    return (
      <section className="relative overflow-hidden bg-royal py-16 text-white sm:py-20">
        <div className="dots-dense absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            {section.h2}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
            <Rich value={section.body} />
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <Link
              href={section.href}
              className="rounded-full bg-amber px-8 py-4 text-sm font-bold text-ink shadow-lift transition hover:brightness-105"
            >
              {section.button}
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
    );
  }

  const band = index % 2 === 0 ? "bg-white" : "bg-paper";

  return (
    <section id={section.id} className={`${band} scroll-mt-24 py-14 sm:py-16`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
          {section.h2}
        </h2>
        {section.intro ? (
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/75">
            <Rich value={section.intro} />
          </p>
        ) : null}
        {section.paragraphs ? (
          <div className="mt-4 max-w-3xl space-y-4 text-base leading-relaxed text-ink/75">
            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={`${section.h2}-p-${paragraphIndex}`}>
                <Rich value={paragraph} />
              </p>
            ))}
          </div>
        ) : null}

        {section.layout === "cards" && section.items ? (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {section.items.map((item) => (
              <article
                key={item.h3}
                className="rounded-2xl border border-ink/10 bg-white p-6 shadow-card"
              >
                <h3 className="font-display text-lg font-bold text-royal">{item.h3}</h3>
                {item.body ? (
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    <Rich value={item.body} />
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        ) : null}

        {section.layout === "steps" && section.items ? (
          <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {section.items.map((item) => (
              <li key={item.h3} className="rounded-2xl bg-tint p-6">
                <h3 className="font-display text-lg font-bold">{item.h3}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  <Rich value={item.body} />
                </p>
              </li>
            ))}
          </ol>
        ) : null}

        {section.layout === "stories" && section.items ? (
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {section.items.map((item) => (
              <article key={item.h3} className="rounded-2xl border border-ink/10 bg-white p-6 shadow-card">
                <h3 className="font-display text-lg font-bold">{item.h3}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  <span className="font-semibold text-ink">Challenge. </span>
                  {item.challenge}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  <span className="font-semibold text-ink">What we did. </span>
                  {item.did}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">
                  <span className="font-semibold text-ink">Outcome. </span>
                  {item.outcome}
                </p>
              </article>
            ))}
          </div>
        ) : null}

        {section.layout === "faq" && section.items ? (
          <div className="mt-8 space-y-4">
            {section.items.map((item) => (
              <div key={item.h3} className="rounded-2xl border border-ink/10 bg-white p-6">
                <h3 className="font-display text-lg font-bold">{item.h3}</h3>
                <p className="mt-2 leading-relaxed text-ink/75">
                  <Rich value={item.body} />
                </p>
              </div>
            ))}
          </div>
        ) : null}

        {section.bullets ? (
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {section.bullets.map((bullet, bulletIndex) => (
              <li
                key={`${section.h2}-b-${bulletIndex}`}
                className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-ink/10"
              >
                <span className="mt-2 h-2.5 w-2.5 flex-none rounded-full bg-amber" aria-hidden="true" />
                <span className="leading-relaxed text-ink/80">
                  <Rich value={bullet} />
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        {section.layout === "related" && section.items ? (
          <ul className="mt-8 space-y-4">
            {section.items.map((item) => (
              <li key={item.href} className="leading-relaxed text-ink/80">
                <Rich value={[{ href: item.href, label: item.label }, item.note ? `: ${item.note}` : ""]} />
              </li>
            ))}
          </ul>
        ) : null}

        {section.outro ? (
          <p className="mt-6 max-w-3xl leading-relaxed text-ink/75">
            <Rich value={section.outro} />
          </p>
        ) : null}
      </div>
    </section>
  );
}

export default function ServicePage({ page, schema }) {
  const { hero, images, sections } = page;

  return (
    <>
      <JsonLd data={schema} />
      <section className="relative overflow-hidden bg-paper">
        <div className="dots dots-fade absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {hero.h1}
            </h1>
            <p className="mt-5 font-display text-xl font-semibold leading-snug text-royal sm:text-2xl">
              {hero.line}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
              <Rich value={hero.sub} />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {hero.ctas.map((cta, index) => (
                <Link
                  key={cta.label}
                  href={cta.href}
                  className={
                    index === 0
                      ? "rounded-full bg-royal px-7 py-3.5 text-sm font-semibold text-white shadow-lift transition hover:bg-deepblue"
                      : "rounded-full border-2 border-ink/15 bg-white px-7 py-3.5 text-sm font-semibold text-ink transition hover:border-royal hover:text-royal"
                  }
                >
                  {cta.label}
                </Link>
              ))}
            </div>
            {hero.proof ? (
              <p className="mt-6 text-sm font-medium leading-relaxed text-ink/80">
                <Rich value={hero.proof} />
              </p>
            ) : null}
          </div>
          <BrandIllustration scene={images[0].scene} alt={images[0].alt} />
        </div>
      </section>

      {images.length > 1 ? (
        <section aria-label="Service illustrations" className="bg-paper">
          <div className="mx-auto grid max-w-6xl gap-4 px-4 pb-12 sm:grid-cols-3 sm:px-6">
            {images.slice(1).map((image) => (
              <BrandIllustration key={image.scene} scene={image.scene} alt={image.alt} />
            ))}
          </div>
        </section>
      ) : null}

      {sections.map((section, index) => (
        <Section key={section.h2} section={section} index={index} />
      ))}
    </>
  );
}
