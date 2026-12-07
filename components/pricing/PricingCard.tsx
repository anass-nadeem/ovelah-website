import Link from "@/components/ui/CampaignLink";
import { site } from "@/lib/site";
export default function PricingCard() {
  return <div className="pricing-card">
    <div className="pricing-summary">
      <p className="eyebrow">One connected platform</p>
      <h2>Built around your operations.</h2>
      <div className="price">
        <span>From</span>
        <strong>£{site.startingPrice}</strong>
        <span>/ month</span>
      </div>
      <p>Business pricing in GBP, excluding applicable taxes. Your quote confirms the complete scope and amount payable.</p>
      <Link href="/contact?interest=pricing" className="button button-dark">Discuss your requirements</Link>
      <p className="mt-4">1-month free trial. No payment card required.</p>
    </div>
    <div className="pricing-inclusions">
      <h3>The operational essentials</h3>
      <ul className="feature-list">{["Client and site records", "Job management", "Quotations and invoice records", "Expenses and assets", "Balances and reporting", "Product hosting on Oracle infrastructure in London"].map(item => <li key={item}>{item}</li>)}</ul>
      <p className="pricing-note">Included users, locations, job volume and support arrangements are specified in your quote. Migration and training are quoted separately where required.</p>
    </div>
  </div>;
}
