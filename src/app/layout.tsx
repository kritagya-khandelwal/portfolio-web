import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';

const sans = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-sans' });

const siteUrl = 'https://kritagya.dev';
const title = 'Kritagya Khandelwal, Senior Software Engineer';
const description =
  'Senior software engineer at Yubi, building backend platforms for lending: bulk processing, data aggregation, and the context layer behind AI agents.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: 'Kritagya Khandelwal' }],
  alternates: { canonical: '/' },
  openGraph: { title, description, url: siteUrl, siteName: 'Kritagya Khandelwal', locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image', title, description, creator: '@erraticwonderer' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f0f0ee' },
    { media: '(prefers-color-scheme: dark)', color: '#1b1a1d' },
  ],
};

// Runs before first paint, so the page never flashes the wrong theme.
const themeScript = `(function(){var t=null;try{t=localStorage.getItem('theme')}catch(e){}if(t==='dark'||(t!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')})()`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Kritagya Khandelwal',
  url: siteUrl,
  image: `${siteUrl}/img/portrait.jpg`,
  jobTitle: 'Senior Software Engineer',
  worksFor: { '@type': 'Organization', name: 'Yubi' },
  sameAs: [
    'https://www.linkedin.com/in/kritagya-khandelwal/',
    'https://github.com/kritagya-khandelwal',
    'https://x.com/erraticwonderer',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      {/* Extensions such as ColorZilla add attributes to body before hydration. */}
      <body className="font-sans antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
