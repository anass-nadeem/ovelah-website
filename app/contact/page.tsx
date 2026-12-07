import { Suspense } from "react";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/contact/ContactForm";
import { constructMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
export const metadata = constructMetadata({ title: "Book a Contractor Software Demo | Ovelah UK", description: "See how Ovelah could fit your HVAC, electrical or engineering maintenance business. Book a tailored demo and discuss a one-month free trial.", url: "https://ovelah.com/contact" });
export default function ContactPage() {
  return <main>
    <section className="section">
      <Container>
        <div className="contact-layout">
          <div className="contact-aside">
            <p className="eyebrow">A conversation about your business</p>
            <h1>Let’s take the chasing<br />out of your day.</h1>
            <p>Tell us how you manage jobs, quotations and invoicing. We’ll show you how the records could connect in Ovelah.</p>
            <div className="contact-expectations">
              <h2>What we’ll cover</h2>
              <ul>
                <li>Your clients, sites and current workflow</li>
                <li>A walkthrough of the relevant product screens</li>
                <li>Team size, onboarding and a clear written quote</li>
                <li>Hosting, access and any data-processing requirements</li>
              </ul>
            </div>
            <p className="text-sm">Prefer email? <a className="text-link" href={`mailto:${site.email}`}>{site.email}</a>
            </p>
            <p className="text-sm">Based in {site.location}. Product hosting in London, UK. Demo times agreed with you.</p>
          </div>
          <Suspense fallback={<p role="status">Loading the enquiry form…</p>}>
            <ContactForm />
          </Suspense>
        </div>
      </Container>
    </section>
  </main>;
}
