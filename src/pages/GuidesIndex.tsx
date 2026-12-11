import SiteHeader from "@/components/SiteHeader";
import AppStoreCta from "@/components/AppStoreCta";
import Footer from "@/components/Footer";
import { CATEGORIES, formatDate, guides } from "@/guides";

const INTROS: Record<(typeof CATEGORIES)[number], string> = {
  Guides: "Step-by-step help with connecting accounts, importing statements and tracking your money.",
  "Tips & Tricks": "Recipes that combine tags, rules, budgets and dashboards to answer real questions.",
  "What's New": "What changed in each Bento release.",
};

const GuidesIndex = () => (
  <div className="min-h-screen bg-white flex flex-col">
    <SiteHeader campaign="web-guides" />
    <main className="container mx-auto max-w-3xl px-6 py-10 md:py-14 flex-1">
      <h1 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight">Bento guides</h1>
      <p className="mt-4 text-lg text-gray-600 leading-relaxed">
        Practical guides to tracking your money on iPhone with Bento: connecting your bank or going manual,
        importing statements, tagging spending, building dashboards and asking Benii, Bento's AI assistant,
        about your finances.
      </p>
      {CATEGORIES.map((category) => {
        const items = guides.filter((g) => g.category === category);
        if (items.length === 0) return null;
        const id = category.toLowerCase().replace(/[^a-z]+/g, "-");
        return (
          <section key={category} aria-labelledby={id} className="mt-12">
            <h2 id={id} className="text-2xl font-semibold text-gray-900">{category}</h2>
            <p className="mt-1 text-gray-600">{INTROS[category]}</p>
            <ul className="mt-4 divide-y divide-gray-100">
              {items.map((g) => (
                <li key={g.slug} className="py-5">
                  <a href={`/guides/${g.slug}`} className="group block">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#5C68D1]">{g.title}</h3>
                    <p className="mt-1 text-gray-600 leading-relaxed">{g.description}</p>
                    <p className="mt-1 text-sm text-gray-500">
                      Updated <time dateTime={g.updated}>{formatDate(g.updated)}</time> · {g.readingMinutes} min read
                    </p>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <AppStoreCta campaign="web-guides" />
    </main>
    <Footer />
  </div>
);

export default GuidesIndex;
