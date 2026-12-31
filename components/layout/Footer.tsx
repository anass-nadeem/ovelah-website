import Link from "@/components/ui/CampaignLink";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site";
const groups = [
  { title: "The platform", links: [["Overview", "/platform"], ["Job management", "/solutions/job-management"], ["Quotations & invoicing", "/solutions/quotation-billing"], ["Pricing", "/pricing"], ["Asset management", "/solutions/asset-management"], ["Planned maintenance", "/solutions/planned-maintenance"], ["Mobile job sheets", "/solutions/mobile-job-sheets"], ["Monthly report template", "/resources/maintenance-report-template"]] },
  { title: "Your industry", links: [["HVAC & electrical", "/industries/hvac-electrical"], ["Refrigeration", "/industries/refrigeration"], ["Commercial catering", "/industries/commercial-catering"], ["Engineering maintenance", "/industries/engineering-maintenance"], ["MEP contractors", "/industries/mep-contractors"], ["Facilities management", "/industries/facility-management"]] },
  { title: "Ovelah", links: [["Our story", "/about"], ["Customer story", "/customers"], ["Insights", "/blog"], ["Resources", "/resources"], ["Contact us", "/contact"], ["Joblogic alternative", "/alternatives/joblogic"], ["BigChange alternative", "/alternatives/bigchange"], ["Simpro alternative", "/alternatives/simpro"], ["ServiceM8 alternative", "/alternatives/servicem8"]] },
];
export default function Footer() {
  return <footer className="site-footer">
    <Container>
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/" className="brand">
            <Image src="/icon.svg" alt="" width={32} height={32} />
            <span>ovelah<span className="brand-dot">.</span>
            </span>
          </Link>
          <p>From the first job request<br />to the final invoice.<br />Everything connected.</p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>{groups.map(group => <div key={group.title}>
          <h2>{group.title}</h2>
          <ul>{group.links.map(([label, href]) => <li key={href}>
            <Link href={href}>{label}</Link>
          </li>)}</ul>
        </div>)}</div>
      <div className="business-details">
        <p>Ovelah operates from {site.location}, serving business customers including UK contractors.</p>{site.postalAddress && <p>{site.postalAddress}</p>}</div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Ovelah</p>
        <nav aria-label="Legal">
          <Link href="/security">Security & data</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/cookies">Cookies</Link>
          <Link href="/terms">Terms</Link>
        </nav>
        <span>Built around real work.</span>
      </div>
    </Container>
  </footer>;
}
