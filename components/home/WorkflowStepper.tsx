"use client";
import { useRef, useState } from "react";
import { ProductScreenshot } from "@/components/ui/Marketing";
const steps = [
  { id: "clients", title: "Clients", desc: "Start with the customer relationship.", detail: "Keep company and contact records together, so the office has a consistent starting point for every job.", img: "/images/demo-clients.webp" },
  { id: "sites", title: "Sites", desc: "Give every job the right location.", detail: "Connect the client to each service location and keep site information with the work it belongs to.", img: "/images/demo-sites.webp" },
  { id: "jobs", title: "Jobs", desc: "Keep the requirements in one record.", detail: "Record the work to be done and follow the job from the original request towards completion.", img: "/images/demo-jobs.webp" },
  { id: "quotations", title: "Quotations", desc: "Build the quotation around the job.", detail: "Bring labour and materials into the estimate without losing the site and customer context.", img: "/images/demo-quotation.webp" },
  { id: "invoices", title: "Invoices", desc: "Keep completed work connected to billing.", detail: "Move the commercial details into an invoice and keep sight of the outstanding balance.", img: "/images/demo-invoice.webp" },
];
export default function WorkflowStepper() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = steps[active];
  return <div className="workflow-widget">
    <div role="tablist" aria-label="Explore the Ovelah workflow" className="workflow-tabs">{steps.map((item, index) => <button key={item.id} ref={node => { tabs.current[index] = node; }} type="button" role="tab" id={`workflow-tab-${item.id}`} aria-selected={active === index} aria-controls={`workflow-panel-${item.id}`} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => {
      let next = active;
      if (event.key === "ArrowRight")
        next = (active + 1) % steps.length;
      else if (event.key === "ArrowLeft")
        next = (active - 1 + steps.length) % steps.length;
      else if (event.key === "Home")
        next = 0;
      else if (event.key === "End")
        next = steps.length - 1;
      else
        return;
      event.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }}>{item.title}</button>)}</div>{steps.map((item, index) => <div key={item.id} id={`workflow-panel-${item.id}`} role="tabpanel" aria-labelledby={`workflow-tab-${item.id}`} tabIndex={0} hidden={active !== index}>{active === index && <>
      <div className="workflow-description">
        <h3>{step.desc}</h3>
        <p>{step.detail}</p>
      </div>
      <ProductScreenshot src={step.img} alt={`Ovelah ${step.title.toLowerCase()} screen`} />
    </>}</div>)}</div>;
}
