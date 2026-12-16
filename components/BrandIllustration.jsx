const ink = "#14265A";
const royal = "#1A56D6";
const deep = "#123FA8";
const tint = "#EDF3FE";
const paper = "#F7F9FE";
const amber = "#F7B32B";
const white = "#FFFFFF";

function Frame({ children }) {
  return (
    <>
      <rect width="640" height="400" fill={tint} />
      <circle cx="540" cy="48" r="90" fill={royal} opacity="0.08" />
      <circle cx="80" cy="340" r="70" fill={ink} opacity="0.05" />
      {children}
    </>
  );
}

function Person({ x, y, shirt = royal, skin = "#E8B892" }) {
  return (
    <g>
      <circle cx={x} cy={y} r="16" fill={skin} />
      <path d={`M${x - 22} ${y + 52}c6-24 38-24 44 0v22h-44z`} fill={shirt} />
    </g>
  );
}

function Desk({ x, y, w = 220 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height="14" rx="4" fill="#D7E3F8" />
      <rect x={x + 18} y={y + 14} width="8" height="36" fill="#C5D4EE" />
      <rect x={x + w - 26} y={y + 14} width="8" height="36" fill="#C5D4EE" />
    </g>
  );
}

function Monitor({ x, y, w = 92, h = 62 }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="6" fill={ink} />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 16} rx="3" fill="#1E3A8A" />
      <rect x={x + w / 2 - 8} y={y + h} width="16" height="8" fill={ink} />
    </g>
  );
}

function Card({ x, y, w, h, title }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={white} />
      <rect x={x} y={y} width="8" height={h} rx="4" fill={royal} />
      <text x={x + 20} y={y + 28} fill={ink} fontSize="15" fontFamily="sans-serif" fontWeight="700">
        {title}
      </text>
    </g>
  );
}

