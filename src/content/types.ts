import type { ArticleSlug, FeatureSlug } from "@/lib/siteConfig";

export interface NavItem {
  label: string;
  href: string;
  key: string;
}

export interface FeatureDetailContent {
  slug: FeatureSlug;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  directAnswerTitle: string;
  directAnswer: string;
  icon: "branch" | "shield" | "bell" | "users";
  capabilities: { heading: string; detail: string }[];
  workflowSteps: { step: string; detail: string }[];
  comparisonRows: { aspect: string; legacyTool: string; flowPilot: string }[];
  faq: { q: string; a: string }[];
}

export interface ArticleContent {
  slug: ArticleSlug;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  authorName: string;
  authorRole: string;
  directAnswerTitle: string;
  directAnswer: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  comparisonTitle: string;
  comparisonHeaders: [string, string, string];
  comparisonRows: [string, string, string][];
  faq: { q: string; a: string }[];
}

export interface TierItem {
  name: string;
  tagline: string;
  monthly: number;
  yearly: number;
  highlight?: boolean;
  badge?: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface LocaleDictionary {
  locale: "en" | "hi";
  langTag: string;
  brandName: string;
  demoBannerText: string;
  demoBannerShort: string;
  skipToContent: string;
  nav: NavItem[];
  ctaStartDemo: string;
  ctaExploreSsr: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  languageSwitcher: {
    label: string;
    enLabel: string;
    hiLabel: string;
    untranslatedNotice: string;
    fallbackResourcesLabel: string;
  };
  breadcrumbsHome: string;
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroDisclaimer: string;
    heroDiagramAlt: string;
    transparencyEyebrow: string;
    transparencyHeading: string;
    transparencyItems: { label: string; detail: string }[];
    featuresEyebrow: string;
    featuresHeading: string;
    featuresSubtitle: string;
    stepsEyebrow: string;
    stepsHeading: string;
    steps: { num: string; title: string; detail: string }[];
    archEyebrow: string;
    archHeading: string;
    archSubtitle: string;
    archDiagramAlt: string;
    pricingEyebrow: string;
    pricingHeading: string;
    pricingSubtitle: string;
    faqEyebrow: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
    bottomCtaTitle: string;
    bottomCtaBody: string;
    bottomCtaButton: string;
  };
  featuresPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    learnMore: string;
  };
  featureDetails: Record<FeatureSlug, FeatureDetailContent>;
  pricingPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimerBanner: string;
    monthlyLabel: string;
    yearlyLabel: string;
    yearlyBadge: string;
    perMonthLabel: string;
    perYearLabel: string;
    freeLabel: string;
    footnote: string;
    tiers: TierItem[];
  };
  templatesPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    ssrBadge: string;
    ssrExplanation: string;
    renderedAtLabel: string;
    catalogVersionLabel: string;
    catalogUpdatedLabel: string;
    totalTemplatesLabel: string;
    filterAllLabel: string;
    categories: { key: string; label: string }[];
    hoursUnit: string;
    stepsUnit: string;
    ownerLabel: string;
    updatedLabel: string;
    statusActiveLabel: string;
  };
  resourcesPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    readArticleLabel: string;
    englishOnlyBadge: string;
    englishOnlyCardTitle: string;
    englishOnlyCardDesc: string;
    englishOnlyCardCta: string;
  };
  articles: Record<ArticleSlug, ArticleContent>;
  aboutPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    sections: { heading: string; paragraphs: string[] }[];
    disclosureHeading: string;
    disclosureItems: string[];
  };
  contactPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    safetyNotice: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      teamSizeLabel: string;
      teamSizeOptions: { value: string; label: string }[];
      workflowNeedLabel: string;
      workflowNeedOptions: { value: string; label: string }[];
      messageLabel: string;
      messagePlaceholder: string;
      consentLabel: string;
      submitLabel: string;
      submittingLabel: string;
      validationName: string;
      validationEmail: string;
      validationMessage: string;
      validationConsent: string;
      successTitle: string;
      successBody: string;
      referenceLabel: string;
      errorFallback: string;
    };
  };
  privacyPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    sections: { heading: string; paragraphs: string[] }[];
    consentPanelTitle: string;
    consentPanelDesc: string;
    statusGranted: string;
    statusDenied: string;
    statusUnset: string;
    acceptButton: string;
    withdrawButton: string;
  };
  termsPage: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  consentBanner: {
    title: string;
    body: string;
    accept: string;
    decline: string;
    manageLink: string;
  };
  notFound: {
    title: string;
    heading: string;
    body: string;
    backHome: string;
    backResources: string;
  };
  footer: {
    tagline: string;
    productCol: string;
    resourcesCol: string;
    legalCol: string;
    copyright: string;
    upstreamNotice: string;
  };
}
