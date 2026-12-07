import Link from "@/components/ui/CampaignLink";
import Container from "@/components/ui/Container";
import { DemoCTA, PageIntro } from "@/components/ui/Marketing";
import { blogs } from "@/lib/data/blogs";
import { constructMetadata } from "@/lib/seo";
export const metadata = constructMetadata({ title: "Contractor Operations Guides | UK Jobs, Quotes & Invoicing | Ovelah", description: "Practical guides for UK HVAC, engineering maintenance, MEP and facilities teams. Explore better handovers between site records, jobs, quotations and invoicing.", url: "https://ovelah.com/blog" });
export default function BlogPage() {
  return <main>
    <PageIntro eyebrow="The operations journal" title="Better records.<br />Better handovers." description="Practical thinking for contractors who want to spend less time reconstructing the paperwork and more time running the work." />
    <section className="section">
      <Container>
        <div className="content-grid">{blogs.map(post => <article className="content-card article-card" key={post.slug}>
          <span className="small-label">{post.category}</span>
          <h2>
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h2>
          <p>{post.metaDescription}</p>
          <div className="article-meta">
            <time dateTime={post.date}>{new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(post.date))}</time>
            <span>{post.readTime}</span>
          </div>
          <Link className="text-link" href={`/blog/${post.slug}`}>Read the guide</Link>
        </article>)}</div>
      </Container>
    </section>
    <DemoCTA />
  </main>;
}
