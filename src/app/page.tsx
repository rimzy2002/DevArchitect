import { getArticle } from '@/features/articles/api/getArticle';
import { getUserMetadata } from '@/features/articles/api/getUserMetadata';
import { ArticleLayout } from '@/features/articles/components/ArticleLayout';
import { SkillList } from '@/features/skills/components/SkillList';
import { Suspense } from 'react';
import { MapPin, Briefcase, BookOpen, Star, ArrowDown } from 'lucide-react';

// ───────────────────────────────────────────────────
// Skeleton fallbacks
// ───────────────────────────────────────────────────
function SkillsSkeleton() {
  return (
    <div className="section-container" aria-busy="true" aria-label="Loading skills">
      <div className="mb-12 text-center">
        <div className="h-6 w-40 rounded-full bg-[rgba(255,255,255,0.06)] mx-auto mb-4 animate-pulse" />
        <div className="h-10 w-72 rounded-lg bg-[rgba(255,255,255,0.06)] mx-auto mb-3 animate-pulse" />
        <div className="h-4 w-96 rounded bg-[rgba(255,255,255,0.04)] mx-auto animate-pulse" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="glass-card rounded-[16px] p-6 h-52 animate-pulse" />
        ))}
      </div>
    </div>
  );
}

function ArticleSkeleton() {
  return (
    <div className="section-container" aria-busy="true" aria-label="Loading article">
      <div className="max-w-3xl mx-auto glass-card rounded-[20px] overflow-hidden">
        <div className="px-8 pt-8 pb-6 border-b border-[var(--border-subtle)] space-y-4">
          <div className="flex gap-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-5 w-16 rounded-md bg-[rgba(255,255,255,0.06)] animate-pulse" />
            ))}
          </div>
          <div className="h-8 w-3/4 rounded-lg bg-[rgba(255,255,255,0.06)] animate-pulse" />
          <div className="h-4 w-full rounded bg-[rgba(255,255,255,0.04)] animate-pulse" />
          <div className="h-4 w-48 rounded bg-[rgba(255,255,255,0.04)] animate-pulse" />
        </div>
        <div className="px-8 py-10 space-y-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`h-4 rounded bg-[rgba(255,255,255,0.04)] animate-pulse ${i % 3 === 2 ? 'w-3/4' : 'w-full'}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ───────────────────────────────────────────────────
