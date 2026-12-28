import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CONTACT } from "@/content/site";

const services = [
  { title: "Chip-level servicing", body: "Card-level and chip-level repair for servers, networking equipment, laptops and desktops, supported by diagnostics and component recovery.", icon: "/figma/icon-predictive.svg" },
  { title: "Annual maintenance", body: "Maintenance across India for out-of-warranty and end-of-life servers, networking equipment, laptops and desktops.", icon: "/figma/icon-realtime.svg" },
  { title: "OEM onsite support", body: "Field service delivered to the manufacturer's processes, tools and documentation standards.", icon: "/figma/icon-shield.svg" },
  { title: "Asset allocation and returns", body: "Ticket-based allocation, return tracking, quality checks and daily inward and outward reports.", icon: "/figma/icon-transfer-blue.svg" },
  { title: "Laptop refurbishment", body: "Deep cleaning, OS and driver setup, part replacement and swap repair to prepare laptops for use again.", icon: "/figma/icon-automated.svg" },
];

const lifecycle = [
  { title: "Prepare", body: "Configure and validate laptops before allocation." },
  { title: "Allocate", body: "Issue devices against approved tickets and record asset details." },
  { title: "Receive", body: "Track returns after separation, damage or technical escalation." },
  { title: "Inspect", body: "Carry out a quality check and separate devices by warranty status." },
  { title: "Renew or retire", body: "Refurbish and redeploy suitable devices, or route them to authorized e-waste programs." },
];

const refurbishment = [
  { title: "Deep cleaning", body: "Internal and external cleaning, cooling assembly service, thermal paste renewal and polishing." },
  { title: "Cleaning with OS setup", body: "Deep cleaning plus operating system, driver and customer-specific software installation." },
  { title: "Part replacement", body: "Replace faulty parts with genuine or compatible parts, then run diagnostics and complete refurbishment." },
  { title: "Swap repair", body: "Inspect the device, recover compatible donor parts, diagnose the motherboard and complete health checks." },
];

const facilities = ["ESD-safe repair benches", "BGA rework stations", "Device and firmware programmers", "Board baking machines", "Soldering and de-soldering equipment", "Dedicated repair and testing areas"];

const Section = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <section id={id} className="relative scroll-mt-24 px-4 py-10 sm:px-8 sm:py-14 lg:px-16">
    <div className="mx-auto flex max-w-[1169px] flex-col items-center gap-10">{children}</div>
  </section>
);

