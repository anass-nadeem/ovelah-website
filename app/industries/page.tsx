import { constructMetadata } from "@/lib/seo";
import "@/components/restored/industry.css";
import Link from "@/components/ui/CampaignLink";
export const metadata = constructMetadata({
  title: "UK Contractor Software by Industry | Ovelah",
  description:
    "Explore Ovelah workflows for UK HVAC, electrical, MEP, refrigeration, catering equipment and facilities contractors. Find industry examples and book a demo.",
  url: "https://ovelah.com/industries",
});
export default function Page() {
  return (
    <>
      {" "}
      <main>
        <section className="page-intro">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <p className="eyebrow">Your industry</p>
            <h1 className="display-title">
              Built around work that happens on site.
            </h1>
            <p className="intro-copy">
              Different trades. A familiar operational challenge: keeping
              customer sites, job details and commercial records together.
            </p>
          </div>
        </section>
        <section className="section">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="content-grid">
              <article className="content-card">
                <p className="eyebrow">UK contractors</p>
                <h2>HVAC &amp; electrical</h2>
                <p>
                  A customer can have several buildings, dozens of assets and a
                  long maintenance history. The job record needs to tell the
                  office which site the work belongs to before anyone starts
                  preparing the quotation.
                </p>
                <Link className="text-link" href="/industries/hvac-electrical">
                  Explore hvac &amp; electrical
                </Link>
              </article>
              <article className="content-card">
                <p className="eyebrow">UK contractors</p>
                <h2>Engineering &amp; maintenance</h2>
                <p>
                  Maintenance businesses depend on repeat customers and reliable
                  handovers. Keep the customer, location and commercial details
                  in context as work moves between the field and the office.
                </p>
                <Link
                  className="text-link"
                  href="/industries/engineering-maintenance"
                >
                  Explore engineering &amp; maintenance
                </Link>
              </article>
              <article className="content-card">
                <p className="eyebrow">UK contractors</p>
                <h2>Facilities management</h2>
                <p>
                  Whether you look after a group of branches or several client
                  properties, every request needs a precise place in the
                  records. Keep the parent customer separate from the individual
                  site without losing the connection.
                </p>
                <Link
                  className="text-link"
                  href="/industries/facility-management"
                >
                  Explore facilities management
                </Link>
              </article>
              <article className="content-card">
                <p className="eyebrow">UK contractors</p>
                <h2>MEP contractors</h2>
                <p>
                  MEP jobs combine several trades and a lot of information. The
                  quotation, site details and associated costs should be easy to
                  follow together as the work develops.
                </p>
                <Link className="text-link" href="/industries/mep-contractors">
                  Explore mep contractors
                </Link>
              </article>
              <article className="content-card">
                <p className="eyebrow">UK contractors</p>
                <h2>Commercial refrigeration</h2>
                <p>
                  For contractors servicing cold rooms, display cabinets and
                  commercial refrigeration equipment, the office needs to know
                  which unit, which site and which work the customer has
                  authorised.
                </p>
                <Link className="text-link" href="/industries/refrigeration">
                  Explore commercial refrigeration
                </Link>
              </article>
              <article className="content-card">
                <p className="eyebrow">UK contractors</p>
                <h2>Commercial catering equipment</h2>
                <p>
                  For businesses servicing commercial ovens, dishwashers and
                  kitchen equipment, the handover starts with the right
                  customer, kitchen, appliance reference and authorised
                  attendance scope.
                </p>
                <Link
                  className="text-link"
                  href="/industries/commercial-catering"
                >
                  Explore commercial catering equipment
                </Link>
              </article>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="demo-banner">
              <div>
                <p className="eyebrow light">A clearer way to work</p>
                <h2>Let’s connect your day-to-day operations.</h2>
                <p>
                  Bring your current workflow. We’ll show you where Ovelah could
                  make the handovers simpler.
                </p>
              </div>
              <div className="demo-banner-actions">
                <Link className="button button-lime" href="/contact">
                  Book your demo
                </Link>
                <span>1-month free trial. No card required.</span>
              </div>
            </div>
          </div>
        </section>
      </main>{" "}
    </>
  );
}
