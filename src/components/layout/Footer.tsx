import Link from 'next/link';
import { Code2, GitBranch, Globe, Send, ArrowUpRight } from 'lucide-react';

const FOOTER_LINKS = {
  Navigation: [
    { label: 'Skills', href: '#skills' },
    { label: 'Articles', href: '#articles' },
    { label: 'Contact',  href: '#contact' },
  ],
  Resources: [
    { label: 'GitHub', href: 'https://github.com', external: true },
    { label: 'LinkedIn', href: 'https://linkedin.com', external: true },
    { label: 'Resume', href: '#', external: true },
  ],
};

const SOCIAL_LINKS = [
  { href: 'https://github.com',   label: 'GitHub',   icon: GitBranch },
  { href: 'https://twitter.com',  label: 'Twitter',  icon: Send      },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: Globe     },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer role="contentinfo" className="relative z-10 mt-24">
      {/* Top gradient divider */}
      <div className="gradient-divider" />

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <Link href="/" aria-label="DevPortfolio home" className="flex items-center gap-2.5 w-fit focus-ring">
              <div className="flex items-center justify-center w-8 h-8 rounded-[8px] bg-[var(--accent-glow)] border border-[rgba(124,106,247,0.30)]">
                <Code2 size={16} className="text-[var(--accent-secondary)]" strokeWidth={2.5} />
              </div>
              <span className="text-base font-semibold text-[var(--text-primary)] tracking-tight">
                Dev<span className="text-[var(--accent-secondary)]">Portfolio</span>
              </span>
            </Link>
            <p className="text-sm text-[var(--text-tertiary)] leading-relaxed max-w-xs">
              Building high-performance, scalable web applications with modern engineering practices and
              obsessive attention to detail.
            </p>
            <div className="flex items-center gap-2 mt-2">
              {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex items-center justify-center w-9 h-9 rounded-[8px] border border-[var(--border-subtle)]
                             text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:border-[var(--border-default)]
                             hover:bg-[rgba(255,255,255,0.04)] transition-all duration-200 focus-ring"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold text-[var(--text-tertiary)] uppercase tracking-widest mb-4">
                {category}
              </h3>
              <ul className="flex flex-col gap-2.5" role="list">
                {links.map((link) => (
                  <li key={link.label}>
                    {'external' in link && link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center gap-1 text-sm text-[var(--text-tertiary)]
                                   hover:text-[var(--text-primary)] transition-colors duration-200 focus-ring"
                      >
                        {link.label}
                        <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-primary)]
                                   transition-colors duration-200 focus-ring"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="gradient-divider mb-6" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--text-muted)]">
            &copy; {year} DevPortfolio. Crafted with precision and care.
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Built with{' '}
            <span className="text-[var(--accent-secondary)]">Next.js 16</span>
            {' '}·{' '}
            <span className="text-[var(--accent-secondary)]">Feature-Sliced Design</span>
            {' '}·{' '}
            <span className="text-[var(--accent-secondary)]">TypeScript</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
