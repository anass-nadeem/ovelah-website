import { constructMetadata } from "@/lib/seo";
import "@/components/restored/industry.css";
import Image from "next/image";
import Link from "@/components/ui/CampaignLink";
import StructuredData from "@/components/ui/StructuredData";
export const metadata = constructMetadata({
  title: "HVAC & Electrical Job Management Software UK | Ovelah",
  description:
    "Manage UK HVAC and electrical service jobs, site records, quotations and invoices. See a maintenance workflow and discuss your team's reporting needs.",
  url: "https://ovelah.com/industries/hvac-electrical",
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
                name: "HVAC & electrical",
                item: "https://ovelah.com/industries/hvac-electrical",
              },
            ],
          }}
        />
        <section className="page-intro">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <p className="eyebrow">HVAC &amp; electrical</p>
            <h1 className="display-title">
              HVAC &amp; Electrical Job Management Software UK
            </h1>
            <p className="intro-copy">
              Manage UK HVAC and electrical service jobs, site records,
              quotations and invoices. See a maintenance workflow and discuss
              your team&#39;s reporting needs.
            </p>
            <div className="button-row">
              <Link
                className="button button-dark"
                href="/contact?interest=HVAC%20%26%20electrical"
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
                  <span aria-current="page">HVAC &amp; electrical</span>
                </li>
              </ol>
            </nav>
            <div className="section-heading">
              <p className="eyebrow">The everyday challenge</p>
              <h2>The right context for every service visit.</h2>
              <p>
                A customer can have several buildings, dozens of assets and a
                long maintenance history. The job record needs to tell the
                office which site the work belongs to before anyone starts
                preparing the quotation.
              </p>
            </div>
            <div className="problem-grid">
              <article className="problem-card">
                <h3>Scattered site information</h3>
                <p>
                  Previous work and location details are hard to find when they
                  live in different spreadsheets.
                </p>
              </article>
              <article className="problem-card">
                <h3>Quotations built from memory</h3>
                <p>
                  Labour and materials need to be recorded against the actual
                  work requested.
                </p>
              </article>
              <article className="problem-card">
                <h3>Billing that waits</h3>
                <p>
                  The office needs the completed job details before preparing
                  the customer invoice.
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
                <h2>Keep the site and the job together.</h2>
                <ul className="feature-list">
                  <li>Customer records connected to individual sites</li>
                  <li>Jobs with requirements and operational context</li>
                  <li>Quotations that relate to the work requested</li>
                  <li>Invoices, expenses and balances in the same workspace</li>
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
                    alt="Illustrative layout with fictional records: Ovelah interface for hvac & electrical"
                    loading="lazy"
                    width="1440"
                    height="900"
                    className="product-screenshot"
                    sizes="(max-width: 768px) 100vw, 1100px"
                    src="/images/demo-sites.webp"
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
                  <h3>Give the office a usable service-job brief</h3>
                  <p>
                    An air-conditioning call might identify a warm meeting room
                    without naming the unit. An electrical request might refer
                    to a floor rather than a particular circuit or item of
                    equipment. Before arranging the visit, establish the
                    customer, exact service location, reported problem and
                    agreed scope. Keep access arrangements and the customer&#39;s
                    own reference in your working brief.
                  </p>
                  <p>
                    Ovelah connects the client, site and job requirements. Use
                    those records as the commercial starting point. Bring your
                    present job sheet to a demo so we can check how engineer
                    instructions, access notes and any specialist fields would
                    be handled. A job register alone is not proof of a mobile
                    job-sheet or dispatch feature.
                  </p>
                </div>
              </article>
              <article>
                <span className="eyebrow">02</span>
                <div>
                  <h3>
                    Separate equipment history from the next maintenance visit
                  </h3>
                  <p>
                    At a site with several air-handling units or distribution
                    boards, a description such as ‘the unit upstairs’ is not
                    enough for the next person. Your service record should
                    identify the equipment, the work actually carried out and
                    any previous report it relies on. Separate a routine
                    maintenance visit from a newly reported fault; do not let
                    one record imply that both scopes were completed.
                  </p>
                  <p>
                    Ovelah has asset records alongside its client, site and job
                    records. Confirm the equipment fields, history links and
                    document handling you need during the demo. Automatic
                    maintenance scheduling, inspection certificates and an
                    asset-level visit timeline are requirements to verify, not
                    assumed features. Keep your established inspection and
                    certification process in place.
                  </p>
                </div>
              </article>
              <article>
                <span className="eyebrow">03</span>
                <div>
                  <h3>
                    Turn the engineer&#39;s findings into a clear customer handover
                  </h3>
                  <p>
                    A useful job sheet distinguishes the customer&#39;s request, the
                    engineer&#39;s observations, work completed, materials used and
                    work still recommended. The customer should be able to see
                    whether a follow-up needs authorisation. A service report is
                    an account of the visit; it should not silently approve an
                    extra repair or stand in for a required technical
                    certificate.
                  </p>
                  <p>
                    Use the free service report template below to organise that
                    handover in your current process. In Ovelah, prepare the
                    relevant quotation against the job and keep the invoice,
                    expenses and balance with the commercial records. Agree how
                    reports reach the customer and how any specialist forms fit
                    before onboarding; automated report generation and
                    customer-portal delivery are not advertised capabilities.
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
                An office air-conditioning visit with a separately quoted
                follow-up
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
                  <dd>Northbridge Demo Facilities</dd>
                </div>
                <div>
                  <dt>Site</dt>
                  <dd>Riverside Offices, Manchester</dd>
                </div>
                <div>
                  <dt>Job</dt>
                  <dd>DEMO-HVAC-021 · investigate reported poor airflow</dd>
                </div>
                <div>
                  <dt>Equipment reference in the working brief</dt>
                  <dd>DEMO-AHU-02</dd>
                </div>
              </dl>
              <ol>
                <li>
                  <span aria-hidden="true">1</span>
                  <p>
                    Create the customer and site records, then record the
                    reported airflow problem as the job requirement.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">2</span>
                  <p>
                    After the authorised visit, the office receives the
                    engineer&#39;s service report through the contractor&#39;s existing
                    process. Findings and recommendations remain distinct from
                    completed work.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">3</span>
                  <p>
                    Prepare a job quotation for the recommended follow-up, with
                    labour and materials. Customer approval is handled through
                    the agreed process; no automatic approval workflow is
                    assumed.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">4</span>
                  <p>
                    Keep the invoice for the authorised completed work and any
                    related expenses with the commercial records. The proposed
                    follow-up is not described as completed work.
                  </p>
                </li>
              </ol>
            </div>
            <p className="industry-handover">
              <strong>The handover:</strong> Ask the customer to confirm the
              next authorised scope. Give the next engineer the equipment
              reference and previous report through your agreed handover
              process.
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
                    Is Ovelah suitable for a small UK HVAC or electrical
                    contractor?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    It is aimed at commercial service teams that need connected
                    client, site, job, quotation and invoice records.
                    Owner-managed teams can start with a scoped demonstration
                    and trial. Discuss engineer numbers, users, reporting and
                    access requirements before agreeing the written scope.
                  </p>
                </details>
                <details>
                  <summary>
                    Can Ovelah produce our job sheets and electrical
                    certificates?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Bring the exact documents you use. Job requirements and
                    commercial records are supported, but a particular job-sheet
                    layout, mobile completion form, signature process or
                    electrical certificate needs verification. The downloadable
                    template on this site is a separate working document, not a
                    claim that Ovelah generates certificates.
                  </p>
                </details>
                <details>
                  <summary>
                    How should we handle maintenance visits and asset histories?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Identify equipment consistently in your operational process
                    and keep each visit&#39;s scope and report distinct. Ovelah
                    includes asset records; demonstrate the history, document
                    and site relationships you need before relying on them.
                    Recurring visit scheduling and compliance reminders are not
                    assumed.
                  </p>
                </details>
                <details>
                  <summary>
                    Will it replace our accounts package?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Ovelah connects quotations, invoices, expenses and balances
                    with operational work. Keep your accountant&#39;s processes and
                    existing accounting software in the discussion. Direct
                    accounting integrations, Making Tax Digital connections and
                    statutory reporting are not advertised features.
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
                  Bring a recent service job to your demo. We will follow it
                  from the customer request to the quotation and invoice, and
                  discuss how you record equipment, visits and completion
                  details.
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
