import type { Metadata } from "next";
import localFont from "next/font/local";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import StructuredData from "@/components/ui/StructuredData";
import { site } from "@/lib/site";
import "./globals.css";
const inter = localFont({ src: "../public/fonts/inter-latin-variable.woff2", weight: "100 900", style: "normal", display: "swap", variable: "--font-inter" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Ovelah | Job Management Software for UK Contractors", template: "%s" },
  description: "Connect clients, sites, jobs, quotations and invoices. Practical job management software for UK HVAC, electrical and engineering maintenance contractors.",
  applicationName: "Ovelah",
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{
  children: React.ReactNode;
}>) {
  return <html lang="en-GB">
    <body className={inter.variable}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <StructuredData data={{ "@context": "https://schema.org", "@type": "Organization", "@id": `${site.url}/#organisation`, name: site.name, url: site.url, logo: `${site.url}/icon.png`, email: site.email, areaServed: { "@type": "Country", name: "United Kingdom" }, address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" } }} />
      <StructuredData data={{ "@context": "https://schema.org", "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, inLanguage: "en-GB", publisher: { "@id": `${site.url}/#organisation` } }} />
      <Navbar />
      <div id="main-content" tabIndex={-1}>{children}</div>
      <Footer />
    </body>
  </html>;
}
