import Image from "next/image";
import Link from "@/components/ui/CampaignLink";
import type { ReactNode } from "react";
import Container from "./Container";
export function PageIntro({ eyebrow, title, description, children }: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return <section className="page-intro">
    <Container>
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="display-title">{title}</h1>
      <p className="intro-copy">{description}</p>{children}</Container>
  </section>;
}
export function DemoCTA({ title = "Let’s connect your day-to-day operations.", description = "Bring your current workflow. We’ll show you where Ovelah could make the handovers simpler." }: {
  title?: string;
  description?: string;
}) {
  return <section className="section">
    <Container>
      <div className="demo-banner">
        <div>
          <p className="eyebrow light">A clearer way to work</p>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="demo-banner-actions">
          <Link className="button button-lime" href="/contact">Book your demo</Link>
          <span>1-month free trial. No card required.</span>
        </div>
      </div>
    </Container>
  </section>;
}
export function ProductScreenshot({ src, alt, priority = false }: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return <div className="product-window">
    <div className="window-bar">
      <span className="window-mark" aria-hidden="true">O</span>
      <span>Ovelah / Workspace</span>
      <span className="window-private">Fictional demo records</span>
    </div>
    <div className="screenshot-body">
      <Image src={src} alt={`Illustrative layout with fictional records: ${alt}`} width={1440} height={900} sizes="(max-width: 768px) 100vw, 1100px" priority={priority} className="product-screenshot" />
    </div>
  </div>;
}
export function Breadcrumbs({ items }: {
  items: {
    label: string;
    href?: string;
  }[];
}) {
  return <nav aria-label="Breadcrumb" className="breadcrumbs">
    <ol>
      <li>
        <Link href="/">Home</Link>
      </li>{items.map(item => <li key={item.label}>{item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}</ol>
  </nav>;
}
