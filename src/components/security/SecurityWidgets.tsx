"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/Reveal";
import { LiveBadge, WidgetHeader } from "@/components/sections/HeroWidgets";
import { Radar, SecurityIconGlyph } from "@/components/ui/SecurityArt";

/** Illustrative UI snippets for the Cybersecurity page. All figures are sample data, not client data. */

const SOURCES = [
  { label: "SIEM", value: 46, color: "#1c74fa" },
  { label: "EDR", value: 32, color: "#8f8cff" },
  { label: "Cloud", value: 22, color: "#66cfff" },
];

export const AlertTriage = () => (
  <>
    <WidgetHeader logo="/security/shield.svg" title="Alert triage" badge={<LiveBadge />} />
    <div className="mb-2.5 flex items-baseline justify-between">
      <span className="font-mono text-[24px] leading-none font-medium text-ink">1,284</span>
      <span className="text-[10.5px] text-muted">alerts triaged today</span>
    </div>
    <span className="mb-2.5 flex h-2 overflow-hidden rounded-full bg-black/[0.06]">
      {SOURCES.map((source, i) => (
        <motion.span
          key={source.label}
          className="block h-full"
          style={{ backgroundColor: source.color }}
          initial={{ width: 0 }}
          animate={{ width: `${source.value}%` }}
          transition={{ delay: 1.4 + i * 0.2, duration: 0.9, ease: EASE_OUT_EXPO }}
        />
      ))}
    </span>
    <div className="mb-2.5 flex justify-between text-[10px] text-muted">
      {SOURCES.map((source) => (
        <span key={source.label} className="flex items-center gap-1">
          <span className="size-1.5 rounded-full" style={{ backgroundColor: source.color }} />
          {source.label}
        </span>
      ))}
    </div>
    <span className="flex items-center justify-between rounded-lg bg-bad/[0.07] px-2 py-1.5 text-[11px]">
      <span className="text-ink">Escalated to analysts</span>
      <span className="font-mono font-medium text-bad">12</span>
    </span>
  </>
);

const IR_STEPS = [
  { label: "Detected", state: "done" },
  { label: "Contained", state: "done" },
  { label: "Forensics", state: "active" },
  { label: "Root-cause report", state: "todo" },
] as const;

export const IncidentTimeline = () => (
  <>
    <WidgetHeader logo="/security/alert.svg" title="Incident IR-0427" badge={<span className="rounded-full bg-warn/10 px-1.5 py-0.5 text-[10px] font-medium text-warn">High</span>} />
    <ol className="relative flex flex-col gap-2 pl-1">
      <span className="absolute top-1.5 bottom-1.5 left-[7.5px] w-px bg-black/10" />
      {IR_STEPS.map((step, i) => (
        <motion.li
          key={step.label}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.6 + i * 0.22, duration: 0.6, ease: EASE_OUT_EXPO }}
          className="relative flex items-center justify-between text-[11px]"
        >
          <span className="flex items-center gap-2 text-ink">
            <span
              className={`relative flex size-3.5 items-center justify-center rounded-full text-[8px] text-white ${
                step.state === "done" ? "bg-good" : step.state === "active" ? "bg-brand" : "border border-black/20 bg-white"
              }`}
            >
              {step.state === "done" ? "✓" : ""}
              {step.state === "active" && <span className="absolute inset-0 animate-ping-soft rounded-full bg-brand" />}
            </span>
            {step.label}
          </span>
          <span className={step.state === "done" ? "text-good" : step.state === "active" ? "text-brand" : "text-muted"}>
            {step.state === "done" ? "Done" : step.state === "active" ? "In progress" : "Next"}
          </span>
        </motion.li>
      ))}
    </ol>
  </>
);

const FINDINGS = [
  { label: "Critical", count: 1, tone: "bg-bad" },
  { label: "High", count: 3, tone: "bg-warn" },
  { label: "Medium", count: 7, tone: "bg-brand" },
  { label: "Low", count: 12, tone: "bg-good" },
];

export const PentestFindings = () => (
  <>
    <WidgetHeader logo="/security/search.svg" title="Pentest findings" badge={<span className="text-[10px] whitespace-nowrap text-muted">web and API</span>} />
    <div className="flex flex-col gap-2">
      {FINDINGS.map((finding, i) => (
        <div key={finding.label} className="grid grid-cols-[52px_1fr_18px] items-center gap-2 text-[10.5px]">
          <span className="text-black/65">{finding.label}</span>
          <span className="h-1.5 overflow-hidden rounded-full bg-black/[0.06]">
            <motion.span
              className={`block h-full rounded-full ${finding.tone}`}
              initial={{ width: 0 }}
              animate={{ width: `${(finding.count / 12) * 100}%` }}
              transition={{ delay: 1.5 + i * 0.12, duration: 0.9, ease: EASE_OUT_EXPO }}
            />
          </span>
          <span className="text-right font-mono font-medium text-ink">{finding.count}</span>
        </div>
      ))}
    </div>
  </>
);

