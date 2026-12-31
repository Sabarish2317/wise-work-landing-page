"use client";

import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Card, CARD_GRADIENT, Eyebrow } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { SecurityIconGlyph, SocConsole } from "@/components/ui/SecurityArt";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CYBERSECURITY, INDUSTRIES, SERVICE_EXTRAS, SERVICE_PILLARS } from "@/content/site";

const INFRASTRUCTURE_SERVICES = [
  { title: "Chip-level servicing", body: "Card-level and chip-level repairs for servers, networking equipment, laptops and desktops.", icon: "/figma/icon-predictive.svg" },
  { title: "Annual maintenance", body: "Maintenance across India for out-of-warranty and end-of-life IT hardware.", icon: "/figma/icon-realtime.svg" },
  { title: "OEM onsite support", body: "Field service delivered using the manufacturer's processes, tools and documentation.", icon: "/figma/icon-shield.svg" },
  { title: "Asset allocation and returns", body: "Ticket-based allocation, return tracking, quality checks and daily inventory reports.", icon: "/figma/icon-transfer-blue.svg" },
  { title: "Laptop refurbishment", body: "Deep cleaning, OS and driver setup, part replacement and swap repair.", icon: "/figma/icon-automated.svg" },
];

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
            <Button href="/cybersecurity" className="whitespace-normal text-center">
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

export const ServicesPage = ({ includeOtherServices = true }: { includeOtherServices?: boolean }) => (
  <main className="relative overflow-x-clip">
    <PageHero
      eyebrow="We Make It Smarter"
      title={includeOtherServices ? ["Services Built for", "Your Business"] : ["End-to-End AI", "and IT Services"]}
      body={includeOtherServices
        ? "From AI and IT to staff augmentation, cybersecurity and infrastructure support, we help businesses build, protect and modernize their operations."
        : "IT consulting, cloud services, AI and ML solutions and process automation, delivered at scale and speed by the team behind our own platforms."}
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

    {includeOtherServices && <>
    <Section>
      <Reveal className="w-full" amount={0.1}>
        <Card className="grid items-center gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:p-10">
          <div className="flex flex-col items-start gap-5">
            <Eyebrow className="text-brand">Technology talent</Eyebrow>
            <h2 className="text-[32px] leading-[1.08] font-medium tracking-[-0.03em] sm:text-[42px]">IT Staff Augmentation</h2>
            <p className="max-w-md text-base leading-[1.6] text-muted sm:text-[17px]">
              Add AI, software, cloud, security and data specialists to your team. Our engineers assess each candidate before you interview them.
            </p>
            <Button href="/it-staff-augmentation" className="whitespace-normal text-center">
              Explore staff augmentation <span aria-hidden>→</span>
            </Button>
          </div>
          <ul className="divide-y divide-line lg:border-l lg:border-line lg:pl-10">
            {[
              ["Contract staffing", "Fill a skills gap or cover a busy period with onsite or remote specialists.", "/figma/icon-realtime.svg"],
              ["Contract-to-hire", "Work with a specialist on contract before offering a permanent role.", "/figma/icon-transfer-blue.svg"],
              ["Dedicated teams", "Set priorities for a team led by Wise Work for ongoing development and support.", "/figma/icon-automated.svg"],
            ].map(([title, body, icon]) => (
              <li key={title} className="flex items-start gap-4 py-5 first:pt-0 last:pb-0">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand/[0.07]">
                  <Image src={icon} alt="" width={24} height={24} />
                </span>
                <div>
                  <h3 className="text-lg leading-tight font-medium">{title}</h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.5] text-muted">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </Reveal>
    </Section>

    <CybersecuritySection />

    <Section>
      <Reveal className="relative w-full overflow-hidden rounded-xl border border-[#e4e4e4] p-5 shadow-[var(--shadow-card)] sm:p-8 lg:p-10" style={{ backgroundImage: CARD_GRADIENT }} amount={0.1}>
        <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div className="flex flex-col items-start gap-5 lg:sticky lg:top-28 lg:self-start">
            <Eyebrow className="text-brand">Infrastructure and lifecycle</Eyebrow>
            <h2 className="max-w-[420px] text-[32px] leading-[1.08] font-medium tracking-[-0.03em] text-ink sm:text-[42px]">IT hardware services</h2>
            <p className="max-w-[400px] text-base leading-[1.6] text-muted sm:text-[17px]">Support for servers, networking equipment, laptops and desktops throughout their lifecycle.</p>
            <Button href="/hardware-services" className="whitespace-normal text-center">Explore IT hardware services <span aria-hidden>→</span></Button>
            <div aria-hidden="true" className="mt-2 w-full max-w-[400px] overflow-hidden rounded-xl border border-[#dce8f7] bg-white/70 p-4 sm:p-5">
              <svg viewBox="0 0 360 190" fill="none" className="h-auto w-full">
                <rect x="1" y="1" width="358" height="188" rx="14" fill="#F7FAFF" stroke="#E2EBF8" />
                <path d="M44 152H316M180 42V150M44 72H316M44 112H316" stroke="#E6EEF9" strokeDasharray="4 5" />
                <rect x="54" y="38" width="116" height="114" rx="10" fill="white" stroke="#C7D9F3" strokeWidth="2" />
                <rect x="66" y="51" width="92" height="23" rx="5" fill="#F1F6FD" stroke="#DCE8F7" />
                <rect x="66" y="82" width="92" height="23" rx="5" fill="#F1F6FD" stroke="#DCE8F7" />
                <rect x="66" y="113" width="92" height="23" rx="5" fill="#F1F6FD" stroke="#DCE8F7" />
                <path d="M78 62H111M78 93H111M78 124H111" stroke="#9EB9DE" strokeWidth="3" strokeLinecap="round" />
                <circle cx="145" cy="62" r="3" fill="#42C997" /><circle cx="145" cy="93" r="3" fill="#42C997" /><circle cx="145" cy="124" r="3" fill="#42C997" />
                <path d="M171 95H206" stroke="#8BB7F4" strokeWidth="2" strokeDasharray="4 4" />
                <rect x="209" y="55" width="98" height="68" rx="7" fill="white" stroke="#AFC9ED" strokeWidth="2" />
                <rect x="217" y="63" width="82" height="51" rx="3" fill="#EAF3FF" />
                <path d="M201 131H315L307 139H209L201 131Z" fill="white" stroke="#AFC9ED" strokeWidth="2" strokeLinejoin="round" />
                <path d="M241 89L253 101L274 79" stroke="#1C74FA" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <Stagger className="grid gap-3 sm:grid-cols-2" stagger={0.08} amount={0.1}>
            {INFRASTRUCTURE_SERVICES.map((service, index) => (
              <StaggerItem key={service.title} className={`min-w-0 ${index === INFRASTRUCTURE_SERVICES.length - 1 ? "sm:col-span-2" : ""}`}>
                <div className="group flex h-full flex-col gap-3 rounded-xl border border-line bg-white p-5 transition-[transform,box-shadow] duration-500 ease-(--ease-out-expo) hover:-translate-y-1 hover:shadow-[0_16px_36px_-18px_rgb(28_116_250/0.45)]">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-brand/[0.07] transition-transform duration-500 group-hover:rotate-[-6deg]">
                    <Image src={service.icon} alt="" width={24} height={24} />
                  </span>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-lg leading-[1.2] font-medium text-ink">{service.title}</h3>
                    <p className="text-[14.5px] leading-[1.5] text-muted">{service.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Reveal>
    </Section>

    </>}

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
