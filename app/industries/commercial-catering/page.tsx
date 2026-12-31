import { constructMetadata } from "@/lib/seo";
import "@/components/restored/industry.css";
import Image from "next/image";
import Link from "@/components/ui/CampaignLink";
import StructuredData from "@/components/ui/StructuredData";
export const metadata = constructMetadata({
  title: "Commercial Catering Equipment Service Management Software | Ovelah",
  description:
    "Manage commercial catering equipment service jobs across customer kitchens. Connect sites, quotations and invoices, and explore a fictional dishwasher call.",
  url: "https://ovelah.com/industries/commercial-catering",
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
                name: "Commercial catering equipment",
                item: "https://ovelah.com/industries/commercial-catering",
              },
            ],
          }}
        />
        <section className="page-intro">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <p className="eyebrow">Commercial catering equipment</p>
            <h1 className="display-title">
              Commercial Catering Equipment Service Management Software
            </h1>
            <p className="intro-copy">
              Manage commercial catering equipment service jobs across customer
              kitchens. Connect sites, quotations and invoices, and explore a
              fictional dishwasher call.
            </p>
            <div className="button-row">
              <Link
                className="button button-dark"
                href="/contact?interest=Commercial%20catering%20equipment"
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
                  <span aria-current="page">Commercial catering equipment</span>
                </li>
              </ol>
            </nav>
            <div className="section-heading">
              <p className="eyebrow">The everyday challenge</p>
              <h2>The kitchen calls. The office needs the appliance detail.</h2>
              <p>
                For businesses servicing commercial ovens, dishwashers and
                kitchen equipment, the handover starts with the right customer,
                kitchen, appliance reference and authorised attendance scope.
              </p>
            </div>
            <div className="problem-grid">
              <article className="problem-card">
                <h3>A request before service starts</h3>
                <p>
                  Record the kitchen contact and access constraints before
                  organising the attendance through your usual process.
                </p>
              </article>
              <article className="problem-card">
                <h3>The wrong appliance details</h3>
                <p>
                  Keep a consistent equipment reference in the working brief so
                  an engineer&#39;s findings relate to the right item.
                </p>
              </article>
              <article className="problem-card">
                <h3>A recommendation without an instruction</h3>
                <p>
                  Separate the visit report from a quotation for further work,
                  then make clear what the customer has authorised.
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
                <h2>
                  Keep the kitchen call and the commercial paperwork connected.
                </h2>
                <ul className="feature-list">
                  <li>Customers connected to individual kitchen sites</li>
                  <li>Job records with the work requirements</li>
                  <li>Labour and materials described in quotations</li>
                  <li>Invoices, expenses and balances kept together</li>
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
                    alt="Illustrative layout with fictional records: Ovelah interface for commercial catering equipment"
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
                  <h3>
                    Give every kitchen request an appliance and a location
                  </h3>
                  <p>
                    A commercial catering service business might receive a
                    dishwasher fault from a school kitchen, an oven request from
                    a hotel and a planned visit for several appliances at a
                    restaurant. The building name alone does not identify the
                    work. Establish the kitchen, appliance reference, reported
                    fault and access arrangements, including the contact who can
                    confirm the authorised scope.
                  </p>
                  <p>
                    Ovelah connects clients, sites and job requirements so the
                    office has a commercial starting point for the request.
                    Asset records are also available; demonstrate the equipment
                    identifiers and site relationships you need. Kitchen service
                    windows and engineer allocation still need your agreed
                    organising process: automatic dispatch and skills-based
                    scheduling are not advertised features.
                  </p>
                </div>
              </article>
              <article>
                <span className="eyebrow">02</span>
                <div>
                  <h3>
                    Keep the first attendance distinct from a parts return
                  </h3>
                  <p>
                    A service call may result in a completed repair, a
                    recommendation or a quotation for a return visit. Record
                    that distinction in the engineer&#39;s job sheet and customer
                    report. Keep the appliance identity consistent, and make
                    clear which work was included in the original attendance and
                    which work needs a fresh instruction.
                  </p>
                  <p>
                    Prepare quotations for the job&#39;s labour and materials in
                    Ovelah. Discuss how you handle model and serial references,
                    warranty questions and service history in the demo. Parts
                    stock control, supplier ordering, manufacturer warranty
                    claims and automatic appointment planning are separate
                    requirements to verify, not promises attached to the
                    quotation feature.
                  </p>
                </div>
              </article>
              <article>
                <span className="eyebrow">03</span>
                <div>
                  <h3>
                    Send the kitchen a useful report and accounts a clear
                    invoice
                  </h3>
                  <p>
                    The kitchen contact needs to know what was attended, what
                    the engineer reported and what action remains. The
                    customer&#39;s accounts team needs the correct billing entity,
                    instruction reference and description of the authorised
                    work. One visit can therefore need a practical service
                    handover as well as a commercial document.
                  </p>
                  <p>
                    Use your current competent-engineer and safety-reporting
                    processes, alongside the free operational service report
                    template below. Ovelah keeps quotations, invoices, expenses
                    and balances connected to the commercial work. A general
                    report is not a gas safety certificate, and the software
                    does not certify appliance safety or replace the
                    responsibilities of qualified people. Confirm specialist
                    forms and customer-report delivery before purchase.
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
                A school-kitchen dishwasher attendance with a quoted return
                visit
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
                  <dd>Willow Demo Catering Services</dd>
                </div>
                <div>
                  <dt>Site</dt>
                  <dd>Park Lane School Kitchen, Nottingham</dd>
                </div>
                <div>
                  <dt>Job</dt>
                  <dd>DEMO-CAT-018 · reported dishwasher fault</dd>
                </div>
                <div>
                  <dt>Equipment reference in the working brief</dt>
                  <dd>DEMO-DW-03</dd>
                </div>
              </dl>
              <ol>
                <li>
                  <span aria-hidden="true">1</span>
                  <p>
                    Record the catering customer, school-kitchen site and job
                    requirement. Agree access and the attendance scope through
                    the contractor&#39;s established process.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">2</span>
                  <p>
                    The office receives the engineer&#39;s report. The fictional
                    scenario identifies a recommendation for further work
                    without presenting a technical repair procedure.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">3</span>
                  <p>
                    Prepare a quotation against the job for the recommended
                    labour and materials. The contractor handles customer
                    authorisation and arrangements for a return visit
                    separately.
                  </p>
                </li>
                <li>
                  <span aria-hidden="true">4</span>
                  <p>
                    Keep the invoice for authorised completed work, related
                    expenses and customer balance in the commercial records. Do
                    not invoice the proposed return repair as though it has
                    already happened.
                  </p>
                </li>
              </ol>
            </div>
            <p className="industry-handover">
              <strong>The handover:</strong> The kitchen contact receives the
              agreed visit report; accounts receives the commercial document
              with the correct scope. No automated report email, parts ordering
              or safety certification is implied.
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
                    Is this software for catering equipment servicing or running
                    a catering business?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    It is aimed at contractors servicing commercial kitchen
                    equipment. The workflow connects customers, service sites,
                    jobs, quotations and invoices. It is not a menu-costing,
                    food ordering, kitchen production or restaurant booking
                    system.
                  </p>
                </details>
                <details>
                  <summary>
                    Can it generate gas safety certificates or equipment
                    inspection forms?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Those are specialist requirements to verify with the exact
                    form and work process. We do not advertise gas
                    certification, appliance-safety certification or automatic
                    inspection documents. Keep the relevant competent-person
                    processes and records in place. The free service report is a
                    general operational template.
                  </p>
                </details>
                <details>
                  <summary>
                    Does it manage spare-parts stock or manufacturer warranty
                    claims?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Labour and materials can be included in a job quotation, and
                    expenses are supported. That does not establish inventory,
                    purchasing or warranty-claim functionality. Bring the
                    workflow to a demo and agree any additional requirements and
                    costs in writing.
                  </p>
                </details>
                <details>
                  <summary>
                    How do we assess fit without moving all our service history?
                    <span aria-hidden="true" className="faq-sign">
                      +
                    </span>
                  </summary>
                  <p>
                    Start with a representative kitchen call, a proposed
                    follow-up and the quotation-to-invoice handover. A scoped
                    one-month trial is available with no card required. Agree
                    any historic imports, service-report handling, user limits
                    and setup work separately before onboarding.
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
              Consult the relevant official safety guidance for your work. The
              operational examples here do not assess equipment safety or
              certify compliance.{" "}
              <a
                className="text-link"
                href="https://www.hse.gov.uk/catering/faqs.htm"
              >
                HSE: catering equipment maintenance and contractor competence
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
                  Bring a fictional appliance fault, your job sheet and a
                  quotation for a return visit. We will discuss the supported
                  workflow and any specialist safety forms, equipment histories,
                  parts or reporting requirements before agreeing scope.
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
