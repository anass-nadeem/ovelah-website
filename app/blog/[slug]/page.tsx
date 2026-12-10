import { notFound } from "next/navigation";
import Link from "@/components/ui/CampaignLink";
import Container from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Marketing";
import StructuredData from "@/components/ui/StructuredData";
import { blogs, getBlogBySlug } from "@/lib/data/blogs";
import { constructMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
type Props = {
  params: Promise<{
    slug: string;
  }>;
};
export function generateStaticParams() { return blogs.map(post => ({ slug: post.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const post = getBlogBySlug((await params).slug);
  if (!post)
    notFound();
  return constructMetadata({ title: post.metaTitle + " | Ovelah", description: post.metaDescription, url: `${site.url}/blog/${post.slug}`, article: { publishedTime: post.date, modifiedTime: site.updated } });
}
export default async function BlogPostPage({ params }: Props) {
  const post = getBlogBySlug((await params).slug);
  if (!post)
    notFound();
  const related = blogs.filter(item => item.slug !== post.slug).slice(0, 2);
  return <main>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "Article", headline: post.title, description: post.metaDescription, inLanguage: "en-GB", mainEntityOfPage: `${site.url}/blog/${post.slug}`, image: `${site.url}/opengraph-image`, datePublished: post.date, dateModified: site.updated, author: { "@type": "Organization", name: site.name, url: site.url }, publisher: { "@id": `${site.url}/#organisation` } }} />
    <section className="page-intro">
      <Container>
        <Breadcrumbs items={[{ label: "Insights", href: "/blog" }, { label: post.category }]} />
        <p className="eyebrow">{post.category}</p>
        <h1 className="display-title">{post.title}</h1>
        <div className="article-meta">
          <span>By Ovelah</span>
          <time dateTime={post.date}>{new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(post.date))}</time>
          <span>{post.readTime}</span>
          <span>Updated {site.updatedLabel}</span>
        </div>
      </Container>
    </section>
    <section className="section">
      <Container>
        <div className="article-layout">
          <aside className="article-toc">
            <p>In this guide</p>
            <nav aria-label="Article contents">{post.content.map((section, index) => section.heading ? <a key={section.heading} href={`#section-${index}`}>{section.heading}</a> : null)}</nav>
          </aside>
          <article className="article-content">{post.content.map((section, index) => <section key={index} id={`section-${index}`}>{section.heading && <h2>{section.heading}</h2>}{section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}{section.listItems && <ul>{section.listItems.map(item => <li key={item}>{item}</li>)}</ul>}</section>)}<div className="article-cta">
            <h2>See the workflow in practice.</h2>
            <p>Bring your current process to a demo. We’ll explore how the job and its commercial records could connect.</p>
            <Link className="button button-dark" href="/contact">Book a demo</Link>
          </div>
          </article>
        </div>
      </Container>
    </section>
    <section className="section section-soft">
      <Container>
        <div className="section-heading">
          <p className="eyebrow">Keep reading</p>
          <h2>More from the journal.</h2>
        </div>
        <div className="content-grid">{related.map(item => <article key={item.slug} className="content-card">
          <p className="eyebrow">{item.category}</p>
          <h3>{item.title}</h3>
          <p>{item.metaDescription}</p>
          <Link className="text-link" href={`/blog/${item.slug}`}>Read the guide</Link>
        </article>)}</div>
      </Container>
    </section>
  </main>;
}
