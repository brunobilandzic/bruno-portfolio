import { GeistSans } from 'geist/font/sans';
import { DocumentLanguage } from './document-language';
import { isIndexable, siteUrl } from '../lib/seo';
import '../app/globals.css';

export const sharedMetadata = {
  metadataBase: siteUrl,
  icons: { icon: { url: '/icon.png', type: 'image/png', sizes: '64x64' } },
  robots: { index: isIndexable, follow: isIndexable },
  // Keep automatic translation from rewriting the document before hydration.
  other: { google: 'notranslate' },
};

export function Document({ lang, children, fontClassName = '' }) {
  // Browser tools can rewrite root attributes before React hydrates.
  return (
    <html lang={lang} translate="no" suppressHydrationWarning
      className={`${GeistSans.variable} ${fontClassName}`.trim()}>
      <body>
        <DocumentLanguage lang={lang} />
        {children}
      </body>
    </html>
  );
}

export function StructuredData({ data }) {
  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c') }} />;
}
