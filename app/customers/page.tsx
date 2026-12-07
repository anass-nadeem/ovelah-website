import Image from "next/image";
import Link from "@/components/ui/CampaignLink";
import Container from "@/components/ui/Container";
import { DemoCTA, PageIntro } from "@/components/ui/Marketing";
import { constructMetadata } from "@/lib/seo";
export const metadata = constructMetadata({ title: "Customer Story | Engineering & Maintenance Operations | Ovelah", description: "Explore how Infinity Engineering Solutions uses Ovelah to connect clients, sites, jobs, quotations and invoicing in its maintenance operations.", url: "https://ovelah.com/customers" });
export default function CustomersPage() {
  return <main>
    <PageIntro eyebrow="Customer story" title="Built with real operations in view." description="Explore the connected workflow used by Infinity Engineering Solutions. A practical example for maintenance businesses considering a clearer way to manage the work." />
    <section className="section">
      <Container>
        <div className="proof-panel">
          <div>
            <p className="eyebrow">Engineering & maintenance</p>
            <h2>Infinity Engineering Solutions</h2>
            <p>Clients, individual service locations, jobs, quotations and invoices organised in one operational workspace.</p>
            <p>Start with their workflow, then explore how your team’s handovers could look in a tailored demo.</p>
            <Link href="/clients/infinity-engineering-solutions" className="button button-dark">Explore the workflow</Link>
          </div>
          <div className="proof-visual">
            <Image src="/infinity-logo.png" alt="Infinity Engineering Solutions" width={260} height={110} sizes="260px" />
            <div className="proof-chain">
              <span>Clients & locations</span>
              <span>Jobs & quotations</span>
              <span>Invoices & balances</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
    <DemoCTA />
  </main>;
}
