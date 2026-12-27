"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { CARD_GRADIENT } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ENGINEERING_SECURITY, type ServiceLine, type ServiceLineIcon } from "@/content/site";

/** 24px line icons in the site's blue, drawn to match the deck's icon set. */
const ICON_PATHS: Record<ServiceLineIcon, ReactNode> = {
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" />
      <circle cx="12" cy="12" r="6.5" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5 10-11" />,
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m9 12 2.2 2.2L15.5 10" />
    </>
  ),
  alert: (
    <>
      <path d="M10.3 4.2 2.9 17.5A2 2 0 0 0 4.6 20.5h14.8a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9.5v4M12 17h.01" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="8" r="4.5" />
      <path d="m11.2 11.2 8.3 8.3M16 16l2-2M18.5 18.5l2-2" />
    </>
  ),
};

const LineIcon = ({ icon }: { icon: ServiceLineIcon }) => (
  <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="#1c74fa" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {ICON_PATHS[icon]}
  </svg>
);

const CODE_LINES = [
  { indent: 0, width: 46, tone: "bg-brand/60" },
  { indent: 1, width: 62, tone: "bg-[#8f8cff]/60" },
  { indent: 2, width: 38, tone: "bg-black/15" },
  { indent: 2, width: 54, tone: "bg-good/50" },
  { indent: 1, width: 28, tone: "bg-black/15" },
  { indent: 0, width: 18, tone: "bg-brand/60" },
];

const PIPELINE = ["Build", "Test", "Deploy"];

