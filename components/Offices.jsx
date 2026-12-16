import { offices } from "../lib/nav";

export default function Offices({ tone = "light" }) {
  const title = tone === "dark" ? "text-white" : "text-ink";
  const body = tone === "dark" ? "text-white/70" : "text-ink/70";

  return (
    <div className="space-y-5">
      {offices.map((office) => (
        <div key={office.name}>
          <p className={`font-display text-base font-bold ${title}`}>{office.name}</p>
          <p className={`mt-1 text-sm leading-relaxed ${body}`}>{office.address}</p>
        </div>
      ))}
    </div>
  );
}
