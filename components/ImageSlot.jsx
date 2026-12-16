import { Rich } from "./RichText";

export default function ImageSlot({ alt, note }) {
  return (
    <figure className="overflow-hidden rounded-3xl border-2 border-dashed border-amber bg-amber/20">
      {note ? (
        <div className="px-5 pt-5 text-center text-sm leading-relaxed">
          <Rich value={note} />
        </div>
      ) : null}
      {/* Placeholder artwork until a real photograph is supplied. The alt text is the copy doc's alt. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/image-slot.svg" alt={alt} className="h-36 w-full object-cover" />
      <figcaption aria-hidden="true" className="px-5 py-4 text-center text-xs leading-relaxed text-ink/70">
        {alt}
      </figcaption>
    </figure>
  );
}