/** A code editor typing itself out, with a build → test → deploy pipeline going green. */
const EngineeringArt = () => (
  <div aria-hidden className="relative w-full overflow-hidden rounded-xl border border-line bg-white shadow-[0_18px_44px_-22px_rgb(28_116_250/0.45)]">
    <div className="flex items-center gap-1.5 border-b border-line bg-[#fafafa] px-3 py-2">
      <span className="size-2 rounded-full bg-[#ff5f57]" />
      <span className="size-2 rounded-full bg-[#febc2e]" />
      <span className="size-2 rounded-full bg-[#28c840]" />
      <span className="ml-2 font-mono text-[10.5px] text-muted">app/release.ts</span>
    </div>
    <div className="grid grid-cols-[22px_1fr] gap-x-2 px-3 py-3">
      {CODE_LINES.map((line, i) => (
        <div key={i} className="contents">
          <span className="font-mono text-[10px] leading-[18px] text-black/30">{i + 1}</span>
          <span className="flex h-[18px] items-center" style={{ paddingLeft: line.indent * 14 }}>
            <motion.span
              className={`block h-[7px] rounded-full ${line.tone}`}
              initial={{ width: 0 }}
              whileInView={{ width: `${line.width}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.12, duration: 0.6, ease: EASE_OUT_EXPO }}
            />
            {i === CODE_LINES.length - 1 && (
              <motion.span
                className="ml-1 block h-3.5 w-[2px] bg-brand"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            )}
          </span>
        </div>
      ))}
    </div>
    <div className="flex items-center gap-2 border-t border-line px-3 py-2.5">
      {PIPELINE.map((stage, i) => (
        <div key={stage} className="flex flex-1 items-center gap-2">
          <motion.span
            className="flex size-5 shrink-0 items-center justify-center rounded-full text-[10px] text-white"
            initial={{ backgroundColor: "#d9d9d9" }}
            whileInView={{ backgroundColor: "#0b9e76" }}
            viewport={{ once: true }}
            transition={{ delay: 1.1 + i * 0.45, duration: 0.3 }}
          >
            ✓
          </motion.span>
          <span className="text-[11px] font-medium text-ink">{stage}</span>
          {i < PIPELINE.length - 1 && (
            <span className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-black/[0.07]">
              <motion.span
                className="absolute inset-y-0 left-0 bg-good"
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ delay: 1.25 + i * 0.45, duration: 0.35 }}
              />
            </span>
          )}
        </div>
      ))}
    </div>
  </div>
);

const ALERTS = [
  { severity: "Critical", tone: "bg-bad", text: "Suspicious login · cloud IAM", status: "Contained" },
  { severity: "High", tone: "bg-warn", text: "Malware beacon · endpoint 42", status: "Investigating" },
  { severity: "Low", tone: "bg-good", text: "Port scan · edge firewall", status: "Closed" },
];

/** A SOC console: a radar sweep beside a live alert queue sorted by severity. */
const SecurityArt = () => (
  <div aria-hidden className="relative flex w-full items-center gap-3 overflow-hidden rounded-xl border border-line bg-white p-3 shadow-[0_18px_44px_-22px_rgb(28_116_250/0.45)] sm:gap-4 sm:p-4">
    <div className="relative size-[72px] shrink-0 min-[400px]:size-[92px] sm:size-[108px]">
      {[1, 0.66, 0.33].map((scale) => (
        <span key={scale} className="absolute rounded-full border border-brand/20" style={{ inset: `${((1 - scale) / 2) * 100}%` }} />
      ))}
      <motion.span
        className="absolute inset-0 rounded-full"
        style={{ background: "conic-gradient(from 0deg, rgb(28 116 250 / 0.35), transparent 28%)" }}
        animate={{ rotate: 360 }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
      />
      <span className="absolute top-[30%] left-[62%] size-2 animate-ping-soft rounded-full bg-bad" />
      <span className="absolute top-[30%] left-[62%] size-2 rounded-full bg-bad" />
      <span className="absolute top-[64%] left-[28%] size-1.5 rounded-full bg-warn" />
      <span className="absolute inset-[38%] flex items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgb(28_116_250/0.25)]">
        <LineIcon icon="shield" />
      </span>
    </div>
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <span className="flex items-center justify-between text-[11px]">
        <span className="font-medium text-ink">SOC queue</span>
        <span className="flex items-center gap-1 text-good">
          <span className="size-1.5 animate-ping-soft rounded-full bg-good" />
          Live
        </span>
      </span>
      {ALERTS.map((alert, i) => (
        <motion.div
          key={alert.text}
          initial={{ opacity: 0, x: 10 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + i * 0.18, duration: 0.6, ease: EASE_OUT_EXPO }}
          className="flex items-center gap-2 rounded-lg bg-[#f6f7f9] px-2 py-1.5"
        >
          <span className={`size-1.5 shrink-0 rounded-full ${alert.tone}`} />
          <span className="min-w-0 flex-1 truncate text-[10.5px] text-ink">{alert.text}</span>
          <span className="shrink-0 text-[9.5px] text-muted max-[399px]:hidden">{alert.status}</span>
        </motion.div>
      ))}
    </div>
  </div>
);

const ART: Record<string, () => ReactNode> = { "02": EngineeringArt, "06": SecurityArt };

const ServiceLinePanel = ({ line }: { line: ServiceLine }) => {
  const Art = ART[line.number];
  return (
    <article
      className="flex h-full min-w-0 flex-col gap-6 rounded-xl border border-[#e4e4e4] p-5 shadow-[var(--shadow-card)] sm:p-7"
      style={{ backgroundImage: CARD_GRADIENT }}
    >
      <header className="flex flex-col gap-3">
        <span className="font-mono text-[12.5px] font-medium tracking-[0.04em] text-muted uppercase">
          <span className="text-brand">{line.number}</span> · Service line · {line.eyebrow}
        </span>
        <h3 className="text-[24px] leading-[1.15] font-medium tracking-[-0.02em] text-ink sm:text-[28px]">{line.title}</h3>
        <p className="text-[15px] leading-[1.45] text-muted">{line.summary}</p>
      </header>

      {Art && <Art />}

      <ul className="grid gap-3 sm:grid-cols-2">
        {line.capabilities.map((capability) => (
          <li key={capability.title} className="group flex gap-3 rounded-xl border border-line bg-white/80 p-3.5 transition-[transform,box-shadow] duration-500 ease-(--ease-out-expo) hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-16px_rgb(28_116_250/0.45)]">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/[0.07] transition-transform duration-500 group-hover:rotate-[-6deg]">
              <LineIcon icon={capability.icon} />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[15px] font-medium text-ink">{capability.title}</span>
              <span className="text-[13.5px] leading-[1.4] text-muted">{capability.body}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2.5">
        <span className="font-mono text-[11.5px] font-medium tracking-[0.06em] text-muted uppercase">{line.listLabel}</span>
        <ul className="flex flex-wrap gap-1.5">
          {line.list.map((item) => (
            <li key={item} className="rounded-full border border-line bg-white px-3 py-1 text-[13px] text-ink">
              {item}
            </li>
          ))}
        </ul>
      </div>

      {line.assurances && (
        <ul className="mt-auto flex flex-col gap-2 border-t border-line pt-4">
          {line.assurances.map((item) => (
            <li key={item} className="flex items-center gap-2 text-[13.5px] text-ink-2">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-good/10 text-[11px] text-good">✓</span>
              {item}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
};

/** Product Engineering (line 02) and Cybersecurity (line 06) from the Services deck. */
export const EngineeringSecurity = () => (
  <section id="security-engineering" className="relative scroll-mt-24 px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
    <div className="mx-auto flex max-w-[1169px] flex-col items-center gap-10">
      <SectionHeading
        eyebrow="Security & Engineering"
        title={
          <>
            Build it right. <span className="text-brand">Keep it secure.</span>
          </>
        }
        description="Product engineering and cybersecurity, each available on its own or combined into one program."
        className="max-w-[560px]"
      />

      <Stagger className="grid w-full grid-cols-1 items-stretch gap-6 lg:grid-cols-2" stagger={0.12} amount={0.1}>
        {ENGINEERING_SECURITY.map((line) => (
          <StaggerItem key={line.number} className="h-full min-w-0">
            <ServiceLinePanel line={line} />
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal className="flex flex-wrap items-center justify-center gap-4">
        <Button href="/book-a-call" withPhone>
          Talk to an engineer
        </Button>
        <Button href="/services" variant="light">
          All eight service lines <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </Button>
      </Reveal>
    </div>
  </section>
);
