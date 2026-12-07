import type { Metadata, Viewport } from 'next';
import { Geist_Mono, Vazirmatn } from 'next/font/google';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { siteConfig } from '@/config/site';
import './globals.css';

const vazirmatn = Vazirmatn({
  variable: '--font-vazirmatn',
  subsets: ['arabic', 'latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const defaultTitle = `${siteConfig.name} | ${siteConfig.tagline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    siteName: siteConfig.name,
    title: defaultTitle,
    description: siteConfig.description,
    url: '/',
  },
  twitter: {
    card: 'summary',
    title: defaultTitle,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='fa' dir='rtl'>
      <body
        className={`${vazirmatn.variable} ${geistMono.variable} antialiased`}
      >
        <a href='#main-content' className='skip-link'>
          پرش به محتوای اصلی
        </a>
        <Header />
        <main id='main-content' tabIndex={-1} className='outline-none'>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