export const HardwareServicesPage = () => (
  <main className="relative overflow-x-clip">
    <PageHero eyebrow="Infrastructure and Lifecycle Services" title={["IT Hardware Support,", "From Repair to Renewal"]} body="One partner for hardware repair, maintenance, onsite support and asset lifecycle services across your IT estate.">
      <Button href="/book-a-call" withPhone>Discuss your needs</Button>
      <Button href="#services" variant="light">Explore services <span aria-hidden>↓</span></Button>
    </PageHero>

    <Section id="services">
      <SectionHeading eyebrow="What We Offer" title="Five services, one partner" description="Support for servers, networking equipment, laptops and desktops, from first repair through the rest of their lifecycle." />
      <Stagger className="grid w-full gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
        {services.map((service) => (
          <StaggerItem key={service.title}>
            <Card className="group flex h-full flex-col gap-4 p-6 transition-transform duration-500 hover:-translate-y-1">
              <span className="flex size-12 items-center justify-center rounded-xl bg-white shadow-[var(--shadow-chip)] transition-transform duration-500 group-hover:rotate-[-6deg]">
                <Image src={service.icon} alt="" width={24} height={24} />
              </span>
              <h3 className="text-xl leading-[1.2] font-medium text-ink">{service.title}</h3>
              <p className="text-[15px] leading-[1.5] text-muted">{service.body}</p>
            </Card>
          </StaggerItem>
        ))}
        <StaggerItem>
          <div className="flex h-full flex-col justify-between gap-5 rounded-xl bg-brand p-6 text-white shadow-[var(--shadow-cta)]">
            <div className="flex flex-col gap-3"><h3 className="text-xl font-medium">Built on hands-on experience</h3><p className="text-[15px] leading-[1.5] text-white/85">Our team brings over 18 years of IT hardware servicing experience.</p></div>
            <Button href="/book-a-call" variant="white" className="self-start">Talk to our team</Button>
          </div>
        </StaggerItem>
      </Stagger>
    </Section>

    <Section>
      <Reveal className="grid w-full gap-6 lg:grid-cols-2" amount={0.15}>
        <Card className="flex flex-col gap-5 p-6 sm:p-8">
          <Eyebrow>Repair and maintenance</Eyebrow>
          <h2 className="text-[28px] leading-[1.1] font-medium tracking-[-0.02em] text-ink sm:text-[34px]">Repair down to the chip</h2>
          <p className="text-base leading-[1.55] text-muted">Extend hardware life with board-level repair, component recovery, firmware upgrades, OS configuration and annual maintenance.</p>
          <p className="text-[15px] leading-[1.5] text-muted">Our team has worked with Dell, HP, IBM, Acer, Cisco and Sun Microsystems products.</p>
        </Card>
        <div className="rounded-xl border border-[#dce8f7] bg-[#f2f7ff] p-6 sm:p-8">
          <Eyebrow>Repair facilities</Eyebrow>
          <h3 className="mt-3 text-2xl font-medium text-ink">Equipped for board-level work</h3>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {facilities.map((item) => <li key={item} className="flex items-start gap-2 text-[15px] leading-[1.45] text-ink-2"><span className="mt-1.5 size-2 shrink-0 rounded-full bg-brand" />{item}</li>)}
          </ul>
        </div>
      </Reveal>
    </Section>

    <Section>
      <SectionHeading eyebrow="OEM Onsite Support" title="Field service with a documented process" description="From case review to closure, engineers follow the OEM’s service process and documentation requirements." />
      <Stagger className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
        {[
          { title: "Review and prepare", body: "Review the case, service history and parts before the visit." },
          { title: "Diagnose and repair", body: "Verify the device, diagnose the fault and replace parts using ESD protection." },
          { title: "Validate and document", body: "Run diagnostics, record evidence and obtain customer sign-off." },
          { title: "Close and return", body: "Update the service case and return defective parts with the required documentation." },
        ].map((step, i) => <StaggerItem key={step.title}><Card className="flex h-full flex-col gap-3 p-6"><span className="flex size-10 items-center justify-center rounded-xl bg-[#f0f2f5] font-mono text-sm font-medium text-ink-2">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-2 text-lg font-medium text-ink">{step.title}</h3><p className="text-[15px] leading-[1.5] text-muted">{step.body}</p></Card></StaggerItem>)}
      </Stagger>
      <p className="max-w-[780px] text-center text-[15px] leading-[1.5] text-muted">Our OEM onsite service includes support for Lenovo and Dell, following the applicable service processes.</p>
    </Section>

    <Section>
      <SectionHeading eyebrow="Asset Allocation and Returns" title="Every device accounted for" description="A tracked laptop lifecycle, from preparation and allocation to return, quality checks and the next destination." />
      <Reveal className="w-full" amount={0.15}>
        <ol className="grid gap-x-6 gap-y-6 rounded-xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:grid-cols-2 sm:p-8 lg:grid-cols-5">
          {lifecycle.map((step, i) => <li key={step.title} className="flex flex-col gap-2 border-t border-line pt-4"><span className="font-mono text-sm text-brand">{String(i + 1).padStart(2, "0")}</span><h3 className="text-lg font-medium text-ink">{step.title}</h3><p className="text-[14.5px] leading-[1.45] text-muted">{step.body}</p></li>)}
        </ol>
      </Reveal>
      <p className="max-w-[780px] text-center text-[15px] leading-[1.5] text-muted">Daily inward and outward reports help teams track returns and allocations. Devices are checked and separated by warranty status before their next step.</p>
    </Section>

    <Section>
      <SectionHeading eyebrow="Laptop Refurbishment" title="Choose the right level of care" description="From a thorough clean to component repair, each service is tailored to the condition of the laptop." />
      <Stagger className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
        {refurbishment.map((item, i) => <StaggerItem key={item.title}><Card className="flex h-full flex-col gap-3 p-6"><span className="flex size-10 items-center justify-center rounded-xl bg-[#f0f2f5] font-mono text-sm font-medium text-ink-2">{String(i + 1).padStart(2, "0")}</span><h3 className="mt-2 text-xl leading-[1.2] font-medium text-ink">{item.title}</h3><p className="text-[15px] leading-[1.5] text-muted">{item.body}</p></Card></StaggerItem>)}
      </Stagger>
    </Section>

    <section className="px-4 pt-6 pb-20 sm:px-8 sm:pb-28 lg:px-16">
      <Reveal className="mx-auto max-w-[1169px]">
        <Card className="relative overflow-hidden px-6 py-12 text-center sm:px-12 sm:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-1/4 -top-32 h-64 rounded-full bg-brand/10 blur-3xl" />
          <div className="relative mx-auto flex max-w-[620px] flex-col items-center gap-5">
            <Eyebrow>Start a conversation</Eyebrow>
            <h2 className="text-[30px] leading-[1.1] font-medium tracking-[-0.03em] text-ink sm:text-[42px]">Let’s keep your hardware working.</h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg">Tell us about your devices, locations and support needs, and we’ll discuss the right service.</p>
            <div className="flex flex-wrap justify-center gap-3"><Button href="/book-a-call" withPhone>Book a call</Button><Button href={`mailto:${CONTACT.email}?subject=IT%20Hardware%20Services`} variant="light">Email us</Button></div>
          </div>
        </Card>
      </Reveal>
    </section>
  </main>
);
