import { constructMetadata } from "@/lib/seo";
import "@/components/restored/resources.css";
import Link from "@/components/ui/CampaignLink";
export const metadata = constructMetadata({
  title: "Free Contractor Templates & Checklists | Ovelah",
  description:
    "Free service report template and job-to-invoice checklist for UK service contractors. Copy, edit or print practical documents without signing up.",
  url: "https://ovelah.com/resources",
});
export default function Page() {
  return (
    <>
      {" "}
      <main className="resource-page">
        <section className="page-intro">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <p className="eyebrow">Free contractor resources</p>
            <h1 className="display-title">
              A clearer record, from the visit to the invoice.
            </h1>
            <p className="intro-copy">
              Working documents for the people handing service jobs between the
              site and the office. Use them with your current process; no Ovelah
              subscription or email sign-up is required.
            </p>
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
                  <span aria-current="page">Contractor resources</span>
                </li>
              </ol>
            </nav>
            <div className="content-grid">
              <article className="content-card">
                <p className="eyebrow">For the site-to-office handover</p>
                <h2>Service report template</h2>
                <p>
                  Capture the equipment reference, authorised scope, work
                  completed, recommendations and customer handover. Includes an
                  editable text download, a printable blank record and a
                  fictional example.
                </p>
                <Link
                  className="text-link"
                  href="/resources/service-report-template"
                >
                  Use the free service report template
                </Link>
              </article>
              <article className="content-card">
                <p className="eyebrow">
                  Before preparing the commercial document
                </p>
                <h2>Job-to-invoice checklist</h2>
                <p>
                  Work through eight practical checks covering instructions,
                  visit records, costs, previous billing and document delivery.
                  Includes evidence to look for and reasons to pause.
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
        <section className="section section-soft">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="resource-reading">
              <h2>Adapt the paperwork to the work you actually do.</h2>
              <p>
                Start with one recent job and remove customer information before
                reviewing it with anyone outside your business. Does the report
                identify the exact site and equipment? Can the office
                distinguish completed work from a recommendation? Can accounts
                trace each invoice back to the instruction?
              </p>
              <p>
                These resources organise operational information. They are not
                technical inspection protocols, statutory certificates, legal
                advice or claims that Ovelah automatically generates the
                documents. Keep the specialist forms and competent-person
                processes your work requires.
              </p>
              <p>
                For a trade-specific example, explore{" "}
                <Link className="text-link" href="/industries/hvac-electrical">
                  HVAC and electrical job workflows
                </Link>
                ,{" "}
                <Link className="text-link" href="/industries/mep-contractors">
                  MEP contractor work packages
                </Link>
                ,{" "}
                <Link className="text-link" href="/industries/refrigeration">
                  commercial refrigeration service jobs
                </Link>{" "}
                or{" "}
                <Link
                  className="text-link"
                  href="/industries/commercial-catering"
                >
                  catering equipment service visits
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="mx-auto w-full max-w-7xl px-6 md:px-10">
            <div className="demo-banner">
              <div>
                <p className="eyebrow light">A clearer way to work</p>
                <h2>See how the records could connect in Ovelah.</h2>
                <p>
                  Bring a fictional job request, report and invoice. We will
                  show the supported records and agree which documentation
                  requirements need a closer look.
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
