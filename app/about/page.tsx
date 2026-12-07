import Link from "@/components/ui/CampaignLink";
import Container from "@/components/ui/Container";
import { DemoCTA, PageIntro } from "@/components/ui/Marketing";
import { constructMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
export const metadata = constructMetadata({ title: "About Ovelah | Practical Software for UK Contractors", description: "Ovelah builds connected job, quotation and invoice workflows for maintenance businesses. Based in Islamabad, with product hosting on Oracle infrastructure in London.", url: "https://ovelah.com/about" });
export default function AboutPage() {
  return <main>
    <PageIntro eyebrow="About Ovelah" title="Software built around a real working day." description="A customer calls. A job needs arranging. A quotation needs preparing. An invoice needs sending. We believe those tasks should share the same context." />
    <section className="section">
      <Container>
        <div className="two-column">
          <div>
            <p className="eyebrow">Where the product started</p>
            <h2>Close to the work.<br />Focused on the handovers.</h2>
          </div>
          <div>
            <p>Ovelah grew alongside the engineering and maintenance workflows of Infinity Engineering Solutions. The focus was practical: keep client, site, job and financial records connected.</p>
            <p>That remains the product’s purpose. Give the office a clear record of the work, without forcing everyday information into disconnected files.</p>
            <Link className="text-link" href="/clients/infinity-engineering-solutions">Explore the customer workflow</Link>
          </div>
        </div>
      </Container>
    </section>
    <section className="section section-soft">
      <Container>
        <div className="content-grid">{[{ title: "A connected foundation", text: "The client, the location and the job belong together. Commercial records should keep that context." }, { title: "A useful conversation", text: "We start with how your business actually operates, and discuss what fits and what needs further work." }, { title: "Clear expectations", text: "The scope, price, support and data arrangements should be understood before onboarding begins." }].map(item => <article className="content-card" key={item.title}>
          <h2>{item.title}</h2>
          <p>{item.text}</p>
        </article>)}</div>
      </Container>
    </section>
    <section className="section">
      <Container>
        <div className="two-column">
          <div>
            <p className="eyebrow">Working with UK businesses</p>
            <h2>Open about where we work.</h2>
          </div>
          <div>
            <p>Ovelah operates from {site.location}. The product is hosted on {site.productHosting}. Support and administration may involve access from Pakistan, so UK hosting should not be read as a promise that all processing stays in the UK.</p>
            <p>We welcome conversations with UK HVAC, electrical, engineering and MEP contractors. Demos, onboarding requirements and support arrangements are agreed directly.</p>
            <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
      </Container>
    </section>
    <DemoCTA />
  </main>;
}
