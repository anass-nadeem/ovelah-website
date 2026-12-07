import Image from "next/image";
import Link from "@/components/ui/CampaignLink";
import Container from "@/components/ui/Container";
import { DemoCTA } from "@/components/ui/Marketing";
import StructuredData from "@/components/ui/StructuredData";
import WorkflowStepper from "@/components/home/WorkflowStepper";
import FaqAccordion from "@/components/home/FaqAccordion";
import HeroWorkflowVisual from "@/components/home/HeroWorkflowVisual";
import { constructMetadata } from "@/lib/seo";
import { homeFaqs, site } from "@/lib/site";
export const metadata = constructMetadata({
  title: "Job Management Software for UK HVAC & Engineering Contractors | Ovelah",
  description: "Keep clients, sites, jobs, quotations and invoices connected. Job management software for UK HVAC and engineering contractors. From £49/month. Book a demo.",
  url: site.url,
});
const capabilities = [
  { title: "Every client. Every site.", text: "Keep the customer relationship and each service location connected, with the job history in context.", image: "/ui-locations.png", alt: "Ovelah location records linked to customer accounts", href: "/platform", label: "Clients & sites", wide: true },
  { title: "A job with the full picture.", text: "Give the office a clear record of what needs doing, where it belongs and how the work is progressing.", image: "/ui-jobs.png", alt: "Ovelah job register showing operational records", href: "/solutions/job-management", label: "Job management" },
  { title: "Quotations built on the details.", text: "Prepare a quotation against the job, with labour and materials recorded together.", image: "/ui-quotes_1.png", alt: "Quotation preparation in Ovelah", href: "/solutions/quotation-billing", label: "Quotations" },
  { title: "Completed work. Connected billing.", text: "Keep invoices, expenses and outstanding balances close to the work they relate to.", image: "/ui-invoice.png", alt: "Ovelah invoice record", href: "/solutions/quotation-billing", label: "Invoicing & balances", wide: true },
];
export default function Home() {
  return <main>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "Ovelah", applicationCategory: "BusinessApplication", operatingSystem: "Web browser", url: site.url, description: "Job, quotation and invoice management for HVAC and engineering contractors." }} />
    <section className="home-hero">
      <Container>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="label-rule" />For UK HVAC & engineering contractors</p>
            <h1>Keep the job moving.<br />
              <span>Right through<br className="hero-break" /> to invoice.</span>
            </h1>
            <p className="hero-description">Clients, sites, jobs, quotations and invoices. One connected workflow for the people in the office and the work out on site.</p>
            <div className="button-row">
              <Link href="/contact" className="button button-dark">Book your demo</Link>
              <Link href="#how-it-works" className="button button-outline">Explore the workflow</Link>
            </div>
            <p className="hero-note">1-month free trial <span aria-hidden="true">/</span> No card required <span aria-hidden="true">/</span> From £49/month*</p>
          </div>
          <HeroWorkflowVisual />
        </div>
        <div className="hero-footnote">
          <span>MADE FOR THE WAY CONTRACTORS WORK</span>
          <span>*Business pricing excludes applicable taxes. Final scope agreed in writing.</span>
        </div>
      </Container>
    </section>
    <section className="trust-strip">
      <Container>
        <div className="trust-row">
          <p>Built around real maintenance operations.<br />
            <strong>In daily use at Infinity Engineering Solutions.</strong>
          </p>
          <Image src="/infinity-logo.png" alt="Infinity Engineering Solutions" width={160} height={64} className="trust-logo" sizes="160px" />
          <Link className="text-link" href="/clients/infinity-engineering-solutions">Read their story</Link>
        </div>
      </Container>
    </section>
    <section className="section">
      <Container>
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">A familiar working day?</p>
            <h2>The work gets done.<br />The admin follows you home.</h2>
          </div>
          <p>When the details live in messages, spreadsheets and someone’s memory, every handover becomes another thing to chase.</p>
        </div>
        <div className="problem-grid">{[{ title: "The job is in a WhatsApp thread.", text: "The office needs an update. The engineer has the details. Neither has the whole picture.", tag: "Lost context" }, { title: "The quotation starts from scratch.", text: "Site details, labour and materials are copied between documents instead of travelling with the job.", tag: "Repeated admin" }, { title: "The invoice waits for the paperwork.", text: "Work is complete, but billing depends on collecting the missing information.", tag: "Slower handovers" }].map(item => <article key={item.tag} className="problem-card">
          <span className="small-label">{item.tag}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>)}</div>
      </Container>
    </section>
    <section id="how-it-works" className="section workflow-section">
      <Container>
        <div className="section-heading centred">
          <p className="eyebrow">The Ovelah workflow</p>
          <h2>A clear line from<br />request to revenue.</h2>
          <p>Each record belongs to the work before it. Explore how the pieces fit together.</p>
        </div>
        <WorkflowStepper />
      </Container>
    </section>
    <section className="section">
      <Container>
        <div className="section-heading split-heading">
          <div>
            <p className="eyebrow">Practical tools. Connected records.</p>
            <h2>The essentials,<br />working together.</h2>
          </div>
          <Link href="/platform" className="text-link">Explore the platform</Link>
        </div>
        <div className="capability-grid">{capabilities.map(item => <article key={item.title} className={`capability-card ${item.wide ? "capability-wide" : ""}`}>
          <div className="capability-copy">
            <p className="eyebrow">{item.label}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <Link href={item.href} className="text-link">Take a closer look</Link>
          </div>
          <div className="capability-image">
            <Image src={item.image} alt={item.alt} width={1200} height={750} sizes="(max-width: 768px) 100vw, 60vw" />
          </div>
        </article>)}</div>
        <div className="supporting-features">
          <div>
            <span className="feature-symbol" aria-hidden="true">+</span>
            <h3>Expenses & assets</h3>
            <p>Record job costs and the equipment behind the work.</p>
          </div>
          <div>
            <span className="feature-symbol" aria-hidden="true">=</span>
            <h3>Balances & reporting</h3>
            <p>Keep operational records and customer balances in view.</p>
          </div>
        </div>
      </Container>
    </section>
    <section className="section industry-section">
      <Container>
        <div className="section-heading">
          <p className="eyebrow">Your kind of work</p>
          <h2>For teams with places to be<br />and work to deliver.</h2>
        </div>
        <div className="industry-list">{[{ title: "HVAC & electrical", text: "Service visits, site histories and technical quotations.", href: "/industries/hvac-electrical", code: "HVAC" }, { title: "Engineering & maintenance", text: "Clients, jobs and service records kept in context.", href: "/industries/engineering-maintenance", code: "ENG" }, { title: "MEP contractors", text: "Job and cost control across mechanical, electrical and plumbing work.", href: "/industries/mep-contractors", code: "MEP" }, { title: "Facilities management", text: "Clearer records across buildings, branches and customer sites.", href: "/industries/facility-management", code: "FM" }].map(item => <Link href={item.href} className="industry-row" key={item.code}>
          <span className="industry-code">{item.code}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <span className="industry-link">Explore</span>
        </Link>)}</div>
      </Container>
    </section>
    <section className="section">
      <Container>
        <div className="proof-panel">
          <div>
            <p className="eyebrow">Built alongside a working business</p>
            <h2>Real operations.<br />A practical starting point.</h2>
            <p>Infinity Engineering Solutions uses Ovelah to organise clients, locations, jobs, quotations and invoicing across its engineering and maintenance work.</p>
            <p className="muted">See how client, site and commercial records fit together in a working maintenance business.</p>
            <Link href="/clients/infinity-engineering-solutions" className="button button-outline">See the customer workflow</Link>
          </div>
          <div className="proof-visual">
            <Image src="/infinity-logo.png" alt="Infinity Engineering Solutions" width={260} height={110} sizes="260px" />
            <div className="proof-chain">
              <span>Client & site</span>
              <span>Job & quotation</span>
              <span>Service record & invoice</span>
            </div>
            <p>Engineering & maintenance</p>
          </div>
        </div>
        <div className="assurance-row">
          <div>
            <strong>UK product hosting</strong>
            <span>Oracle infrastructure in London</span>
          </div>
          <div>
            <strong>Clear commercial terms</strong>
            <span>Scope and pricing agreed before you commit</span>
          </div>
          <div>
            <strong>Human conversations</strong>
            <span>A demo based on how your business works</span>
          </div>
          <Link href="/security" className="text-link">Security & data</Link>
        </div>
      </Container>
    </section>
    <section className="section faq-section">
      <Container>
        <div className="faq-layout">
          <div>
            <p className="eyebrow">Before we talk</p>
            <h2>A few things<br />you might ask.</h2>
            <p>Have something more specific in mind?</p>
            <a className="text-link" href={`mailto:${site.email}`}>Email the team</a>
          </div>
          <FaqAccordion faqs={homeFaqs} />
        </div>
      </Container>
    </section>
    <DemoCTA title="Your next job could come with less chasing." description="Tell us how your business works. We’ll walk through the jobs, quotations and invoices together." />
  </main>;
}
