import Link from "@/components/ui/CampaignLink";
import Container from "@/components/ui/Container";
import { Breadcrumbs, DemoCTA, PageIntro, ProductScreenshot } from "@/components/ui/Marketing";
import StructuredData from "@/components/ui/StructuredData";
import type { SectorPage as SectorContent } from "@/lib/data/marketing";
import { site } from "@/lib/site";
export default function SectorPage({ content, category }: {
  content: SectorContent;
  category: "industries" | "solutions";
}) {
  const parent = category === "industries" ? "Industries" : "Solutions";
  return <main>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: site.url }, { "@type": "ListItem", position: 2, name: parent, item: `${site.url}/${category}` }, { "@type": "ListItem", position: 3, name: content.label, item: `${site.url}/${category}/${content.slug}` }] }} />
    <PageIntro eyebrow={content.label} title={content.title} description={content.description}>
      <div className="button-row">
        <Link className="button button-dark" href={`/contact?interest=${encodeURIComponent(content.label)}`}>Book a tailored demo</Link>
        <Link className="button button-outline" href="/pricing">See pricing</Link>
      </div>
    </PageIntro>
    <section className="section">
      <Container>
        <Breadcrumbs items={[{ label: parent, href: `/${category}` }, { label: content.label }]} />
        <div className="section-heading">
          <p className="eyebrow">The everyday challenge</p>
          <h2>{content.headline}</h2>
          <p>{content.intro}</p>
        </div>
        <div className="problem-grid">{content.challenges.map(([title, text]) => <article className="problem-card" key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>)}</div>
      </Container>
    </section>
    <section className="section section-soft">
      <Container>
        <div className="two-column">
          <div>
            <p className="eyebrow">How Ovelah fits</p>
            <h2>{content.featureTitle}</h2>
            <ul className="feature-list">{content.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
          </div>
          <ProductScreenshot src={content.image} alt={`Ovelah interface for ${content.label.toLowerCase()}`} />
        </div>
      </Container>
    </section>
    <section className="section">
      <Container>
        <div className="two-column">
          <div>
            <p className="eyebrow">A useful first conversation</p>
            <h2>Start with your actual workflow.</h2>
          </div>
          <div>
            <p>{content.fit}</p>
            <p>Product hosting is on Oracle infrastructure in London. Ovelah operates from Pakistan; data processing and support arrangements should be reviewed before onboarding.</p>
            <Link className="text-link" href="/security">Read about hosting and data</Link>
          </div>
        </div>
      </Container>
    </section>
    <DemoCTA title={`See Ovelah for your ${category === "industries" ? "business" : "workflow"}.`} />
  </main>;
}
