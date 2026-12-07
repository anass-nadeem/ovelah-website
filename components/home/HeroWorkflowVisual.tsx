import Image from "next/image";
export default function HeroWorkflowVisual() {
  return <div className="hero-product" aria-label="Illustrative Ovelah job-to-invoice workflow">
    <div className="hero-product-heading">
      <span className="hero-workspace-mark" aria-hidden="true">O</span>
      <span>YOUR WORK, CONNECTED</span>
      <span className="preview-label">Example data</span>
    </div>
    <div className="hero-job">
      <div className="job-topline">
        <span>JOB / 1042</span>
        <span className="status-pill">Work complete</span>
      </div>
      <h2>Air handling unit service</h2>
      <p>Riverside Offices · Manchester</p>
      <div className="job-details">
        <div>
          <span>CLIENT</span>
          <strong>Northgate Facilities</strong>
        </div>
        <div>
          <span>WORK TYPE</span>
          <strong>Planned maintenance</strong>
        </div>
      </div>
      <div className="job-progress">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="job-linked">
        <span>Site record</span>
        <span>Job details</span>
        <span>Quotation</span>
        <span>Invoice</span>
      </div>
    </div>
    <div className="hero-billing">
      <div>
        <span className="billing-icon" aria-hidden="true">£</span>
        <div>
          <p>INV-1042</p>
          <span>Linked to the completed job</span>
        </div>
      </div>
      <strong>£1,240.00<small>Illustrative amount</small>
      </strong>
    </div>
    <div className="hero-preview">
      <Image src="/ui-jobs.png" alt="Actual Ovelah interface showing the job register" width={1400} height={875} priority sizes="(max-width: 900px) 90vw, 600px" />
      <span>One workspace. The whole picture.</span>
    </div>
    <div className="hero-product-caption">
      <span className="caption-mark" aria-hidden="true">✓</span>Clients · Sites · Jobs · Quotations · Invoices</div>
  </div>;
}
