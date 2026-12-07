import Link from "@/components/ui/CampaignLink";
import Container from "@/components/ui/Container";
import { DemoCTA, PageIntro } from "@/components/ui/Marketing";
import { industries } from "@/lib/data/marketing";
import { constructMetadata } from "@/lib/seo";
export const metadata = constructMetadata({ title: "Software for UK HVAC, Engineering & MEP Contractors | Ovelah", description: "Explore Ovelah for HVAC, electrical, engineering maintenance, MEP and facilities management businesses. Clients, sites, jobs and billing connected.", url: "https://ovelah.com/industries" });
export default function IndustriesPage() {
  return <main>
    <PageIntro eyebrow="Your industry" title="Built around work that happens on site." description="Different trades. A familiar operational challenge: keeping customer sites, job details and commercial records together." />
    <section className="section">
      <Container>
        <div className="content-grid">{industries.map(industry => <article key={industry.slug} className="content-card">
          <p className="eyebrow">UK contractors</p>
          <h2>{industry.label}</h2>
          <p>{industry.intro}</p>
          <Link className="text-link" href={`/industries/${industry.slug}`}>Explore {industry.label.toLowerCase()}</Link>
        </article>)}</div>
      </Container>
    </section>
    <DemoCTA />
  </main>;
}
