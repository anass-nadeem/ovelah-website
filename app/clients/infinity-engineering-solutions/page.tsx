import { constructMetadata } from "@/lib/seo";
import "@/components/restored/case-study.css";
import Image from "next/image";
import Link from "@/components/ui/CampaignLink";
import StructuredData from "@/components/ui/StructuredData";
export const metadata = constructMetadata({
  title:
    "Multi-Site Maintenance Case Study: Infinity Engineering Solutions | Ovelah",
  description:
    "See how Infinity Engineering Solutions connects maintenance across 43 restaurant branches with client, site, job, quotation, invoice and balance records in Ovelah.",
  url: "https://ovelah.com/clients/infinity-engineering-solutions",
});
export default function Page() {
  return (
    <>
      {" "}
      <main className="infinity-story">
        <StructuredData
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Article",
              "@id":
                "https://ovelah.com/clients/infinity-engineering-solutions#story",
              headline:
                "How Infinity Engineering Solutions manages maintenance across 43 restaurant branches with Ovelah",
              description:
                "See how Infinity Engineering Solutions connects maintenance across 43 restaurant branches with client, site, job, quotation, invoice and balance records in Ovelah.",
              mainEntityOfPage:
                "https://ovelah.com/clients/infinity-engineering-solutions",
              inLanguage: "en-GB",
              articleSection: "Customer stories",
              author: { "@id": "https://ovelah.com/#organisation" },
              publisher: { "@id": "https://ovelah.com/#organisation" },
              about: {
                "@type": "Organization",
                name: "Infinity Engineering Solutions",
                url: "https://www.infinityies.com/",
              },
            },
            {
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
                  name: "Customers",
                  item: "https://ovelah.com/customers",
                },
                {
                  "@type": "ListItem",
                  position: 3,
                  name: "Infinity Engineering Solutions",
                  item: "https://ovelah.com/clients/infinity-engineering-solutions",
                },
              ],
            },
          ]}
        />
        <section className="case-hero" aria-labelledby="story-title">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <nav aria-label="Breadcrumb" className="breadcrumbs">
              <ol>
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/customers">Customers</Link>
                </li>
                <li>
                  <span aria-current="page">
                    Infinity Engineering Solutions
                  </span>
                </li>
              </ol>
            </nav>
            <div className="case-hero-grid">
              <div className="case-hero-copy">
                <p className="eyebrow">
                  <span className="label-rule" aria-hidden="true"></span>
                  Customer success story
                </p>
                <h1 id="story-title">
                  How Infinity Engineering Solutions manages maintenance across{" "}
                  <span>43 restaurant branches</span> with Ovelah
                </h1>
                <p>
                  Connecting engineering work, service records, quotations and
                  invoices for a contractor serving corporate clients.
                </p>
                <div className="button-row">
                  <Link
                    className="button button-dark"
                    href="/contact?interest=Engineering%20%26%20maintenance"
                  >
                    Book a tailored demo
                  </Link>
                  <a className="text-link" href="#connected-workflow">
                    Explore the workflow <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>
              <figure className="case-hero-photo">
                <div className="case-photo-frame">
                  <Image
                    alt="Engineer in a hard hat checking a phone at a construction site; illustrative photograph"
                    width="900"
                    height="1050"
                    sizes="(max-width: 640px) calc(100vw - 48px), (max-width: 1280px) 44vw, 490px"
                    src="/images/engineer-phone.webp"
                    preload
                  />
                  <div className="case-customer-logo">
                    <Image
                      alt="Infinity Engineering Solutions"
                      loading="lazy"
                      width="1227"
                      height="647"
                      sizes="190px"
                      src="/infinity-logo.png"
                    />
                  </div>
                  <div className="case-scale">
                    <strong>43</strong>
                    <span>
                      restaurant branches
                      <small>Served by Infinity Engineering Solutions</small>
                    </span>
                  </div>
                </div>
                <figcaption>
                  Illustrative engineering photograph. Not an Infinity team
                  member or site.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section className="case-glance" aria-labelledby="at-a-glance">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="case-glance-panel">
              <div className="case-glance-title">
                <h2 id="at-a-glance">The story at a glance</h2>
                <a
                  href="https://www.infinityies.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Meet Infinity Engineering Solutions{" "}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
              <dl className="case-facts">
                <div>
                  <dt>Customer</dt>
                  <dd>Infinity Engineering Solutions</dd>
                </div>
                <div>
                  <dt>Industry</dt>
                  <dd>Commercial engineering and maintenance</dd>
                </div>
                <div>
                  <dt>Scale</dt>
                  <dd>Maintenance across 43 restaurant branches</dd>
                </div>
                <div>
                  <dt>Challenge</dt>
                  <dd>
                    Disconnected paperwork and corporate invoicing records
                  </dd>
                </div>
                <div>
                  <dt>Solution</dt>
                  <dd>One connected operational workflow</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
        <section className="case-section" aria-labelledby="the-challenge">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="case-editorial">
              <div>
                <p className="eyebrow">01 / The challenge</p>
                <h2 id="the-challenge">
                  The maintenance visit was only part of the job.
                </h2>
              </div>
              <div className="case-prose">
                <p>
                  For Infinity Engineering Solutions, multi-site maintenance
                  management means keeping the details of 43 restaurant branches
                  straight. A service record needs to belong to the right
                  branch. The quotation needs to describe the right work. The
                  invoice needs to carry the references the corporate customer
                  expects.
                </p>
                <p>
                  Before Ovelah, that context sat across Excel, paper and
                  WhatsApp. Branch-specific service information and PR
                  references had to be brought together with job details.
                  Preparing a quotation or invoice meant entering information
                  again into separate documents, while maintaining visibility
                  across locations took more cross-checking.
                </p>
                <p>
                  With corporate invoicing, a missing reference or a work
                  description that does not match the supporting record can mean
                  more queries before an invoice is processed. That is why
                  documentation matters beyond the service visit itself.
                </p>
                <p className="case-pull-line">
                  The task was to keep the work and its commercial record
                  connected, from branch to balance.
                </p>
                <p className="case-context">
                  Infinity is the Ovelah customer and maintenance contractor
                  serving 43 KFC branches. KFC is Infinity’s end client; this is
                  not a claim that KFC uses or endorses Ovelah.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section
          className="case-section case-transform"
          id="connected-workflow"
          aria-labelledby="the-transformation"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <p className="eyebrow">02 / What changed</p>
            <h2 id="the-transformation">One job. A connected story.</h2>
            <p className="case-section-lead">
              Infinity uses Ovelah’s job management software to organise client
              and site records, jobs, service information, quotations and
              invoices together. The branch context stays with the operational
              and commercial records.
            </p>
            <div className="case-compare">
              <div className="case-before">
                <p className="case-compare-label">Before / Separate pieces</p>
                <h3>Rebuild the context at each handover.</h3>
                <div className="case-fragments">
                  <div className="case-fragment">
                    <strong>Excel</strong>
                    <span>Job and branch lists</span>
                  </div>
                  <div className="case-fragment">
                    <strong>Paper</strong>
                    <span>Service details</span>
                  </div>
                  <div className="case-fragment">
                    <strong>WhatsApp</strong>
                    <span>Updates and references</span>
                  </div>
                  <div className="case-fragment">
                    <strong>Separate documents</strong>
                    <span>Quotes and invoices</span>
                  </div>
                </div>
                <p className="case-compare-caption">
                  Repeated entry. Manual paperwork. More places to check before
                  billing.
                </p>
              </div>
              <div className="case-after">
                <p className="case-compare-label">
                  With Ovelah / Connected records
                </p>
                <h3>Keep the context with the work.</h3>
                <div className="case-record">
                  <div className="case-record-header">
                    <span className="case-record-mark" aria-hidden="true">
                      O
                    </span>
                    <span>One connected job workflow</span>
                  </div>
                  <ul>
                    <li>
                      <span aria-hidden="true">↳</span>
                      <span>Customer and site history</span>
                    </li>
                    <li>
                      <span aria-hidden="true">↳</span>
                      <span>Job details and service information</span>
                    </li>
                    <li>
                      <span aria-hidden="true">↳</span>
                      <span>Quotations and invoices</span>
                    </li>
                    <li>
                      <span aria-hidden="true">↳</span>
                      <span>Customer account and balances</span>
                    </li>
                  </ul>
                </div>
                <p className="case-compare-caption">
                  Know which branch the job belongs to, what happened and which
                  commercial records go with it.
                </p>
              </div>
            </div>
            <p className="case-transform-note">
              Workflow illustration, not customer documents. The story describes
              record organisation; it makes no claim about measured time savings
              or invoice acceptance rates.
            </p>
          </div>
        </section>
        <section
          className="case-section case-journey"
          aria-labelledby="job-to-invoice"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="case-journey-header">
              <div>
                <p className="eyebrow">03 / Follow one job</p>
                <h2 id="job-to-invoice">
                  From a branch request to an invoice that belongs to the work.
                </h2>
                <p className="case-section-lead">
                  A fictional extraction-unit repair shows how the records fit
                  together. This is a demo scenario, separate from Infinity’s
                  work.
                </p>
              </div>
              <span className="case-demo-tag">
                Fictional demo records
                <br />
                No customer data shown
              </span>
            </div>
            <div className="case-journey-grid">
              <ol className="case-timeline">
                <li>
                  <h3>Receive a maintenance request</h3>
                  <p>
                    A fictional customer, Alder Demo Restaurants, reports poor
                    airflow from a kitchen extraction unit at Branch 07. The
                    office captures the request as the starting point for the
                    work.
                  </p>
                </li>
                <li>
                  <h3>Identify the client, branch and equipment</h3>
                  <p>
                    The office checks the client and site records, along with
                    equipment reference DEMO-EX-07. The job belongs to Branch
                    07, keeping its context separate from other locations.
                  </p>
                </li>
                <li>
                  <h3>Record the job and service details</h3>
                  <p>
                    JOB-DEMO-207 holds the reported problem and the inspection
                    findings. The service note records a worn drive belt and a
                    proposed replacement, keeping the next action clear.
                  </p>
                </li>
                <li>
                  <h3>Prepare the appropriate quotation</h3>
                  <p>
                    Q-DEMO-207 describes the proposed belt replacement and
                    associated labour. This example requires the customer’s
                    approval before that repair proceeds; a quotation is not
                    evidence of completed work.
                  </p>
                </li>
                <li>
                  <h3>Connect the invoice to the completed work</h3>
                  <p>
                    After approval and completion of the repair, INV-DEMO-207
                    relates to the same job. The office checks the branch, work
                    description and applicable customer reference, DEMO-PR-207,
                    before issuing it.
                  </p>
                </li>
                <li>
                  <h3>Review outstanding balances</h3>
                  <p>
                    The customer account brings invoicing and outstanding
                    balances into view. The office can review what remains due
                    without reconstructing the service visit from separate
                    documents.
                  </p>
                </li>
              </ol>
              <figure className="case-demo-figure">
                <div
                  className="case-workspace"
                  aria-label="Illustrative connected job record with fictional demo data"
                >
                  <div className="case-workspace-bar">
                    <span className="case-workspace-brand">
                      ovelah<span>.</span>
                    </span>
                    <span>Illustrative layout / fictional records</span>
                  </div>
                  <div className="case-workspace-body">
                    <div className="case-workspace-nav" aria-hidden="true">
                      <span>Clients</span>
                      <span>Sites</span>
                      <span className="case-workspace-active">Jobs</span>
                      <span>Quotations</span>
                      <span>Invoices</span>
                      <span>Balances</span>
                    </div>
                    <div className="case-workspace-main">
                      <span className="case-workspace-label">JOB-DEMO-207</span>
                      <h3>Kitchen extraction unit repair</h3>
                      <p>Alder Demo Restaurants · Branch 07</p>
                      <dl className="case-demo-fields">
                        <div>
                          <dt>Equipment</dt>
                          <dd>DEMO-EX-07</dd>
                        </div>
                        <div>
                          <dt>Customer reference</dt>
                          <dd>DEMO-PR-207</dd>
                        </div>
                        <div>
                          <dt>Work requested</dt>
                          <dd>Investigate poor airflow</dd>
                        </div>
                        <div>
                          <dt>Repair record</dt>
                          <dd>Drive belt replacement</dd>
                        </div>
                      </dl>
                      <div className="case-service-note">
                        <strong>Service details</strong>Inspection identified a
                        worn drive belt. Replacement quoted, approved and
                        completed in this fictional scenario.
                      </div>
                      <div className="case-linked-docs">
                        <div>
                          <strong>Q-DEMO-207</strong>
                          <span>Repair quotation</span>
                        </div>
                        <div>
                          <strong>INV-DEMO-207</strong>
                          <span>Completed repair</span>
                        </div>
                        <div>
                          <strong>Customer account</strong>
                          <span>Review balances</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <figcaption>
                  Responsive interface illustration using supported record
                  types. This is not a capture of the live product or a claim of
                  a native mobile app. Customer references and document layouts
                  are subject to agreed scope.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section
          className="case-section case-outcomes"
          aria-labelledby="business-outcomes"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <p className="eyebrow">04 / Why it matters</p>
            <h2 id="business-outcomes">
              A clearer handover for every part of the business.
            </h2>
            <p className="case-section-lead">
              The practical value is in how the records support the people
              around each job, from engineering work to the office and the
              customer account.
            </p>
            <div className="case-benefits">
              <article className="case-benefit">
                <span>For engineers</span>
                <h3>Keep the work in context.</h3>
                <p>
                  Client, branch, equipment and service information give each
                  job a clear identity. The engineering handover has a defined
                  record, rather than depending on the office finding the right
                  message or sheet.
                </p>
              </article>
              <article className="case-benefit">
                <span>For office staff</span>
                <h3>Carry the job into the paperwork.</h3>
                <p>
                  Job and service details provide the context for quotation and
                  invoice preparation. Staff can check the location, scope and
                  customer references against the work the documents relate to.
                </p>
              </article>
              <article className="case-benefit">
                <span>For business owners</span>
                <h3>See the operational and financial picture.</h3>
                <p>
                  Connected client, site, job and financial records make
                  branch-level work easier to review alongside quotations,
                  invoicing and outstanding balances. The conversation starts
                  with an organised record.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section
          className="case-section"
          aria-labelledby="commercial-maintenance"
        >
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="case-editorial">
              <div>
                <p className="eyebrow">05 / Your operation</p>
                <h2 id="commercial-maintenance">
                  Built for the realities of commercial maintenance
                </h2>
              </div>
              <div className="case-prose">
                <p>
                  If your team works across corporate sites, the details around
                  the repair matter just as much as the repair itself. Which
                  location? Which equipment? What was done, and what should the
                  customer be billed for?
                </p>
                <p>
                  For UK contractors, field service management involves the same
                  handovers between the work on site and the people preparing
                  the paperwork. Infinity’s connected workflow is relevant
                  across HVAC, electrical, refrigeration, MEP and commercial
                  catering equipment businesses managing multiple corporate
                  sites.
                </p>
                <p>
                  Commercial maintenance contractor software should fit the way
                  your customers buy and approve work. Required references,
                  service reports and document formats vary between businesses;
                  configuration is subject to agreed scope. Bring an example of
                  your paperwork to a demo.
                </p>
                <ul className="case-relevance-links">
                  <li>
                    <Link href="/industries/hvac-electrical">
                      HVAC and electrical contractors{" "}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/industries/refrigeration">
                      Commercial refrigeration contractors{" "}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/industries/mep-contractors">
                      MEP contractors <span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                  <li>
                    <Link href="/industries/commercial-catering">
                      Commercial catering equipment contractors{" "}
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </li>
                </ul>
                <div className="case-related-solutions">
                  <Link className="text-link" href="/solutions/job-management">
                    Explore job management
                  </Link>
                  <Link
                    className="text-link"
                    href="/solutions/quotation-billing"
                  >
                    Explore quotations and invoicing
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="case-cta" aria-labelledby="your-next-five-jobs">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="case-cta-inner">
              <div>
                <p className="eyebrow">Start with a workflow you know</p>
                <h2 id="your-next-five-jobs">
                  Could this work for your business?
                </h2>
                <p>
                  Try Ovelah on your next five jobs before changing your entire
                  workflow.
                </p>
              </div>
              <div className="case-cta-actions">
                <Link
                  className="button button-dark"
                  href="/contact?interest=Engineering%20%26%20maintenance"
                >
                  Book a tailored demo <span aria-hidden="true">↗</span>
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
