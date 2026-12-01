import type { Metadata, Viewport } from 'next';
import {
  SEO_DESCRIPTION,
  SEO_KEYWORDS,
  SEO_TITLE,
  SITE_NAME,
  SONNESTRA_URL,
  getSiteUrl,
} from '@/lib/seo';
import './globals.css';

const siteUrl = getSiteUrl();
const AUTHOR = 'Zuniqo Vietnam';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0f172a',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: SEO_TITLE,
    template: `%s · ${SITE_NAME}`,
  },
  description: SEO_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: SEO_KEYWORDS,
  authors: [{ name: AUTHOR, url: SONNESTRA_URL }],
  creator: AUTHOR,
  publisher: AUTHOR,
  category: 'utilities',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    siteName: SITE_NAME,
    url: '/',
    type: 'website',
    locale: 'vi_VN',
    alternateLocale: ['en_US', 'zh_CN'],
  },
  twitter: {
    card: 'summary_large_image',
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: SITE_NAME,
      description: SEO_DESCRIPTION,
      inLanguage: 'vi-VN',
      publisher: { '@id': `${siteUrl}/#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: AUTHOR,
      url: SONNESTRA_URL,
    },
  ],
};

// Escape "<" để tránh phá vỡ thẻ script khi nội dung có chuỗi đặc biệt
const JSON_LD = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

const EXT_GUARD_INLINE = `(function(){try{var isExt=function(s){return typeof s==='string'&&(s.indexOf('chrome-extension://')!==-1||s.indexOf('moz-extension://')!==-1);};window.addEventListener('error',function(e){if(e&&(isExt(e.filename)||(e.error&&isExt(e.error.stack)))){e.preventDefault();e.stopImmediatePropagation();}},true);window.addEventListener('unhandledrejection',function(e){var r=e&&e.reason;if(r&&isExt(r.stack)){e.preventDefault();e.stopImmediatePropagation();}},true);var patch=function(t,fb){var d=Object.getOwnPropertyDescriptor(t,'fetch');if(d&&!d.configurable)return;if(d&&(d.writable||typeof d.set==='function'))return;var g=(d&&typeof d.get==='function'&&d.get)||fb;if(typeof g!=='function')return;var ov=null;Object.defineProperty(t,'fetch',{configurable:true,enumerable:d?d.enumerable:true,get:function(){return ov||g.call(this);},set:function(fn){if(typeof fn==='function')ov=fn;}});};var wd=Object.getOwnPropertyDescriptor(window,'fetch');var pd=typeof Window!=='undefined'&&Window.prototype?Object.getOwnPropertyDescriptor(Window.prototype,'fetch'):undefined;if(pd&&!pd.set&&typeof pd.get==='function'){if(pd.configurable)patch(Window.prototype,pd.get);if(!wd||(!wd.set&&!wd.writable&&wd.configurable))patch(window,pd.get);}else if(wd&&!wd.set&&!wd.writable&&wd.configurable){patch(window,wd.get);}}catch(_){}})();`;

const FONT_VARIABLES = {
  '--font-display': '"Trebuchet MS", "Segoe UI", Arial, sans-serif',
  '--font-sans': '"Segoe UI", Arial, "Helvetica Neue", sans-serif',
  '--font-mono': '"Cascadia Code", Consolas, "Courier New", monospace',
} as React.CSSProperties;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      style={FONT_VARIABLES}
    >
      <head>
        <script
          id="ext-guard"
          dangerouslySetInnerHTML={{ __html: EXT_GUARD_INLINE }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON_LD }}
        />
      </head>
      <body
        className="bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-600/15 selection:text-blue-900"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}