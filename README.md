# Ovelah

UK-focused marketing website for job, quotation and invoice management software for HVAC, electrical, engineering maintenance, MEP and facilities contractors.

## Local development

Use Node.js 22 (a current maintained patch) and npm. Run `npm ci`, copy `.env.example` to `.env.local`, supply the Resend key and recipient privately, and run `npm run dev`.

```text
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

PowerShell environments that block npm.ps1 can use `npm.cmd`. The font is bundled locally under `public/fonts` with its licence. Builds do not fetch Google Fonts.

## Architecture

- Next.js 16 App Router, React 19, TypeScript and Tailwind 4.
- Root layout owns navigation, footer, language, font and organisation structured data.
- Server-rendered marketing pages share layout and screenshot components.
- Native FAQ disclosures; the workflow preview and mobile navigation supply accessible client interactions.
- Industry and solution content lives in `lib/data/marketing.ts`.
- Articles live in `lib/data/blogs.ts`; the article template awaits Next.js route params.
- `lib/site.ts` is the source for business contact details, UK hosting information and policy update dates.
- `POST /api/contact` validates and bounds JSON input, checks browser origin, filters a honeypot and sends a plain-text Resend email. It does not create a database record or a marketing subscription.
- UTM source, medium and campaign are included only when an enquiry is submitted. There is no analytics cookie, marketing pixel or session replay.
- `tests/contact.test.mjs` exercises validation, API failures, delivery payloads, workflow rendering and safe structured-data serialisation. Email delivery is mocked.

This repository is the public website. Product infrastructure, Oracle configuration, customer authentication and operational records are managed separately.

## Business facts

The owner confirmed the trading name Ovelah, a business location in Islamabad, Pakistan, and product hosting on Oracle infrastructure in London, UK. Website hosting remains Cloudflare; enquiry delivery uses Resend. Support access from Pakistan is a separate processing consideration from the product’s UK server location.

Add the complete business postal correspondence address to `site.postalAddress` before publishing. A city and country are not a complete postal address. Confirm the legal contracting identity in customer orders. The public website makes no company-registration, VAT-registration, certification or UK-office claim.

If a UK representative is required and appointed, populate `site.ukRepresentative`; the privacy notice will display it. Do not invent a representative or use a mailing address to imply a UK establishment.

## UK marketing strategy

### Positioning and audience

Lead with: "Keep the job moving. Right through to invoice."

The first audience is owner-managed UK HVAC, electrical and engineering maintenance contractors with an office handling multiple customer sites and commercial paperwork. Qualify for operational complexity rather than a broad "all UK companies" list. MEP and facilities businesses have dedicated pages for relevant secondary campaigns.

The useful problem is a broken handover: job details in messaging apps, site history in spreadsheets, and quotations or invoices rebuilt separately. Sell a walkthrough of that workflow. Avoid promising savings, compliance or integrations without evidence.

### Outreach landing pages

| Segment or problem | Landing page |
| --- | --- |
| HVAC and electrical | /industries/hvac-electrical |
| Engineering maintenance | /industries/engineering-maintenance |
| MEP | /industries/mep-contractors |
| Facilities management | /industries/facility-management |
| Job handovers | /solutions/job-management |
| Quotation-to-invoice admin | /solutions/quotation-billing |
| Commercial enquiry | /contact?interest=pricing |

Use campaign-level, non-personal UTM values, for example:
`/industries/hvac-electrical?utm_source=outreach&utm_medium=email&utm_campaign=uk-hvac`.

Industry CTAs preserve the relevant interest. Normal internal navigation carries the three campaign values in URLs through to the enquiry form. No campaign state is stored in cookies or browser storage. Existing destination values take precedence.

### A small, relevant campaign

1. Verify the business and its legal form, sector, service area and the relevance of your offer.
2. Record the source and date for each contact and the reason the role is relevant.
3. Complete a legitimate interests assessment where relying on legitimate interests. Assess PECR separately.
4. Use a small manually reviewed corporate list first. Exclude sole traders and individual subscribers without the required consent or a valid existing soft opt-in.
5. Link to the relevant sector page and offer a walkthrough, not a generic sales call.
6. Include truthful sender identification, a working reply address, the privacy notice and a straightforward opt-out. Supply complete business contact information.
7. Keep a suppression list; check it before every send and stop direct marketing after an objection.
8. Review responses and qualified demos rather than using tracking pixels or open rates as the main success measure.

Do not send campaigns merely because the website is ready. No outreach has been sent by this implementation.

### Example corporate email draft

Subject: Site-to-invoice handovers at [Business]

Hi [Name],

[One accurate sentence showing why this contractor and role are relevant.]

I’m with Ovelah. We connect client sites, jobs, quotations and invoices for maintenance businesses, so the office can follow the work in one place.

Would a walkthrough using one of your typical jobs be useful?

[Sender name], Ovelah
[Complete business correspondence address]
contact@ovelah.com
Privacy: https://ovelah.com/privacy

If this is not relevant, reply "no thanks" and we will not contact you again.

Personalise the relevance sentence using verified information. Do not pretend to be UK-based, imply UK customer adoption or use unverified performance figures.

### What to measure

Keep a minimal record of delivered emails, relevant replies, opt-outs, demos booked, demos attended, qualified opportunities and trial-to-paid outcomes. Review by segment and campaign. Optional analytics, CRM syncing or newsletter enrolment require a separate implementation and privacy review.

## UK launch actions

These are operational prerequisites, not claims that code can establish legal compliance.

- Supply the full business correspondence address and verify the legal counterparty on order forms.
- Have a qualified adviser review UK GDPR territorial scope, Article 27 representation and any ICO fee obligation. Regularly targeting UK people can change the analysis; a UK server is not the test.
- Agree an Article 28 data-processing agreement before live customer data is onboarded. Cover instructions, confidentiality, security, subprocessors, assistance, incidents, audits, returns and deletion.
- Confirm the actual Oracle tenancy, region, backups and access permissions. Record whether personal information is accessible from Pakistan or other countries.
- Assess restricted transfers and implement any required IDTA/Addendum or other applicable mechanism and transfer assessment. Do not rely on website consent to solve transfers.
- Inventory the mailbox provider, provider contracts, email logs, retention and subprocessors. Cloudflare and Resend are separate from product hosting.
- Adopt and apply documented retention and deletion schedules. Confirm that the product’s 30-day exit period and export process work in practice.
- Evidence encryption, access controls, backup restoration, incident response and account removal before giving procurement assurances.
- Confirm GBP billing, tax and any reverse-charge treatment with an adviser. The website does not assume UK VAT registration or charge 20% automatically.
- Obtain permission for customer logos and keep evidence for testimonials, numbers and claims. Unsubstantiated outcome statistics and the old testimonial have been removed from the published pages.
- Configure Cloudflare rate limiting/bot protection for POST /api/contact. The honeypot is a basic filter; it is not distributed rate limiting.
- Verify website@ovelah.com with Resend. Configure SPF, DKIM and DMARC for authorised senders; test actual delivery and replies to the owner’s mailbox.
- Test the deployed site’s HTTPS, redirects, headers, form, image binding and live cookies. Infrastructure can add behaviour that is not present in local application code.

## SEO and content

Every indexable page has a specific title, description and canonical URL. The site uses British English, en-GB markup, en_GB sharing metadata, a branded 1200×630 social image, organisation/software/article/breadcrumb structured data and a sitemap with stable modification dates. Redirect-only URLs are excluded from the sitemap. Dedicated solution pages now answer specific search intent.

No invented UK address, local-business listing, review stars or FAQ rich-result promise is used. Do not mass-produce city pages for places where there is no distinct content or presence.

Metadata positioning was reviewed on 10 December 2026 against the public messaging of [Simpro](https://www.simprogroup.com/), [Joblogic](https://www.joblogic.com/) and [ServiceTitan](https://www.servicetitan.com/). Titles lead with the product category or trade-specific intent; descriptions explain the connected workflow and a relevant next step. Blog titles signal guides rather than product landing pages, and their Open Graph tags identify articles with publication dates. Competitor rankings, customer counts and certifications are not Ovelah claims.

The existing brand mark in `public/icon.svg` is also supplied as `app/favicon.ico` (16/32/48/256px), `app/icon.png` (192px) and `app/apple-icon.png` (180px). Next.js generates the icon links. The organisation logo references the PNG, and WebSite structured data declares the Ovelah site name. Verify these URLs remain crawlable when changing security rules. Google must recrawl the homepage and icon before a search-result favicon can update; use Search Console URL Inspection to request a homepage crawl. See [Google's favicon guidance](https://developers.google.com/search/docs/appearance/favicon-in-search).

After release, verify the domain in Google Search Console and submit /sitemap.xml. Inspect representative canonical pages and index coverage, then use real search queries and sales questions to choose the next useful article. Rankings and rich results are not guaranteed.

## Cloudflare deployment

The website uses OpenNext/Workers. Marketing pages use the read-only static-assets cache with cache interception, so Cloudflare can serve the build-time pages without rendering them on every visit. Publish a new build to change page content; this cache does not support runtime revalidation. The contact API remains dynamic.

`ovelah.com` is a Worker Custom Domain. `www.ovelah.com/*` uses a Worker Route over its existing proxied DNS record; both are declared in `wrangler.jsonc`. Requests reaching the application on `www` permanently redirect to the canonical apex domain, preserving their path and query string. Both hostnames must reach the Worker: an application redirect alone cannot repair a Cloudflare 522 from an unconnected hostname.

```text
npm run cf-build
npm run preview
npm run deploy
```

Set RESEND_API_KEY and CONTACT_EMAIL as Worker secrets through the owner’s Cloudflare account; do not commit values. Confirm the IMAGES binding, apex Custom Domain, www Worker Route and delivery sender before release. Keep the www DNS record proxied through Cloudflare so its Worker Route runs. A Worker Route lets us use the existing record without replacing DNS records; leave mail and other subdomains alone.

After deployment, verify `https://ovelah.com` returns 200 and `https://www.ovelah.com/contact?utm_source=check` redirects to `https://ovelah.com/contact?utm_source=check`. Check a fresh browser session for failed scripts, styles and images. Navigation links avoid automatic route prefetching to keep the first visit focused on the requested page; campaign attribution and client-side navigation still work on click.

## Primary guidance reviewed

Reviewed on 7 December 2026. Recheck when starting campaigns or changing processing.

- ICO: [Business-to-business marketing](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/business-to-business-marketing/).
- ICO: [Right to be informed](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/).
- ICO: [International transfers](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/a-brief-guide-to-international-transfers/).
- ICO: [Cookies and similar technologies](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guide-to-pecr/cookies-and-similar-technologies/).
- Government business guidance: [Business website requirements](https://www.nibusinessinfo.co.uk/content/business-websites-legal-requirements).
- ASA/CAP: [VAT and price presentation](https://www.asa.org.uk/advice-online/compulsory-costs-and-charges-vat.html).
- Resend: [DPA](https://resend.com/legal/dpa) and [subprocessors](https://resend.com/legal/subprocessors).
- Google Search Central: [Structured-data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).
