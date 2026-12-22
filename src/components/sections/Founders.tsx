"use client";

import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const LEADERS = [
  {
    name: "Dr. Madhan Kumar Srinivasan",
    role: "Founder and CEO",
    photo: "/figma/founder-madhan.png",
    background: "Formerly Accenture and Infosys",
    details: ["140+ patents filed and 100+ granted worldwide", "Ph.D. in Cloud AI and IIM Calcutta (EPBA)", "Accenture Prolific Inventor, one of 49 globally, and creator of Cloud AI at Accenture", "Infosys Cloud Tech Guru",  "Invited speaker at the Green Accelerator during the WEF Annual Meeting 2024, Davos","Three-time TEDx speaker",],
  },
  {
    name: "Dr. Revathy Padmanaban",
    role: "Co-founder and CTO",
    photo: "/team/revathy.png",
    background: "Formerly PepsiCo, TCS, Cognizant and Infosys",
    details: ["23+ years in AI, data engineering and deep tech product development", "3 patents, 13+ papers and 250+ citations", "PepsiCo Global CIO Award and three D&AI Best Project Awards"],
  },
  {
    name: "Venkataraman Sankarapuram",
    role: "Vice President and Country Head, KSA",
    photo: "/team/venkat.png",
    background: "Ex-Mphasis, Siemens, SAP Labs, Century Link and FedEx",
    details: ["20+ years in enterprise delivery", "Delivered programs for FedEx, JPMorgan Chase and Thomson Reuters"],
  },
  {
    name: "P. Sudhagar",
    role: "Senior Manager and Head, Infrastructure Services",
    photo: "/team/P. Sudhagar\u200b.png",
    background: "Servers, networking, laptops and desktops",
    details: ["Leads a team with 18+ years in IT hardware servicing", "Long-standing partner to Wipro and Cognizant"],
  },
  {
    name: "Yogesh Kumar",
    role: "Principal Architect",
    photo: "/team/Yogesh Kumar.png",
    background: "Ex-HCL Infosystems, ITC Infotech",
    details: ["13+ years of experience in datacenter administration, software engineering, cloud and enterprise technology", "Architecting and leading scalable, enterprise-grade AI platforms and solutions"],
  },
];

export const Founders = () => (
  <section id="founders" className="relative px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
    <div className="mx-auto flex max-w-[1169px] flex-col items-center gap-8">
      <SectionHeading eyebrow="Meet Our" inline title="Leadership Team" description="Leadership expertise across AI, cloud and intellectual property." className="max-w-[520px]" />
      <Stagger className="grid w-full gap-4 lg:grid-cols-2" stagger={0.08}>
        {LEADERS.map((leader, index) => (
          <StaggerItem key={leader.name} className={index === 0 ? "lg:col-span-2" : undefined}>
            <article className="flex h-full flex-col gap-5 rounded-xl border-2 border-line bg-white p-4 shadow-[var(--shadow-card)] sm:flex-row sm:p-5">
              <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden rounded-lg sm:w-40">
                <Image src={leader.photo} alt={`Portrait of ${leader.name}`} fill sizes="(min-width: 640px) 160px, 80vw" className="object-cover object-top" />
              </div>
              <div className="flex flex-1 flex-col gap-2 py-1">
                <div className={index === 0 ? "flex flex-col gap-2 lg:flex-row lg:items-start lg:justify-between lg:gap-6" : "flex flex-col gap-2"}>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-xl font-medium leading-tight text-ink">{leader.name}</h3>
                    <p className="text-sm font-medium text-brand">{leader.role}</p>
                  </div>
                  <p className={index === 0 ? "text-sm text-muted lg:text-right" : "text-sm text-muted"}>{leader.background}</p>
                </div>
                <ul className={`mt-1 grid gap-2 text-sm leading-relaxed text-ink-2 ${index === 0 ? "lg:grid-cols-2 lg:gap-x-8" : ""}`}>
                  {leader.details.map((detail) => <li key={detail} className="flex gap-2"><span aria-hidden="true" className="text-brand">•</span><span>{detail}</span></li>)}
                </ul>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  </section>
);
