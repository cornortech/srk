import type { ReactNode } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { useAOS } from "../lib/aos";
import { useSEO } from "../lib/useSEO";
import { ArrowLeft, Clock, ChevronRight } from "lucide-react";
import { allArticles } from "../data/articles";
import { imageAlt } from "../data/articles/imageAlt";
import type { ArticleBlock } from "../data/articles";
import {
  formatDate,
  getArticleAuthor,
  getArticleDates,
} from "../data/articles/authors";

// Article text supports **bold** and `code` only.
function inline(text = ""): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="text-white/90 font-semibold">
          {inline(part.slice(2, -2))}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={i} className="text-sm text-primary/80 bg-white/[0.06] px-1.5 py-0.5 break-words">
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

function sectionId(text: string | undefined, i: number) {
  const slug = (text ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${slug || "section"}-${i}`;
}

function renderBlock(block: ArticleBlock, i: number, alt: string) {
  if (block.type === "h2") {
    return (
      <h2
        key={i}
        id={sectionId(block.text, i)}
        style={{ scrollMarginTop: "8rem" }}
        className="text-white font-semibold text-xl mt-12 mb-4 leading-snug pl-4 border-l-2 border-primary/50"
      >
        {block.text}
      </h2>
    );
  }
  if (block.type === "h3") {
    return (
      <h3
        key={i}
        className="text-white/90 font-semibold text-base mt-8 mb-3 leading-snug"
      >
        {block.text}
      </h3>
    );
  }
  if (block.type === "h4") {
    return (
      <h4
        key={i}
        className="text-white/80 font-semibold text-sm mt-6 mb-2 leading-snug"
      >
        {block.text}
      </h4>
    );
  }
  if (block.type === "p") {
    return (
      <p
        key={i}
        className="text-white/65 text-base leading-[1.85] mb-5"
      >
        {inline(block.text)}
      </p>
    );
  }
  if (block.type === "ul") {
    return (
      <ul key={i} className="mb-6 flex flex-col gap-2.5 pl-1">
        {block.items?.map((item, j) => (
          <li
            key={j}
            className="flex items-start gap-3 text-white/60 text-base leading-[1.8]"
          >
            <span className="w-1 h-1 rounded-full bg-primary/60 mt-[0.72rem] flex-shrink-0" />
            <span className="min-w-0">{inline(item)}</span>
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === "quote") {
    return (
      <blockquote key={i} className="mb-6 border-l-2 border-white/15 bg-white/[0.03] px-5 py-4">
        {block.items?.map((line, j) => (
          <p key={j} className="text-white/65 text-base leading-[1.8] mb-2 last:mb-0">
            {inline(line)}
          </p>
        ))}
      </blockquote>
    );
  }
  if (block.type === "table") {
    const { headers = [], rows = [] } = block;
    return (
      <div key={i} className="mb-6 overflow-x-auto">
        <table className="w-full text-left text-sm border border-white/[0.08]">
          <thead>
            <tr>
              {headers.map((cell, j) => (
                <th key={j} className="text-white/90 font-semibold px-4 py-2.5 border-b border-white/[0.08]">
                  {inline(cell)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, j) => (
              <tr key={j} className="border-b border-white/[0.05]">
                {row.map((cell, k) => (
                  <td key={k} className="text-white/60 px-4 py-2.5 align-top">
                    {inline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.type === "image") {
    return (
      <img
        key={i}
        src={block.src}
        alt={imageAlt[block.src ?? ""] ?? alt}
        loading="lazy"
        className="w-full aspect-[16/9] object-cover border border-white/[0.08] my-8"
      />
    );
  }
  if (block.type === "ol") {
    // Numbering comes from the list itself. Typing numbers into the items as well
    // makes anything that ignores the CSS show "1.1.".
    return (
      <ol key={i} className="mb-6 list-decimal pl-6 space-y-2.5 marker:text-primary/65 marker:font-mono marker:text-sm">
        {block.items?.map((item, j) => (
          <li key={j} className="pl-2 text-white/60 text-base leading-[1.8] break-words">
            {inline(item)}
          </li>
        ))}
      </ol>
    );
  }
  return null;
}

export default function ArticlePage() {
  useAOS();
  const { slug } = useParams<{ slug: string }>();
  const article = allArticles.find((a) => a.slug === slug);

  useSEO({
    title: article
      ? `${article.title} | SRK University`
      : "Article Not Found | SRK University",
    description: article?.excerpt ?? "",
    path: `/articles/${slug ?? ""}`,
  });

  if (!article) return <Navigate to="/articles" replace />;

  const author = getArticleAuthor(article.topicSlug);
  const dates = getArticleDates(article);
  const isPerson = author.id !== "srk-editorial";
  const articleUrl = `https://thesrkuniversity.com/articles/${article.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: `https://thesrkuniversity.com${article.image}`,
    datePublished: dates.published,
    dateModified: dates.updated,
    mainEntityOfPage: articleUrl,
    author: isPerson
      ? {
          "@type": "Person",
          name: author.name,
          jobTitle: author.role,
          url: "https://thesrkuniversity.com/about",
          ...(author.linkedin ? { sameAs: [author.linkedin] } : {}),
        }
      : { "@type": "Organization", name: author.name, url: "https://thesrkuniversity.com/about" },
    publisher: {
      "@type": "Organization",
      name: "The SRK University",
      legalName: "SRK Industries Pvt. Ltd.",
      url: "https://thesrkuniversity.com/",
      logo: { "@type": "ImageObject", url: "https://thesrkuniversity.com/logo.png" },
    },
  };

  const contents = article.content
    .map((b, i) => ({ b, i }))
    .filter(({ b }) => b.type === "h2" && b.text)
    .map(({ b, i }) => ({ id: sectionId(b.text, i), text: b.text as string }));

  const related = allArticles
    .filter((a) => a.topicSlug === article.topicSlug && a.slug !== article.slug)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-bgPrimary">

      {/* Article header */}
      <header className="pt-20 pb-14 px-6 sm:px-10 border-b border-white/[0.06]">
        <div className="max-w-3xl mx-auto">

          <Link
            to="/articles"
            className="inline-flex items-center gap-2 text-white/35 hover:text-white/70 text-sm mb-10 transition-colors duration-150 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform duration-150" />
            Articles
          </Link>

          <p className="text-xs font-medium uppercase tracking-widest text-primary/60 mb-5">
            {article.topic}
          </p>

          <h1 className="text-3xl sm:text-4xl font-semibold text-white leading-[1.15] mb-6 tracking-tight">
            {article.title}
          </h1>

          <p className="text-base text-white/50 leading-relaxed mb-8">
            {article.excerpt}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {author.photo ? (
              <img
                src={author.photo}
                alt={author.name}
                width={44}
                height={44}
                className="w-11 h-11 rounded-full object-cover bg-white/5"
              />
            ) : (
              <div className="w-11 h-11 rounded-full bg-white/10 text-primary font-semibold text-sm flex items-center justify-center shrink-0">
                {author.name.split(" ").map((w) => w[0]).join("")}
              </div>
            )}
            <div className="text-sm">
              <p className="text-white font-medium">
                By {author.name}
                <span className="text-white/40 font-normal"> · {author.role}</span>
              </p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/40 mt-1">
                <span>
                  Published <time dateTime={dates.published}>{formatDate(dates.published)}</time>
                </span>
                <span>
                  Updated <time dateTime={dates.updated}>{formatDate(dates.updated)}</time>
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {article.readTime}
                </span>
              </p>
            </div>
          </div>

        </div>
      </header>

      {/* Article body */}
      <main className="py-14 px-6 sm:px-10">
        <div className="max-w-3xl mx-auto">

          {contents.length >= 3 && (
            <nav aria-label="Table of contents" className="mb-10 border border-white/[0.08] bg-white/[0.02] p-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary/80 mb-3">In this guide</p>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm text-white/70 marker:text-primary/60">
                {contents.map((c) => (
                  <li key={c.id}>
                    <a
                      href={`#${c.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(c.id)?.scrollIntoView({ behavior: "smooth" });
                        window.history.replaceState(null, "", `#${c.id}`);
                      }}
                      className="hover:text-primary hover:underline"
                    >
                      {c.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <article>
            {article.content.map((block, i) => renderBlock(block, i, article.title))}
          </article>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />

          <aside className="mt-16 pt-10 border-t border-white/[0.07] flex flex-col sm:flex-row gap-5">
            {author.photo ? (
              <img
                src={author.photo}
                alt={author.name}
                width={80}
                height={80}
                loading="lazy"
                className="w-20 h-20 rounded-full object-cover bg-white/5 shrink-0"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-white/10 text-primary font-semibold text-2xl flex items-center justify-center shrink-0">
                {author.name.split(" ").map((w) => w[0]).join("")}
              </div>
            )}
            <div>
              <p className="text-xs text-white/30 uppercase tracking-widest mb-1.5">
                About the author
              </p>
              <p className="text-lg font-semibold text-white">{author.name}</p>
              <p className="text-sm text-primary/80">{author.role}</p>
              <p className="text-sm text-white/60 leading-relaxed mt-3">{author.bio}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-sm">
                {author.linkedin && (
                  <a
                    href={author.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    LinkedIn profile
                  </a>
                )}
                <Link to="/about#team" className="text-primary hover:underline">
                  Meet our instructors
                </Link>
              </div>
            </div>
          </aside>

          <div className="mt-10 flex">
            <Link
              to="/articles"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-primary/30 text-primary/65 text-sm font-medium transition-all duration-200 hover:border-primary hover:bg-primary hover:text-black"
            >
              Browse all articles
            </Link>
          </div>

        </div>
      </main>

      {/* Related articles */}
      {related.length > 0 && (
        <section className="border-t border-white/[0.06] py-16 px-6 sm:px-10">
          <div className="max-w-screen-2xl mx-auto">

            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-primary/60 mb-2">
                  Same topic
                </p>
                <h2 className="text-2xl font-semibold text-white tracking-tight">
                  More on {article.topic}
                </h2>
              </div>
              <Link
                to="/articles"
                className="hidden sm:flex items-center gap-1.5 text-xs text-white/35 hover:text-white/65 transition-colors duration-150 group"
              >
                View all{" "}
                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06]">
              {related.map((a, i) => (
                <Link
                  key={a.slug}
                  to={`/articles/${a.slug}`}
                  className="group bg-bgPrimary hover:bg-bgSecondary/40 transition-colors duration-150 flex flex-col"
                  data-aos="fade-up"
                  data-aos-duration="500"
                  data-aos-delay={String(i * 60)}
                >
                  <img
                    src={a.image}
                    alt={imageAlt[a.image] ?? a.title}
                    className="w-full aspect-[16/10] object-cover"
                    loading="lazy"
                  />
                  <div className="flex flex-col flex-1 p-6">
                  <p className="text-xs font-medium uppercase tracking-widest text-primary/60 mb-3">
                    {a.topic}
                  </p>
                  <h3 className="text-sm font-semibold text-white/85 leading-snug flex-1 mb-4">
                    {a.title}
                  </h3>
                  <div className="flex items-center gap-1.5 pt-4 border-t border-white/[0.06]">
                    <Clock className="w-3 h-3 text-white/25" />
                    <span className="text-xs text-white/30">{a.readTime}</span>
                  </div>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </section>
      )}

    </div>
  );
}
