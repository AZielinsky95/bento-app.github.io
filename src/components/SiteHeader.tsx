import { appStoreCampaignUrl } from "@/seo";

/** Slim header for content pages (guides). The homepage keeps its own hero. */
const SiteHeader = ({ campaign }: { campaign: string }) => (
  <header className="border-b border-gray-100 bg-white">
    <div className="container mx-auto max-w-5xl px-6 py-4 flex items-center justify-between gap-4">
      <a href="/" className="flex items-center" aria-label="Bento home">
        <img src="/images/bentologo.svg" alt="Bento" width={130} height={32} className="h-8 w-auto" />
      </a>
      <nav aria-label="Main" className="flex items-center gap-5 text-sm font-medium">
        <a href="/guides/" className="text-gray-600 hover:text-gray-900">Guides</a>
        <a
          href={appStoreCampaignUrl(campaign)}
          target="_blank"
          rel="noopener"
          className="rounded-full bg-[#5C68D1] px-4 py-2 text-white hover:bg-[#4a56bf]"
        >
          Get the app
        </a>
      </nav>
    </div>
  </header>
);

export default SiteHeader;