// Main Page — Parallel RSC data fetching
// ───────────────────────────────────────────────────
export default async function Home() {
  const [article, userMeta] = await Promise.all([
    getArticle(),
    getUserMetadata(),
  ]);

  const stats = [
    { icon: Briefcase, label: 'Years Experience', value: `${userMeta.yearsOfExperience}+` },
    { icon: BookOpen,  label: 'Articles Written',  value: userMeta.articlesCount },
    { icon: Star,      label: 'Projects Shipped',  value: '40+' },
  ];

  return (
    <>
      {/* ─── HERO ─── */}
      <section
        aria-label="Hero"
        className="relative flex flex-col items-center justify-center text-center px-6 pt-40 pb-32 overflow-hidden"
      >
        {/* Decorative radial blob */}
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] opacity-20 blur-[120px] rounded-full"
            style={{ background: 'radial-gradient(ellipse, var(--accent-primary) 0%, transparent 70%)' }}
          />
        </div>

        {/* Content — tight max-width keeps everything properly centered */}
        <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center">

          {/* Availability badge */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 mb-8 rounded-full text-sm font-medium
                       border border-[var(--success-border)] bg-[var(--success-bg)] text-[var(--success)]
                       animate-fade-in-up"
          >
            <span className="pulse-dot" aria-hidden="true" />
            Open to Opportunities
          </div>

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mb-5
                       animate-fade-in-up animation-delay-100"
          >
            {userMeta.name}
          </h1>
          <p
            className="text-xl sm:text-2xl font-semibold gradient-text mb-5
                       animate-fade-in-up animation-delay-200"
          >
            {userMeta.role}
          </p>

          {/* Tagline */}
          <p
            className="text-base sm:text-lg text-[var(--text-secondary)] mb-4 leading-relaxed
                       animate-fade-in-up animation-delay-300"
          >
            {userMeta.tagline}
          </p>

          {/* Location */}
          <p
            className="flex items-center justify-center gap-1.5 text-sm text-[var(--text-muted)] mb-10
                       animate-fade-in-up animation-delay-300"
          >
            <MapPin size={14} />
            {userMeta.location}
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14
                       animate-fade-in-up animation-delay-400 w-full sm:w-auto"
          >
            <a
              href="#articles"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm
                         font-semibold text-white rounded-[12px] bg-[var(--accent-primary)] hover:bg-[#6b5ae0]
                         shadow-[var(--shadow-button)] transition-all duration-200 hover:scale-[1.02]
                         active:scale-[0.98] focus-ring"
            >
              Read Articles
              <BookOpen size={16} />
            </a>
            <a
              href="#skills"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm
                         font-semibold text-[var(--text-primary)] rounded-[12px] border border-[var(--border-default)]
                         hover:border-[var(--border-strong)] bg-[rgba(255,255,255,0.04)]
                         hover:bg-[rgba(255,255,255,0.08)] transition-all duration-200
                         hover:scale-[1.02] active:scale-[0.98] focus-ring"
            >
              View Skills
              <Star size={16} />
            </a>
          </div>

          {/* Stat Cards — 3 equal columns, fully contained */}
          <div
            className="grid grid-cols-3 gap-4 w-full animate-fade-in-up animation-delay-500"
            role="list"
            aria-label="Career highlights"
          >
            {stats.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                role="listitem"
                className="glass-card rounded-[14px] p-4 flex flex-col items-center gap-1.5"
              >
                <Icon size={18} className="text-[var(--accent-secondary)] mb-1" />
                <span className="text-2xl font-extrabold text-[var(--text-primary)] tracking-tight">
                  {value}
                </span>
                <span className="text-[11px] text-[var(--text-muted)] font-medium text-center leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll cue */}
        <a
          href="#skills"
          aria-label="Scroll to skills section"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1
                     text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors focus-ring"
        >
          <span className="text-[10px] uppercase tracking-widest font-medium">Scroll</span>
          <ArrowDown size={14} className="animate-bounce" />
        </a>
      </section>

      {/* ─── DIVIDER ─── */}
      <hr className="gradient-divider mx-auto max-w-6xl px-6" />

      {/* ─── SKILLS ─── */}
      <Suspense fallback={<SkillsSkeleton />}>
        <SkillList />
      </Suspense>

      {/* ─── DIVIDER ─── */}
      <hr className="gradient-divider mx-auto max-w-6xl px-6" />

      {/* ─── ARTICLE ─── */}
      <Suspense fallback={<ArticleSkeleton />}>
        <ArticleLayout />
      </Suspense>

      {/* ─── CONTACT ─── */}
      <section id="contact" aria-labelledby="contact-heading" className="section-container">
        <div className="max-w-3xl mx-auto">
          <div
            className="relative overflow-hidden glass-card rounded-[24px] p-10 sm:p-14 text-center"
            style={{
              background:
                'linear-gradient(135deg, rgba(124,106,247,0.12) 0%, rgba(167,139,250,0.06) 50%, rgba(255,255,255,0.02) 100%)',
              borderColor: 'rgba(124,106,247,0.20)',
            }}
          >
            {/* Decorative blob */}
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-56 h-56 rounded-full opacity-10 blur-[70px]"
              style={{ background: 'var(--accent-primary)' }}
            />

            <div className="relative z-10">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full text-xs font-semibold
                           border border-[rgba(124,106,247,0.30)] bg-[var(--accent-glow)] text-[var(--accent-secondary)]"
              >
                <span className="pulse-dot" aria-hidden="true" />
                Available for projects
              </div>

              <h2
                id="contact-heading"
                className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4"
              >
                Let&apos;s Build Something
                <br />
                <span className="gradient-text">Remarkable Together</span>
              </h2>

              <p className="text-[var(--text-secondary)] max-w-md mx-auto mb-10 text-base leading-relaxed">
                I&apos;m open to senior roles, remote contracts, and consulting engagements. Let&apos;s
                discuss how I can help your team ship faster and smarter.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="mailto:hello@devportfolio.io"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base
                             font-semibold text-white rounded-[12px] bg-[var(--accent-primary)]
                             hover:bg-[#6b5ae0] shadow-[var(--shadow-button)] transition-all duration-200
                             hover:scale-[1.02] active:scale-[0.98] focus-ring"
                >
                  Send an Email
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base
                             font-semibold text-[var(--text-primary)] rounded-[12px] border border-[var(--border-default)]
                             hover:border-[var(--border-strong)] hover:bg-[rgba(255,255,255,0.04)]
                             transition-all duration-200 hover:scale-[1.02] focus-ring"
                >
                  View LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
