import type { LocaleDictionary } from "./types";

export const enDictionary: LocaleDictionary = {
  locale: "en",
  langTag: "en-US",
  brandName: "FlowPilot",
  demoBannerText: "Quadvexa Technical Demonstration — Fictional SaaS Brand (Next.js App Router SSR + SSG + Bilingual EN/HI)",
  demoBannerShort: "Quadvexa Demo · Fictional SaaS",
  skipToContent: "Skip to main content",
  nav: [
    { key: "features", label: "Features", href: "/en/features/" },
    { key: "pricing", label: "Pricing", href: "/en/pricing/" },
    { key: "templates", label: "Templates (SSR)", href: "/en/templates/" },
    { key: "resources", label: "Resources", href: "/en/resources/" },
    { key: "about", label: "About", href: "/en/about/" },
    { key: "contact", label: "Contact", href: "/en/contact/" },
  ],
  ctaStartDemo: "Request demo",
  ctaExploreSsr: "Live SSR catalog",
  menuOpenLabel: "Open navigation menu",
  menuCloseLabel: "Close navigation menu",
  languageSwitcher: {
    label: "Language switcher",
    enLabel: "EN",
    hiLabel: "हिन्दी",
    untranslatedNotice: "This technical release specification is published in English only.",
    fallbackResourcesLabel: "Browse Hindi resources",
  },
  breadcrumbsHome: "Home",
  home: {
    metaTitle: "FlowPilot Workspace: Structured SaaS Workflows & Approvals | Quadvexa Demo",
    metaDescription:
      "FlowPilot Workspace demonstrates bilingual Next.js App Router SSG and live request-time SSR, reciprocal hreflang, opt-in consent privacy, and technical SEO/GEO/AEO implementation.",
    eyebrow: "Technical Demonstration · Bilingual EN & HI",
    heroTitle: "Automate handoffs before operational bottlenecks form",
    heroSubtitle:
      "FlowPilot Workspace models deterministic workflow automation, multi-step sign-off gates, SLA timers, and live request-time template catalogs across a clean bilingual Next.js App Router architecture.",
    heroPrimaryCta: "Inspect Live SSR Templates",
    heroSecondaryCta: "Test Demo Enquiry Form",
    heroDisclaimer:
      "Fictional demonstration workspace by Quadvexa. Synthetic benchmark values are used solely to verify Next.js SEO, SSR, accessibility, and privacy workflows.",
    heroDiagramAlt:
      "FlowPilot Workspace bilingual control board showing 34 indexable routes, intake checks, sign-off gates, SLA timers, and audit trail pipeline stages",
    transparencyEyebrow: "Demonstration Scope",
    transparencyHeading: "What this Next.js implementation proves",
    transparencyItems: [
      {
        label: "Request-Time SSR + SSG",
        detail: "Static marketing and guide routes alongside live force-dynamic /templates/ reads without rebuilding.",
      },
      {
        label: "Bilingual EN & HI Parity",
        detail: "Reciprocal hreflang annotations, localized canonicals, and clean 404 boundaries for untranslated pages.",
      },
      {
        label: "Opt-In Consent & Privacy",
        detail: "Zero pre-consent analytics calls, automatic URL PII parameter scrubbing, and local stub form safety.",
      },
    ],
    featuresEyebrow: "Core Modules",
    featuresHeading: "Four deterministic workflow pillars without spreadsheet sprawl",
    featuresSubtitle:
      "Every module renders full semantic HTML on the server with dedicated English and Hindi routes, comparison tables, and structured data.",
    stepsEyebrow: "Operational Flow",
    stepsHeading: "From incoming request to verified sign-off in three structured stages",
    steps: [
      {
        num: "01",
        title: "Validate intake and strip sensitive URL parameters",
        detail:
          "Enforce structured fields and consent flags at capture time while removing query parameters such as email or token before telemetry runs.",
      },
      {
        num: "02",
        title: "Route approvals with explicit ownership and deadlines",
        detail:
          "Assign deterministic reviewers based on request scope, contract tier, and SLA thresholds instead of relying on forwarded email threads.",
      },
      {
        num: "03",
        title: "Publish immutable timelines and live template catalogs",
        detail:
          "Serve updated workflow templates directly on request via server-side rendering while keeping static documentation fast and cacheable.",
      },
    ],
    archEyebrow: "Technical Architecture",
    archHeading: "Hybrid App Router rendering built for crawl clarity",
    archSubtitle:
      "Search engines and AI retrieval crawlers receive complete HTML immediately—no blank JavaScript shells, broken canonical hosts, or auto-redirecting language traps.",
    archDiagramAlt:
      "Next.js 16.5.1 App Router hybrid diagram separating static SSG routes, force-dynamic SSR template routes, and single-hop 301 redirect governance",
    pricingEyebrow: "Illustrative Tier Comparison",
    pricingHeading: "Predictable demo tier architecture for small operations teams",
    pricingSubtitle:
      "Notice: These tiers represent fictional SaaS demonstration comparison structures only. No real commercial subscriptions or payments exist.",
    faqEyebrow: "Frequently Asked Questions",
    faqHeading: "Common architecture and workflow questions",
    faqs: [
      {
        q: "Is FlowPilot Workspace a live commercial SaaS subscription?",
        a: "No. FlowPilot Workspace is a fictional B2B SaaS demonstration authored by Quadvexa on an isolated localhost environment to verify Next.js App Router technical SEO, multilingual GEO/AEO, accessibility, and privacy workflows.",
      },
      {
        q: "How does FlowPilot combine Static Site Generation with Server-Side Rendering?",
        a: "Informational routes such as feature hubs, guides, pricing, and policies use prerendered static output for sub-second speed, while /en/templates/ and /hi/templates/ use dynamic request-time SSR to read updated template catalogs immediately on every request without rebuilding.",
      },
      {
        q: "How are missing translations handled without broken hreflang links?",
        a: "Untranslated pages such as /en/resources/audit-changelog/ publish only en and x-default hreflang tags, while requesting /hi/resources/audit-changelog/ returns a clean HTTP 404 response with noindex meta tags.",
      },
      {
        q: "Does the demonstration send real emails or collect personal data?",
        a: "No. Form submissions hit a controlled local stub endpoint (/api/demo-enquiry), validate schema and idempotency keys, discard raw PII inputs, and fire analytics events only after explicit user consent and HTTP 200 success.",
      },
    ],
    bottomCtaTitle: "Verify the bilingual workflow and SSR demo live",
    bottomCtaBody:
      "Explore the request-time Server-Side Rendered template board or submit a safe local enquiry to inspect consent, validation, and structured metadata.",
    bottomCtaButton: "Open demo contact form",
  },
  featuresPage: {
    metaTitle: "Workflow Capabilities & Modules | FlowPilot Workspace",
    metaDescription:
      "Explore FlowPilot Workspace modules: automated workflow routing, multi-step approval gates, SLA tracking timers, and audit trails in English and Hindi.",
    eyebrow: "Platform Capabilities",
    title: "Modular controls for repeatable client and internal operations",
    subtitle:
      "Inspect each dedicated capability route to evaluate semantic heading hierarchy, comparison tables, FAQs, and synchronized JSON-LD structured data.",
    learnMore: "Inspect capability",
  },
  featureDetails: {
    "workflow-automation": {
      slug: "workflow-automation",
      metaTitle: "Workflow Automation & Deterministic Routing | FlowPilot Workspace",
      metaDescription:
        "Learn how rule-based workflow routing eliminates manual handoff delays across delivery, engineering, and operations teams.",
      eyebrow: "Capability 01 · Routing",
      title: "Rule-based workflow automation without fragile scripts",
      subtitle:
        "Trigger structured multi-stage execution whenever an intake check, onboarding handoff, or compliance request arrives.",
      directAnswerTitle: "Direct summary",
      directAnswer:
        "Deterministic workflow automation validates incoming payloads once, applies versioned routing conditions, and moves tasks across owners without relying on ad-hoc chat messages or spreadsheet status sheets.",
      icon: "branch",
      capabilities: [
        {
          heading: "Versioned routing conditions",
          detail: "Route requests by team size, SLA priority, or template type with predictable rule precedence.",
        },
        {
          heading: "Idempotent intake triggers",
          detail: "Prevent duplicate workflow runs when users retry or double-click a submission.",
        },
        {
          heading: "Fallback owner assignment",
          detail: "Reassign steps automatically when a designated reviewer queue reaches capacity.",
        },
      ],
      workflowSteps: [
        { step: "1. Schema verification", detail: "Reject incomplete fields before creating downstream tasks." },
        { step: "2. Rule evaluation", detail: "Match category and SLA tier against the live catalog." },
        { step: "3. Stage dispatch", detail: "Assign sequential or parallel sub-tasks with clear due timestamps." },
      ],
      comparisonRows: [
        { aspect: "Intake consistency", legacyTool: "Manual inbox sorting", flowPilot: "Validated schema check at capture" },
        { aspect: "Duplicate prevention", legacyTool: "Manual cleanup required", flowPilot: "Built-in idempotency keys" },
        { aspect: "Auditability", legacyTool: "Scattered chat logs", flowPilot: "Structured transition ledger" },
      ],
      faq: [
        {
          q: "Why separate rule routing from simple task lists?",
          a: "Simple task lists show who owns an item manually, whereas rule routing automatically picks assignees, dependencies, and SLA timers based on structured request properties.",
        },
        {
          q: "Can teams switch from spreadsheets gradually?",
          a: "Yes. Teams typically start by modeling one recurring workflow—such as client onboarding—before migrating secondary internal handoffs.",
        },
      ],
    },
    "approval-gates": {
      slug: "approval-gates",
      metaTitle: "Multi-Step Approval Gates & Sign-Off Controls | FlowPilot Workspace",
      metaDescription:
        "Prevent unverified releases, scope drift, or access changes using mandatory sequential and parallel approval gates.",
      eyebrow: "Capability 02 · Governance",
      title: "Mandatory sign-off gates before critical handoffs move forward",
      subtitle:
        "Enforce explicit owner accountability at pricing exceptions, production deploys, and client access transitions.",
      directAnswerTitle: "Direct summary",
      directAnswer:
        "An approval gate blocks stage advancement until required reviewers record an explicit Approve or Request-Changes decision backed by timestamped rationale.",
      icon: "shield",
      capabilities: [
        {
          heading: "Role-scoped reviewer checks",
          detail: "Separate security reviewers, delivery leads, and finance owners cleanly.",
        },
        {
          heading: "Stale-approval invalidation",
          detail: "Automatically clear prior approvals when critical request parameters change.",
        },
        {
          heading: "Evidence checklist enforcement",
          detail: "Require release notes or rollback links before the sign-off button becomes active.",
        },
      ],
      workflowSteps: [
        { step: "1. Pre-check lock", detail: "Verify required documentation fields are attached." },
        { step: "2. Parallel review", detail: "Notify technical and compliance owners simultaneously." },
        { step: "3. Recorded sign-off", detail: "Archive decision metadata and release timestamp." },
      ],
      comparisonRows: [
        { aspect: "Decision trail", legacyTool: "Buried in email replies", flowPilot: "Structured pass/reject log" },
        { aspect: "Scope edits post-review", legacyTool: "Often unnoticed", flowPilot: "Automatically re-triggers gate" },
        { aspect: "Separation of duties", legacyTool: "Informal convention", flowPilot: "Role-enforced gate rules" },
      ],
      faq: [
        {
          q: "When should teams require a two-stage approval gate?",
          a: "Whenever changes affect production environments, customer billing scope, or credential boundaries.",
        },
        {
          q: "Do approval gates slow down routine low-risk work?",
          a: "Low-risk templates can auto-pass after automated validation while high-impact tiers require explicit human review.",
        },
      ],
    },
    "sla-tracking": {
      slug: "sla-tracking",
      metaTitle: "SLA Timers & Escalation Thresholds | FlowPilot Workspace",
      metaDescription:
        "Monitor stage durations, surface early breach warnings, and keep recurring operational commitments predictable.",
      eyebrow: "Capability 03 · Timeliness",
      title: "Predictable SLA clocks with early escalation windows",
      subtitle:
        "Spot stalled approvals four hours before a deadline passes instead of auditing overdue queues after delivery slips.",
      directAnswerTitle: "Direct summary",
      directAnswer:
        "SLA tracking attaches explicit response and resolution budgets to every workflow stage, triggering warning notifications at 75% elapsed budget and clear escalation rules at 100%.",
      icon: "bell",
      capabilities: [
        {
          heading: "Per-stage time budgets",
          detail: "Assign 4-hour triage targets or 48-hour compliance review windows per template.",
        },
        {
          heading: "Business-hours pausing",
          detail: "Avoid false deadline alerts when client-wait holds pause active work timers.",
        },
        {
          heading: "Supervisor queue surfacing",
          detail: "Highlight at-risk requests cleanly inside the live request-time catalog view.",
        },
      ],
      workflowSteps: [
        { step: "1. Timer start", detail: "Clock starts automatically when an item enters the active gate." },
        { step: "2. Warning threshold", detail: "Owner receives calm notice at 75% budget consumed." },
        { step: "3. Backup routing", detail: "Queue escalation routes blocked items to secondary lead." },
      ],
      comparisonRows: [
        { aspect: "Deadline visibility", legacyTool: "Manual weekly check-ins", flowPilot: "Real-time per-stage remaining hours" },
        { aspect: "Client-hold accounting", legacyTool: "Tracked inconsistently", flowPilot: "Explicit waiting state pauses clock" },
        { aspect: "Escalation", legacyTool: "Ad-hoc messages", flowPilot: "Predefined supervisor fallback" },
      ],
      faq: [
        {
          q: "Are SLA percentages on this demo site real customer metrics?",
          a: "No. Numbers shown in the demo cards (such as illustrative SLA hours in workspaceCatalog.json) are synthetic demonstration values only.",
        },
        {
          q: "Can different workflow categories carry different SLA targets?",
          a: "Yes. Support escalations use short 4-hour targets while monthly governance cycles use 48–72 hour windows.",
        },
      ],
    },
    "audit-trails": {
      slug: "audit-trails",
      metaTitle: "Activity Audit Trails & Change History | FlowPilot Workspace",
      metaDescription:
        "Maintain transparent records of workflow state transitions, reviewer decisions, and backup restore verifications.",
      eyebrow: "Capability 04 · Accountability",
      title: "Clear operational history from draft intake through closure",
      subtitle:
        "Answer who approved a transition, when a catalog field changed, and which version went live without guessing.",
      directAnswerTitle: "Direct summary",
      directAnswer:
        "An immutable workflow audit trail links intake metadata, reviewer state transitions, consent timestamps, and rollback records into a chronological, exportable log.",
      icon: "users",
      capabilities: [
        {
          heading: "Chronological event feed",
          detail: "Record state transitions with UTC timestamps and acting role identifiers.",
        },
        {
          heading: "Consent & privacy redaction",
          detail: "Store operational summary telemetry without writing raw visitor emails into analytics logs.",
        },
        {
          heading: "Exportable inspection summaries",
          detail: "Review structured delivery evidence before client handover meetings.",
        },
      ],
      workflowSteps: [
        { step: "1. Capture metadata", detail: "Hash request payload cleanly using idempotency identifiers." },
        { step: "2. Append transitions", detail: "Record every gate pass, return, or rollback step." },
        { step: "3. Handover verification", detail: "Compare target checklist completion prior to closing." },
      ],
      comparisonRows: [
        { aspect: "PII hygiene", legacyTool: "Raw query params logged", flowPilot: "Sensitive query keys stripped upfront" },
        { aspect: "Post-incident review", legacyTool: "Reconstructed from memory", flowPilot: "Timestamped stage transition ledger" },
        { aspect: "Version traceability", legacyTool: "Unlinked file names", flowPilot: "Matched catalog version + timestamp" },
      ],
      faq: [
        {
          q: "How does PII scrubbing interact with analytics audit logs?",
          a: "When visitors land with query keys such as email or token, FlowPilot strips them via history.replaceState before page_view telemetry runs.",
        },
        {
          q: "Are demo submissions persisted to an external database?",
          a: "No. Local demonstration submissions stay strictly inside a bounded volatile memory map with raw PII discarded after validation.",
        },
      ],
    },
  },
  pricingPage: {
    metaTitle: "Demo Tier Comparison Architecture | FlowPilot Workspace",
    metaDescription:
      "Illustrative SaaS comparison tiers showing bilingual Next.js interactive pricing toggle accessibility and honest non-commercial demo disclosures.",
    eyebrow: "Illustrative Tier Matrix",
    title: "Structured capability tiers for growing operations teams",
    subtitle: "Inspect billing-toggle state updates and accessible comparison layouts in English and Hindi.",
    disclaimerBanner:
      "Important Notice: FlowPilot Workspace is a technical demonstration created by Quadvexa. Prices below are illustrative placeholder examples—no live billing, checkout, or commercial plans are offered on this page.",
    monthlyLabel: "Monthly view",
    yearlyLabel: "Annual view",
    yearlyBadge: "2 months illustrative discount",
    perMonthLabel: "/mo (demo)",
    perYearLabel: "/yr (demo)",
    freeLabel: "free (demo)",
    footnote: "All numbers are synthetic demonstration examples in USD for UI/accessibility layout verification.",
    tiers: [
      {
        name: "Starter Sandbox",
        tagline: "For small teams structuring their first repeatable approval flow",
        monthly: 0,
        yearly: 0,
        features: [
          "Up to 3 active workflow templates",
          "Single-stage owner sign-off",
          "Basic 24h SLA reminder triggers",
          "Bilingual EN / HI interface parity",
        ],
        ctaLabel: "Try demo enquiry",
        ctaHref: "/en/contact/",
      },
      {
        name: "Growth Operations",
        tagline: "For multi-client delivery teams enforcing consistent SLAs",
        monthly: 49,
        yearly: 490,
        highlight: true,
        badge: "Demo Reference Tier",
        features: [
          "Unlimited structured workflow gates",
          "Multi-step sequential & parallel sign-offs",
          "Live request-time SSR template catalog",
          "Opt-in privacy consent & URL PII guard",
          "Exportable delivery handover checklists",
        ],
        ctaLabel: "Inspect SSR templates",
        ctaHref: "/en/templates/",
      },
      {
        name: "Governance Scale",
        tagline: "For organizations requiring strict audit trails and regional compliance",
        monthly: 129,
        yearly: 1290,
        features: [
          "Everything in Growth Operations",
          "Role-enforced separation of duties",
          "Custom retention and rollback verification",
          "Dedicated staging noindex safeguard",
          "Multi-region localization architecture",
        ],
        ctaLabel: "Read architecture notes",
        ctaHref: "/en/about/",
      },
    ],
  },
  templatesPage: {
    metaTitle: "Live Workflow Templates Catalog (SSR) | FlowPilot Workspace",
    metaDescription:
      "Request-time Server-Side Rendered catalog reading local structured JSON dynamically on every request in Next.js App Router.",
    eyebrow: "Live Request-Time SSR · force-dynamic",
    title: "Operations template catalog updated live on every request",
    subtitle:
      "Unlike statically exported pages, this route executes on the Node.js server per HTTP request, immediately reflecting edits saved in workspaceCatalog.json without rebuilding the app.",
    ssrBadge: "SSR Runtime Active (export dynamic = 'force-dynamic')",
    ssrExplanation:
      "View source with JavaScript disabled: every template row, filter state, SLA hour target, and timestamp below is rendered in initial server HTML.",
    renderedAtLabel: "Server response generated (UTC)",
    catalogVersionLabel: "Catalog version",
    catalogUpdatedLabel: "Catalog data timestamp",
    totalTemplatesLabel: "Matching templates",
    filterAllLabel: "All categories",
    categories: [
      { key: "all", label: "All categories" },
      { key: "onboarding", label: "Onboarding" },
      { key: "governance", label: "Governance" },
      { key: "operations", label: "Operations" },
      { key: "engineering", label: "Engineering" },
    ],
    hoursUnit: "h SLA",
    stepsUnit: "steps",
    ownerLabel: "Owner role",
    updatedLabel: "Updated",
    statusActiveLabel: "Active",
  },
  resourcesPage: {
    metaTitle: "Workflow & Operations Playbooks (AEO Guides) | FlowPilot Workspace",
    metaDescription:
      "Practical AEO-structured operational guides comparing task lists vs automated workflows, project onboarding, and recurring SLA delivery.",
    eyebrow: "Knowledge Hub · AEO & GEO Verified",
    title: "Operational guides written for clarity and verifiable execution",
    subtitle:
      "Direct answers, decision matrices, comparison tables, and technical specifications structured cleanly for human readers, search engines, and AI answer assistants.",
    readArticleLabel: "Read full guide",
    englishOnlyBadge: "English Only Spec",
    englishOnlyCardTitle: "Release Audit & Bilingual Parity Changelog",
    englishOnlyCardDesc:
      "Technical specification documenting DEMO-04 Next.js 16.5.1 route rules, untranslated fallback handling, and header verification.",
    englishOnlyCardCta: "Open English technical spec",
  },
  articles: {
    "project-management": {
      slug: "project-management",
      metaTitle: "Structured Client Onboarding & Project Management | FlowPilot Resources",
      metaDescription:
        "How small delivery teams replace scattered email onboarding with repeatable project milestones, ownership gates, and verifiable handoff checklists.",
      eyebrow: "Operations Guide 01 · Client Delivery",
      title: "How to standardize B2B client onboarding without heavy enterprise tools",
      subtitle: "Clear intake milestones, role accountability, and Day-3 verification rules that hold up under concurrent projects.",
      publishedAt: "2026-10-14",
      updatedAt: "2026-11-20",
      readingTime: "4 min read",
      authorName: "Quadvexa Editorial Engineering",
      authorRole: "Operations Architecture Practice",
      directAnswerTitle: "Direct answer",
      directAnswer:
        "Standardized client onboarding combines one validated intake questionnaire, a mandatory technical access check before kickoff, and a pre-assigned Day-3 readiness sign-off. Replacing free-form email threads with a three-stage gate cuts avoidable kickoff stalls without requiring complex PMO software.",
      sections: [
        {
          heading: "Why client onboarding slows down even when teams work hard",
          paragraphs: [
            "Most onboarding delays occur between sales closure and active delivery rather than inside engineering work itself. When credentials, scope approvals, and stakeholder roles sit across disconnected chat threads, delivery engineers spend days waiting for basic prerequisites.",
            "Establishing an intake gate ensures kickoff only schedules once required domain, analytics, or staging permissions pass automated completeness validation.",
          ],
        },
        {
          heading: "Minimum viable onboarding structure for 10–50 person teams",
          paragraphs: ["Keep the workflow intentionally lightweight so teams adopt every step consistently:"],
          bullets: [
            "Single structured intake capturing technical contacts, platform version, and read-only analytics goals.",
            "Explicit owner mapping specifying who approves copy changes, deployments, and handover checklists.",
            "Baseline evidence snapshot recorded prior to editing live configurations.",
          ],
        },
      ],
      comparisonTitle: "Ad-hoc email onboarding vs gated workflow onboarding",
      comparisonHeaders: ["Dimension", "Ad-Hoc Email Threads", "FlowPilot Gated Onboarding"],
      comparisonRows: [
        ["Credential completeness", "Discovered mid-sprint during deployment", "Validated upfront during Stage 01"],
        ["Baseline metrics preservation", "Frequently overwritten unintentionally", "Locked snapshot captured before changes"],
        ["Cross-team handoff clarity", "Unclear who signs off production readiness", "Named owner + timestamped approval log"],
      ],
      faq: [
        {
          q: "When is the right moment to freeze a project baseline?",
          a: "Capture your baseline crawl, accessibility audit, and performance metrics immediately after intake verification—before applying any theme, routing, or template changes.",
        },
        {
          q: "Does standardized onboarding remove customization for unique clients?",
          a: "No. Standard gates standardize safety checks (backups, access, baseline proof) so engineers can focus custom effort on actual platform problems.",
        },
      ],
    },
    "task-vs-workflow": {
      slug: "task-vs-workflow",
      metaTitle: "Task Lists vs Automated Workflows: When Teams Switch | FlowPilot Resources",
      metaDescription:
        "Compare simple checklist tools with state-driven workflow automation across handoff friction, SLA enforcement, and audit reliability.",
      eyebrow: "Operations Guide 02 · Decision Matrix",
      title: "Task lists vs automated workflows: when checklists stop scaling",
      subtitle: "Learn the operational signals that justify moving from passive to-do boards to rule-based workflow gates.",
      publishedAt: "2026-10-28",
      updatedAt: "2026-12-01",
      readingTime: "5 min read",
      authorName: "Quadvexa Editorial Engineering",
      authorRole: "Operations Architecture Practice",
      directAnswerTitle: "Direct answer",
      directAnswer:
        "Task lists track individual reminders, whereas workflows govern recurring handoffs between two or more roles with explicit entry rules, conditional approvals, and SLA timers. Teams should switch once manual follow-ups consume more time than resolving the underlying work.",
      sections: [
        {
          heading: "Three practical signs a to-do board is failing",
          paragraphs: [
            "Checklists excel for one person completing flexible tasks. However, once client delivery involves sequential dependencies—content sign-off, technical QA, consent compliance, and release verification—passive boards break silently.",
          ],
          bullets: [
            "Work sits in 'In Review' for days because reviewers lack explicit notification or SLA deadlines.",
            "Releases ship while optional QA checkboxes remain skipped or undocumented.",
            "New hires recreate workflows differently every month instead of reading one canonical template.",
          ],
        },
        {
          heading: "How hybrid Next.js operations portals reinforce workflow clarity",
          paragraphs: [
            "Documentation and onboarding guides can be served as lightning-fast static pages while live template statuses and SLA schedules render via request-time SSR so every stakeholder reads current truth immediately.",
          ],
        },
      ],
      comparisonTitle: "Checklist boards vs deterministic workflows",
      comparisonHeaders: ["Criteria", "Passive Task Checklist", "Deterministic Workflow Gate"],
      comparisonRows: [
        ["Handoff notifications", "Manual tag in comments", "Rule-driven assignment on stage entry"],
        ["Compliance checks", "Honour-system checkboxes", "Required fields verified before promotion"],
        ["Overdue detection", "Discovered during standup", "Automated warning at 75% SLA budget"],
      ],
      faq: [
        {
          q: "Should every one-off errand become a formal workflow?",
          a: "No. Reserve structured workflows for repeatable, multi-stakeholder processes such as releases, security rotations, or client onboarding.",
        },
        {
          q: "What breaks first when workflows are overly rigid?",
          a: "Overly granular micro-steps cause users to bypass the tool. Model 4–7 genuine accountability gates rather than 40 tiny checkboxes.",
        },
      ],
    },
    "recurring-work": {
      slug: "recurring-work",
      metaTitle: "Running Recurring Monthly Operations Without Missed SLAs | FlowPilot Resources",
      metaDescription:
        "Design predictable monthly reporting, quality checks, and SLA escalations without calendar fatigue or manual copy-paste schedules.",
      eyebrow: "Operations Guide 03 · Recurring SLA",
      title: "Designing repeatable monthly operations without missed SLAs",
      subtitle: "How structured monthly templates keep technical maintenance, measurement reporting, and client reviews punctual.",
      publishedAt: "2026-11-09",
      updatedAt: "2026-12-06",
      readingTime: "4 min read",
      authorName: "Quadvexa Editorial Engineering",
      authorRole: "Operations Architecture Practice",
      directAnswerTitle: "Direct answer",
      directAnswer:
        "Reliable monthly operations tie calendar recurrence directly to pre-populated verification checklists, explicit waiting-state pauses, and consistent measurement periods—preventing incomplete reporting snapshots and late stakeholder handoffs.",
      sections: [
        {
          heading: "Separating immediate technical completion from delayed trends",
          paragraphs: [
            "Whether running website infrastructure checks or monthly client visibility reports, teams must separate immediate implementation health (status codes, metadata, accessibility) from delayed external performance trends that require weeks of consistent periods.",
            "By codifying recurring templates with exact checkpoint dates, operators never confuse a deployment event with external trend history.",
          ],
        },
        {
          heading: "Core elements of a resilient monthly cycle",
          paragraphs: ["Include these safeguards inside recurring operational templates:"],
          bullets: [
            "Versioned checklist template specifying mandatory automated + manual verifications.",
            "Bounded wait-state handling when external third-party approvals pause the internal clock.",
            "Clean handover archive summarizing deltas from the preceding cycle cleanly.",
          ],
        },
      ],
      comparisonTitle: "Ad-hoc monthly scramble vs templated cycle",
      comparisonHeaders: ["Cycle Element", "Calendar Reminder Only", "Templated Recurring Flow"],
      comparisonRows: [
        ["Check consistency", "Varies by operator month to month", "Standardized steps + acceptance criteria"],
        ["Reporting period fairness", "Mixed durations across months", "Consistent period labeling & baseline lock"],
        ["Escalation path", "Missed if owner is away", "Secondary supervisor trigger built-in"],
      ],
      faq: [
        {
          q: "How early should recurring monthly workflows spawn before the due date?",
          a: "Most delivery teams instantiate recurring cycles 3–5 business days prior to client reporting dates so anomalies get verified calmly.",
        },
        {
          q: "How do teams verify that a monthly backup cycle still works?",
          a: "Pair scheduled backups with periodic clean-room restoration drills in an isolated directory before archiving final sign-off evidence.",
        },
      ],
    },
  },
  aboutPage: {
    metaTitle: "About FlowPilot Workspace Technical Demo | Quadvexa",
    metaDescription:
      "Learn why Quadvexa built FlowPilot Workspace on Next.js 16.5.1 App Router to prove bilingual SSG + SSR SEO, GEO, AEO, accessibility, and privacy controls.",
    eyebrow: "Demonstration Architecture & Integrity",
    title: "Built cleanly to demonstrate modern Next.js SEO, GEO & AEO engineering",
    subtitle:
      "FlowPilot Workspace is an isolated, fictional B2B SaaS reference application authored by Quadvexa under the Cross-Platform Service Readiness program.",
    sections: [
      {
        heading: "Adapted responsibly from open-source foundations",
        paragraphs: [
          "Following Quadvexa's open-source-first strategy, this demonstration starts from Cloudzyro's MIT-licensed Next.js SaaS starter (commit 69c97d94) and replaces its static-only monolingual export with a production-grade Next.js 16.5.1 hybrid SSG + SSR bilingual application.",
          "All upstream fabricated company names and placeholder beta quotes were stripped and replaced with verifiable architecture explanations and explicitly labeled synthetic data.",
        ],
      },
      {
        heading: "Key technical controls verified on this website",
        paragraphs: [
          "Every route cleanly renders semantic HTML directly from the Node server, respects user opt-in privacy consent prior to any cookie creation, handles legacy redirects in a single HTTP 301 hop, and separates indexability safeguards across protected staging vs indexability-audit configurations.",
        ],
      },
    ],
    disclosureHeading: "Transparency & Non-Commercial Disclosures",
    disclosureItems: [
      "FlowPilot Workspace is a fictional demonstration brand—not an operating subscription product.",
      "Zero real customer testimonials, third-party trust logos, reviews, or fabricated traffic outcomes appear on this site.",
      "All analytics events target a local loopback demonstration endpoint and remain completely disabled until opt-in consent is granted.",
      "Live search ranking guarantees, Google indexing predictions, or paid third-party AI API claims are explicitly excluded.",
    ],
  },
  contactPage: {
    metaTitle: "Demo Architecture Enquiry & Form Validation Test | FlowPilot Workspace",
    metaDescription:
      "Submit a safe local demonstration enquiry to inspect bilingual client/server validation, double-submit idempotency protection, and opt-in telemetry gating.",
    eyebrow: "Interactive Enquiry Sandbox",
    title: "Test the privacy-safe bilingual enquiry flow",
    subtitle:
      "Validate real-time field checks, mandatory consent gating, duplicate submission protection, and controlled fault-injection error handling without sending external emails.",
    safetyNotice:
      "Local Demo Safety Notice: Submissions post to /api/demo-enquiry on localhost only. No emails are sent, no CRM records are created, and submitted names/emails are discarded after validation.",
    form: {
      nameLabel: "Full name",
      namePlaceholder: "e.g., Aarav Mehta (Demo)",
      emailLabel: "Work email",
      emailPlaceholder: "demo.tester@example.org",
      teamSizeLabel: "Simulated team size",
      teamSizeOptions: [
        { value: "1-10", label: "1–10 team members" },
        { value: "10-50", label: "10–50 team members" },
        { value: "50-200", label: "50–200 team members" },
      ],
      workflowNeedLabel: "Primary demonstration scenario",
      workflowNeedOptions: [
        { value: "onboarding-gates", label: "Client onboarding & sign-off gates" },
        { value: "multilingual-seo", label: "Bilingual Next.js SSR + SSG architecture" },
        { value: "sla-governance", label: "SLA monitoring & audit trails" },
      ],
      messageLabel: "Workflow notes or scope summary",
      messagePlaceholder: "Describe the demonstration scenario you are testing (at least 10 characters)...",
      consentLabel:
        "I acknowledge this is a fictional local technical demonstration and authorize in-memory validation without real email delivery.",
      submitLabel: "Submit demo enquiry",
      submittingLabel: "Validating & submitting...",
      validationName: "Please enter at least 2 characters for the name.",
      validationEmail: "Please enter a valid work email format (e.g., name@example.org).",
      validationMessage: "Please enter at least 10 characters describing your scenario.",
      validationConsent: "You must confirm the demonstration notice consent checkbox before submitting.",
      successTitle: "Demo enquiry validated cleanly (local stub)",
      successBody:
        "Received locally without sending external mail or writing raw PII to logs or disk. Consent state governed whether generate_lead telemetry fired.",
      referenceLabel: "Local stub reference ID",
      errorFallback: "Unable to complete demo request right now. No analytics conversion was recorded—please try again.",
    },
  },
  privacyPage: {
    metaTitle: "Privacy Policy & Cookie Consent Controls | FlowPilot Workspace",
    metaDescription:
      "Inspect FlowPilot's strict opt-in cookie consent behavior, URL PII query scrubber, and interactive consent grant/withdrawal controls.",
    eyebrow: "Privacy & Telemetry Controls",
    title: "Opt-in privacy architecture with live consent control",
    subtitle:
      "No non-essential cookies or analytics requests run before explicit opt-in consent, and sensitive query parameters (email, token, phone) are automatically stripped from the browser URL.",
    sections: [
      {
        heading: "1. Pre-consent strict blocking",
        paragraphs: [
          "Upon your initial visit, analytics consent defaults to unset. FlowPilot creates zero analytics cookies and suppresses all /api/analytics-demo requests until you actively click Accept.",
        ],
      },
      {
        heading: "2. Automatic URL PII scrubbing",
        paragraphs: [
          "If someone opens a page with sensitive query parameters such as ?email= or ?token= appended by a third-party mail client, the client privacy guard strips those sensitive keys cleanly via window.history.replaceState while keeping clean campaign parameters such as utm_source.",
          "Canonical tags strictly strip all query strings so search engines only index clean canonical URLs.",
        ],
      },
      {
        heading: "3. Local stub enquiry policy",
        paragraphs: [
          "Form inputs submitted at /en/contact/ or /hi/contact/ undergo server-side validation on localhost and return a non-PII reference identifier. Submitted names and email strings are discarded rather than saved to disk or forwarded to mail relays.",
        ],
      },
    ],
    consentPanelTitle: "Live Interactive Consent Status",
    consentPanelDesc:
      "Granting sets local demonstration preference fp_consent_v1 and first-party cookie fp_demo_analytics. Withdrawing immediately clears that cookie and stops all telemetry calls.",
    statusGranted: "Active status: Opt-in demo analytics GRANTED",
    statusDenied: "Active status: Essential only (analytics DENIED / WITHDRAWN)",
    statusUnset: "Active status: UNSET (zero telemetry & zero non-essential cookies)",
    acceptButton: "Grant demo analytics consent",
    withdrawButton: "Withdraw / Essential only",
  },
  termsPage: {
    metaTitle: "Demonstration Terms & Upstream Attribution | FlowPilot Workspace",
    metaDescription:
      "Non-commercial technical demonstration notice, upstream Cloudzyro MIT attribution, and explicit limitation of guarantees.",
    eyebrow: "Terms & Licensing Notice",
    title: "Demonstration terms and MIT open-source attribution",
    subtitle:
      "FlowPilot Workspace operates strictly as an isolated localhost software demonstration prepared by Quadvexa.",
    sections: [
      {
        heading: "1. Non-commercial demonstration boundary",
        paragraphs: [
          "No services, SaaS plans, warranties, financial transactions, or binding service level agreements are created or offered through FlowPilot Workspace.",
        ],
      },
      {
        heading: "2. Upstream license preservation",
        paragraphs: [
          "Selected visual tokens and layout patterns adapt Cloudzyro's template-saas-landing repository (MIT License, Copyright 2026 Cloudzyro Ltd) with full Next.js 16.5.1 SSR/SSG, bilingual EN/HI internationalization, accessibility, consent, and structured-data additions maintained separately by Quadvexa.",
        ],
      },
      {
        heading: "3. No ranking or traffic guarantees",
        paragraphs: [
          "Technical SEO, GEO, and AEO readiness verifications establish crawlability, rendering clarity, structured markup, and schema compliance only—they do not guarantee search engine rankings, traffic volume, or third-party AI citations.",
        ],
      },
    ],
  },
  consentBanner: {
    title: "Privacy-first demo telemetry",
    body: "Zero analytics run by default. Enable simulated first-party demo analytics or continue strictly essential-only.",
    accept: "Accept demo analytics",
    decline: "Essential only",
    manageLink: "Privacy settings",
  },
  notFound: {
    title: "404 — Page Not Found | FlowPilot Workspace",
    heading: "Page not found (HTTP 404)",
    body: "This URL or translation variant does not exist on FlowPilot Workspace. Return cleanly to verified English or Hindi sections below.",
    backHome: "Go to English Home (/en/)",
    backResources: "Go to Hindi Home (/hi/)",
  },
  footer: {
    tagline:
      "Fictional bilingual Next.js 16.5.1 SSR + SSG workflow demonstration by Quadvexa. Designed strictly to prove cross-platform SEO, GEO, AEO, accessibility, and privacy engineering.",
    productCol: "Platform",
    resourcesCol: "Resources",
    legalCol: "Governance & Legal",
    copyright: "© 2026 Quadvexa Technical Demonstration (FlowPilot Workspace).",
    upstreamNotice: "UI styling derived in part from Cloudzyro template-saas-landing (MIT).",
  },
};

