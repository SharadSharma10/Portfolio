import type { Metadata, Viewport } from 'next';
import './globals.css';

const SITE_URL = 'https://sharadsharma.dev';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Sharad Sharma — Web Developer',
    template: '%s — Sharad Sharma',
  },
  description:
    'Sharad Sharma is a web developer and CS (AI & ML) student building fast, responsive front-end experiences with React, JavaScript, and modern web APIs. Open to Web Developer Internship roles.',
  keywords: [
    'Sharad Sharma',
    'Web Developer',
    'Frontend Developer',
    'React Developer',
    'JavaScript Developer',
    'Web Developer Intern',
    'Portfolio',
    'AKTU',
  ],
  authors: [{ name: 'Sharad Sharma', url: SITE_URL }],
  creator: 'Sharad Sharma',
  openGraph: {
    type: 'website',
    url: SITE_URL,
    title: 'Sharad Sharma — Web Developer',
    description:
      'Web developer and CS (AI & ML) student building fast, responsive front-end experiences. Open to Web Developer Internship roles.',
    siteName: 'Sharad Sharma — Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sharad Sharma — Web Developer',
    description:
      'Web developer and CS (AI & ML) student building fast, responsive front-end experiences.',
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export const viewport: Viewport = {
  themeColor: '#0d1117',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