export const RuleMatch = () => (
  <>
    <WidgetHeader logo="/security/bug.svg" title="Threat research" badge={<span className="rounded-full bg-brand/10 px-1.5 py-0.5 text-[10px] font-medium text-brand">YARA</span>} />
    <div className="mb-2.5 rounded-lg bg-[#f6f7f9] p-2 font-mono text-[9.5px] leading-[1.6] text-black/55">
      <p>
        rule <span className="text-brand">loader_beacon</span> {"{"}
      </p>
      <p className="pl-3">
        $a = <span className="text-[#8f8cff]">&quot;cfg_url&quot;</span>
      </p>
      <motion.p
        className="-mx-1 rounded px-1 pl-4"
        initial={{ backgroundColor: "rgb(28 116 250 / 0)" }}
        animate={{ backgroundColor: "rgb(28 116 250 / 0.12)" }}
        transition={{ delay: 1.9, duration: 0.5 }}
      >
        condition: <span className="text-ink">$a</span>
      </motion.p>
      <p>{"}"}</p>
    </div>
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.2, duration: 0.6, ease: EASE_OUT_EXPO }}
      className="flex items-center justify-between text-[11px]"
    >
      <span className="text-ink">sample_07.bin</span>
      <span className="rounded-full bg-bad/10 px-1.5 py-0.5 text-[9.5px] font-medium text-bad">Match</span>
    </motion.span>
  </>
);

/** Small decorative illustrations for the four service cards. */

export const SocIllustration = () => (
  <div aria-hidden className="flex w-full items-center justify-center">
    <Radar className="size-[88px]" />
  </div>
);

const NODES = [
  [20, 18],
  [70, 12],
  [112, 26],
  [34, 50],
  [96, 52],
];

export const ContainIllustration = () => (
  <svg aria-hidden viewBox="0 0 132 64" className="h-16 w-full">
    {[
      [0, 1],
      [1, 2],
      [0, 3],
      [2, 4],
      [3, 4],
    ].map(([a, b]) => (
      <line key={`${a}-${b}`} x1={NODES[a][0]} y1={NODES[a][1]} x2={NODES[b][0]} y2={NODES[b][1]} stroke="#1c74fa" strokeOpacity="0.25" strokeWidth="1.5" />
    ))}
    {/* The compromised host is cut off from its neighbours. */}
    {[1, 4].map((target) => (
      <motion.line
        key={target}
        x1={66}
        y1={36}
        x2={NODES[target][0]}
        y2={NODES[target][1]}
        stroke="#e5484d"
        strokeWidth="1.5"
        strokeDasharray="3 3"
        initial={{ opacity: 1 }}
        whileInView={{ opacity: 0.15 }}
        viewport={{ once: true }}
        transition={{ delay: 0.8, duration: 0.6 }}
      />
    ))}
    {NODES.map(([x, y]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="white" stroke="#1c74fa" strokeWidth="1.5" />
    ))}
    <motion.circle
      cx="66"
      cy="36"
      r="12"
      fill="none"
      stroke="#e5484d"
      strokeWidth="1.5"
      initial={{ scale: 0.4, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.9, type: "spring", stiffness: 260, damping: 14 }}
    />
    <circle cx="66" cy="36" r="5" fill="#e5484d" />
  </svg>
);

