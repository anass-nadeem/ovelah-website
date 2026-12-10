import Link from "@/components/ui/CampaignLink";
import Container from "@/components/ui/Container";
import { DemoCTA, PageIntro } from "@/components/ui/Marketing";
import { solutions } from "@/lib/data/marketing";
import { constructMetadata } from "@/lib/seo";
export const metadata = constructMetadata({ title: "Job, Quotation & Invoicing Software | Ovelah", description: "Keep service jobs, quotations and invoices connected to the right client and site. Explore practical software workflows for UK maintenance contractors.", url: "https://ovelah.com/solutions" });
export default function SolutionsPage() {
  return <main>
    <PageIntro eyebrow="Solutions" title="Make the handovers simpler." description="From the request arriving in the office to the invoice reaching the customer, keep the details connected to the job." />
    <section className="section">
      <Container>
        <div className="content-grid">{solutions.map(solution => <article key={solution.slug} className="content-card">
          <p className="eyebrow">Connected workflow</p>
          <h2>{solution.label}</h2>
          <p>{solution.intro}</p>
          <Link className="text-link" href={`/solutions/${solution.slug}`}>Explore the workflow</Link>
        </article>)}<article className="content-card">
            <p className="eyebrow">The whole picture</p>
            <h2>Clients, sites & costs</h2>
            <p>Keep customer and location records, expenses, assets and balances alongside the jobs they support.</p>
            <Link className="text-link" href="/platform">Explore the platform</Link>
          </article>
        </div>
      </Container>
    </section>
    <DemoCTA />
  </main>;
}
