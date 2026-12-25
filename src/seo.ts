import { guides } from "./guides";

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
  `https://apps.apple.com/app/apple-store/id6754046684?pt=${APP_STORE_PROVIDER_TOKEN}&ct=${encodeURIComponent(campaign.slice(0, 40))}&mt=8`;

export type PageMeta = {
  /** Route path, as React Router matches it. */
  path: string;
  /** File written into dist/. GitHub Pages serves /help from help.html and /guides/ from guides/index.html. */
  file: string;
  title: string;
  description: string;
  /** Listed in sitemap.xml and given a canonical URL. */
  indexable: boolean;
  /** YYYY-MM-DD, written to the sitemap when known. */
  lastmod?: string;
  ogType?: "website" | "article";
  jsonLd?: object[];
};

const ORGANIZATION = {
  "@type": "Organization",
  name: "AZIO Labs Inc.",
  url: SITE_URL,
  logo: `${SITE_URL}/apple-touch-icon.png`,
};

const breadcrumbs = (items: [string, string][]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

const homeJsonLd = [
  { "@context": "https://schema.org", ...ORGANIZATION },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Bento",
    url: `${SITE_URL}/`,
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
    publisher: ORGANIZATION,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  },
];

const guidePages: PageMeta[] = guides.map((g) => ({
  path: `/guides/${g.slug}`,
  file: `guides/${g.slug}.html`,
  title: `${g.title} | Bento`,
  description: g.description,
  indexable: true,
  lastmod: g.updated,
  ogType: "article",
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      datePublished: g.published,
      dateModified: g.updated,
      mainEntityOfPage: `${SITE_URL}/guides/${g.slug}`,
      image: `${SITE_URL}/images/xpreview.jpg`,
      author: ORGANIZATION,
      publisher: ORGANIZATION,
    },
    breadcrumbs([
      ["Home", "/"],
      ["Guides", "/guides/"],
      [g.title, `/guides/${g.slug}`],
    ]),
  ],
}));

const newestGuide = guides.map((g) => g.updated).sort().pop();

export const pages: PageMeta[] = [
  {
    path: "/",
    file: "index.html",
    title: "Bento App: Budget & Money Tracker for iPhone",
    description:
      "Bento is a budget app for iPhone. Track spending with or without linking a bank, build your own dashboard, and ask Benii, the AI assistant, about your money.",
    indexable: true,
    jsonLd: homeJsonLd,
  },
  {
    path: "/guides/",
    file: "guides/index.html",
    title: "Personal Finance Guides for iPhone | Bento",
    description:
      "Step-by-step guides to tracking your money on iPhone: import bank statements, tag spending, build a budget dashboard and ask AI about your finances.",
    indexable: true,
    lastmod: newestGuide,
    jsonLd: [breadcrumbs([["Home", "/"], ["Guides", "/guides/"]])],
  },
  ...guidePages,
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
