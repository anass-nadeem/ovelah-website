import Link from "@/components/ui/CampaignLink";
import type { ReactNode } from "react";
import { PageIntro } from "@/components/ui/Marketing";
import Container from "@/components/ui/Container";
import { site } from "@/lib/site";
export default function LegalPage({ title, description, path, children }: {
  title: string;
  description: string;
  path: string;
  children: ReactNode;
}) {
  return <main>
    <PageIntro eyebrow="Trust & transparency" title={title} description={description}>
      <p className="legal-meta">Last updated: {site.updatedLabel}</p>
    </PageIntro>
    <section className="section">
      <Container>
        <div className="legal-layout">
          <nav className="legal-nav" aria-label="Policies">{[["Security & data", "/security"], ["Privacy notice", "/privacy"], ["Cookie information", "/cookies"], ["Terms of service", "/terms"]].map(([label, href]) => <Link href={href} key={href} aria-current={path === href ? "page" : undefined}>{label}</Link>)}</nav>
          <article className="legal-content">{children}</article>
        </div>
      </Container>
    </section>
  </main>;
}
