"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CONTACT } from "@/content/site";

const inputClass = "w-full min-w-0 rounded-xl border border-black/10 bg-[#fafafa] px-4 py-3 text-base font-normal text-ink outline-none transition placeholder:text-[#838891] focus:border-brand focus:bg-white focus:ring-4 focus:ring-brand/10";

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", placeholder: "Your name", required: true },
  { name: "email", label: "Email address", type: "email", autoComplete: "email", placeholder: "you@company.com", required: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel", placeholder: "Include country code", required: false },
  { name: "company", label: "Company", type: "text", autoComplete: "organization", placeholder: "Company name", required: false },
];

function prefillEmail(input: HTMLInputElement | null) {
  if (!input) return;
  try {
    const email = sessionStorage.getItem("wise-work:booking-email");
    if (email) {
      input.value = email;
      sessionStorage.removeItem("wise-work:booking-email");
    }
  } catch {
    // The field remains editable when browser storage is unavailable.
  }
}

const CallWave = () => (
  <div aria-hidden className="flex h-16 w-full max-w-[360px] items-center justify-center sm:h-20">
    {["left", "right"].map((side) => (
      <svg key={side} className={side === "right" ? "order-last min-w-0 -scale-x-100" : "min-w-0"} viewBox="0 0 140 80" fill="none">
        {[3, 5, 10, 6, 17, 23, 13, 7, 15, 35, 52, 30, 13, 20, 44, 70, 49, 28, 36, 18, 8, 4].map((height, i) => (
          <path key={i} d={`M${3 + i * 6} ${40 - height / 2}v${height}`} stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity={0.15 + i / 26} className="text-brand" />
        ))}
      </svg>
    ))}
    <div className="grid size-14 shrink-0 -rotate-6 place-items-center rounded-[18px] border border-white/50 bg-gradient-to-br from-brand to-brand-soft shadow-[0_10px_28px_#1c74fa55] ring-5 ring-white/60 sm:size-16">
      <Image src="/figma/phone.svg" width={28} height={28} alt="" />
    </div>
  </div>
);

export const BookingForm = () => {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [emailFallback, setEmailFallback] = useState("");

  const showError = () => {
    setStatus("error");
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "Not provided"}`,
      `Company: ${data.get("company") || "Not provided"}`,
      "",
      `Message: ${data.get("message")}`,
    ].join("\n");
    setEmailFallback(`mailto:${CONTACT.email}?subject=${encodeURIComponent("New call request from Wise Work website")}&body=${encodeURIComponent(body)}`);
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      showError();
      return;
    }

    setStatus("sending");
    data.set("access_key", accessKey);
    data.set("subject", "New call request from Wise Work website");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("Submission failed");
      form.reset();
      setStatus("success");
    } catch {
      showError();
    }
  };

  return (
    <main className="relative isolate overflow-hidden px-4 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24 lg:px-16">
      <div aria-hidden className="pointer-events-none absolute -top-20 left-1/2 -z-10 h-[697px] w-[801px] -translate-x-1/2 animate-drift bg-[url('/figma/blob-hero.svg')] bg-contain bg-no-repeat lg:left-[32%]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(#00000008_1px,transparent_1px),linear-gradient(90deg,#00000008_1px,transparent_1px)] bg-size-[56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      <div className="mx-auto grid max-w-[1169px] items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div className="flex flex-col items-center gap-5 text-center">
          <CallWave />
          <h1 className="text-[44px] leading-[1.06] tracking-[-0.04em] text-ink sm:text-[64px]">Book a call<span className="text-brand">.</span></h1>
          <p className="max-w-[370px] text-base leading-relaxed text-balance text-ink/70 sm:text-lg">
            Tell us what you’re working on. We’ll email you to find a time to talk.
          </p>
          <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 rounded-[15px] border border-white bg-white/75 px-4 py-2.5 text-sm font-medium text-ink shadow-sm transition hover:bg-white hover:text-brand">
            <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-brand">
              <rect x="2" y="5" width="20" height="14" rx="3" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            {CONTACT.email}
          </a>
        </div>
        <form onSubmit={submit} onChange={() => status !== "sending" && setStatus("idle")}
          className="flex min-w-0 flex-col gap-6 rounded-3xl border border-white bg-white p-5 shadow-[0_20px_60px_-22px_rgb(30_60_120/0.22)] ring-6 ring-white/40 sm:p-9">
          <h2 className="text-2xl font-medium tracking-tight text-ink">Your details</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map(({ label, ...field }) => (
              <label key={field.name} className="flex min-w-0 flex-col gap-2 text-sm font-medium text-ink">
                <span>{label} {!field.required && <span className="font-normal text-ink/60">(optional)</span>}</span>
                <input {...field} ref={field.name === "email" ? prefillEmail : undefined} className={inputClass} />
              </label>
            ))}
          </div>
          <label className="flex flex-col gap-2 text-sm font-medium text-ink">
            What would you like to discuss?
            <textarea className={`${inputClass} min-h-28 resize-y`} name="message" placeholder="Tell us about your project or ask a question." required />
          </label>
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
          <button type="submit" disabled={status === "sending"} className="group flex cursor-pointer items-center justify-center gap-3 rounded-[18px] bg-brand px-6 py-4 font-medium text-white shadow-[var(--shadow-cta)] transition hover:-translate-y-0.5 hover:bg-[#0f66ea] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-60">
            {status === "sending" ? "Sending…" : "Send call request"}
            <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </button>
          <p aria-live="polite" className="text-sm leading-relaxed empty:hidden">
            {status === "success" && <span className="text-green-800">Thanks! We’ve received your request and will email you to arrange the call.</span>}
            <AnimatePresence>
              {status === "error" && <motion.span className="block text-red-700" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>We couldn’t send your request automatically. Please try again or <a className="font-medium underline" href={emailFallback}>send it using your email app</a>.</motion.span>}
            </AnimatePresence>
          </p>
        </form>
      </div>
    </main>
  );
};
