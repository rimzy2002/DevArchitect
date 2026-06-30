'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Code2, Menu, X, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '#skills',   label: 'Skills'   },
  { href: '#articles', label: 'Articles' },
  { href: '#contact',  label: 'Contact'  },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      role="banner"
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        isScrolled
          ? 'py-3 bg-[rgba(10,10,15,0.80)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]'
          : 'py-5 bg-transparent',
      )}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus-ring"
          aria-label="DevPortfolio home"
        >
          <div
            className="flex items-center justify-center w-8 h-8 rounded-[8px] bg-[var(--accent-glow)] border border-[rgba(124,106,247,0.30)]
                        group-hover:border-[rgba(124,106,247,0.60)] group-hover:bg-[var(--accent-glow-strong)] transition-all duration-200"
          >
            <Code2 size={16} className="text-[var(--accent-secondary)]" strokeWidth={2.5} />
          </div>
          <span className="text-base font-semibold text-[var(--text-primary)] tracking-tight">
            Dev<span className="text-[var(--accent-secondary)]">Portfolio</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-[var(--text-tertiary)] hover:text-[var(--text-primary)]
                         rounded-[8px] hover:bg-[rgba(255,255,255,0.05)] transition-all duration-200 focus-ring"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[var(--text-secondary)]
                       rounded-[8px] border border-[var(--border-default)] hover:border-[var(--border-strong)]
                       hover:text-[var(--text-primary)] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-200 focus-ring"
          >
            GitHub
            <ExternalLink size={12} />
          </a>
          <a
            href="#contact"
            className="px-4 py-2 text-sm font-semibold text-white rounded-[8px]
                       bg-[var(--accent-primary)] hover:bg-[#6b5ae0] shadow-[var(--shadow-button)]
                       transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] focus-ring"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden p-2 rounded-[8px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]
                     hover:bg-[rgba(255,255,255,0.06)] transition-all focus-ring"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="md:hidden mx-4 mt-2 mb-2 rounded-[16px] bg-[var(--bg-card)] border border-[var(--border-subtle)]
                     shadow-[var(--shadow-card)] p-4 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]
                         rounded-[10px] hover:bg-[rgba(255,255,255,0.06)] transition-all focus-ring"
            >
              {link.label}
            </Link>
          ))}
          <hr className="my-2 border-[var(--border-subtle)]" />
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="px-4 py-3 text-center text-sm font-semibold text-white rounded-[10px]
                       bg-[var(--accent-primary)] hover:bg-[#6b5ae0] transition-all"
          >
            Hire Me
          </a>
        </nav>
      )}
    </header>
  );
}
