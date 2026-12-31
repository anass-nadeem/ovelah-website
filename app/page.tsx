import { constructMetadata } from "@/lib/seo";
import "@/components/restored/home.css";
import Image from "next/image";
import Link from "@/components/ui/CampaignLink";
import StructuredData from "@/components/ui/StructuredData";
export const metadata = constructMetadata({
  title: "Job Management Software for UK Contractors | Ovelah",
  description:
    "Manage jobs, site records, quotations and invoices in one platform for UK service contractors. From £49/month. Book a demo and try Ovelah free for one month.",
  url: "https://ovelah.com",
});
export default function Page() {
  return (
    <>
      {" "}
      <main className="home-renewal">
        <StructuredData
          data={{
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Ovelah",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web browser",
            url: "https://ovelah.com",
            description:
              "Job, site, quotation and invoice management for UK service and maintenance contractors.",
            publisher: { "@id": "https://ovelah.com/#organisation" },
          }}
        />
        <section className="renewal-hero" aria-labelledby="home-heading">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="renewal-hero-grid">
              <div className="renewal-hero-copy">
                <p className="renewal-eyebrow">
                  <span aria-hidden="true"></span>For commercial service &amp;
                  maintenance teams
                </p>
                <h1 id="home-heading">
                  Job management software for <span>UK contractors</span>
                </h1>
                <p className="renewal-benefit">
                  Less paperwork. More control over every job.
                </p>
                <p className="renewal-hero-description">
                  Bring your office and engineers together. Manage jobs, site
                  records, quotations and invoices in one platform built around
                  your way of working.
                </p>
                <div className="renewal-actions">
                  <Link className="button button-dark" href="/contact">
                    Book a demo <span aria-hidden="true">↗</span>
                  </Link>
                  <a className="renewal-secondary" href="#how-it-works">
                    See how it works <span aria-hidden="true">↓</span>
                  </a>
                </div>
                <p className="renewal-hero-terms">
                  <strong>From £49/month</strong>
                  <span aria-hidden="true"> · </span>One-month free trial
                  <span aria-hidden="true"> · </span>No card required
                </p>
                <p className="renewal-price-note">
                  Business pricing excludes applicable taxes. Users, limits and
                  setup scope agreed in writing.
                </p>
              </div>
              <figure className="renewal-hero-visual">
                <div
                  className="renewal-visual-backdrop"
                  aria-hidden="true"
                ></div>
                <div className="renewal-field-photo">
                  <span className="renewal-visual-label">On site</span>
                  <Image
                    alt="Illustrative stock photograph of an engineer checking a phone on site"
                    width="900"
                    height="1050"
                    sizes="(max-width: 640px) 230px, (max-width: 1000px) 300px, 330px"
                    src="/images/engineer-phone.webp"
                    preload
                  />
                </div>
                <div className="renewal-office-preview">
                  <span className="renewal-visual-label">In the office</span>
                  <div
                    className="demo-screen demo-screen-compact"
                    role="img"
                    aria-label="Illustrative all jobs layout with fictional UK records. Review placeholder, not a live product screen."
                  >
                    <div aria-hidden="true">
                      <div className="demo-screen-top">
                        <span className="demo-wordmark">
                          ovelah<span>.</span>
                        </span>
                        <span>Demo workspace</span>
                        <span className="demo-example">Fictional records</span>
                      </div>
                      <div className="demo-screen-layout">
                        <div className="demo-sidebar">
                          <span className="demo-nav-active">Jobs</span>
                          <span className="">Clients</span>
                          <span className="">Sites</span>
                          <span className="">Quotations</span>
                          <span className="">Invoices</span>
                          <span className="">Assets</span>
                        </div>
                        <div className="demo-screen-main">
                          <div className="demo-screen-title">
                            <div>
                              <p>All jobs</p>
                              <span>Customer, site and work. Together.</span>
                            </div>
                            <span className="demo-date">Example workspace</span>
                          </div>
                          <div className="demo-table">
                            <div className="demo-table-row demo-table-head">
                              <span>Job</span>
                              <span>Customer / site</span>
                              <span>Status</span>
                            </div>
                            <div className="demo-table-row">
                              <span className="">
                                <span>JOB-1042</span>
                              </span>
                              <span className="">
                                <span>Northbridge Demo Facilities</span>
                                <small>Riverside Offices, Manchester</small>
                              </span>
                              <span className="demo-status-cell">
                                <span>Quotation sent</span>
                              </span>
                            </div>
                            <div className="demo-table-row">
                              <span className="">
                                <span>JOB-1043</span>
                              </span>
                              <span className="">
                                <span>Birchwood Demo Services</span>
                                <small>Market Street, Leeds</small>
                              </span>
                              <span className="demo-status-cell">
                                <span>Quotation sent</span>
                              </span>
                            </div>
                          </div>
                          <div className="demo-screen-note">
                            Illustrative layout · fictional UK records · review
                            placeholder
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <figcaption>
                  Illustrative scene · UI review placeholder with fictional UK
                  records
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="renewal-proof" aria-label="Customer example">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="renewal-proof-row">
              <div className="renewal-proof-origin">
                <span className="renewal-eyebrow">
                  Built from real operations
                </span>
                <Image
                  alt="Infinity Engineering Solutions, the contractor using Ovelah"
                  loading="lazy"
                  width="166"
                  height="64"
                  sizes="166px"
                  src="/infinity-logo.png"
                />
              </div>
              <div className="renewal-proof-copy">
                <p>
                  <strong>
                    Engineering and maintenance across 43 KFC branches.
                  </strong>{" "}
                  Infinity Engineering Solutions helped shape Ovelah around a
                  contractor&#39;s working day.
                </p>
                <p className="renewal-proof-disclosure">
                  Infinity is the contractor. KFC is its end client, not a
                  direct Ovelah customer or an endorsement of the platform.
                </p>
              </div>
              <Link
                className="renewal-text-link"
                href="/clients/infinity-engineering-solutions"
              >
                Read the contractor story <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
        <section
          id="how-it-works"
          className="renewal-section renewal-workflow"
          aria-labelledby="workflow-heading"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="renewal-section-heading">
              <div>
                <p className="renewal-eyebrow">
                  A familiar day. A clearer process.
                </p>
                <h2 id="workflow-heading">
                  The job gets done.
                  <br />
                  The details should come with it.
                </h2>
              </div>
              <p>
                Fewer scattered WhatsApp messages. Less copying between
                spreadsheets. A connected record the office can follow from the
                first request to the next invoice.
              </p>
            </div>
            <figure className="renewal-film">
              <Image
                alt="Illustrative field service scene prepared as a still for the Ovelah workflow film"
                loading="lazy"
                width="1600"
                height="720"
                sizes="(max-width: 1280px) 100vw, 1200px"
                src="/images/workflow-poster.webp"
              />
              <div className="renewal-film-shade" aria-hidden="true"></div>
              <figcaption>
                <span className="renewal-film-kicker">The Ovelah workflow</span>
                <p>
                  From “can you take a look?”
                  <br />
                  to a clear next step.
                </p>
                <a className="renewal-film-link" href="#workflow-steps">
                  Follow the workflow <span aria-hidden="true">↓</span>
                </a>
                <span className="renewal-film-caption">
                  Illustrative still · full film awaiting approval
                </span>
              </figcaption>
              <span className="renewal-film-corner" aria-hidden="true">
                Office + site
                <br />
                One connected process
              </span>
            </figure>
            <ol className="renewal-workflow-steps" id="workflow-steps">
              <li>
                <span className="renewal-step-number">01</span>
                <h3>The request comes in</h3>
                <p>
                  Bring the customer&#39;s request into a job record with the right
                  client and site.
                </p>
              </li>
              <li>
                <span className="renewal-step-number">02</span>
                <h3>The office has the context</h3>
                <p>
                  Keep the job requirements together as you organise the work
                  and your engineers.
                </p>
              </li>
              <li>
                <span className="renewal-step-number">03</span>
                <h3>The work stays connected</h3>
                <p>
                  Keep site information and service details with the work they
                  relate to.
                </p>
              </li>
              <li>
                <span className="renewal-step-number">04</span>
                <h3>The details reach the office</h3>
                <p>
                  Give the next person the information they need for the
                  commercial handover.
                </p>
              </li>
              <li>
                <span className="renewal-step-number">05</span>
                <h3>Prepare the next document</h3>
                <p>
                  Prepare the quotation or invoice as appropriate, with the job
                  context close by.
                </p>
              </li>
            </ol>
            <p className="renewal-workflow-scope">
              Your engineer allocation, mobile access and evidence-capture
              requirements are part of the demo discussion. We confirm the
              supported process and any additional setup before agreeing your
              scope.
            </p>
            <p className="renewal-workflow-resources">
              Improve the handover with our free{" "}
              <Link href="/resources/service-report-template">
                service report template
              </Link>{" "}
              and{" "}
              <Link href="/resources/job-to-invoice-checklist">
                job-to-invoice checklist for contractors
              </Link>
              .
            </p>
          </div>
        </section>
        <section
          className="renewal-section renewal-outcomes"
          aria-labelledby="outcomes-heading"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="renewal-outcomes-heading">
              <p className="renewal-eyebrow">Less chasing. More clarity.</p>
              <h2 id="outcomes-heading">
                The essentials of your working day.
                <br />
                Finally in the same place.
              </h2>
              <p>
                Practical field service management software for UK contractors
                who need the office, site records and commercial paperwork to
                work together.
              </p>
            </div>
            <article className="renewal-outcome">
              <div className="renewal-outcome-copy">
                <span className="renewal-outcome-number">01 / JOB CONTROL</span>
                <h3>
                  Know where
                  <br />
                  every job stands.
                </h3>
                <p>
                  When the latest detail sits in a message thread, the office
                  has to ask again. Keep the request, customer and site
                  connected to the job so the next step has the right context.
                </p>
                <Link
                  className="renewal-text-link"
                  href="/solutions/job-management"
                >
                  Explore job management <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="renewal-outcome-visual">
                <Image
                  alt="Review placeholder of job records using fictional UK data"
                  loading="lazy"
                  width="1800"
                  height="1125"
                  className="renewal-demo-image"
                  sizes="(max-width: 640px) 90vw, (max-width: 1000px) 90vw, 650px"
                  src="/images/demo-jobs.webp"
                />
                <p className="renewal-preview-caption">
                  Illustrative job layout · fictional records
                </p>
              </div>
            </article>
            <article className="renewal-outcome renewal-outcome-reverse">
              <div className="renewal-outcome-copy">
                <span className="renewal-outcome-number">
                  02 / SITE &amp; ASSET RECORDS
                </span>
                <h3>
                  The right history.
                  <br />
                  For the right site.
                </h3>
                <p>
                  One customer might have several buildings, branches or
                  kitchens. Keep each location in context, with the operational
                  records and equipment information your office needs.
                </p>
                <Link
                  className="renewal-text-link"
                  href="/industries/facility-management"
                >
                  Explore connected site records{" "}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="renewal-outcome-visual">
                <Image
                  alt="Review placeholder of customer site records using fictional UK data"
                  loading="lazy"
                  width="1800"
                  height="1125"
                  className="renewal-demo-image"
                  sizes="(max-width: 1000px) 90vw, 650px"
                  src="/images/demo-sites.webp"
                />
                <p className="renewal-preview-caption">
                  Illustrative site layout · fictional records
                </p>
              </div>
            </article>
            <article className="renewal-outcome">
              <div className="renewal-outcome-copy">
                <span className="renewal-outcome-number">
                  03 / QUOTATIONS &amp; INVOICES
                </span>
                <h3>
                  Make billing
                  <br />
                  less painful.
                </h3>
                <p>
                  The work and its commercial details belong together. Prepare
                  quotations and keep invoices, expenses and balances close to
                  the job, reducing the need to piece the story together again.
                </p>
                <Link
                  className="renewal-text-link"
                  href="/solutions/quotation-billing"
                >
                  Explore quotations &amp; invoicing{" "}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="renewal-outcome-visual">
                <Image
                  alt="Review placeholder of a fictional quotation, not a tax invoice"
                  loading="lazy"
                  width="1800"
                  height="1125"
                  className="renewal-demo-image"
                  sizes="(max-width: 1000px) 90vw, 650px"
                  src="/images/demo-quotation.webp"
                />
                <p className="renewal-preview-caption">
                  Illustrative quotation · fictional amounts, not a tax invoice
                </p>
              </div>
            </article>
          </div>
        </section>
        <section
          className="renewal-section renewal-fit"
          aria-labelledby="fit-heading"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="renewal-fit-grid">
              <div>
                <p className="renewal-eyebrow">Built around your workflow</p>
                <h2 id="fit-heading">
                  Your process has its particulars.
                  <br />
                  Let&#39;s talk about them.
                </h2>
                <p>
                  PO references. A particular service report. Different site
                  histories. Your finance team&#39;s records. Start with the way
                  your business works, then agree what Ovelah needs to cover.
                </p>
                <Link className="renewal-text-link" href="/contact">
                  Bring your workflow to a demo{" "}
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="renewal-scope-panel">
                <div>
                  <h3>Already part of the workspace</h3>
                  <ul>
                    <li>Clients, sites and job records</li>
                    <li>Quotations and invoices</li>
                    <li>Expenses, asset records and balances</li>
                  </ul>
                </div>
                <div>
                  <h3>Requirements to agree with you</h3>
                  <ul>
                    <li>PO references and specialist fields</li>
                    <li>Service reports and evidence handovers</li>
                    <li>Mobile working and finance processes</li>
                  </ul>
                  <p>
                    Configuration and additional requirements are subject to
                    agreed scope.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          className="renewal-section renewal-industries"
          aria-labelledby="industries-heading"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="renewal-section-heading">
              <div>
                <p className="renewal-eyebrow">Built for your kind of work</p>
                <h2 id="industries-heading">
                  Different trades.
                  <br />
                  The same need for a clearer day.
                </h2>
              </div>
              <p>
                For owner-managed service and maintenance businesses, especially
                teams of up to 20 engineers looking after commercial clients
                across multiple sites.
              </p>
            </div>
            <div className="renewal-industry-grid">
              <Link
                className="renewal-industry-card"
                href="/industries/hvac-electrical"
              >
                <span className="renewal-industry-index">
                  01<span aria-hidden="true">↗</span>
                </span>
                <h3>HVAC &amp; air conditioning</h3>
                <p>Service visits, customer sites and the commercial detail.</p>
                <span className="renewal-industry-anchor">
                  HVAC &amp; electrical job software
                </span>
              </Link>
              <Link
                className="renewal-industry-card"
                href="/industries/refrigeration"
              >
                <span className="renewal-industry-index">
                  02<span aria-hidden="true">↗</span>
                </span>
                <h3>Refrigeration</h3>
                <p>
                  Keep maintenance requests connected to the right location.
                </p>
                <span className="renewal-industry-anchor">
                  Commercial refrigeration job software
                </span>
              </Link>
              <Link
                className="renewal-industry-card"
                href="/industries/commercial-catering"
              >
                <span className="renewal-industry-index">
                  03<span aria-hidden="true">↗</span>
                </span>
                <h3>Commercial catering</h3>
                <p>Organise equipment service work across customer kitchens.</p>
                <span className="renewal-industry-anchor">
                  Catering equipment service software
                </span>
              </Link>
              <Link
                className="renewal-industry-card"
                href="/industries/hvac-electrical"
              >
                <span className="renewal-industry-index">
                  04<span aria-hidden="true">↗</span>
                </span>
                <h3>Electrical maintenance</h3>
                <p>
                  A clearer record of the work, its costs and its next steps.
                </p>
                <span className="renewal-industry-anchor">
                  Explore electrical workflows
                </span>
              </Link>
              <Link
                className="renewal-industry-card"
                href="/industries/mep-contractors"
              >
                <span className="renewal-industry-index">
                  05<span aria-hidden="true">↗</span>
                </span>
                <h3>MEP contractors</h3>
                <p>
                  Connect mechanical, electrical and plumbing work to billing.
                </p>
                <span className="renewal-industry-anchor">
                  MEP contractor job software
                </span>
              </Link>
              <Link
                className="renewal-industry-card"
                href="/industries/facility-management"
              >
                <span className="renewal-industry-index">
                  06<span aria-hidden="true">↗</span>
                </span>
                <h3>Facilities maintenance</h3>
                <p>One customer, many buildings, connected site records.</p>
                <span className="renewal-industry-anchor">
                  Explore facilities workflows
                </span>
              </Link>
            </div>
            <p className="renewal-industry-note">
              For broader technical service work, explore our{" "}
              <Link href="/industries/engineering-maintenance">
                engineering maintenance job management workflow
              </Link>
              .
            </p>
          </div>
        </section>
        <section
          className="renewal-section renewal-trial"
          aria-labelledby="trial-heading"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="renewal-trial-grid">
              <div>
                <p className="renewal-eyebrow">A manageable first step</p>
                <h2 id="trial-heading">
                  Try Ovelah on
                  <br />
                  your next five jobs.
                </h2>
                <p>
                  Agree a small, scoped trial around a handful of representative
                  jobs. Explore the workflow without moving all your historic
                  records upfront, and discuss any import requirements before
                  you commit.
                </p>
                <div className="renewal-actions">
                  <Link className="button button-dark" href="/contact">
                    Book a tailored demo <span aria-hidden="true">↗</span>
                  </Link>
                </div>
                <p className="renewal-trial-note">
                  One-month free trial · No card required · Trial scope agreed
                  together
                </p>
              </div>
              <div className="renewal-pricing-card">
                <p className="renewal-eyebrow">Clear business pricing</p>
                <p className="renewal-price">
                  <span>From</span>
                  <strong>£49</strong>
                  <span>/month</span>
                </p>
                <p>
                  Excluding applicable taxes. Your written quote confirms users,
                  operational limits, billing arrangements and any separately
                  agreed setup costs.
                </p>
                <Link className="renewal-text-link" href="/pricing">
                  See full pricing &amp; scope <span aria-hidden="true">↗</span>
                </Link>
                <div className="renewal-pricing-rule"></div>
                <h3>Know where you stand.</h3>
                <p>
                  Product hosting on Oracle infrastructure in London, UK. Ovelah
                  operates from Islamabad, Pakistan; support access can take
                  place from there.
                </p>
                <nav aria-label="Data and commercial information">
                  <Link href="/security">Security &amp; data</Link>
                  <Link href="/privacy">Privacy notice</Link>
                  <Link href="/terms">Business terms</Link>
                </nav>
              </div>
            </div>
          </div>
        </section>
        <section
          className="renewal-section renewal-faq"
          aria-labelledby="faq-heading"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="renewal-faq-grid">
              <div>
                <p className="renewal-eyebrow">Before we talk</p>
                <h2 id="faq-heading">
                  A few useful
                  <br />
                  answers.
                </h2>
                <p>Something specific to your business?</p>
                <a
                  href="mailto:contact@ovelah.com"
                  className="renewal-text-link"
                >
                  Email the Ovelah team <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="faq-list">
                <details>
                  <summary>
                    Who is Ovelah for?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Ovelah is for commercial service and maintenance
                    contractors, especially owner-managed teams of up to 20
                    engineers working across customer sites. HVAC,
                    refrigeration, commercial catering, electrical, MEP and
                    facilities businesses can explore how their client, site,
                    job and commercial records fit together.
                  </p>
                </details>
                <details>
                  <summary>
                    Do we have to move all our existing records?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Start by agreeing a small trial around a few representative
                    jobs. Keep your existing records available while you explore
                    the workflow. Any historic import, document handling or data
                    migration needs its own agreed scope; discuss your
                    requirements before committing.
                  </p>
                </details>
                <details>
                  <summary>
                    How does setup work?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Bring an example of a job request and a quotation or invoice
                    with customer information removed. We will walk through your
                    client, site and job structure, identify what is already
                    supported and agree any configuration, onboarding work and
                    costs in writing.
                  </p>
                </details>
                <details>
                  <summary>
                    Can you show it using our workflow?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Yes. Tell us how work reaches the office, how you organise
                    engineers, what site information matters and how you prepare
                    quotations and invoices. PO references, service reports,
                    mobile working and finance requirements are discussed as
                    part of the agreed scope.
                  </p>
                </details>
                <details>
                  <summary>
                    Does Ovelah replace our accounting software?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Keep your accounting software and your accountant&#39;s
                    processes in the discussion. Ovelah focuses on operational
                    records, quotations, invoices, expenses and balances. Direct
                    accounting integrations, Making Tax Digital connections and
                    statutory compliance are not advertised capabilities.
                  </p>
                </details>
                <details>
                  <summary>
                    How much does it cost?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Business subscriptions start from £49 per month, excluding
                    applicable taxes. Your written quote confirms included
                    users, operational limits, billing arrangements and any
                    separately agreed setup costs. The starting price is not a
                    promise of a particular team size or configuration.
                  </p>
                </details>
                <details>
                  <summary>
                    Is there a free trial?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    A one-month free trial is available, with no payment card
                    required. We agree the trial scope with you first, so you
                    can explore a manageable set of jobs. Continuing afterwards
                    requires a paid subscription.
                  </p>
                </details>
                <details>
                  <summary>
                    Where is our data hosted?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    The Ovelah product is hosted on Oracle infrastructure in
                    London, UK. Ovelah operates from Islamabad, Pakistan, so
                    support and administration can involve access from outside
                    the UK. The public website uses Cloudflare and enquiry
                    emails use Resend. Read our security and privacy pages for
                    the distinction and the arrangements to confirm before
                    onboarding.
                  </p>
                </details>
              </div>
            </div>
          </div>
        </section>
        <section className="renewal-final" aria-labelledby="final-heading">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="renewal-final-inner">
              <div>
                <p className="renewal-eyebrow">
                  Your next job, with a clearer process
                </p>
                <h2 id="final-heading">
                  Ready to make your next job
                  <br />
                  easier to manage?
                </h2>
                <p>
                  Bring an example of how a request reaches your office. We&#39;ll
                  walk through the client, site, job, quotation and invoice,
                  then agree a useful starting point for your team.
                </p>
              </div>
              <div>
                <Link className="button renewal-button-sage" href="/contact">
                  Book a demo <span aria-hidden="true">↗</span>
                </Link>
                <span>One-month free trial. No card required.</span>
              </div>
            </div>
          </div>
        </section>
      </main>{" "}
    </>
  );
}
