import LegalPage from "@/components/layout/LegalPage";
import { constructMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
export const metadata = constructMetadata({ title: "Security, UK Hosting & Data Processing | Ovelah", description: "Ovelah product hosting on Oracle infrastructure in London, website and email providers, overseas support access and security questions for UK procurement.", url: "https://ovelah.com/security" });
export default function SecurityPage() {
  return <LegalPage path="/security" title="Security & data" description="Clear hosting information and the questions to resolve before you put live business records into a new system.">
    <h2>Product hosting in London</h2>
    <p>The Ovelah product is hosted on {site.productHosting}. That describes the product environment, not every service used to run the business. The public website uses Cloudflare and the enquiry form sends email through Resend.</p>
    <h2>Overseas access</h2>
    <p>Ovelah operates from {site.location}. Support and administration can involve access from Pakistan. A UK hosting location alone does not establish compliance with UK data protection requirements or remove the need to assess overseas access.</p>
    <h2>Before onboarding</h2>
    <p>Ask us to confirm the following for your proposed service, in writing:</p>
    <ul>
      <li>The controller and processor roles, documented instructions and data-processing agreement.</li>
      <li>Hosting, backup and support-access locations, subprocessors and any applicable international transfer safeguards.</li>
      <li>User access controls, authentication options and arrangements for removing access.</li>
      <li>Encryption, backup and restoration arrangements supported by the actual deployment.</li>
      <li>Incident contacts, notification responsibilities, retention and deletion arrangements.</li>
      <li>The format, timing and process for exporting your data when you leave.</li>
    </ul>
    <p>We do not advertise SOC 2, ISO 27001, Cyber Essentials or an independent UK GDPR certification. Specific encryption algorithms, recovery guarantees and service levels should be supported by deployment evidence and an agreement, rather than assumed from website wording.</p>
    <h2>The website enquiry form</h2>
    <p>The form validates required fields on the server, limits request sizes and field lengths, checks request origin where supplied, and includes a hidden anti-spam field. Email-service credentials remain on the server. Application logs do not intentionally include submitted enquiry content.</p>
    <p>Please send a description of your workflow, rather than customer datasets, passwords, medical information or sensitive attachments. We can discuss a suitable onboarding process separately.</p>
    <h2>Reporting a concern</h2>
    <p>Email <a href="mailto:contact@ovelah.com?subject=Security%20report">contact@ovelah.com</a> with the subject “Security report”. Include enough detail for us to understand the issue without exposing other people’s information. Do not access customer records or disrupt the service when investigating a concern.</p>
    <p>Read our <a href="/privacy">privacy notice</a> for information about providers, retention, rights and complaints.</p>
  </LegalPage>;
}
