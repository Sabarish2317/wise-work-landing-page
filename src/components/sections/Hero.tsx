"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRouter } from "next/navigation";
import { useRef, type FormEvent } from "react";
import { EASE_OUT_EXPO } from "@/components/motion/Reveal";
import { SplitWords } from "@/components/motion/SplitWords";
import { HeroWidgets, HeroWidgetsCompact } from "./HeroWidgets";
import { SwipeToBook } from "./SwipeToBook";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1, ease: EASE_OUT_EXPO, delay },
});

export const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const router = useRouter();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const blobScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    if (typeof email !== "string" || !email.trim()) return;
    try {
      sessionStorage.setItem("wise-work:booking-email", email.trim());
    } catch {
      // Visitors who block browser storage can still open the form.
    }
    router.push("/book-a-call");
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 pt-28 pb-12 sm:px-8 sm:pt-32 sm:pb-16 xl:min-h-0 xl:pt-48 xl:pb-28"
    >
      {/* Soft violet + blue glow from the design (Group 1000002575). */}
      <motion.div
        aria-hidden
        style={{ scale: blobScale }}
        className="pointer-events-none absolute top-[-40px] left-1/2 h-[697px] w-[801px] -translate-x-1/2"
      >
        <div className="size-full animate-drift">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/blob-hero.svg" alt="" width={801} height={697} className="size-full opacity-90" />
        </div>
      </motion.div>
      {/* Faint grid that fades out toward the edges for a bit of depth. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_45%,black,transparent)] opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(0 0 0 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(0 0 0 / 0.05) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />


      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative flex w-full max-w-[1000px] flex-col items-center gap-6 text-center sm:gap-8"
      >
        <HeroWidgets sectionRef={sectionRef} />
        <motion.div {...fadeUp(0.1)}>
          <SwipeToBook />
        </motion.div>

        <div className="flex flex-col items-center gap-4 sm:gap-6">
          <h1 className="text-[clamp(30px,8.4vw,40px)] leading-[1.08] font-normal tracking-[-0.035em] text-[#1e1e1e] sm:text-[52px] sm:leading-[1.02] lg:text-[64px] lg:leading-[0.98] [&_.block]:text-balance [&_.block:last-child]:text-brand lg:[&_.block]:whitespace-nowrap">
            <SplitWords
              immediate
              delay={0.25}
              lines={["Let's Build A Wiser Tomorrow, Today", "driven by exceptional service."]}
            />
          </h1>
          <motion.p
            {...fadeUp(0.8)}
            className="max-w-[34ch] text-[15px] leading-[1.45] tracking-[0.01em] text-muted text-balance sm:max-w-[560px] sm:text-lg sm:leading-[1.3]"
          >
            An AI-native company for enterprise AI, cloud and patent innovation. We build products, deliver
            engineering services and turn ideas into patents.
          </motion.p>
        </div>

        <motion.div {...fadeUp(1)} className="flex w-full flex-col items-center gap-3 sm:gap-4">
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-[400px] flex-col gap-1.5 rounded-[20px] border border-[#ebebeb] bg-white p-1.5 shadow-[0_4px_22px_#e4e4e4] transition-shadow duration-500 focus-within:shadow-[0_8px_34px_rgb(28_116_250/0.18)] sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-10 sm:rounded-[18px] sm:p-0 sm:pl-6"
          >
            <label htmlFor="hero-email" className="sr-only">
              Email address
            </label>
            <input
              id="hero-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="Enter your mail address"
              className="h-12 min-w-0 flex-1 bg-transparent px-3.5 text-base tracking-[0.01em] text-ink outline-none placeholder:text-muted sm:h-auto sm:w-[220px] sm:flex-none sm:px-0"
            />
            <button
              type="submit"
              className="group w-full shrink-0 rounded-[15px] bg-brand px-5 py-3.5 text-base leading-[1.2] font-medium tracking-[0.01em] text-white shadow-[var(--shadow-cta)] transition-[background-color,transform,box-shadow] duration-300 hover:bg-[#0f66ea] hover:shadow-[0_8px_22px_#9cc3ff] active:scale-[0.97] sm:w-auto sm:rounded-[18px] sm:px-6 sm:py-4 sm:font-normal"
            >
              Get Started{" "}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </form>
          <p className="flex items-center gap-2 text-[14px] leading-[1.2] tracking-[0.01em] text-muted sm:text-[15px]">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping-soft rounded-full bg-good" />
              <span className="relative size-2 rounded-full bg-good" />
            </span>
            Recognized by MCIT at LEAP 2026
          </p>
        </motion.div>
        <HeroWidgetsCompact />
      </motion.div>
    </section>
  );
};
