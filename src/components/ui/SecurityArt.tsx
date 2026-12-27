"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/Reveal";
import type { SecurityIcon } from "@/content/site";

/** 24px line icons in the site's blue, matching the deck's icon set. */
const ICON_PATHS: Record<SecurityIcon, ReactNode> = {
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

export const SecurityIconGlyph = ({ icon, className = "size-[22px]" }: { icon: SecurityIcon; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#1c74fa" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {ICON_PATHS[icon]}
  </svg>
);

/** Concentric rings with a sweeping beam, two blips and a shield in the middle. */
export const Radar = ({ className = "size-[92px]" }: { className?: string }) => (
  <div aria-hidden className={`relative shrink-0 ${className}`}>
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
    <span className="absolute inset-[34%] flex items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgb(28_116_250/0.25)]">
      <SecurityIconGlyph icon="shield" className="size-[60%]" />
    </span>
  </div>
);

const ALERTS = [
  { tone: "bg-bad", text: "Suspicious login · cloud IAM", status: "Contained" },
  { tone: "bg-warn", text: "Malware beacon · endpoint 42", status: "Investigating" },
  { tone: "bg-good", text: "Port scan · edge firewall", status: "Closed" },
];

/** A SOC console: the radar beside a live alert queue sorted by severity. Sample data only. */
export const SocConsole = () => (
  <div aria-hidden className="relative flex w-full items-center gap-3 overflow-hidden rounded-xl border border-line bg-white p-3 shadow-[0_18px_44px_-22px_rgb(28_116_250/0.45)] sm:gap-5 sm:p-5">
    <Radar className="size-[76px] min-[400px]:size-[96px] sm:size-[124px]" />
    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
      <span className="flex items-center justify-between text-[11px] sm:text-[12px]">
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
          className="flex items-center gap-2 rounded-lg bg-[#f6f7f9] px-2 py-1.5 sm:px-2.5 sm:py-2"
        >
          <span className={`size-1.5 shrink-0 rounded-full ${alert.tone}`} />
          <span className="min-w-0 flex-1 truncate text-[10.5px] text-ink sm:text-[12px]">{alert.text}</span>
          <span className="shrink-0 text-[9.5px] text-muted max-[399px]:hidden sm:text-[10.5px]">{alert.status}</span>
        </motion.div>
      ))}
    </div>
  </div>
);