export const EN_ONLY_AUDIT_CHANGELOG = {
  metaTitle: "Bilingual Routing & SSR Changelog Spec (English Only) | FlowPilot Workspace",
  metaDescription:
    "English-only technical release changelog verifying clean omission of missing Hindi hreflang annotations and genuine HTTP 404 fallback behavior.",
  eyebrow: "Technical Spec · English Only",
  title: "Bilingual route parity and Next.js 16.5.1 release changelog",
  subtitle:
    "This technical specification intentionally exists only at /en/resources/audit-changelog/ to demonstrate accurate handling of untranslated content without broken hreflang tags.",
  updatedAt: "2026-12-09",
  authorName: "Quadvexa Release Engineering",
  directAnswerTitle: "Why this page is English-only",
  directAnswer:
    "When a technical specification lacks a translated peer, publishing hreflang=\"hi\" pointing to a 404 or identical English copy causes international indexing errors. Instead, this page emits only en and x-default hreflang tags, while /hi/resources/audit-changelog/ returns a clean HTTP 404.",
  entries: [
    {
      version: "v2026.12.1 — Next.js 16.5.1 Upgrade & Hybrid SSR + SSG",
      items: [
        "Upgraded isolated package dependencies cleanly from Next.js 16.4.6 to pinned 16.5.1 (zero npm audit advisories; noted upstream 2026-12-15 coordinated patch release cycle).",
        "Removed static-only output: \"export\" and switched /en/templates/ + /hi/templates/ to dynamic request-time SSR reading workspaceCatalog.json per HTTP request.",
        "Configured dual runtime environment flag DEMO_MODE=protected vs DEMO_MODE=indexability-audit.",
      ],
    },
    {
      version: "v2026.12.0 — Internationalization & Privacy Baseline Remediation",
      items: [
        "Added non-redirecting international selector portal at / with reciprocal /en/ and /hi/ localization links.",
        "Implemented single-hop HTTP 301 legacy redirects replacing upstream 404s and eliminated all Windows backslash path risks.",
        "Enforced strict opt-in cookie consent, URL query PII scrubbing, and server-validated local /api/demo-enquiry handling.",
      ],
    },
  ],
};
