import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Card";
import { TalentNetwork } from "@/components/ui/TalentNetwork";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "IT Staff Augmentation",
  description: "Find engineer-screened AI, software, cloud, cybersecurity and data talent with Wise Work's flexible IT staff augmentation services.",
};

const skills = [
  { title: "AI and application development", body: "Gen AI, AI agents, Java, .NET, Python, web and mobile development." },
  { title: "Databases and integration", body: "Oracle, SQL Server, PostgreSQL, APIs, messaging and enterprise integration." },
  { title: "Cybersecurity and AI security", body: "Security operations, testing, DevSecOps, cloud security and identity management." },
  { title: "Cloud and infrastructure", body: "AWS, Azure, Oracle Cloud, DevOps, SRE, servers, networks and onsite support." },
  { title: "Data and AI engineering", body: "Data pipelines, lakehouses, analytics, business intelligence and machine learning." },
  { title: "QA, analysts and delivery", body: "AI-assisted testing, business analysis, project leadership and application support." },
];

const models = [
  ["Contract staffing", "Cover a skills gap or a busy period", "You", "Hourly by role"],
  ["Contract-to-hire", "Work together before hiring directly", "You", "Hourly until transfer"],
  ["Dedicated team", "Develop and support a product over time", "Our lead follows your priorities", "Hourly by role"],
  ["Project delivery", "Deliver a project with a defined scope", "Wise Work", "Fixed price per milestone"],
];

const steps = [
  ["Understand", "Define the role, skills, seniority, location, duration and budget."],
  ["Source", "Find candidates through referrals, direct outreach and our academic network."],
  ["Screen", "Review experience, availability and fit."],
  ["Technical review", "Our engineers assess skills and communication."],
  ["Interview", "Meet a shortlist with screening notes and skill ratings."],
  ["Onboard", "Complete checks and paperwork, with a first-week check-in."],
];

const wrap = "mx-auto max-w-[1297px] px-5 sm:px-8 lg:px-16";
const heading = "mt-4 text-4xl font-medium leading-[1.08] tracking-[-0.04em] sm:text-5xl";

export default function Page() {
  return (
    <main className="overflow-x-clip">
      <section className={`${wrap} grid items-center gap-6 pt-32 pb-12 md:grid-cols-2 lg:pt-40 lg:pb-20`}>
        <Reveal>
          <Eyebrow>Wise Work Tech Talent</Eyebrow>
          <h1 className="mt-5 text-[clamp(2.35rem,10.5vw,4.75rem)] leading-[1.02] tracking-[-0.055em] md:text-[5.35vw] xl:text-[72px]">
            IT Staff <span className="block text-brand">Augmentation</span>
          </h1>
          <p className="my-7 max-w-[470px] text-lg leading-relaxed text-ink/65">
            Add specialists to your team in India, Saudi Arabia or the USA. Our engineers test each candidate against the skills your project needs.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Button href="/book-a-call" withPhone>Book a call</Button>
            <a href="#skills" className="font-medium hover:text-brand">Explore skills ↓</a>
          </div>
        </Reveal>
        <Reveal delay={0.12}><TalentNetwork /></Reveal>
      </section>

      <section id="skills" className="scroll-mt-20 bg-white/75">
        <div className={`${wrap} grid gap-10 py-16 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-24`}>
          <div>
            <Eyebrow>Technical expertise</Eyebrow>
            <h2 className={heading}>Who do you need on your team?</h2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink/65">Explore the roles and technologies we cover for onsite and remote work.</p>
          </div>
          <div className="divide-y divide-black/10 border-y border-black/10">
            {skills.map(({ title, body }, i) => (
              <details key={title} name="skills" open={i === 0} className="group">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-lg font-medium tracking-tight group-open:text-brand hover:text-brand sm:text-xl [&::-webkit-details-marker]:hidden">
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                  {title}
                  <span aria-hidden className="ml-auto text-2xl font-light transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-lg px-8 pb-6 leading-relaxed text-ink/65">{body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${wrap} py-16 lg:py-24`}>
        <Eyebrow>Ways to engage</Eyebrow>
        <h2 className={heading}>How much do you want to manage?</h2>
        <div className="mt-10 divide-y divide-black/10 border-b border-black/10">
          <div className="hidden grid-cols-[1.1fr_1.5fr_1fr_1fr] gap-6 pb-4 font-mono text-xs tracking-wide text-muted uppercase md:grid">
            <span>Model</span><span>Best for</span><span>Who leads</span><span>Billing</span>
          </div>
          {models.map(([model, use, lead, rate]) => (
            <div key={model} className="grid items-center gap-2 py-6 text-ink/70 md:grid-cols-[1.1fr_1.5fr_1fr_1fr] md:gap-6">
              <h3 className="text-xl font-medium tracking-tight text-ink">{model}</h3>
              <p>{use}</p>
              <p><span className="font-medium md:hidden">Who leads · </span>{lead}</p>
              <p><span className="font-medium md:hidden">Billing · </span>{rate}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-ink/70"><strong className="font-medium text-ink">Need a specific technology stack?</strong> With Hire-Train-Deploy, we train new hires on your tools before they join.</p>
      </section>

      <section className="bg-gradient-to-b from-blue-50 to-white">
        <div className={`${wrap} py-16 lg:py-24`}>
          <Eyebrow>How we hire</Eyebrow>
          <h2 className={heading}>From role to first day</h2>
          <ol className="mt-12 lg:grid lg:grid-cols-6">
            {steps.map(([title, body], i) => (
              <li key={title} className="relative pb-7 pl-14 last:pb-0 before:absolute before:top-5 before:left-5 before:h-full before:w-px before:bg-brand/30 last:before:hidden lg:px-0 lg:pt-16 lg:pr-5 lg:pb-0 lg:before:h-px lg:before:w-full">
                <span className="absolute top-0 left-0 grid size-10 place-items-center rounded-full bg-brand font-mono text-sm text-white shadow-[var(--shadow-cta)]">0{i + 1}</span>
                <h3 className="text-lg font-medium">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink/65">{body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 grid gap-10 border-t border-black/10 pt-12 md:grid-cols-2 lg:gap-24">
            <div>
              <Eyebrow>Target turnaround</Eyebrow>
              <dl className="my-6 flex gap-8 sm:gap-14">
                {[["First shortlist", "3–5", "business days"], ["Joining", "2–6", "weeks"]].map(([label, value, unit]) => (
                  <div key={label}>
                    <dt className="font-medium">{label}</dt>
                    <dd><span className="my-2 block text-5xl tracking-tight text-brand sm:text-6xl">{value}</span>{unit}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm leading-relaxed text-ink/60">Targets depend on the role, location, notice period, your feedback and the signed agreement.</p>
            </div>
            <div>
              <h2 className="text-3xl font-medium tracking-tight">After your new hire joins</h2>
              <p className="my-6 leading-relaxed text-ink/65">Your account manager checks in monthly. We handle payroll and employment paperwork for our staff and help find a replacement when needed.</p>
              <Button href="/book-a-call">Discuss a role →</Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
