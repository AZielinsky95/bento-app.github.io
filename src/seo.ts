export const SITE_URL = "https://www.bentoapp.io";

/** Clean App Store URL, used in structured data. */
export const APP_STORE_URL =
  "https://apps.apple.com/app/bento-budget-money-tracker/id6754046684";

/** App Store Connect provider token for AZIO Labs; shared by all campaign links. */
const APP_STORE_PROVIDER_TOKEN = "118113602";

/**
 * App Store link that App Store Connect counts under Analytics > Campaigns.
 * Use one campaign name per placement, e.g. "web-home" or "guide-<slug>" (max 40 chars).
 */
export const appStoreCampaignUrl = (campaign: string) =>
  `https://apps.apple.com/app/apple-store/id6754046684?pt=${APP_STORE_PROVIDER_TOKEN}&ct=${encodeURIComponent(campaign)}&mt=8`;

export type PageMeta = {
  /** Route path, as React Router matches it. */
  path: string;
  /** File written into dist/. GitHub Pages serves /help from help.html. */
  file: string;
  title: string;
  description: string;
  /** Listed in sitemap.xml and given a canonical URL. */
  indexable: boolean;
  jsonLd?: object[];
};

const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "AZIO Labs Inc.",
    url: SITE_URL,
    logo: `${SITE_URL}/apple-touch-icon.png`,
  },
  {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Bento: Budget & Money Tracker",
    operatingSystem: "iOS",
    applicationCategory: "FinanceApplication",
    url: SITE_URL,
    installUrl: APP_STORE_URL,
    description:
      "Bento is a personal finance app for iOS. Create personalized dashboards, track spending across accounts, and ask Benii, Bento's AI assistant, questions about your money.",
    publisher: { "@type": "Organization", name: "AZIO Labs Inc." },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
];

export const pages: PageMeta[] = [
  {
    path: "/",
    file: "index.html",
    title: "Bento - Personal Finance & AI Assistant",
    description:
      "Bento is a personal finance app for iOS. Create personalized dashboards, track spending across accounts, and get insights that help you save money.",
    indexable: true,
    jsonLd: homeJsonLd,
  },
  {
    path: "/help",
    file: "help.html",
    title: "Help & Support | Bento",
    description:
      "Get help with the Bento personal finance app. Contact the Bento team about account, bank connection or app issues.",
    indexable: true,
  },
  {
    path: "/privacy",
    file: "privacy.html",
    title: "Privacy Policy | Bento",
    description:
      "How Bento and Benii, Bento's AI assistant, collect, use, store and protect your personal and financial information.",
    indexable: true,
  },
  {
    path: "/terms",
    file: "terms.html",
    title: "Terms of Service | Bento",
    description: "The terms that govern your use of the Bento personal finance app and Benii.",
    indexable: true,
  },
  {
    // Rendered by the catch-all route. GitHub Pages serves 404.html with a 404 status.
    path: "/404",
    file: "404.html",
    title: "Page not found | Bento",
    description: "This page doesn't exist.",
    indexable: false,
  },
];
