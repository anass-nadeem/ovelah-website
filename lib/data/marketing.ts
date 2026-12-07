export interface SectorPage {
  slug: string;
  label: string;
  title: string;
  description: string;
  headline: string;
  intro: string;
  challenges: string[][];
  image: string;
  featureTitle: string;
  features: string[];
  fit: string;
}
export const industries: SectorPage[] = [
  {
    "slug": "hvac-electrical",
    "label": "HVAC & electrical",
    "title": "HVAC job management software for UK contractors",
    "description": "Keep service jobs, customer sites, technical quotations and invoices connected. A practical workspace for HVAC and electrical contracting businesses.",
    "headline": "The right context for every service visit.",
    "intro": "A customer can have several buildings, dozens of assets and a long maintenance history. The job record needs to tell the office which site the work belongs to before anyone starts preparing the quotation.",
    "challenges": [
      [
        "Scattered site information",
        "Previous work and location details are hard to find when they live in different spreadsheets."
      ],
      [
        "Quotations built from memory",
        "Labour and materials need to be recorded against the actual work requested."
      ],
      [
        "Billing that waits",
        "The office needs the completed job details before preparing the customer invoice."
      ]
    ],
    "image": "/ui-locations.png",
    "featureTitle": "Keep the site and the job together.",
    "features": [
      "Customer records connected to individual sites",
      "Jobs with requirements and operational context",
      "Quotations that relate to the work requested",
      "Invoices, expenses and balances in the same workspace"
    ],
    "fit": "Bring a recent service job to your demo. We will follow it from the customer request to the quotation and invoice, and discuss how you record equipment, visits and completion details."
  },
  {
    "slug": "engineering-maintenance",
    "label": "Engineering & maintenance",
    "title": "Maintenance job management software for UK engineering teams",
    "description": "Organise engineering maintenance work across clients and sites. Keep jobs, quotations, service records and invoicing connected with Ovelah.",
    "headline": "Technical work needs a clear operational record.",
    "intro": "Maintenance businesses depend on repeat customers and reliable handovers. Keep the customer, location and commercial details in context as work moves between the field and the office.",
    "challenges": [
      [
        "Jobs spread across messages",
        "Requests arrive through different channels and the office has to reconstruct what was agreed."
      ],
      [
        "Service history without context",
        "A document means more when it belongs to the correct client, site and job."
      ],
      [
        "A gap between work and billing",
        "The invoice is easier to prepare when the supporting job and quotation are close at hand."
      ]
    ],
    "image": "/ui-jobs.png",
    "featureTitle": "Build a record the office can follow.",
    "features": [
      "Clients and sites organised separately",
      "Job requirements held in one place",
      "Quotations linked to operational work",
      "Commercial records and balances kept in view"
    ],
    "fit": "Show us how your engineering team receives work and records completion. We will map that process in the demo and identify any specialist documentation requirements before you commit."
  },
  {
    "slug": "facility-management",
    "label": "Facilities management",
    "title": "Job management software for UK facilities teams",
    "description": "Bring client sites, maintenance requests, job costs and invoices into one workflow. Ovelah helps facilities management businesses keep their records connected.",
    "headline": "Many buildings. One clearer picture.",
    "intro": "Whether you look after a group of branches or several client properties, every request needs a precise place in the records. Keep the parent customer separate from the individual site without losing the connection.",
    "challenges": [
      [
        "Unclear locations",
        "A request needs to identify the right building or branch before the work is organised."
      ],
      [
        "Several partial records",
        "Separate email threads and spreadsheets make it difficult to understand what has happened at a site."
      ],
      [
        "Costs outside the job",
        "Expenses need to sit alongside the work and customer billing they relate to."
      ]
    ],
    "image": "/ui-locations.png",
    "featureTitle": "Organise the work around the location.",
    "features": [
      "One customer with multiple site records",
      "Job information connected to the correct location",
      "Expenses and assets recorded in the workspace",
      "Quotations, invoices and customer balances together"
    ],
    "fit": "Bring an example of how you organise your sites and requests. We will discuss how your locations should be structured and whether your reporting or contractual requirements need additional setup."
  },
  {
    "slug": "mep-contractors",
    "label": "MEP contractors",
    "title": "Job and cost management software for UK MEP contractors",
    "description": "Keep mechanical, electrical and plumbing jobs connected to clients, sites, quotations, expenses and invoices. Explore Ovelah for UK MEP contractors.",
    "headline": "Keep the commercial detail close to the work.",
    "intro": "MEP jobs combine several trades and a lot of information. The quotation, site details and associated costs should be easy to follow together as the work develops.",
    "challenges": [
      [
        "Cost records in different files",
        "Materials and other job expenses become harder to reconcile when they sit outside the operational record."
      ],
      [
        "Repeated quotation admin",
        "Copying job details between documents makes commercial handovers take longer."
      ],
      [
        "Unclear customer balances",
        "The office needs a consistent record of what has been invoiced and what remains outstanding."
      ]
    ],
    "image": "/ui-quotes_1.png",
    "featureTitle": "A practical foundation for job and cost control.",
    "features": [
      "Jobs connected to the right customer and site",
      "Quotations built around job requirements",
      "Expenses and assets recorded alongside operations",
      "Invoices and customer balances kept in context"
    ],
    "fit": "Tell us how your jobs are scoped, quoted and billed. We will discuss your valuation, variation and reporting requirements explicitly; specialist construction accounting and statutory reporting are not assumed features."
  }
];
export const solutions: SectorPage[] = [
  {
    "slug": "job-management",
    "label": "Job management",
    "title": "Job management software for UK service contractors",
    "description": "Keep each job connected to its client, site and commercial records. Practical job tracking for UK HVAC, electrical and engineering maintenance businesses.",
    "headline": "Give the next person the whole picture.",
    "intro": "A useful job record connects the original request to the location, requirements and commercial details. Ovelah gives the office a consistent place to follow the work.",
    "challenges": [
      [
        "Requests in different places",
        "Messages, email and calls all need to become a clear job record."
      ],
      [
        "Repeated questions",
        "Customer and site context should be visible when the office picks up the job."
      ],
      [
        "Disconnected billing",
        "The quotation and invoice should relate to the work, rather than becoming separate admin tasks."
      ]
    ],
    "image": "/ui-jobs.png",
    "featureTitle": "From the request to the commercial handover.",
    "features": [
      "Create a job against a client and site",
      "Keep the work requirements with the job",
      "Follow the record as work progresses",
      "Connect the job to quotations and invoices"
    ],
    "fit": "Bring one real example of a job request. We will show how the customer, site and job records fit together and discuss your dispatch, mobile working and documentation requirements."
  },
  {
    "slug": "quotation-billing",
    "label": "Quotations & invoicing",
    "title": "Quotation and invoicing software for UK contractors",
    "description": "Prepare job quotations and keep invoices, expenses and balances connected. Explore Ovelah’s commercial workflow for UK service and maintenance contractors.",
    "headline": "Keep the quotation connected to the job.",
    "intro": "The customer, location, labour and materials provide the context for a useful quotation. Keep that context available when completed work moves towards invoicing.",
    "challenges": [
      [
        "Details typed twice",
        "Re-entering job details into disconnected quotations takes time and creates room for mistakes."
      ],
      [
        "Costs without context",
        "Expenses are more useful when the office can relate them to the operational work."
      ],
      [
        "Invoices in isolation",
        "Customer billing and balances need to be visible alongside the job history."
      ]
    ],
    "image": "/ui-quotes_1.png",
    "featureTitle": "A clearer path from quotation to invoice.",
    "features": [
      "Prepare quotations against job requirements",
      "Record labour and materials in the estimate",
      "Keep invoices with the related commercial records",
      "Review expenses and outstanding customer balances"
    ],
    "fit": "Bring a sample quotation and invoice with personal information removed. We will discuss your VAT fields, invoice numbering, payment terms and accountant’s requirements. Accounting integrations and Making Tax Digital are not advertised features."
  }
];
