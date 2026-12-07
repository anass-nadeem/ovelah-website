import Container from "@/components/ui/Container";
import { DemoCTA, PageIntro } from "@/components/ui/Marketing";
import PricingCard from "@/components/pricing/PricingCard";
import FaqAccordion from "@/components/home/FaqAccordion";
import { pricingFaqs } from "@/lib/site";
import { constructMetadata } from "@/lib/seo";
export const metadata = constructMetadata({ title: "Contractor Software Pricing | From £49/month | Ovelah", description: "Ovelah business subscriptions start from £49 per month, excluding applicable taxes. Get a written quote for your team. One-month free trial, no card required.", url: "https://ovelah.com/pricing" });
export default function PricingPage() {
  return <main>
    <PageIntro eyebrow="Straightforward business pricing" title="A clear quote. A practical starting point." description="From £49 per month, with the scope agreed around your users and operational needs. Know what is included before you commit." />
    <section className="section">
      <Container>
        <PricingCard />
        <p className="pricing-note">Monthly and annual arrangements are available. Annual terms are agreed in writing; no automatic discount is advertised. This service is offered to business customers.</p>
      </Container>
    </section>
    <section className="section section-soft">
      <Container>
        <div className="section-heading">
          <p className="eyebrow">How your quote is prepared</p>
          <h2>Start with what your team needs.</h2>
        </div>
        <div className="content-grid">{[{ title: "Your people", text: "The number of office users, managers and other team members who need access." }, { title: "Your operations", text: "The client and site structure, expected job volume and reporting requirements." }, { title: "Your onboarding", text: "Any agreed data migration, configuration or training. Separate charges are made clear in advance." }].map(item => <article key={item.title} className="content-card">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>)}</div>
      </Container>
    </section>
    <section className="section">
      <Container>
        <div className="faq-layout">
          <div>
            <p className="eyebrow">The commercial details</p>
            <h2>Good questions.<br />Clear answers.</h2>
          </div>
          <FaqAccordion faqs={pricingFaqs} />
        </div>
      </Container>
    </section>
    <DemoCTA title="Let’s work out the right fit." description="Tell us your team size and the way you work. We’ll explain the scope, costs and next steps." />
  </main>;
}
