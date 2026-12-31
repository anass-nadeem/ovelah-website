import Link from "@/components/ui/CampaignLink";
import Container from "@/components/ui/Container";
import { DemoCTA, PageIntro, ProductScreenshot } from "@/components/ui/Marketing";
import WorkflowStepper from "@/components/home/WorkflowStepper";
import { constructMetadata } from "@/lib/seo";
export const metadata = constructMetadata({ title: "Contractor Job Management Platform | Ovelah", description: "Explore one connected workspace for client records, sites, jobs, quotations, invoices, expenses and balances. See how Ovelah fits your contracting business.", url: "https://ovelah.com/platform" });
const pillars = [
  { label: "Customer context", title: "A client can have many sites. Keep both clear.", text: "Organise the customer relationship separately from individual service locations. Keep each job connected to the right client and site.", image: "/images/demo-sites.webp", alt: "Customer locations in the Ovelah platform", items: ["Customer and contact records", "Separate site and location records", "Job context available to the office"] },
  { label: "Operational work", title: "Give the job a place to live.", text: "Keep requirements and job details together as work moves through the business. The quotation and invoice remain part of that operational context.", image: "/images/demo-jobs.webp", alt: "Job records in Ovelah", items: ["A consistent job record", "Quotations against the work required", "A connection between operations and billing"] },
  { label: "Commercial visibility", title: "The work and the numbers, together.", text: "Record quotations, invoices, expenses and assets in the same workspace, with customer balances available alongside the operational records.", image: "/images/demo-invoice.webp", alt: "Invoice information in Ovelah", items: ["Quotations and invoice records", "Expenses and asset information", "Customer balances and reporting"] },
];
export default function PlatformPage() {
  return <main>
    <PageIntro eyebrow="The Ovelah platform" title="One workspace. A clearer working day." description="Clients, sites, jobs, quotations and invoices, connected with the expenses, assets and balances around them. Practical software for UK contractors.">
      <div className="button-row">
        <Link className="button button-dark" href="/contact">See it in a demo</Link>
        <Link className="button button-outline" href="/pricing">View pricing</Link>
      </div>
    </PageIntro>{pillars.map((pillar, index) => <section className={`section ${index % 2 ? "section-soft" : ""}`} key={pillar.label}>
      <Container>
        <div className="two-column">
          <div>
            <p className="eyebrow">{pillar.label}</p>
            <h2>{pillar.title}</h2>
            <p>{pillar.text}</p>
            <ul className="feature-list">{pillar.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
          <ProductScreenshot src={pillar.image} alt={pillar.alt} priority={index === 0} />
        </div>
      </Container>
    </section>)}<section className="section section-soft">
      <Container>
        <div className="section-heading centred">
          <p className="eyebrow">Explore the connection</p>
          <h2>Follow the work through.</h2>
        </div>
        <WorkflowStepper />
      </Container>
    </section>
    <section className="section">
      <Container>
        <div className="two-column">
          <h2>Check the fit before you commit.</h2>
          <div>
            <p>Bring your current forms, quotations and invoice requirements to a demo. We will discuss your user numbers, site structure, reporting and onboarding needs.</p>
            <p>Accounting integrations, statutory certificates, Making Tax Digital and UK-only support access are not advertised capabilities. Ask us about anything your business depends on.</p>
            <Link className="text-link" href="/security">Review security and data arrangements</Link>
          </div>
        </div>
      </Container>
    </section>
    <DemoCTA />
  </main>;
}