const scenes = {
  "staffing-hero": () => (
    <Frame>
      <Desk x={150} y={250} w={340} />
      <Person x={230} y={168} shirt={royal} skin="#F0C4A0" />
      <Person x={400} y={160} shirt={ink} skin="#C9844A" />
      <Monitor x={250} y={176} w={120} h={70} />
      <rect x={262} y={190} width="70" height="8" rx="2" fill={white} opacity="0.9" />
      <rect x={262} y={204} width="54" height="6" rx="2" fill={amber} />
      <rect x={262} y={216} width="62" height="6" rx="2" fill={white} opacity="0.55" />
      <rect x={390} y={210} width="36" height="48" rx="4" fill={white} />
      <rect x={396} y={218} width="24" height="4" rx="1" fill={royal} />
      <rect x={396} y={226} width="18" height="4" rx="1" fill="#C5D4EE" />
      <rect x={396} y={234} width="20" height="4" rx="1" fill="#C5D4EE" />
    </Frame>
  ),
  "staffing-models": () => (
    <Frame>
      {[
        ["Contract", 48],
        ["Then hire", 168],
        ["Permanent", 288],
        ["Dedicated", 408],
        ["Panel", 528],
      ].map(([label, x]) => (
        <g key={label}>
          <rect x={x} y={120} width="100" height="150" rx="16" fill={white} />
          <circle cx={x + 50} cy={168} r="22" fill={tint} />
          <circle cx={x + 50} cy={162} r="8" fill={royal} />
          <path d={`M${x + 34} 196c6-12 26-12 32 0`} fill={ink} />
          <text x={x + 50} y={242} textAnchor="middle" fill={ink} fontSize="12" fontFamily="sans-serif" fontWeight="700">
            {label}
          </text>
        </g>
      ))}
    </Frame>
  ),
  "staffing-process": () => (
    <Frame>
      {["Intake", "Source", "Screen", "Meet", "Join", "Support"].map((label, i) => {
        const x = 46 + i * 98;
        return (
          <g key={label}>
            {i < 5 ? <line x1={x + 36} y1={188} x2={x + 86} y2={188} stroke={royal} strokeWidth="3" /> : null}
            <circle cx={x + 20} cy={188} r="22" fill={white} stroke={royal} strokeWidth="3" />
            <text x={x + 20} y={240} textAnchor="middle" fill={ink} fontSize="13" fontFamily="sans-serif" fontWeight="700">
              {label}
            </text>
          </g>
        );
      })}
    </Frame>
  ),
  "staffing-map": () => (
    <Frame>
      <path
        d="M250 70c40 6 78 34 86 78 8 42 18 78-8 112-22 30-58 52-96 44-28-6-48-28-58-58-14-38-34-48-24-86 12-46 48-96 100-90z"
        fill={royal}
        opacity="0.18"
      />
      <path
        d="M250 70c40 6 78 34 86 78 8 42 18 78-8 112-22 30-58 52-96 44-28-6-48-28-58-58-14-38-34-48-24-86 12-46 48-96 100-90z"
        fill="none"
        stroke={ink}
        strokeWidth="3"
      />
      <circle cx="292" cy="196" r="7" fill={amber} />
      <circle cx="276" cy="246" r="7" fill={royal} />
      <text x="308" y="200" fill={ink} fontSize="14" fontFamily="sans-serif" fontWeight="700">
        Hyderabad
      </text>
      <text x="292" y="250" fill={ink} fontSize="14" fontFamily="sans-serif" fontWeight="700">
        Bengaluru
      </text>
    </Frame>
  ),
  "backoffice-hero": () => (
    <Frame>
      <Desk x={120} y={255} w={400} />
      <Person x={190} y={160} shirt={deep} skin="#F3D0B0" />
      <Person x={310} y={154} shirt={royal} skin="#D4925A" />
      <Person x={430} y={162} shirt={ink} skin="#8D5A3C" />
      <rect x={210} y={214} width="28" height="36" rx="3" fill={white} />
      <rect x={300} y={206} width="70" height="44" rx="4" fill={white} />
      <rect x={400} y={214} width="28" height="36" rx="3" fill={white} />
      <rect x={216} y={222} width="16" height="3" fill={royal} />
      <rect x={308} y={216} width="40" height="4" fill={royal} />
      <rect x={308} y={226} width="28" height="3" fill="#C5D4EE" />
    </Frame>
  ),
  "backoffice-areas": () => (
    <Frame>
      {[
        ["Finance", 40],
        ["Payroll", 160],
        ["Data", 280],
        ["Support", 400],
        ["Helpdesk", 520],
      ].map(([label, x]) => (
        <g key={label}>
          <rect x={x} y={130} width="100" height="130" rx="16" fill={white} />
          <rect x={x + 28} y={156} width="44" height="32" rx="6" fill={tint} />
          <text x={x + 50} y={230} textAnchor="middle" fill={ink} fontSize="13" fontFamily="sans-serif" fontWeight="700">
            {label}
          </text>
        </g>
      ))}
    </Frame>
  ),
  "backoffice-lock": () => (
    <Frame>
      <rect x={250} y={150} width="140" height="110" rx="16" fill={white} />
      <path d="M278 150v-28a42 42 0 0 1 84 0v28" fill="none" stroke={royal} strokeWidth="10" />
      <circle cx="320" cy="198" r="10" fill={ink} />
      <rect x="316" y="198" width="8" height="22" rx="3" fill={ink} />
    </Frame>
  ),
  "backoffice-pricing": () => (
    <Frame>
      <Card x={70} y={110} w={230} h={170} title="Per person" />
      <text x={92} y={176} fill="#3D4F7C" fontSize="14" fontFamily="sans-serif">
        A steady monthly team
      </text>
      <text x={92} y={202} fill="#3D4F7C" fontSize="14" fontFamily="sans-serif">
        for ongoing work
      </text>
      <Card x={340} y={110} w={230} h={170} title="Per transaction" />
      <text x={362} y={176} fill="#3D4F7C" fontSize="14" fontFamily="sans-serif">
        Cost follows volume
      </text>
      <text x={362} y={202} fill="#3D4F7C" fontSize="14" fontFamily="sans-serif">
        as the work moves
      </text>
    </Frame>
  ),
  "pmaas-hero": () => (
    <Frame>
      <rect x={150} y={90} width="340" height="200" rx="16" fill={white} />
      <rect x={170} y={114} width="90" height="150" rx="8" fill={tint} />
      <rect x={274} y={114} width="90" height="150" rx="8" fill={tint} />
      <rect x={378} y={114} width="90" height="150" rx="8" fill={tint} />
      {[0, 1, 2].map((col) =>
        [0, 1, 2].map((row) => (
          <rect
            key={`${col}-${row}`}
            x={182 + col * 104}
            y={132 + row * 36}
            width="66"
            height="22"
            rx="4"
            fill={col === 1 && row === 0 ? royal : white}
          />
        ))
      )}
      <Person x={120} y={200} shirt={ink} skin="#E7B98A" />
    </Frame>
  ),
  "pmaas-pmo": () => (
    <Frame>
      <Card x={48} y={90} w={170} h={210} title="Govern" />
      <Card x={235} y={90} w={170} h={210} title="RAID" />
      <Card x={422} y={90} w={170} h={210} title="Status" />
      <circle cx="116" cy="180" r="18" fill={royal} opacity="0.2" />
      <rect x={258} y={150} width="120" height="10" rx="3" fill={royal} />
      <rect x={258} y={172} width="90" height="10" rx="3" fill={amber} />
      <rect x={258} y={194} width="104" height="10" rx="3" fill="#C5D4EE" />
      <rect x={446} y={160} width="16" height="70" rx="3" fill={royal} />
      <rect x={472} y={140} width="16" height="90" rx="3" fill={deep} />
      <rect x={498} y={170} width="16" height="60" rx="3" fill={ink} />
    </Frame>
  ),
  "pmaas-board": () => (
    <Frame>
      <rect x={80} y={80} width="480" height="240" rx="16" fill={white} />
      {["Plan", "Doing", "Done"].map((label, i) => (
        <g key={label}>
          <text x={120 + i * 150} y={120} fill={ink} fontSize="16" fontFamily="sans-serif" fontWeight="700">
            {label}
          </text>
          <rect x={110 + i * 150} y={140} width="120" height="36" rx="8" fill={tint} />
          <rect x={110 + i * 150} y={188} width="120" height="36" rx="8" fill={i === 2 ? royal : tint} opacity={i === 2 ? 0.85 : 1} />
          <rect x={110 + i * 150} y={236} width="120" height="36" rx="8" fill={tint} />
        </g>
      ))}
    </Frame>
  ),
  "pmaas-models": () => (
    <Frame>
      {[
        ["Part-time", "A few days a week"],
        ["Full-time", "Embedded for the work"],
        ["Agreed up front", "Model settled first"],
      ].map(([title, line], i) => (
        <g key={title}>
          <rect x={40 + i * 200} y={110} width="180" height="170" rx="16" fill={white} />
          <text x={130 + i * 200} y={180} textAnchor="middle" fill={ink} fontSize="16" fontFamily="sans-serif" fontWeight="700">
            {title}
          </text>
          <text x={130 + i * 200} y={210} textAnchor="middle" fill="#3D4F7C" fontSize="13" fontFamily="sans-serif">
            {line}
          </text>
        </g>
      ))}
    </Frame>
  ),
  "managed-hero": () => (
    <Frame>
      <rect x={70} y={70} width="500" height="250" rx="16" fill={ink} />
      <rect x={90} y={92} width="200" height="100" rx="8" fill="#1E3A8A" />
      <path d="M110 170l30-28 24 16 40-48 28 22" fill="none" stroke={amber} strokeWidth="4" />
      <rect x={310} y={92} width="230" height="100" rx="8" fill="#1E3A8A" />
      <rect x={328} y={116} width="18" height="52" rx="3" fill={royal} />
      <rect x={356} y={100} width="18" height="68" rx="3" fill={white} opacity="0.8" />
      <rect x={384} y={128} width="18" height="40" rx="3" fill={amber} />
      <rect x={412} y={110} width="18" height="58" rx="3" fill="#93C5FD" />
      <rect x={90} y={210} width="450" height="80" rx="8" fill="#0F1C40" />
      <circle cx="130" cy="250" r="10" fill="#34D399" />
      <circle cx="180" cy="250" r="10" fill={amber} />
      <circle cx="230" cy="250" r="10" fill={royal} />
    </Frame>
  ),
  "managed-soc": () => (
    <Frame>
      {["Watch", "Triage", "Respond", "Report"].map((label, i) => (
        <g key={label}>
          {i < 3 ? <line x1={120 + i * 140} y1={190} x2={160 + i * 140} y2={190} stroke={royal} strokeWidth="3" /> : null}
          <circle cx={90 + i * 140} cy={190} r="36" fill={white} />
          <text x={90 + i * 140} y={250} textAnchor="middle" fill={ink} fontSize="15" fontFamily="sans-serif" fontWeight="700">
            {label}
          </text>
        </g>
      ))}
    </Frame>
  ),
  "managed-noc": () => (
    <Frame>
      <rect x={80} y={90} width="480" height="220" rx="16" fill={white} />
      <text x="104" y="128" fill={ink} fontSize="16" fontFamily="sans-serif" fontWeight="700">
        Network health
      </text>
      {[
        ["Sites", 160],
        ["Links", 210],
        ["Edge", 260],
      ].map(([label, y]) => (
        <g key={label}>
          <text x="104" y={y} fill="#3D4F7C" fontSize="14" fontFamily="sans-serif">
            {label}
          </text>
          <rect x="180" y={y - 14} width="280" height="12" rx="6" fill={tint} />
          <rect x="180" y={y - 14} width={label === "Edge" ? 200 : 250} height="12" rx="6" fill={royal} />
        </g>
      ))}
    </Frame>
  ),
  "managed-finops": () => (
    <Frame>
      <rect x={70} y={80} width="500" height="240" rx="16" fill={white} />
      <text x="94" y="118" fill={ink} fontSize="16" fontFamily="sans-serif" fontWeight="700">
        Cloud spend by team
      </text>
      {[80, 140, 110, 170, 90].map((h, i) => (
        <rect key={h} x={120 + i * 80} y={280 - h} width="40" height={h} rx="6" fill={i === 3 ? amber : royal} />
      ))}
      <text x="140" y="304" fill="#3D4F7C" fontSize="12" fontFamily="sans-serif">
        Teams
      </text>
    </Frame>
  ),
  "appsupport-hero": () => (
    <Frame>
      <Person x={150} y={170} shirt={royal} skin="#F0C4A0" />
      <Person x={250} y={164} shirt={deep} skin="#C9844A" />
      <Monitor x={300} y={150} w={200} h={120} />
      <rect x={318} y={170} width="120" height="10" rx="3" fill={white} opacity="0.85" />
      <rect x={318} y={188} width="80" height="8" rx="3" fill={amber} />
      <rect x={318} y={204} width="100" height="8" rx="3" fill="#93C5FD" />
      <path d="M318 230h70" stroke={white} strokeWidth="4" />
      <polygon points="388,224 404,230 388,236" fill={white} />
    </Frame>
  ),
  "appsupport-areas": () => (
    <Frame>
      {["Sustenance", "App support", "Infrastructure", "DevOps", "Databases"].map((label, i) => (
        <g key={label}>
          <rect x={36 + (i % 3) * 200} y={i < 3 ? 80 : 210} width="180" height="100" rx="16" fill={white} />
          <text
            x={126 + (i % 3) * 200}
            y={i < 3 ? 136 : 266}
            textAnchor="middle"
            fill={ink}
            fontSize="15"
            fontFamily="sans-serif"
            fontWeight="700"
          >
            {label}
          </text>
        </g>
      ))}
    </Frame>
  ),
  "appsupport-models": () => (
    <Frame>
      {[
        ["Dedicated", "One estate, one team"],
        ["Shared pool", "Capacity as needed"],
        ["Service levels", "Targets agreed first"],
      ].map(([title, line], i) => (
        <g key={title}>
          <rect x={40 + i * 200} y={110} width="180" height="170" rx="16" fill={white} />
          <text x={130 + i * 200} y={180} textAnchor="middle" fill={ink} fontSize="16" fontFamily="sans-serif" fontWeight="700">
            {title}
          </text>
          <text x={130 + i * 200} y={210} textAnchor="middle" fill="#3D4F7C" fontSize="13" fontFamily="sans-serif">
            {line}
          </text>
        </g>
      ))}
    </Frame>
  ),
  "appsupport-kt": () => (
    <Frame>
      {["Discover", "Shadow", "Reverse", "Steady"].map((label, i) => (
        <g key={label}>
          {i < 3 ? <line x1={130 + i * 140} y1={190} x2={170 + i * 140} y2={190} stroke={royal} strokeWidth="3" /> : null}
          <rect x={70 + i * 140} y={150} width="90" height="80" rx="14" fill={white} />
          <text x={115 + i * 140} y={196} textAnchor="middle" fill={ink} fontSize="13" fontFamily="sans-serif" fontWeight="700">
            {label}
          </text>
        </g>
      ))}
    </Frame>
  ),
};

export default function BrandIllustration({ scene, alt }) {
  const Scene = scenes[scene];
  return (
    <figure className="overflow-hidden rounded-3xl bg-white shadow-card ring-1 ring-ink/10">
      <svg viewBox="0 0 640 400" role="img" aria-label={alt} className="h-auto w-full">
        <title>{alt}</title>
        {Scene ? <Scene /> : null}
      </svg>
    </figure>
  );
}
