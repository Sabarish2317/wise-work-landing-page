import type { Metadata } from "next";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { INDUSTRIES } from "@/content/site";

export const metadata: Metadata = {
  title: "Cybersecurity & Secure AI Services",
  description: "Security advisory, testing, secure AI, cloud security, incident response and threat research from Wise Work.",
};

const capabilities = [
  { title: "Security strategy & advisory", body: "Strengthen your security direction with virtual CISO support, risk assessments, policy guidance and readiness planning.", tags: ["vCISO", "Risk & governance", "Readiness"] },
  { title: "Security assessment & testing", body: "Find and prioritize weaknesses through authorized vulnerability assessments and penetration testing across applications, APIs, networks and cloud environments.", tags: ["Application & API", "Cloud & network", "Penetration testing"] },
  { title: "AI & LLM security", body: "Review the security of AI applications, including large language models, retrieval workflows and agentic systems.", tags: ["LLM security", "RAG", "AI agents"] },
  { title: "Secure engineering & cloud", body: "Build security into software delivery and cloud environments through secure engineering, DevSecOps and security testing across releases.", tags: ["DevSecOps", "Cloud security", "Secure delivery"] },
  { title: "Monitoring & incident response", body: "Support security operations with SOC monitoring and triage, incident response and digital forensics, scoped to your requirements.", tags: ["SOC", "Incident response", "Forensics"] },
  { title: "Threat research & security IP", body: "Investigate threats through malware analysis and reverse engineering, and develop security innovation with Patent Gym™.", tags: ["Threat research", "Malware analysis", "Security IP"] },
];
const approach = [
  { title: "Discover", body: "Understand your environment, priorities and security challenges." },
  { title: "Scope", body: "Agree on objectives, authorized environments and deliverables." },
  { title: "Deliver", body: "Carry out the agreed assessment, engineering or response work." },
  { title: "Improve", body: "Review findings and plan practical next steps with your team." },
];

function ShieldIcon() {
  return <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" className="size-8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M24 5 39 11v11c0 9-5.7 16.2-15 21C14.7 38.2 9 31 9 22V11L24 5Z"/><path d="m17.5 24 4.5 4.5 9-10"/></svg>;
}

export default function CybersecurityPage() {
  return <main className="relative overflow-x-clip">
    <PageHero eyebrow="Cybersecurity & Secure AI" title={["Security for the", "AI-powered enterprise"]} body="Protect the systems, data and AI applications your business relies on. From strategy and testing to secure engineering and response, we help you move forward with confidence.">
      <Button href="/book-a-call" withPhone>Talk to our team</Button>
      <Button href="#capabilities" variant="light">Explore our services <span aria-hidden>↓</span></Button>
    </PageHero>

    <section id="capabilities" className="scroll-mt-24 px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto flex max-w-[1169px] flex-col gap-10">
        <SectionHeading eyebrow="Our capabilities" title="Security across your environment" description="Practical services for every stage, from identifying risk to responding to threats." />
        <Stagger className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {capabilities.map((item,index)=><StaggerItem key={item.title}><Card className="flex h-full flex-col gap-6 p-6 transition-transform duration-500 hover:-translate-y-1 sm:p-7">
            <div className="flex items-center justify-between"><span className="grid size-14 place-items-center rounded-2xl bg-brand/10 text-brand"><ShieldIcon /></span><span className="font-mono text-sm text-muted">{String(index+1).padStart(2,"0")}</span></div>
            <div className="space-y-3"><h3 className="text-[22px] leading-tight font-medium tracking-tight text-ink">{item.title}</h3><p className="text-[15px] leading-relaxed text-muted">{item.body}</p></div>
            <ul className="mt-auto flex flex-wrap gap-2">{item.tags.map(tag=><li key={tag} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs text-ink">{tag}</li>)}</ul>
          </Card></StaggerItem>)}
        </Stagger>
      </div>
    </section>

    <section className="px-4 py-12 sm:px-8 sm:py-16 lg:px-16">
      <div className="mx-auto max-w-[1169px]"><Reveal><Card className="overflow-hidden p-6 sm:p-10 lg:p-12"><div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="space-y-4"><Eyebrow>How we work</Eyebrow><h2 className="text-[30px] leading-[1.1] font-medium tracking-[-0.03em] sm:text-[40px]">A clear path from discovery to improvement.</h2><p className="max-w-[440px] text-base leading-relaxed text-muted">Every engagement starts with your needs. We define the work together, with clear authorization and deliverables for security testing.</p></div>
        <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2">{approach.map((step,index)=><li key={step.title} className="border-t border-line pt-4"><span className="font-mono text-sm text-brand">{String(index+1).padStart(2,"0")}</span><h3 className="mt-2 text-xl font-medium">{step.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-muted">{step.body}</p></li>)}</ol>
      </div></Card></Reveal></div>
    </section>

    <section className="px-4 py-12 sm:px-8 sm:py-16 lg:px-16"><div className="mx-auto flex max-w-[1169px] flex-col items-center gap-8">
      <SectionHeading eyebrow="Industries" title="Security for real-world operations" description="Supporting organizations across industries with services tailored to their environment and priorities." />
      <Reveal><ul className="flex max-w-[800px] flex-wrap justify-center gap-2">{INDUSTRIES.map(industry=><li key={industry} className="rounded-full border border-line bg-white px-5 py-2.5 text-base text-ink">{industry}</li>)}</ul></Reveal>
    </div></section>

    <section className="px-4 pt-8 pb-20 sm:px-8 sm:pb-28 lg:px-16"><Reveal className="mx-auto max-w-[1169px]"><Card className="relative overflow-hidden px-6 py-12 text-center sm:px-12 sm:py-16"><div aria-hidden className="pointer-events-none absolute inset-x-1/4 -top-32 h-64 rounded-full bg-brand/10 blur-3xl"/><div className="relative mx-auto flex max-w-[620px] flex-col items-center gap-5"><Eyebrow>Start a conversation</Eyebrow><h2 className="text-[30px] leading-[1.1] font-medium tracking-[-0.03em] sm:text-[42px]">Let’s build a more secure future.</h2><p className="text-base leading-relaxed text-muted sm:text-lg">Tell us about your security challenges and we’ll help you explore the right next steps.</p><Button href="/book-a-call" withPhone>Book a call</Button></div></Card></Reveal></section>
  </main>;
}
