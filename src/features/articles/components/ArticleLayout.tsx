import { getArticle } from '../api/getArticle';
import { Clock, Calendar, Tag } from 'lucide-react';

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export async function ArticleLayout() {
  const article = await getArticle();

  return (
    <section id="articles" aria-labelledby="article-heading" className="section-container">
      {/* Section header */}
      <div className="mb-12 text-center">
        <div
          className="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full text-xs font-semibold
                     border border-[rgba(96,165,250,0.30)] bg-[rgba(96,165,250,0.08)] text-[#60a5fa]"
        >
          <Tag size={10} />
          Featured Article
        </div>
        <h2 id="article-heading" className="text-4xl font-extrabold tracking-tight mb-4">
          Engineering Insights
        </h2>
        <p className="text-[var(--text-secondary)] max-w-xl mx-auto text-base leading-relaxed">
          Deep-dives into scalable architecture, modern tooling, and engineering leadership.
        </p>
      </div>

      {/* Article card — constrained to readable width and centered */}
      <div className="max-w-3xl mx-auto glass-card rounded-[20px] overflow-hidden">

        {/* Article meta bar */}
        <div className="px-8 pt-8 pb-6 border-b border-[var(--border-subtle)]">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider
                           rounded-md border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.04)] text-[var(--text-tertiary)]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1
            id="article-title"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] mb-3 leading-tight"
          >
            {article.title}
          </h1>
          <p className="text-base text-[var(--text-secondary)] mb-6 leading-relaxed">
            {article.subtitle}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-5 text-xs text-[var(--text-muted)]">
            <div className="flex items-center gap-1.5">
              <Calendar size={12} />
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={12} />
              <span>{article.readTime} min read</span>
            </div>
          </div>
        </div>

        {/* Article body */}
        <article
          aria-labelledby="article-title"
          className="px-8 py-10 article-prose"
        >
          {article.sections.map((section, index) => {
            if (section.type === 'heading') {
              return <h2 key={index}>{section.text}</h2>;
            }
            return <p key={index}>{section.text}</p>;
          })}
        </article>

        {/* Article footer CTA — contained inside the card */}
        <div className="px-8 pb-8">
          <div
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-[12px]
                       bg-[var(--accent-glow)] border border-[rgba(124,106,247,0.20)]"
          >
            <div>
              <p className="text-sm font-semibold text-[var(--text-primary)]">Enjoyed this article?</p>
              <p className="text-xs text-[var(--text-tertiary)] mt-0.5">
                Get in touch to discuss engineering, architecture, or opportunities.
              </p>
            </div>
            <a
              href="#contact"
              className="shrink-0 px-5 py-2.5 text-sm font-semibold text-white rounded-[10px]
                         bg-[var(--accent-primary)] hover:bg-[#6b5ae0] transition-all duration-200
                         hover:scale-[1.02] active:scale-[0.98] focus-ring"
            >
              Let&apos;s Connect
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
