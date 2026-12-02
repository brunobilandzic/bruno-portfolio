import { Mark } from '../../components/chrome';
import { StructuredData } from '../../components/document';
import { copy, person } from '../../content/site';
import { entryMetadata } from '../../lib/seo';
import { websiteSchema } from '../../lib/structured-data';

export const metadata = entryMetadata();

export default function Entry() {
  return (
    <main className="wrap entry">
      <StructuredData data={websiteSchema()} />
      <Mark />
      <h1>{person.name}</h1>
      <p>{copy.hr.role}</p>
      <div className="actions">
        {/* Language selection loads a new document with the correct html lang. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="button button-primary" href="/hr/" hrefLang="hr" lang="hr">Hrvatski</a>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="button" href="/en/" hrefLang="en" lang="en">English</a>
      </div>
    </main>
  );
}
