import LegalPage from "@/components/layout/LegalPage";
import { constructMetadata } from "@/lib/seo";
export const metadata = constructMetadata({ title: "Cookie Information | Ovelah", description: "Ovelah’s public website does not set analytics or advertising cookies. Learn about infrastructure security technologies and our approach to optional tracking.", url: "https://ovelah.com/cookies" });
export default function CookiesPage() {
  return <LegalPage path="/cookies" title="Cookie information" description="A simple website, without advertising pixels or analytics cookies.">
    <h2>What this website uses</h2>
    <p>The Ovelah website application does not set cookies for analytics, advertising or cross-site tracking. It does not embed third-party advertising pixels, a scheduling widget or session replay. Navigation, FAQs and product previews work without storing preferences in your browser.</p>
    <h2>Necessary infrastructure</h2>
    <p>Our website runs through Cloudflare. Infrastructure services may use necessary security, request-routing or abuse-prevention mechanisms depending on the live configuration. Where a mechanism is strictly necessary to deliver a service you request or protect its security, the applicable PECR exemption may apply.</p>
    <p>A cookie banner would not give you a useful choice about tracking that this application does not perform. We therefore do not show an accept-all banner.</p>
    <h2>Campaign links and enquiries</h2>
    <p>An outreach link may contain a campaign name, source or medium in its URL. If you submit an enquiry, these identifiers may be included in the enquiry email. They are not saved in an analytics cookie or browser storage by this website. Do not include personal information in campaign names.</p>
    <h2>If the website changes</h2>
    <p>If optional analytics, advertising or similar technologies are introduced, we will update this information, assess the rules that apply and provide any required choice before those technologies are activated. Where consent is needed, refusal must be as straightforward as acceptance.</p>
    <h2>Your browser and privacy</h2>
    <p>You can manage cookies through your browser settings. The separate Ovelah product may require account-session technologies; these should be explained when you are onboarded. See our <a href="/privacy">privacy notice</a> or email <a href="mailto:contact@ovelah.com">contact@ovelah.com</a> with questions.</p>
  </LegalPage>;
}
