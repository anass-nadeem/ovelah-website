import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import StructuredData from "@/components/ui/StructuredData";
import { site } from "@/lib/site";
import { pages, type GuideData } from "@/lib/guides";
import "./guides.css";

export function metadataFor({
  title,
  meta: description,
  path,
}: GuideData): Metadata {
  const url = site.url + path;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "en_GB",
      siteName: "Ovelah",
    },
  };
}

export default function Guide({ page: p }: { page: GuideData }) {
  const compare = !!p.sources.length;
  const report = p.path.startsWith("/resources/");
  const crumbs = [
    ["Home", "/"],
    ...(compare
      ? []
      : report
        ? [["Resources", "/resources"]]
        : [["Solutions", "/solutions"]]),
    [compare ? p.name + " alternative" : p.name, p.path],
  ];
  const demo = (
    <a className="button button-dark" href="/contact">
      Book a tailored demo
    </a>
  );
  const download = (
    <a
      className="button button-dark"
      href="/monthly-maintenance-report.csv"
      download
    >
      Download report CSV ↓
    </a>
  );
  return (
    <main className={"guide" + (report ? " monthly" : "")}>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map(([name, path], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            item: site.url + path,
          })),
        }}
      />
      <header>
        <Container>
          <nav aria-label="Breadcrumb">
            {crumbs.map(([label, path]) =>
              path === p.path ? (
                <span aria-current="page" key={path}>
                  {label}
                </span>
              ) : (
                <a key={path} href={path}>
                  {label} /{" "}
                </a>
              ),
            )}
          </nav>
          <div className="guideIntro">
            <div>
              <small>
                {compare ? "UK software comparison" : p.name} · Ovelah
              </small>
              <h1>{p.h1}</h1>
              <p>{p.description}</p>
              <div className="guideActions">
                {report ? download : demo}
                <a href="#detail">
                  {report
                    ? "View print sample"
                    : compare
                      ? "Compare options"
                      : "See the workflow"}{" "}
                  ↓
                </a>
              </div>
            </div>
            <figure>
              <figcaption>{p.record[0]}</figcaption>
              <dl>
                {p.record.slice(1).map((row) => {
                  const [key, value] = row.split(":");
                  return (
                    <div key={key}>
                      <dt>{key}</dt>
                      <dd>{value}</dd>
                    </div>
                  );
                })}
              </dl>
              <small>
                {compare
                  ? "Illustrative calculation or buying test"
                  : "Fictional demonstration data"}
              </small>
            </figure>
          </div>
        </Container>
      </header>
      <Container className="guideBody">
        <section id="detail">
          <h2>{p.topic}</h2>
          <p>{p.lead}</p>
          {compare ? (
            <>
              <table>
                <caption>
                  {p.name} and Ovelah for teams of up to 20 engineers
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Decision</th>
                    <th scope="col">{p.name}</th>
                    <th scope="col">Ovelah</th>
                  </tr>
                </thead>
                <tbody>
                  {p.items.map(([label, a, b]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td data-label={p.name}>{a}</td>
                      <td data-label="Ovelah">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="guideNote">
                Ovelah’s starting business price excludes applicable taxes.
                Compare written quotes for the same term and scope.{" "}
                <a href="/pricing">Check Ovelah pricing</a>.
              </p>
            </>
          ) : (
            <ol>
              {p.items.map(([title, copy]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
          )}
        </section>
        <section>
          <h2>{p.decision[0]}</h2>
          <p>{p.decision[1]}</p>
          {compare && (
            <>
              <h3>Migration checklist</h3>
              <ul>
                {p.checks.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <aside>
                <strong>Official sources · checked 31 December 2026</strong>
                <p>
                  {p.name} publishes the following information. This independent
                  comparison is written by Ovelah. No affiliation or endorsement
                  is implied.
                </p>
                {p.sources.map((s, i) =>
                  i % 2 ? (
                    <a key={s} href={s}>
                      {p.sources[i - 1]}
                    </a>
                  ) : null,
                )}
                <a href="/platform">Ovelah platform</a>
              </aside>
            </>
          )}
        </section>
        <section>
          <h2>Questions from the service desk</h2>
          {p.faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        <section className="guideDemo">
          <h2>{p.demo}</h2>
          <p>
            Use Ovelah’s one-month free trial to test a handful of actual jobs
            before replacing your software. Agree the scope first, keep
            sensitive details out of the demo and check the results against your
            current process.
          </p>
          {demo}
        </section>
        <section className="guideLinks">
          <h2>Related guides</h2>
          {pages
            .filter((g) => g.path !== p.path)
            .map((g) => (
              <a key={g.path} href={g.path}>
                {g.sources.length ? g.name + " alternative" : g.h1}
              </a>
            ))}
          <a href={"/industries/" + p.industry}>
            {p.industry.replaceAll("-", " ")} contractors
          </a>
          <a href="/solutions/job-management">Job management</a>
          <a href="/resources">Contractor resources</a>
          <a href="/pricing">Ovelah pricing</a>
          <a href="/clients/infinity-engineering-solutions">
            Customer story · Infinity Engineering Solutions
          </a>
        </section>
      </Container>
    </main>
  );
}
