import { guides } from "@/guides";

/** Homepage block linking to guides. Links from the strongest page help new guides get crawled and ranked. */
const LatestGuides = () => {
  const picks = [...guides.filter((g) => g.category !== "What's New")].slice(0, 6);
  return (
    <section aria-labelledby="guides-heading" className="py-12 md:py-16 px-6 bg-white">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 id="guides-heading" className="text-3xl md:text-4xl font-bold text-gray-900">Guides & recipes</h2>
          <a href="/guides/" className="text-[#5C68D1] font-semibold hover:underline shrink-0">All guides</a>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {picks.map((g) => (
            <li key={g.slug}>
              <a href={`/guides/${g.slug}`} className="block h-full rounded-3xl bg-[#F5F5F5] p-6 hover:bg-[#ECEDF8] transition-colors">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#5C68D1]">{g.category}</p>
                <h3 className="mt-2 text-lg font-semibold text-gray-900 leading-snug">{g.title}</h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">{g.description}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default LatestGuides;
