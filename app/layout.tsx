import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import rawData from '@/data/templates.json';
import { EventTemplateData } from '@/types/templates.types';
import './globals.css';

export const metadata: Metadata = {
  title: 'Event Management, Media & Entertainment — Crafting Experiences',
  description:
    'A full-service event management and media & entertainment company delivering creative, engaging, and unforgettable corporate events, social celebrations, live shows, and brand activations.',
  keywords: [
    'Event Management',
    'Media Production',
    'Live Entertainment',
    'Corporate Events',
    'Brand Activation',
    'Social Events',
    'Wedding & Gala Planning',
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Event Management, Media & Entertainment — Crafting Experiences',
    description:
      'Delivering creative, engaging, and unforgettable events, live shows, and media productions.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Event Management, Media & Entertainment — Crafting Experiences',
    description:
      'Delivering creative, engaging, and unforgettable events, live shows, and media productions.',
  },
  icons: {
    icon: [
      { url: '/main logo/logo.webp', type: 'image/webp' },
    ],
    shortcut: '/main logo/logo.webp',
    apple: '/main logo/logo.webp',
  },
};

function buildGoogleFontsUrl(bodyFont: string, displayFont: string): string {
  const body = encodeURIComponent(bodyFont);
  const display = encodeURIComponent(displayFont);
  return `https://fonts.googleapis.com/css2?family=${display}:wght@400;500;600;700;800&family=${body}:wght@400;500;600;700&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = rawData as EventTemplateData;
  const bodyFont = data.common.theme.fontFamily;
  const displayFont = data.common.theme.displayFontFamily;
  const googleFontsHref = buildGoogleFontsUrl(bodyFont, displayFont);

  const fontStyle = {
    '--font-site': `'${bodyFont}', system-ui, sans-serif`,
    '--font-display-site': `'${displayFont}', system-ui, sans-serif`,
    fontFamily: `'${bodyFont}', system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth overflow-x-clip w-full relative">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body style={fontStyle} className="antialiased overflow-x-clip w-full relative">
        {children}
      </body>
    </html>
  );
}
