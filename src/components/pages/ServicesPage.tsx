"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INDUSTRIES, SERVICE_EXTRAS, SERVICE_PILLARS } from "@/content/site";

// Crop each logo from the existing technology artwork to remove its built-in whitespace.
const technologyLogos = [
  [85, 0, 115], [300, 0, 120], [515, 0, 190], [800, 0, 90], [970, 0, 90], [1145, 0, 90],
  [100, 1, 90], [305, 1, 100], [515, 1, 90], [700, 1, 80], [895, 1, 110], [1130, 1, 90],
  [85, 2, 210], [385, 2, 130], [610, 2, 210], [900, 2, 115], [1115, 2, 135],
  [205, 3, 90], [440, 3, 110], [700, 3, 180], [1020, 3, 95],
  [415, 4, 125], [690, 4, 210],
];

const Section = ({ children }: { children: React.ReactNode }) => (
  <section className="relative px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
    <div className="mx-auto flex max-w-[1169px] flex-col items-center gap-10">{children}</div>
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
              <div key={copy} aria-hidden="true" className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6">
                {technologyLogos.map(([x, row, width]) => (
                  <span key={`${row}-${x}`} className="block h-[65px] shrink-0 bg-no-repeat" style={{ width: width * 0.65, backgroundImage: "url('/deck/tech-stack.webp')", backgroundSize: "858px 390px", backgroundPosition: `-${x * 0.65}px -${row * 65}px` }} />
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
