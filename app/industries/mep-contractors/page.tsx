import { constructMetadata } from "@/lib/seo";
import "@/components/restored/industry.css";
import Image from "next/image";
import Link from "@/components/ui/CampaignLink";
import StructuredData from "@/components/ui/StructuredData";
export const metadata = constructMetadata({
  title: "MEP Contractor Job Management Software UK | Ovelah",
  description:
    "Connect MEP job scope, customer sites, quotations, costs and invoices. Explore a UK contractor workflow and agree reporting and variation requirements.",
  url: "https://ovelah.com/industries/mep-contractors",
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
                name: "MEP contractors",
                item: "https://ovelah.com/industries/mep-contractors",
              },
            ],
          }}
        />
        <section className="page-intro">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <p className="eyebrow">MEP contractors</p>
            <h1 className="display-title">
              MEP Contractor Job Management Software UK
            </h1>
            <p className="intro-copy">
              Connect MEP job scope, customer sites, quotations, costs and
              invoices. Explore a UK contractor workflow and agree reporting and
              variation requirements.
            </p>
            <div className="button-row">
              <Link
                className="button button-dark"
                href="/contact?interest=MEP%20contractors"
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
                  <span aria-current="page">MEP contractors</span>
                </li>
              </ol>
            </nav>
            <div className="section-heading">
              <p className="eyebrow">The everyday challenge</p>
              <h2>Keep the commercial detail close to the work.</h2>
              <p>
                MEP jobs combine several trades and a lot of information. The
                quotation, site details and associated costs should be easy to
                follow together as the work develops.
              </p>
            </div>
            <div className="problem-grid">
              <article className="problem-card">
                <h3>Cost records in different files</h3>
                <p>
                  Materials and other job expenses become harder to reconcile
                  when they sit outside the operational record.
                </p>
              </article>
              <article className="problem-card">
                <h3>Repeated quotation admin</h3>
                <p>
                  Copying job details between documents makes commercial
                  handovers take longer.
                </p>
              </article>
              <article className="problem-card">
                <h3>Unclear customer balances</h3>
                <p>
                  The office needs a consistent record of what has been invoiced
                  and what remains outstanding.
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
                <h2>A practical foundation for job and cost control.</h2>
                <ul className="feature-list">
                  <li>Jobs connected to the right customer and site</li>
                  <li>Quotations built around job requirements</li>
                  <li>Expenses and assets recorded alongside operations</li>
                  <li>Invoices and customer balances kept in context</li>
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
                    alt="Illustrative layout with fictional records: Ovelah interface for mep contractors"
                    loading="lazy"
                    width="1440"
                    height="900"
                    className="product-screenshot"
                    sizes="(max-width: 768px) 100vw, 1100px"
                    src="/images/demo-quotation.webp"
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
                  <h3>Make the work package clear before pricing it</h3>
                  <p>
                    A mechanical, electrical and plumbing contractor may receive
                    several requests for the same building: a pump replacement,
                    an electrical alteration and a separate plumbing repair.
                    Establish which customer is instructing each package, the
                    site it belongs to and exactly which work the quotation
                    covers. A site address does not identify the billable scope
                    on its own.
                  </p>
                  <p>
                    Ovelah holds the client, site, job requirements and
                    quotation together. Use a distinct job for a distinct scope
                    where that fits your process. Discuss purchase-order
                    references, work-package fields and authorisation records in
                    your demo. Do not assume that the system automatically
                    splits budgets or manages contractual approvals.
                  </p>
                </div>
              </article>
              <article>
                <span className="eyebrow">02</span>
                <div>
                  <h3>Keep maintenance evidence separate from variations</h3>
                  <p>
                    During a planned maintenance visit, an engineer might
                    identify a fault outside the agreed work. The customer
                    report should say what was inspected or completed, what
                    remains open and whether a new instruction is needed. A
                    recommendation should not disappear into a labour total or
                    be treated as an authorised variation.
                  </p>
                  <p>
                    Keep the visit report and equipment reference in your
                    established handover process. Ovelah includes job and asset
                    records, and quotations can describe the additional labour
                    and materials. Agree any asset-history links, document
                    storage and variation references explicitly. Ovelah is not
                    presented as a construction document-control system or a
                    substitute for the contractual notices your project
                    requires.
                  </p>
                </div>
              </article>
              <article>
                <span className="eyebrow">03</span>
                <div>
                  <h3>
                    Reconcile the commercial record before preparing the invoice
                  </h3>
                  <p>
                    For multi-trade work, check that the invoice describes the
                    correct package and that the supporting labour, materials
                    and expenses relate to that instruction. Keep an unresolved
                    recommendation visible rather than billing it as finished
                    work. A report for the facilities contact and an invoice for
                    the accounts team may need different information, even when
                    they concern the same visit.
                  </p>
                  <p>
                    Use Ovelah&#39;s quotations, expenses, invoices and customer
                    balances to keep the commercial context together. Agree
                    reporting requirements before purchase. Applications for
                    payment, retentions, CIS processing, staged valuations and
                    automatic accounting transfers are not assumed capabilities;
                    keep the tools and professional processes you currently use
                    for those tasks.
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
                A plant-room pump job with an additional recommendation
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
                  <dd>Birchwood Demo Property Services</dd>
                </div>
                <div>
                  <dt>Site</dt>
                  <dd>Market House, Leeds</dd>
                </div>
                <div>
                  <dt>Job</dt>
                  <dd>DEMO-MEP-014 · authorised pump replacement</dd>
                </div>
                <div>
                  <dt>Equipment reference in the working brief</dt>
                  <dd>DEMO-PUMP-04</dd>
                </div>
              </dl>
              <ol>
                <li>
                  <span aria-hidden="true">1</span>
                  <p>
                    Record the client, site and pump-replacement job
                    requirements. Prepare the quotation for the agreed labour
                    and materials.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">2</span>
                  <p>
                    Handle the customer&#39;s instruction through your established
                    approval process. The engineer&#39;s job sheet identifies the
                    authorised scope and the equipment reference.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">3</span>
                  <p>
                    The office receives a report of the completed replacement
                    and a separate recommendation for controls work. Prepare
                    another quotation for that recommendation rather than
                    silently adding it to completed work.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">4</span>
                  <p>
                    Record relevant expenses and prepare the invoice for the
                    authorised replacement. Review the customer balance
                    alongside the commercial records.
                  </p>
                </li>
              </ol>
            </div>
            <p className="industry-handover">
              <strong>The handover:</strong> The customer receives a clear
              distinction between the completed pump work and the controls
              recommendation awaiting an instruction. This is a fictional
              operational example, not a project valuation or a technical repair
              procedure.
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
                    What does MEP contractor software need to connect?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Start with the instructing customer, site, work scope and
                    commercial documents. Ovelah supports client, site, job,
                    quotation, expense, invoice and balance records. Test your
                    own work-package and reporting requirements in the demo
                    instead of assuming every construction process is included.
                  </p>
                </details>
                <details>
                  <summary>
                    Can we manage variations, retentions or applications for
                    payment?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    A quotation can set out additional proposed work, but
                    contractual variation approval, valuations, retentions and
                    applications for payment are separate requirements to
                    verify. We do not advertise specialist construction
                    accounting or CIS functionality. Agree the required process
                    in writing.
                  </p>
                </details>
                <details>
                  <summary>
                    How do maintenance reports and asset histories fit?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Use consistent equipment references and reports that
                    distinguish the authorised visit from follow-up
                    recommendations. Ovelah includes asset records, but the
                    exact site-history links, document handling and
                    customer-report format need a product demonstration. The
                    free template is usable in your existing process.
                  </p>
                </details>
                <details>
                  <summary>
                    Can we try one work package before moving historic records?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Yes. Discuss a scoped one-month trial around representative
                    jobs, with no card required. Historic imports, user
                    allowances and additional setup are agreed separately.
                    Starting business pricing is £49 per month excluding
                    applicable taxes; the written quote defines the actual
                    scope.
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
                  Tell us how your jobs are scoped, quoted and billed. We will
                  discuss your valuation, variation and reporting requirements
                  explicitly; specialist construction accounting and statutory
                  reporting are not assumed features.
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