export const ScanIllustration = () => (
  <div aria-hidden className="relative w-full overflow-hidden rounded-lg border border-line bg-white p-3">
    <div className="space-y-1.5">
      {[84, 60, 92, 44, 72].map((width, i) => (
        <span key={i} className={`block h-1.5 rounded-full ${i === 2 ? "bg-bad/50" : i === 4 ? "bg-warn/50" : "bg-black/[0.07]"}`} style={{ width: `${width}%` }} />
      ))}
    </div>
    <motion.span
      className="absolute inset-x-0 h-6 bg-gradient-to-b from-transparent via-brand/15 to-transparent"
      animate={{ top: ["-20%", "100%"] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
    />
    <span className="absolute top-2 right-2 rounded-full bg-bad/10 px-1.5 py-0.5 text-[9px] font-medium text-bad">2 findings</span>
  </div>
);

export const HexIllustration = () => (
  <div aria-hidden className="w-full rounded-lg border border-line bg-white p-2.5 font-mono text-[9px] leading-[1.7] text-black/40">
    {["4d 5a 90 00 03", "63 66 67 5f 75", "72 6c 00 ff 25", "e8 1c 00 00 c3"].map((row, i) => (
      <motion.p
        key={row}
        className={`-mx-1 rounded px-1 ${i === 1 ? "text-ink" : ""}`}
        initial={i === 1 ? { backgroundColor: "rgb(28 116 250 / 0)" } : undefined}
        whileInView={i === 1 ? { backgroundColor: "rgb(28 116 250 / 0.14)" } : undefined}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        {row}
      </motion.p>
    ))}
  </div>
);

const FLOW = [
  { label: "Monitor", icon: "shield" },
  { label: "Triage", icon: "search" },
  { label: "Hunt", icon: "key" },
  { label: "Contain", icon: "alert" },
  { label: "Investigate", icon: "search" },
  { label: "Report", icon: "shield" },
] as const;

/** Detection-to-report track with a pulse running along it, like Cortexa's engine flow. */
export const ResponseFlow = () => (
  <div aria-hidden className="relative w-full overflow-hidden rounded-xl border-2 border-line bg-white px-3 py-6 sm:px-8 sm:py-8">
    <div className="pointer-events-none absolute inset-0 opacity-60" style={{ backgroundImage: "radial-gradient(circle at 50% 120%, rgb(28 116 250 / 0.10), transparent 60%)" }} />
    <div className="relative">
      <span className="absolute top-[22px] right-[8%] left-[8%] border-t-2 border-dashed border-brand/25 sm:top-[26px]" />
      <motion.span
        className="absolute top-[18px] size-2.5 rounded-full bg-brand shadow-[0_0_14px_#1c74fa] sm:top-[22px]"
        animate={{ left: ["8%", "92%"], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <ol className="relative grid grid-cols-6 gap-1">
        {FLOW.map((step, i) => (
          <motion.li
            key={step.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center gap-2 text-center"
          >
            <span className="flex size-11 items-center justify-center rounded-xl border border-line bg-white shadow-[0_8px_20px_-10px_rgb(28_116_250/0.5)] sm:size-[52px]">
              <SecurityIconGlyph icon={step.icon} className="size-5 sm:size-6" />
            </span>
            <span className="text-[10px] font-medium text-ink sm:text-[13px]">{step.label}</span>
          </motion.li>
        ))}
      </ol>
    </div>
  </div>
);

/** Security team at the centre, with the systems it watches orbiting it. */
export const CoverageOrbit = () => (
  <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[380px]">
    {[100, 76, 52].map((size, i) => (
      <motion.span
        key={size}
        className="absolute rounded-full border border-dashed border-brand/25"
        style={{ inset: `${(100 - size) / 2}%` }}
        animate={{ rotate: i % 2 ? -360 : 360 }}
        transition={{ duration: 40 + i * 12, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute -top-1.5 left-1/2 size-3 -translate-x-1/2 rounded-full bg-brand/70 shadow-[0_0_10px_#1c74fa]" />
      </motion.span>
    ))}
    <motion.span
      className="absolute inset-[12%] rounded-full"
      style={{ background: "conic-gradient(from 0deg, rgb(28 116 250 / 0.16), transparent 22%)" }}
      animate={{ rotate: 360 }}
      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
    />
    <div className="absolute inset-[34%] flex flex-col items-center justify-center gap-1 rounded-full bg-gradient-to-br from-brand-deep to-brand text-white shadow-[0_20px_60px_-10px_rgb(28_116_250/0.6)]">
      <svg viewBox="0 0 24 24" className="size-7 sm:size-8" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6L12 3Z" />
        <path d="m9 12 2.2 2.2L15.5 10" />
      </svg>
      <span className="text-[12px] font-medium sm:text-[14px]">Wise Work SOC</span>
    </div>
    {[
      { label: "SIEM", pos: "top-[6%] left-1/2 -translate-x-1/2" },
      { label: "Cloud", pos: "top-1/2 right-0 -translate-y-1/2" },
      { label: "Identity", pos: "bottom-[6%] left-1/2 -translate-x-1/2" },
      { label: "EDR", pos: "top-1/2 left-0 -translate-y-1/2" },
    ].map((chip, i) => (
      <motion.span
        key={chip.label}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 + i * 0.12, duration: 0.6, ease: EASE_OUT_EXPO }}
        className={`absolute rounded-full border border-line bg-white/90 px-2.5 py-1 text-[11px] font-medium whitespace-nowrap text-ink shadow-[0_6px_16px_-8px_rgb(28_116_250/0.4)] backdrop-blur-sm ${chip.pos}`}
      >
        {chip.label}
      </motion.span>
    ))}
  </div>
);

export const SERVICE_ART: ReactNode[] = [
  <SocIllustration key="soc" />,
  <ContainIllustration key="ir" />,
  <ScanIllustration key="test" />,
  <HexIllustration key="research" />,
];
