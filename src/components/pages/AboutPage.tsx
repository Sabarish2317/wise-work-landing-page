"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Founders } from "@/components/sections/Founders";
import { Footprint } from "@/components/sections/Footprint";
import { Recognition } from "@/components/sections/Recognition";
import { Team } from "@/components/sections/Team";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ACADEMIC, CONTACT, VISION } from "@/content/site";

const Section = ({ children }: { children: React.ReactNode }) => (
  <section className="relative px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
    <div className="mx-auto flex max-w-[1169px] flex-col items-center gap-10">{children}</div>
  </section>
);

export const AboutPage = () => (
  <main className="relative overflow-x-clip">
    <PageHero
      eyebrow="Wise Work at a Glance"
      title={["An AI-Native Company", "Built for Enterprise Delivery"]}
      body="Since 2023 we have built enterprise AI products, delivered engineering services and turned ideas into patents for clients across India, Saudi Arabia and the USA."
    >
      <Button href={`mailto:${CONTACT.email}`}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
        Get in touch
      </Button>
    </PageHero>

    <Section>
      <SectionHeading eyebrow="Our Vision" title={VISION.title} />
      <Stagger className="grid w-full gap-4 sm:grid-cols-3" stagger={0.1}>
        {VISION.missions.map((mission, i) => (
          <StaggerItem key={mission.title}>
            <Card className="relative flex h-full min-h-[200px] flex-col gap-3 overflow-hidden p-6">
              <span className="mb-auto font-mono text-[48px] leading-none font-medium text-brand/15">{String(i + 1).padStart(2, "0")}</span>
              <Eyebrow>{mission.label}</Eyebrow>
              <h3 className="text-2xl leading-[1.1] font-medium tracking-[-0.02em] text-ink">{mission.title}</h3>
              <p className="text-[15px] leading-[1.45] text-muted">{mission.body}</p>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>

    <Founders />

    <Team />

    <Recognition />

    <Section>
      <SectionHeading
        eyebrow="Collaborations"
        title="Academic ecosystem"
        description="A direct academic innovation network with leading universities across India."
      />
      <Stagger className="grid w-full grid-cols-2 gap-4 lg:grid-cols-4" stagger={0.07}>
        {ACADEMIC.stats.map((stat) => (
          <StaggerItem key={stat.label}>
            <Card className="flex h-full flex-col gap-2 p-5 sm:p-6">
              <span className="font-mono text-[30px] leading-none font-medium text-ink sm:text-[38px]">{stat.value}</span>
              <span className="text-[14px] leading-[1.4] text-muted">{stat.label}</span>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
      <Reveal className="flex w-full flex-col gap-6" amount={0.15}>
        <div className="overflow-hidden rounded-xl border-2 border-line bg-white p-4 sm:p-6">
          <Image src="/deck/academic-logos.webp" alt="Logos of partner universities" width={1610} height={460} className="h-auto w-full" />
        </div>
        <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
          <div className="flex flex-col gap-3">
            <Eyebrow>Academic MOUs</Eyebrow>
            <ul className="flex flex-wrap gap-2">
              {ACADEMIC.partners.map((partner) => (
                <li key={partner} className="rounded-full border border-line bg-white px-3 py-1.5 text-[14px] text-ink">
                  {partner}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <Eyebrow>Professor of Practice</Eyebrow>
            <ul className="flex flex-col gap-2">
              {ACADEMIC.professorships.map((item) => (
                <li key={item} className="flex gap-2.5 text-[15px] text-ink-2">
                  <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>

    <Footprint />
  </main>
);
