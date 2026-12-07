"use client";
import { useRef, useState } from "react";
import Link from "@/components/ui/CampaignLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
import { navigation } from "@/lib/site";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  return <header className="site-header" onKeyDown={event => {
    if (event.key === "Escape") {
      setOpen(false);
      toggle.current?.focus();
    }
  }}>
    <Container>
      <nav className="nav-row" aria-label="Main navigation">
        <Link href="/" className="brand" aria-label="Ovelah home" onClick={() => setOpen(false)}>
          <Image src="/icon.svg" alt="" width={34} height={34} />
          <span>ovelah<span className="brand-dot">.</span>
          </span>
        </Link>
        <div className="desktop-nav">{navigation.map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}</div>
        <div className="nav-actions">
          <Link className="nav-contact" href="/contact">Let’s talk</Link>
          <Link href="/contact" className="button button-dark nav-demo" onClick={() => setOpen(false)}>Book a demo</Link>
          <button ref={toggle} className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen(!open)}>
            <span aria-hidden="true">{open ? "×" : "☰"}</span>
          </button>
        </div>
      </nav>{open && <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">{[...navigation, { label: "Insights", href: "/blog" }, { label: "About Ovelah", href: "/about" }, { label: "Contact", href: "/contact" }].map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined}>{item.label}</Link>)}</nav>}</Container>
  </header>;
}
