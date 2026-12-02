import { notFound } from 'next/navigation';
import localFont from 'next/font/local';
import { Document, sharedMetadata } from '../../../components/document';
import { locales } from '../../../content/site';

// Reuse the installed Geist asset without preloading it on the language chooser.
const GeistMono = localFont({
  src: '../../../../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  preload: false,
  adjustFontFallback: false,
  fallback: ['ui-monospace', 'SFMono-Regular', 'Roboto Mono', 'Menlo', 'Monaco', 'Liberation Mono', 'DejaVu Sans Mono', 'Courier New', 'monospace'],
});

export const metadata = sharedMetadata;
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export default async function Layout({ children, params }) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  return <Document lang={locale} fontClassName={GeistMono.variable}>{children}</Document>;
}
