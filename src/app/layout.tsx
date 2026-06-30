import type { Metadata } from 'next';
import { Inter, Fira_Code } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-fira-code',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Senior React Developer Portfolio',
    template: '%s | DevPortfolio',
  },
  description:
    'A high-performance developer portfolio showcasing React, Next.js, TypeScript expertise — built with Feature-Sliced Design and modern engineering best practices.',
  keywords: ['React', 'Next.js', 'TypeScript', 'Frontend', 'Portfolio', 'Senior Developer'],
  openGraph: {
    title: 'Senior React Developer Portfolio',
    description: 'Principal Frontend Engineer building scalable, high-performance web applications.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${firaCode.variable} scroll-smooth`}>
      <body className="flex min-h-screen flex-col antialiased">
        {/* Subtle noise texture for depth */}
        <div className="noise-overlay" aria-hidden="true" />
        <Header />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
