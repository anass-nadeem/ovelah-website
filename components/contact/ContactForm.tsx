"use client";
import { useRef, useState } from "react";
import Link from "@/components/ui/CampaignLink";
import { useSearchParams } from "next/navigation";
const interests = ["General demo", "HVAC & electrical", "Engineering & maintenance", "Facilities management", "MEP contractors", "Job management", "Quotations & invoicing", "Pricing / custom quote"];
export default function ContactForm() {
  const params = useSearchParams();
  const requested = params.get("interest");
  const initial = requested === "pricing" ? "Pricing / custom quote" : interests.find(item => item === requested) || "General demo";
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const success = useRef<HTMLDivElement>(null);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("loading");
    setError("");
    const data = Object.fromEntries(new FormData(form));
    for (const key of ["utm_source", "utm_medium", "utm_campaign"])
      data[key] = (params.get(key) || "").slice(0, 120);
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data), signal: AbortSignal.timeout(15000) });
      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error || "We could not send your enquiry. Please try again or email contact@ovelah.com.");
      }
      setStatus("success");
      requestAnimationFrame(() => success.current?.focus());
    }
    catch (failure) {
      setError(failure instanceof Error && failure.name !== "TimeoutError" ? failure.message : "The request timed out. Please try again or email contact@ovelah.com.");
      setStatus("error");
    }
  }
  if (status === "success")
    return <div ref={success} className="success-panel" tabIndex={-1} role="status">
      <p className="eyebrow justify-center">Enquiry received</p>
      <h2>Thank you. Let’s talk about your workflow.</h2>
      <p>The team will reply to the email address you supplied to arrange the next step. You have not been subscribed to marketing.</p>
      <Link href="/platform" className="text-link">Explore the platform while you wait</Link>
    </div>;
  return <form onSubmit={submit} className="contact-form" aria-busy={status === "loading"}>
    <p className="form-help">Fields marked * are required. Please do not include customer records or sensitive personal information.</p>
    <div className="form-grid mb-5">
      <div className="form-field">
        <label htmlFor="name">Your name *</label>
        <input id="name" name="name" autoComplete="name" required maxLength={120} />
      </div>
      <div className="form-field">
        <label htmlFor="email">Work email *</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={200} />
      </div>
    </div>
    <div className="form-field">
      <label htmlFor="company">Business name *</label>
      <input id="company" name="company" autoComplete="organization" required maxLength={160} />
    </div>
    <div className="form-grid mb-5">
      <div className="form-field">
        <label htmlFor="industry">What would you like to explore?</label>
        <select id="industry" name="industry" defaultValue={initial} key={initial}>{interests.map(item => <option key={item}>{item}</option>)}</select>
      </div>
      <div className="form-field">
        <label htmlFor="teamSize">Team size <span>(optional)</span>
        </label>
        <select id="teamSize" name="teamSize" defaultValue="">
          <option value="">Select team size</option>{["1–10", "11–50", "51–200", "200+"].map(size => <option key={size}>{size}</option>)}</select>
      </div>
    </div>
    <div className="form-field">
      <label htmlFor="users">Expected system users <span>(optional)</span>
      </label>
      <input type="number" id="users" name="users" min="1" max="100000" inputMode="numeric" />
    </div>
    <div className="form-field">
      <label htmlFor="message">What would you like to improve? *</label>
      <textarea id="message" name="message" required maxLength={3000} rows={4} placeholder="For example: keeping service jobs, quotations and invoicing together across several client sites." />
    </div>
    <div className="honeypot" aria-hidden="true">
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" name="website" tabIndex={-1} autoComplete="off" maxLength={200} />
    </div>
    <p className="form-help">We use your details to respond to this enquiry and arrange the next steps. Submitting this form does not subscribe you to marketing. Read our <Link href="/privacy">privacy notice</Link> for processing, overseas access and your rights.</p>
    {status === "error" && <p className="form-message" role="alert">{error}</p>}
    <button type="submit" className="button button-dark w-full" disabled={status === "loading"}>{status === "loading" ? "Sending your enquiry…" : "Request your demo"}</button>
    <p className="form-help mt-4 mb-0">1-month free trial available. No payment card required.</p>
  </form>;
}
