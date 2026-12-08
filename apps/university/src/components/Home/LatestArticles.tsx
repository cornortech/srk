import { Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import { allArticles } from "../../data/articles";
import { formatDate, getArticleAuthor, getArticleDates } from "../../data/articles/authors";
import { imageAlt } from "../../data/articles/imageAlt";

const latest = allArticles
  .map((article) => {
    const dates = getArticleDates(article.topicSlug);
    return { article, published: dates.published, updated: article.updated ?? dates.updated };
  })
  // Newest first; articles published on the same day are ordered by last update.
  .sort((a, b) => b.published.localeCompare(a.published) || b.updated.localeCompare(a.updated))
  .slice(0, 6);

export function LatestArticles() {
  return (
    <section aria-labelledby="latest-articles" className="py-12 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-primary">FREE GUIDES</h3>
        <h2 id="latest-articles" className="text-4xl font-bold mb-10 text-center">
          LATEST ARTICLES
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {latest.map(({ article, published }) => (
            <Link
              key={article.slug}
              to={`/articles/${article.slug}`}
              className="group flex flex-col bg-bgSecondary border border-white/[0.07] hover:border-primary/40 transition-colors"
            >
              <img
                src={article.image}
                alt={imageAlt[article.image] ?? article.title}
                width={640}
                height={400}
                loading="lazy"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="flex flex-col flex-1 p-5">
                <p className="text-xs uppercase tracking-widest text-primary/70 mb-2">{article.topic}</p>
                <h3 className="text-base font-semibold text-white leading-snug mb-2">{article.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed line-clamp-3 mb-4 flex-1">{article.excerpt}</p>
                <p className="text-xs text-white/70">By {getArticleAuthor(article.topicSlug).name}</p>
                <p className="flex items-center gap-3 text-xs text-white/40 mt-1">
                  <time dateTime={published}>{formatDate(published)}</time>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </span>
                </p>
              </div>
            </Link>
          ))}
        </div>

        <Link to="/articles" className="inline-flex items-center gap-2 mt-8 text-sm text-primary hover:underline">
          Browse all articles <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
