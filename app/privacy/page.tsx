import LegalPage from "@/components/layout/LegalPage";
import { constructMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
export const metadata = constructMetadata({ title: "Privacy Notice | Website, Enquiries & Business Contacts | Ovelah", description: "How Ovelah handles website enquiries, business contacts and customer information, including providers, UK hosting, overseas access and your privacy rights.", url: "https://ovelah.com/privacy" });
export default function PrivacyPage() {
  return <LegalPage path="/privacy" title="Privacy notice" description="How we use personal information, who helps us process it, and the choices available to you.">
    <h2>Who we are</h2>
    <p>Ovelah operates from {site.location}. For privacy questions, requests or objections, email <a href={`mailto:${site.email}?subject=Privacy%20request`}>{site.email}</a>.{site.postalAddress ? ` Our business correspondence address is ${site.postalAddress}.` : ""}</p>
    {site.ukRepresentative && <p>UK representative: {site.ukRepresentative.name}, {site.ukRepresentative.address}. Email: <a href={`mailto:${site.ukRepresentative.email}`}>{site.ukRepresentative.email}</a>.</p>}
    <p>We are the controller for website enquiries, our business contacts, account administration and billing information. If a business uses the Ovelah product to manage its own customers or staff, that business is normally the controller of those records and Ovelah acts as its processor under the agreed service and data-processing terms.</p>
    <h2>What we collect and where it comes from</h2>
    <ul>
      <li>Information you supply in an enquiry: name, work email, business name, message and any optional team or user details.</li>
      <li>Correspondence, demo arrangements, account administration and agreed commercial details.</li>
      <li>Limited technical information handled by hosting infrastructure, such as IP addresses, browser information, request times and security or error events.</li>
      <li>Campaign identifiers included in an enquiry URL, such as a campaign name or source. We do not store these in tracking cookies.</li>
    </ul>
    <p>If we research a relevant business contact for outreach, the information may come from that business’s website, publicly available company information or a professional directory. It may include the person’s work name, role, employer and business contact details. We identify the relevant source in our first contact or provide it on request. Public availability does not remove privacy rights.</p>
    <h2>Why we use it</h2>
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Purpose</th>
            <th>Basis where UK GDPR applies</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Respond to enquiries and arrange a demo</td>
            <td>Our legitimate interest in responding to business enquiries; steps before a contract where you are the prospective contracting individual.</td>
          </tr>
          <tr>
            <td>Provide an agreed subscription</td>
            <td>Contract for an individual customer; legitimate interests for contact people acting for a business. Customer content is processed on documented customer instructions.</td>
          </tr>
          <tr>
            <td>Billing and business records</td>
            <td>Contract, legitimate interests and legal obligations where applicable.</td>
          </tr>
          <tr>
            <td>Website security and delivery</td>
            <td>Our legitimate interest in protecting and operating the website.</td>
          </tr>
          <tr>
            <td>Relevant business outreach</td>
            <td>Legitimate interests only where the assessment supports it and the communication is permitted by PECR; consent where required.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>The required form fields help us identify your business enquiry and reply. You can choose not to provide them and email us instead. Optional fields are not required to request a demo. We do not use this website to make solely automated decisions producing legal or similarly significant effects.</p>
    <h2>Enquiries and marketing are separate</h2>
    <p>Submitting the demo form does not subscribe you to a newsletter or give blanket marketing consent. We use it to respond to your request. If we contact a business with a relevant unsolicited offer, the rules depend on the recipient and communication method. We do not treat a sole trader’s address as a corporate address simply because it is used for business.</p>
    <p>You can object to direct marketing at any time by replying to the message or emailing us with the subject “Stop marketing”. We will stop that marketing and keep only the minimum suppression information needed to respect your choice. Where processing relies on consent, you may withdraw it without affecting processing already carried out lawfully.</p>
    <h2>Providers and recipients</h2>
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            <th>Provider or category</th>
            <th>Role</th>
            <th>Information involved</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Cloudflare</td>
            <td>Public website hosting, delivery and infrastructure security</td>
            <td>Website requests, technical information and form content in transit.</td>
          </tr>
          <tr>
            <td>Resend (Plus Five Five, Inc.)</td>
            <td>Enquiry email delivery</td>
            <td>Contact details and the content of the submitted enquiry.</td>
          </tr>
          <tr>
            <td>Business email service</td>
            <td>Receiving and managing correspondence</td>
            <td>Enquiry emails and subsequent business correspondence.</td>
          </tr>
          <tr>
            <td>Oracle infrastructure, London</td>
            <td>Ovelah product hosting</td>
            <td>Account and customer records held in the product, according to the agreed service scope.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>Relevant information may also be shared with professional advisers or authorities where necessary and lawful. We do not sell personal information. See <a href="https://resend.com/legal/dpa" target="_blank" rel="noopener noreferrer">Resend’s processing terms</a> and <a href="https://resend.com/legal/subprocessors" target="_blank" rel="noopener noreferrer">provider list</a> for its arrangements.</p>
    <h2>UK hosting and international processing</h2>
    <p>The Ovelah product is hosted on {site.productHosting}. The website and enquiry email use separate providers with international infrastructure, including the United States. Ovelah operates from Pakistan, and support or administration may involve access there. UK product hosting does not mean that all information remains exclusively within the UK.</p>
    <p>Where UK transfer rules apply, an applicable transfer mechanism and any required assessment must be in place. These may include adequacy regulations or appropriate contractual safeguards such as the UK International Data Transfer Agreement or UK Addendum. We do not treat acceptance of this notice as blanket consent to an international transfer. Contact us for the locations and safeguards relevant to your proposed service before sending live customer records.</p>
    <h2>How long information is kept</h2>
    <p>Enquiry correspondence is kept while the enquiry and any resulting business relationship remain active, then reviewed for deletion when no longer needed for follow-up or a documented business purpose. Account and billing records may be kept for applicable accounting, tax or legal requirements. Security logs are retained only for the period needed for security and investigation. Minimal opt-out records are kept for as long as needed to avoid contacting you again.</p>
    <p>Customer content is subject to the service terms and agreed processing instructions. The service terms provide a 30-day locked period after cancellation takes effect, followed by deletion. Export arrangements and backup handling should be confirmed before onboarding or cancellation.</p>
    <h2>Your rights and complaints</h2>
    <p>Depending on the law and circumstances, you may have rights to access, correct or erase information, restrict or object to processing, and receive portable data. The right to object to direct marketing applies at any time. Send a request to {site.email}. We may need proportionate identity checks and will respond without undue delay, normally within one month, subject to applicable exceptions.</p>
    <p>For information controlled by one of our customers, contact that business first. You can complain to us and, where applicable, to the UK <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">Information Commissioner’s Office</a> or your local supervisory authority. You do not have to contact us before exercising that right.</p>
    <h2>Cookies, security and changes</h2>
    <p>The website application does not set advertising or analytics cookies or embed marketing pixels. Our <a href="/cookies">cookie information</a> explains the current approach. Avoid putting sensitive information into a demo enquiry. Our <a href="/security">security and data page</a> explains hosting and procurement questions.</p>
    <p>We update this notice when our processing changes. The date above identifies this version. This website is intended for business use by adults.</p>
  </LegalPage>;
}
