import { appStoreCampaignUrl } from "@/seo";

type Props = {
  campaign: string;
  title?: string;
  body?: string;
};

/** Download box used inside and after guides. Each placement gets its own App Store campaign name. */
const AppStoreCta = ({
  campaign,
  title = "Try it in Bento",
  body = "Bento is a personal finance app for iPhone with custom dashboards, tags, recurring tracking and Benii, an AI assistant that answers questions about your own spending. Free to download on the App Store.",
}: Props) => (
  <aside className="not-prose my-10 rounded-3xl bg-[#F5F6FC] p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-5">
    <img src="/apple-touch-icon.png" alt="" width={64} height={64} className="h-16 w-16 rounded-2xl" />
    <div className="flex-1">
      <p className="text-lg font-semibold text-gray-900">{title}</p>
      <p className="mt-1 text-gray-600 leading-relaxed">{body}</p>
    </div>
    <a href={appStoreCampaignUrl(campaign)} target="_blank" rel="noopener" className="shrink-0">
      <img src="/images/apple.svg" alt="Download Bento on the App Store" width={145} height={48} className="h-12 w-auto" />
    </a>
  </aside>
);

export default AppStoreCta;
