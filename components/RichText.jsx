import Link from "next/link";

const PLACEHOLDER = /(\[(?:Add|Confirm|List|Describe)[^\]]*\])/g;

function isPlaceholder(part) {
  return /^\[(?:Add|Confirm|List|Describe)[^\]]*\]$/.test(part);
}

export function Rich({ value }) {
  if (value == null || value === "") return null;

  if (Array.isArray(value)) {
    return value.map((part, index) => <Rich key={index} value={part} />);
  }

  if (typeof value === "object") {
    const className =
      "font-semibold text-royal underline decoration-royal/30 underline-offset-2 hover:decoration-royal";
    if (value.href.startsWith("http")) {
      return (
        <a
          href={value.href}
          className={className}
          target="_blank"
          rel="noopener noreferrer"
        >
          {value.label}
        </a>
      );
    }
    return (
      <Link href={value.href} className={className}>
        {value.label}
      </Link>
    );
  }

  const parts = String(value).split(PLACEHOLDER);
  return parts.map((part, index) =>
    isPlaceholder(part) ? (
      <mark
        key={index}
        className="rounded bg-amber px-1 py-0.5 font-semibold text-ink ring-1 ring-amber"
      >
        {part}
      </mark>
    ) : (
      <span key={index}>{part}</span>
    )
  );
}
