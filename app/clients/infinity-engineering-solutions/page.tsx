import Link from "@/components/ui/CampaignLink";
import Container from "@/components/ui/Container";
import { Breadcrumbs, DemoCTA, PageIntro, ProductScreenshot } from "@/components/ui/Marketing";
import { constructMetadata } from "@/lib/seo";
export const metadata = constructMetadata({ title: "Infinity Engineering Solutions Customer Story | Ovelah", description: "A look at Infinity Engineering Solutions’ Ovelah workflow: client and site records, jobs, quotations, service information, invoicing and balances.", url: "https://ovelah.com/clients/infinity-engineering-solutions" });
const workflow = [
  { title: "Client & location", text: "The customer and its individual service locations provide the context for the work." },
  { title: "Job record", text: "The requirements and work details are held against the relevant client and site." },
  { title: "Quotation", text: "The commercial estimate is prepared around the work requested." },
  { title: "Service information", text: "The completed work and supporting details inform the office’s next steps." },
  { title: "Invoice", text: "The commercial record stays connected to the job and quotation." },
  { title: "Balances", text: "The customer account provides a view of invoicing and outstanding balances." },
];
export default function InfinityCaseStudy() {
  return <main>
    <PageIntro eyebrow="Customer workflow" title="Infinity Engineering Solutions" description="Connecting engineering and maintenance work with the commercial records around it." />
    <section className="section">
      <Container>
        <Breadcrumbs items={[{ label: "Customers", href: "/customers" }, { label: "Infinity Engineering Solutions" }]} />
        <div className="two-column">
          <div>
            <p className="eyebrow">The operational challenge</p>
            <h2>Several sites.<br />One connected record.</h2>
          </div>
          <div>
            <p>Engineering and maintenance work depends on knowing who the customer is, where the work belongs and how the completed job will be billed.</p>
            <p>Infinity Engineering Solutions uses Ovelah to organise those client, location, job, quotation and invoice records together, with expenses, assets and balances around the operational workflow.</p>
            <a className="text-link" href="https://www.infinityies.com/" target="_blank" rel="noopener noreferrer">Visit Infinity Engineering Solutions</a>
          </div>
        </div>
      </Container>
    </section>
    <section className="section section-soft">
      <Container>
        <ProductScreenshot src="/ui-jobs.png" alt="Ovelah job register illustrating the connected maintenance workflow" priority />
        <p className="pricing-note">Product interface shown for illustration. Records displayed in screenshots are not evidence of measured customer outcomes.</p>
      </Container>
    </section>
    <section className="section">
      <Container>
        <div className="section-heading">
          <p className="eyebrow">How the records fit together</p>
          <h2>The customer-to-invoice workflow.</h2>
        </div>
        <div className="case-flow">{workflow.map(item => <article key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>)}</div>
        <p className="case-disclosure">Every contractor works differently. This story describes an existing workflow and does not promise a particular saving, return on investment or result. We will discuss your requirements separately.</p>
        <div className="button-row">
          <Link className="button button-outline" href="/platform">Explore the platform</Link>
        </div>
      </Container>
    </section>
    <DemoCTA title="What would your connected workflow look like?" />
  </main>;
}
