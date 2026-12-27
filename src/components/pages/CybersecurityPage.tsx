"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { EASE_OUT_EXPO, Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import {
  AlertTriage,
  CoverageOrbit,
  IncidentTimeline,
  PentestFindings,
  ResponseFlow,
  RuleMatch,
  SERVICE_ART,
} from "@/components/security/SecurityWidgets";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SecurityIconGlyph, SocConsole } from "@/components/ui/SecurityArt";
import { CONTACT, CYBERSECURITY, SECURITY_PAGE } from "@/content/site";

const Section = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <section id={id} className="relative scroll-mt-24 px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
    <div className="mx-auto flex max-w-[1169px] flex-col items-center gap-10">{children}</div>
  </section>
);

export const CybersecurityPage = () => (
  <main className="relative overflow-x-clip">
    <PageHero
      eyebrow="Cybersecurity · SOC, Response, Testing and Research"
      title={["Security That Watches,", "Responds and Learns"]}
      body={SECURITY_PAGE.intro}
      widgets={[AlertTriage, IncidentTimeline, PentestFindings, RuleMatch]}
    >
      <Button href="/book-a-call" withPhone>
        Talk to our security team
      </Button>
      <Button href="#capabilities" variant="light">
        See capabilities{" "}
        <span className="transition-transform duration-300 group-hover:translate-y-0.5">↓</span>
      </Button>
    </PageHero>

    {/* The four disciplines, beside a SOC console with headline figures. */}
    <Section>
      <Reveal className="grid w-full items-stretch gap-6 lg:grid-cols-[1.1fr_1fr]" amount={0.2}>
        <div className="relative flex min-h-[300px] flex-col justify-between gap-6 overflow-hidden rounded-xl border border-[#e4e4e4] p-5 shadow-[var(--shadow-card)] sm:p-7" style={{ backgroundImage: "linear-gradient(160deg, #eaf2ff 0%, #f7f9ff 55%, #eef7ff 100%)" }}>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-70"
            style={{ backgroundImage: "radial-gradient(rgb(28 116 250 / 0.14) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
          />
          <div className="relative flex flex-col gap-2">
            <Eyebrow>Service line 06</Eyebrow>
            <h2 className="text-[26px] leading-[1.1] font-medium tracking-[-0.02em] text-ink sm:text-[32px]">{CYBERSECURITY.title}</h2>
            <ul className="mt-2 flex flex-col gap-2">
              {CYBERSECURITY.assurances.map((item) => (
                <li key={item} className="flex items-center gap-2 text-[14.5px] text-ink-2">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-good/10 text-[11px] text-good">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <SocConsole />
          </div>
          <div className="relative grid grid-cols-3 gap-2 rounded-xl bg-white/85 p-4 backdrop-blur-md">
            {SECURITY_PAGE.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="font-mono text-[24px] leading-none font-medium text-ink sm:text-[28px]">{stat.value}</span>
                <span className="text-[12px] leading-tight text-muted sm:text-[13px]">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          {CYBERSECURITY.capabilities.map((service, i) => (
            <Card
              key={service.title}
              className="group grid items-center gap-x-5 gap-y-4 p-5 transition-transform duration-500 hover:-translate-x-1 sm:grid-cols-[48px_1fr_132px] sm:p-6"
            >
              <span className="flex size-12 shrink-0 items-center justify-center self-start rounded-xl bg-white shadow-[var(--shadow-chip)] transition-transform duration-500 group-hover:rotate-[-6deg]">
                <SecurityIconGlyph icon={service.icon} />
              </span>
              <div className="flex flex-col gap-1.5">
                <Eyebrow>{String(i + 1).padStart(2, "0")}</Eyebrow>
                <h2 className="text-[22px] leading-[1.15] font-medium tracking-[-0.02em] text-ink">{service.title}</h2>
                <p className="text-[15px] leading-[1.45] text-muted">{service.body}</p>
              </div>
              <div className="flex items-center justify-center">{SERVICE_ART[i]}</div>
            </Card>
          ))}
        </div>
      </Reveal>
    </Section>

    <Section id="capabilities">
      <SectionHeading
        eyebrow="Testing and Research"
        title="From first alert to final report"
        description="Our SOC watches, triages and hunts. When something gets through, we contain it, investigate it and write up the root cause."
      />
      <ResponseFlow />
      <Stagger className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.06}>
        {SECURITY_PAGE.capabilities.map((capability, i) => (
          <StaggerItem key={capability.title} className="min-w-0">
            <Card className="group relative flex h-full flex-col gap-3 overflow-hidden p-6 transition-transform duration-500 hover:-translate-y-1">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-16 -right-16 size-40 rounded-full opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                style={{ background: "linear-gradient(90deg, #8fd3ff, #66a3ff, #94ecc4)" }}
              />
              <span className="relative font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="relative text-xl leading-[1.15] font-medium tracking-[-0.01em] text-ink">{capability.title}</h3>
              <p className="relative text-[15px] leading-[1.45] text-muted">{capability.body}</p>
            </Card>
          </StaggerItem>
        ))}
        <StaggerItem className="min-w-0">
          <div className="flex h-full flex-col justify-between gap-5 rounded-xl bg-brand p-6 text-white shadow-[var(--shadow-cta)]">
            <h3 className="text-xl leading-[1.2] font-medium">Need something not on this list?</h3>
            <p className="text-[15px] leading-[1.45] text-white/85">Tell us what you need to test, monitor or investigate.</p>
            <Button href="/book-a-call" variant="white" withPhone className="self-start">
              Book a call
            </Button>
          </div>
        </StaggerItem>
      </Stagger>
    </Section>

    <Section>
      <SectionHeading eyebrow="How We Engage" title="Buy it on its own, or run it with us" />
      <div className="grid w-full items-center gap-10 lg:grid-cols-[380px_1fr]">
        <CoverageOrbit />
        <div className="flex w-full flex-col gap-2">
          {SECURITY_PAGE.engagements.map((engagement, i) => (
            <motion.div
              key={engagement.title}
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: i * 0.08 }}
              className={`flex w-full flex-col gap-1 rounded-xl border-2 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
                i === 0 ? "border-transparent bg-brand text-white shadow-[var(--shadow-cta)]" : "border-line bg-white text-ink"
              }`}
            >
              <p className="text-lg font-medium">{engagement.title}</p>
              <p className={`text-[14px] leading-[1.4] sm:max-w-[400px] sm:text-right ${i === 0 ? "text-white/85" : "text-muted"}`}>{engagement.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <Reveal className="w-full">
        <ol className="grid w-full gap-x-6 gap-y-5 rounded-xl border-2 border-line bg-white p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
          {SECURITY_PAGE.path.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-1.5 border-t border-line pt-4">
              <span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lg font-medium text-ink">{step.title}</h3>
              <p className="text-[14.5px] leading-[1.45] text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>

    <Section>
      <SectionHeading eyebrow="Five Working Rules" title="Careful with your access and your evidence" />
      <Stagger className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-5" stagger={0.07}>
        {SECURITY_PAGE.principles.map((principle) => (
          <StaggerItem key={principle.title}>
            <Card className="flex h-full flex-col gap-2 p-5">
              <span className="h-[3px] w-8 rounded-full bg-brand" />
              <h3 className="mt-3 text-lg leading-[1.15] font-medium text-ink">{principle.title}</h3>
              <p className="text-[14px] leading-[1.45] text-muted">{principle.body}</p>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>

    <Section>
      <SectionHeading eyebrow="Security Leadership" title="Led by researchers in cloud and AI security" />
      <Stagger className="grid w-full gap-4 md:grid-cols-2" stagger={0.1}>
        {SECURITY_PAGE.leaders.map((leader) => (
          <StaggerItem key={leader.name}>
            <Card className="flex h-full items-center gap-5 p-5 sm:p-6">
              <span className="relative size-[88px] shrink-0 overflow-hidden rounded-2xl bg-[#e9eef6] sm:size-[104px]">
                <Image src={leader.photo} alt={leader.name} fill sizes="104px" className="object-cover object-top" />
              </span>
              <div className="flex min-w-0 flex-col gap-1.5">
                <h3 className="text-lg leading-[1.2] font-medium text-ink sm:text-xl">{leader.name}</h3>
                <Eyebrow>{leader.role}</Eyebrow>
                <ul className="mt-1 flex flex-col gap-1">
                  {leader.points.map((point) => (
                    <li key={point} className="flex gap-2 text-[14px] leading-[1.4] text-muted">
                      <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>

    <section className="px-4 pt-6 pb-20 sm:px-8 sm:pb-28 lg:px-16">
      <Reveal className="mx-auto max-w-[1169px]">
        <Card className="relative overflow-hidden px-6 py-12 text-center sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-x-1/4 -top-32 h-64 rounded-full bg-brand/10 blur-3xl" />
          <div className="relative mx-auto flex max-w-[620px] flex-col items-center gap-5">
            <Eyebrow>Start a conversation</Eyebrow>
            <h2 className="text-[30px] leading-[1.1] font-medium tracking-[-0.03em] text-ink sm:text-[42px]">Let’s secure what you are building.</h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg">Tell us what you need monitored, tested or investigated, and we will scope it with you.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button href="/book-a-call" withPhone>
                Book a call
              </Button>
              <Button href={`mailto:${CONTACT.email}?subject=Cybersecurity`} variant="light">
                Email us
              </Button>
            </div>
          </div>
        </Card>
      </Reveal>
    </section>
  </main>
);
