import { Fragment } from "react";
import { useParams } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import AppStoreCta from "@/components/AppStoreCta";
import Footer from "@/components/Footer";
import { AppFigure } from "@/components/app-ui/AppFigures";
import { formatDate, guideBySlug } from "@/guides";
import NotFound from "./NotFound";

const Guide = () => {
  const { slug } = useParams();
  const guide = guideBySlug(slug);
  if (!guide) return <NotFound />;

  const campaign = `guide-${guide.slug}`.slice(0, 40);
  const related = guide.related.map(guideBySlug).filter((g) => g !== undefined);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <SiteHeader campaign={campaign} />
      <main className="container mx-auto max-w-3xl px-6 py-10 md:py-14 flex-1">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
          <a href="/" className="hover:text-gray-900">Home</a>
          <span className="mx-2">/</span>
          <a href="/guides/" className="hover:text-gray-900">Guides</a>
          <span className="mx-2">/</span>
          <span>{guide.category}</span>
        </nav>
        <article>
          <header className="mb-8">
            <h1 className="text-3xl md:text-5xl font-semibold text-gray-900 leading-tight">{guide.title}</h1>
            <p className="mt-4 text-sm text-gray-500">
              By the Bento team · Updated <time dateTime={guide.updated}>{formatDate(guide.updated)}</time> · {guide.readingMinutes} min read
            </p>
          </header>
          <div className="prose prose-lg prose-gray max-w-none prose-headings:text-gray-900 prose-headings:font-semibold prose-a:text-[#5C68D1] prose-img:rounded-2xl prose-img:mx-auto prose-img:max-h-[560px]">
            {guide.blocks.map((block, i) => (
              <Fragment key={i}>
                {block.type === "html" && <div dangerouslySetInnerHTML={{ __html: block.html }} />}
                {block.type === "cta" && <AppStoreCta campaign={campaign} />}
                {block.type === "fig" && <AppFigure name={block.name} />}
              </Fragment>
            ))}
          </div>
          <AppStoreCta campaign={campaign} title="Get Bento for iPhone" />
        </article>
        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-14 border-t border-gray-100 pt-10">
            <h2 id="related" className="text-xl font-semibold text-gray-900 mb-4">Related guides</h2>
            <ul className="space-y-3">
              {related.map((g) => (
                <li key={g.slug}>
                  <a href={`/guides/${g.slug}`} className="text-[#5C68D1] hover:underline font-medium">{g.title}</a>
                  <p className="text-sm text-gray-600">{g.description}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Guide;
