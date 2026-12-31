import { constructMetadata } from "@/lib/seo";
import "@/components/restored/industry.css";
import Image from "next/image";
import Link from "@/components/ui/CampaignLink";
import StructuredData from "@/components/ui/StructuredData";
export const metadata = constructMetadata({
  title: "Commercial Refrigeration Job Management Software | Ovelah",
  description:
    "Connect commercial refrigeration customers, sites, service jobs, quotations and invoices. Explore a cold-room job example and book a tailored Ovelah demo.",
  url: "https://ovelah.com/industries/refrigeration",
});
export default function Page() {
  return (
    <>
      {" "}
      <main>
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://ovelah.com",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Industries",
                item: "https://ovelah.com/industries",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: "Commercial refrigeration",
                item: "https://ovelah.com/industries/refrigeration",
              },
            ],
          }}
        />
        <section className="page-intro">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <p className="eyebrow">Commercial refrigeration</p>
            <h1 className="display-title">
              Commercial Refrigeration Job Management Software
            </h1>
            <p className="intro-copy">
              Connect commercial refrigeration customers, sites, service jobs,
              quotations and invoices. Explore a cold-room job example and book
              a tailored Ovelah demo.
            </p>
            <div className="button-row">
              <Link
                className="button button-dark"
                href="/contact?interest=Commercial%20refrigeration"
              >
                Book a tailored demo
              </Link>
              <Link className="button button-outline" href="/pricing">
                See pricing
              </Link>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <nav aria-label="Breadcrumb" className="breadcrumbs">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/industries">Industries</Link>
                </li>
                <li>
                  <span aria-current="page">Commercial refrigeration</span>
                </li>
              </ol>
            </nav>
            <div className="section-heading">
              <p className="eyebrow">The everyday challenge</p>
              <h2>A cooling problem needs a precise service record.</h2>
              <p>
                For contractors servicing cold rooms, display cabinets and
                commercial refrigeration equipment, the office needs to know
                which unit, which site and which work the customer has
                authorised.
              </p>
            </div>
            <div className="problem-grid">
              <article className="problem-card">
                <h3>Which unit at which branch?</h3>
                <p>
                  A customer name is not enough when several cabinets or cold
                  rooms share a site. Establish an equipment reference in your
                  working brief.
                </p>
              </article>
              <article className="problem-card">
                <h3>Investigation or repair?</h3>
                <p>
                  Keep an initial attendance, a proposed repair and a
                  maintenance visit distinct so a quotation does not imply that
                  work has been completed.
                </p>
              </article>
              <article className="problem-card">
                <h3>A return visit without context</h3>
                <p>
                  The next person needs the earlier findings and the agreed
                  scope, rather than another search through message threads.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="section section-soft">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="two-column">
              <div>
                <p className="eyebrow">How Ovelah fits</p>
                <h2>Connect the service request to its commercial records.</h2>
                <ul className="feature-list">
                  <li>Client and service-location records</li>
                  <li>Job requirements held with the work request</li>
                  <li>Quotations for proposed labour and materials</li>
                  <li>Invoices, expenses and customer balances in context</li>
                </ul>
              </div>
              <div className="product-window">
                <div className="window-bar">
                  <span className="window-mark" aria-hidden="true">
                    O
                  </span>
                  <span>Ovelah / Workspace</span>
                  <span className="window-private">Fictional demo records</span>
                </div>
                <div className="screenshot-body">
                  <Image
                    alt="Illustrative layout with fictional records: Ovelah interface for commercial refrigeration"
                    loading="lazy"
                    width="1440"
                    height="900"
                    className="product-screenshot"
                    sizes="(max-width: 768px) 100vw, 1100px"
                    src="/images/demo-jobs.webp"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          className="section industry-guide"
          id="daily-workflow"
          aria-labelledby="daily-workflow-heading"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="section-heading">
              <p className="eyebrow">
                From the office brief to the customer handover
              </p>
              <h2 id="daily-workflow-heading">
                What a useful service workflow needs to cover.
              </h2>
            </div>
            <nav
              className="industry-jump-links"
              aria-label="Industry guide sections"
            >
              <a href="#daily-workflow">Daily workflow</a>
              <a href="#fictional-job">Fictional job example</a>
              <a href="#buyer-questions">Buyer questions</a>
              <a href="#contractor-resources">Free templates</a>
            </nav>
            <div className="industry-guide-sections">
              <article>
                <span className="eyebrow">01</span>
                <div>
                  <h3>Identify the cold room or cabinet before the visit</h3>
                  <p>
                    A commercial refrigeration contractor may look after several
                    units for one restaurant group, retailer or facilities
                    customer. A call about ‘the fridge’ needs a precise site and
                    equipment reference. Establish the reported symptom, the
                    customer&#39;s contact and the authorised attendance scope so
                    the office is not reconstructing the request from several
                    messages.
                  </p>
                  <p>
                    Ovelah connects the customer, service location and job
                    requirements. Its asset records provide an equipment-record
                    capability to explore in the demo. Bring examples of how you
                    identify cold rooms, display cabinets and condensing units
                    so we can verify the fields and record relationships you
                    need. We do not assume temperature monitoring, telemetry or
                    automatic alarm intake.
                  </p>
                </div>
              </article>
              <article>
                <span className="eyebrow">02</span>
                <div>
                  <h3>
                    Keep repeat attendances and maintenance history
                    understandable
                  </h3>
                  <p>
                    An initial investigation, a quoted repair and a planned
                    maintenance visit have different scopes. Keep the equipment
                    reference and earlier service-report reference consistent,
                    while recording what each attendance actually covered. A
                    return visit awaiting parts should not look like a completed
                    repair simply because a quotation has been sent.
                  </p>
                  <p>
                    Use a job record for the work request and prepare the
                    appropriate quotation against it. Keep the engineer&#39;s
                    findings and customer handover in your agreed reporting
                    process. Show us how you currently follow repeat faults,
                    maintenance visits and asset histories; document uploads,
                    automatic service reminders and recurring visit scheduling
                    need explicit verification.
                  </p>
                </div>
              </article>
              <article>
                <span className="eyebrow">03</span>
                <div>
                  <h3>
                    Separate customer reporting, refrigerant records and billing
                  </h3>
                  <p>
                    The customer needs a clear account of the visit: which
                    equipment was attended, what work was authorised, what was
                    done and what still needs a decision. Keep any required
                    refrigerant or other compliance records in the appropriate
                    process. A general service report or invoice does not
                    replace specialist records or the responsibilities of the
                    people carrying out the work.
                  </p>
                  <p>
                    Ovelah supports quotations, invoices, expenses and balances
                    around the job. After the office has the relevant report and
                    authorisation, it can prepare the commercial documents
                    without losing the customer and site context. F-gas
                    calculations, leak-check scheduling, compliance
                    certification and live temperature dashboards are not
                    advertised Ovelah features.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section
          className="section section-soft industry-example"
          id="fictional-job"
          aria-labelledby="fictional-job-heading"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="section-heading">
              <p className="eyebrow">
                Fictional example · supported record types
              </p>
              <h2 id="fictional-job-heading">
                A cold-room investigation followed by a separately authorised
                repair
              </h2>
              <p>
                An illustrative working example, not a customer result or a live
                product screen. Names and references are fictional.
              </p>
            </div>
            <div className="industry-example-grid">
              <dl>
                <div>
                  <dt>Customer</dt>
                  <dd>Alder Demo Food Stores</dd>
                </div>
                <div>
                  <dt>Site</dt>
                  <dd>Canal Street Store, Birmingham</dd>
                </div>
                <div>
                  <dt>Job</dt>
                  <dd>DEMO-REF-032 · reported cold-room cooling problem</dd>
                </div>
                <div>
                  <dt>Equipment reference in the working brief</dt>
                  <dd>DEMO-CR-01</dd>
                </div>
              </dl>
              <ol>
                <li>
                  <span aria-hidden="true">1</span>
                  <p>
                    Create the client and service location, then record the
                    reported problem and attendance requirement against a job.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">2</span>
                  <p>
                    The office receives the qualified engineer&#39;s findings using
                    the contractor&#39;s current reporting process. This example
                    does not prescribe a diagnosis or a repair.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">3</span>
                  <p>
                    Prepare a job quotation describing the recommended repair,
                    labour and materials. Obtain the customer&#39;s instruction
                    through the agreed process before treating that work as
                    authorised.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">4</span>
                  <p>
                    Keep the invoice for the authorised completed work, relevant
                    expenses and customer balance with the commercial records.
                    Preserve any required specialist records separately.
                  </p>
                </li>
              </ol>
            </div>
            <p className="industry-handover">
              <strong>The handover:</strong> The customer can distinguish the
              investigation from the proposed repair. Equipment and report
              references remain part of the contractor&#39;s working brief; no
              automated asset-history or compliance workflow is implied.
            </p>
          </div>
        </section>
        <section
          className="section industry-guide"
          id="buyer-questions"
          aria-labelledby="buyer-questions-heading"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="two-column industry-faq">
              <div>
                <p className="eyebrow">Questions to ask before buying</p>
                <h2 id="buyer-questions-heading">
                  Check the fit with your own paperwork.
                </h2>
                <p>
                  Bring anonymised or fictional examples to a tailored demo.
                  Confirm the supported process, any configuration and the full
                  scope in writing.
                </p>
                <Link className="text-link" href="/contact">
                  Book a workflow demonstration
                </Link>
              </div>
              <div className="faq-list">
                <details>
                  <summary>
                    Is this for commercial refrigeration contractors or
                    temperature monitoring?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    This page concerns managing customer, site, job and
                    commercial records for refrigeration service businesses.
                    Ovelah is not presented as a remote temperature-monitoring,
                    alarm or cold-chain sensor platform. Discuss any specialist
                    connection you need before agreeing scope.
                  </p>
                </details>
                <details>
                  <summary>
                    Does Ovelah provide F-gas compliance or leak-check
                    scheduling?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    No such capability is advertised. Keep the required
                    refrigerant records and qualified-engineer processes you
                    already use. An asset record, service report or invoice is
                    not a compliance certificate. Demonstrate your exact
                    requirements and agree any supported configuration before
                    relying on it.
                  </p>
                </details>
                <details>
                  <summary>
                    Can we keep records for several refrigeration units at one
                    customer site?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Ovelah supports customer sites and asset records. In your
                    demo, check the exact equipment fields, asset-to-site
                    relationships and history retrieval your business needs. Use
                    consistent equipment references in your existing working
                    brief in the meantime; automatic links are not assumed.
                  </p>
                </details>
                <details>
                  <summary>
                    Can we try a small number of service jobs?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    A one-month scoped trial is available with no card required.
                    Bring a fictional or anonymised request, quotation and
                    invoice. Business subscriptions start from £49 per month
                    excluding applicable taxes, with users, limits and setup
                    confirmed in writing.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </section>
        <section
          className="section section-soft industry-guide"
          id="contractor-resources"
          aria-labelledby="contractor-resources-heading"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="section-heading">
              <p className="eyebrow">Useful with your current process</p>
              <h2 id="contractor-resources-heading">
                Make the next handover easier to follow.
              </h2>
              <p>
                Free working documents to copy, adapt or print. These resources
                are separate from Ovelah product functionality and do not
                require a subscription.
              </p>
            </div>
            <div className="content-grid">
              <article className="content-card">
                <h3>Service report template</h3>
                <p>
                  Capture the request, equipment reference, work completed,
                  recommendations and customer handover in a clear visit record.
                </p>
                <Link
                  className="text-link"
                  href="/resources/service-report-template"
                >
                  Get the free service report template
                </Link>
              </article>
              <article className="content-card">
                <h3>Job-to-invoice checklist</h3>
                <p>
                  Check the instruction, visit evidence, costs and billing
                  details before preparing the commercial document.
                </p>
                <Link
                  className="text-link"
                  href="/resources/job-to-invoice-checklist"
                >
                  Use the job-to-invoice checklist
                </Link>
              </article>
            </div>
            <p className="industry-source">
              Check the official guidance and the requirements applicable where
              you work. This page describes an operational software workflow,
              not a compliance assessment.{" "}
              <a
                className="text-link"
                href="https://www.gov.uk/guidance/record-f-gas-in-equipment-you-own-or-service"
              >
                GOV.UK: recording F gas in equipment you own or service
              </a>
            </p>
          </div>
        </section>
        <section className="section">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="two-column">
              <div>
                <p className="eyebrow">A useful first conversation</p>
                <h2>Start with your actual workflow.</h2>
              </div>
              <div>
                <p>
                  Bring a fictional refrigeration call, a sample service report
                  and a quotation. We will follow the client, site and job
                  through the commercial handover and identify which equipment,
                  history and documentation requirements need verification.
                </p>
                <p>
                  Product hosting is on Oracle infrastructure in London. Ovelah
                  operates from Pakistan; data processing and support
                  arrangements should be reviewed before onboarding.
                </p>
                <Link className="text-link" href="/security">
                  Read about hosting and data
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="demo-banner">
              <div>
                <p className="eyebrow light">A clearer way to work</p>
                <h2>See Ovelah for your business.</h2>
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
