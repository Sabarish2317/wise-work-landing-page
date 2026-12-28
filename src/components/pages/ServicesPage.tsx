"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Card, CARD_GRADIENT, Eyebrow } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { SecurityIconGlyph, SocConsole } from "@/components/ui/SecurityArt";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CYBERSECURITY, INDUSTRIES, SERVICE_EXTRAS, SERVICE_PILLARS } from "@/content/site";

const Section = ({ children }: { children: React.ReactNode }) => (
  <section className="relative px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
    <div className="mx-auto flex max-w-[1169px] flex-col items-center gap-10">{children}</div>
  </section>
);

/** Service 05: the cybersecurity line from the Services deck. The home page's Cybersecurity card links here. */
const CybersecuritySection = () => (
  <section id="cybersecurity" className="relative scroll-mt-24 px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
    <Reveal
      amount={0.1}
      className="mx-auto flex max-w-[1169px] flex-col gap-8 rounded-xl border border-[#e4e4e4] p-5 shadow-[var(--shadow-card)] sm:p-8 lg:p-10"
      style={{ backgroundImage: CARD_GRADIENT }}
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-xl bg-white shadow-[var(--shadow-chip)]">
              <Image src="/figma/icon-shield.svg" alt="" width={24} height={24} />
            </span>
          </div>
          <h2 className="text-[28px] leading-[1.1] font-medium tracking-[-0.02em] text-ink sm:text-[36px]">{CYBERSECURITY.title}</h2>
          <p className="text-base leading-[1.5] text-muted sm:text-[17px]">{CYBERSECURITY.summary}</p>
          <ul className="flex flex-col gap-2 pt-1">
            {CYBERSECURITY.assurances.map((item) => (
              <li key={item} className="flex items-center gap-2 text-[14.5px] text-ink-2">
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-good/10 text-[11px] text-good">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button href="/cybersecurity" variant="light">
              Explore security services <span aria-hidden>→</span>
            </Button>
          </div>
        </div>
        <div className="min-w-0">
          <SocConsole />
        </div>
      </div>

      <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" stagger={0.08} amount={0.2}>
        {CYBERSECURITY.capabilities.map((capability) => (
          <StaggerItem key={capability.title} className="min-w-0">
            <div className="group flex h-full flex-col gap-3 rounded-xl border border-line bg-white p-5 transition-[transform,box-shadow] duration-500 ease-(--ease-out-expo) hover:-translate-y-1 hover:shadow-[0_16px_36px_-18px_rgb(28_116_250/0.45)]">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand/[0.07] transition-transform duration-500 group-hover:rotate-[-6deg]">
                <SecurityIconGlyph icon={capability.icon} />
              </span>
              <h3 className="text-lg leading-[1.2] font-medium text-ink">{capability.title}</h3>
              <p className="text-[14.5px] leading-[1.45] text-muted">{capability.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

    </Reveal>
  </section>
);

export const ServicesPage = () => (
  <main className="relative overflow-x-clip">
    <PageHero
      eyebrow="We Make It Smarter"
      title={["End-to-End AI", "and IT Services"]}
      body="IT consulting, cloud services, AI and ML solutions and process automation, delivered at scale and speed by the team behind our own platforms."
    >
      <Button href="/book-a-call" withPhone>
        Book a call
      </Button>
    </PageHero>

    <Section>
      <Stagger className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
        {SERVICE_PILLARS.map((pillar, i) => (
          <StaggerItem key={pillar.title}>
            <Card className="group flex h-full flex-col justify-between gap-6 p-6 lg:min-h-[260px] transition-transform duration-500 hover:-translate-y-1">
              <div className="flex items-start justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-white shadow-[var(--shadow-chip)] transition-transform duration-500 group-hover:rotate-[-6deg]">
                  <Image src={pillar.icon} alt="" width={24} height={24} />
                </span>
                <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="flex flex-col gap-2">
                <h2 className="text-2xl leading-[1.1] font-medium tracking-[-0.02em] text-ink">{pillar.title}</h2>
                <p className="text-[15px] leading-[1.45] text-muted">{pillar.body}</p>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>

    <CybersecuritySection />

    <Section>
      <Reveal className="flex w-full flex-col items-center gap-5">
        <Eyebrow>Also delivering</Eyebrow>
        <ul className="flex max-w-[900px] flex-wrap justify-center gap-2">
          {SERVICE_EXTRAS.map((item) => (
            <li key={item} className="rounded-full border border-line bg-white px-4 py-2 text-[15px] text-ink transition-colors hover:border-brand/40 hover:text-brand">
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>

    <Section>
      <SectionHeading eyebrow="Technologies" title="Fast, scalable and secure" description="The stack we build with across backend, frontend, AI, data and cloud." />
      <Reveal className="flex w-full flex-col items-center gap-6" amount={0.2}>
        <div aria-label="Technologies including Django, Node.js, React, PyTorch, OpenAI and Azure" className="group w-full overflow-hidden rounded-xl border-2 border-line bg-white py-4 motion-reduce:overflow-x-auto">
          <div className="flex w-max animate-marquee [animation-direction:reverse] [animation-duration:90s] group-hover:[animation-play-state:paused]">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden="true" className="flex shrink-0 items-center">
                {[0, 1, 2, 3, 4].map((row) => (
                  <div key={row} className="relative h-[76px] w-[1003px] shrink-0 overflow-hidden">
                    {row === 1 && <div aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-0.5 bg-white" />}
                    <Image src="/deck/tech-stack.webp" alt="" width={1320} height={600} className="absolute left-0 h-auto w-full max-w-none" style={{ top: `-${row * 76}px` }} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>

    <Section>
      <SectionHeading eyebrow="Industries We Serve" title="Built for regulated, real-world operations" />
      <Reveal>
        <ul className="flex max-w-[760px] flex-wrap justify-center gap-2">
          {INDUSTRIES.map((industry) => (
            <li key={industry} className="rounded-full border border-line bg-white px-5 py-2.5 text-base text-ink">
              {industry}
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  </main>
);
