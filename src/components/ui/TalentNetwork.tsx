import Image from "next/image";

const skills = [
  { x: 190, y: 90, label: "AI", icon: "M7 5h10q2 0 2 2v10q0 2-2 2H7q-2 0-2-2V7q0-2 2-2ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3" },
  { x: 410, y: 90, label: "Cloud", icon: "M6 19a5 5 0 0 1-1-9.9A7 7 0 0 1 18.7 10 4.5 4.5 0 0 1 18 19Z" },
  { x: 510, y: 250, label: "Security", icon: "M12 2 3.5 5v6Q4 18 12 22q8-4 8.5-11V5ZM8 11.5l3 3 5-5" },
  { x: 410, y: 410, label: "Data", icon: "M4 6a8 3 0 1 0 16 0 8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0" },
  { x: 190, y: 410, label: "QA", icon: "M20 11v9H4V4h11M9 11l3 3L22 4" },
  { x: 90, y: 250, label: "Software", icon: "M7 7 2 12l5 5M17 7l5 5-5 5M14 3l-4 18" },
];

export function TalentNetwork() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[6/5] w-full max-w-[560px]">
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(ellipse,#a7ccff_0%,#d8e9ff_45%,transparent_72%)] blur-xl" />
      <svg viewBox="0 0 600 500" fill="none" className="absolute inset-0 size-full text-brand">
        {[108, 162, 211].map((r) => (
          <circle key={r} cx="300" cy="250" r={r} stroke="currentColor" strokeOpacity=".32" />
        ))}
        {skills.map(({ x, y, label }) => (
          <path key={label} d={`M300 250 L${x} ${y}`} stroke="white" strokeWidth="2" />
        ))}
        {skills.map(({ x, y, label, icon }) => (
          <g key={label} transform={`translate(${x} ${y})`}>
            <circle r="58" fill="white" fillOpacity=".45" />
            <circle r="52" fill="white" className="drop-shadow-[0_8px_12px_#17549d26]" />
            <path d={icon} transform="translate(-18 -31) scale(1.5)" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <text y="28" textAnchor="middle" className="fill-ink text-[18px] font-medium">{label}</text>
          </g>
        ))}
      </svg>
      <div className="absolute top-1/2 left-1/2 grid aspect-square w-[21%] -translate-1/2 place-items-center rounded-full bg-white shadow-[0_10px_40px_#1c74fa40] ring-8 ring-white/40">
        <Image src="/figma/logo.svg" alt="" width={64} height={50} className="w-[55%]" />
      </div>
    </div>
  );
}
