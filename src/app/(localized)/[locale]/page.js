import { CertificateGallery } from '../../../components/certificates';
import { Header, Footer } from '../../../components/chrome';
import { Contact } from '../../../components/contact';
import { StructuredData } from '../../../components/document';
import { ProjectCard, Tags } from '../../../components/project';
import { projects } from '../../../content/projects';
import { certificates, copy, education, pathFor, person, repositories, studio, technologies } from '../../../content/site';
import { metadataFor } from '../../../lib/seo';
import { profileSchema } from '../../../lib/structured-data';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return metadataFor(locale);
}

export default async function Home({ params }) {
  const { locale } = await params;
  const t = copy[locale];
  const studies = [
    { school: education.master[locale], degree: t.master, project: projects[0] },
    { school: education.undergraduate[locale], degree: t.undergraduate, project: projects[1] },
  ];
  return (
    <>
      <Header locale={locale} />
      <StructuredData data={profileSchema(locale)} />
      <main id="main" tabIndex={-1}>
        <section className="hero wrap">
          <div className="hero-copy">
            <p className="kicker location"><span aria-hidden="true" />{t.location}</p>
            <h1>Bruno<br /> <span>Bilandžić</span></h1>
            <p className="role">{t.role}</p>
            <p className="intro">{t.intro}</p>
            <p className="identity">{t.identity}</p>
            <div className="actions">
              <a className="button button-primary" href="#work">{t.explore}</a>
              <a className="button" href="#contact">{t.contactCta}</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-grid" />
            <div className="art-orbit art-orbit-outer" />
            <div className="art-orbit art-orbit-inner" />
            <div className="art-axis art-axis-x" />
            <div className="art-axis art-axis-y" />
            <div className="art-core"><span>B<span>.</span></span></div>
            <span className="art-node art-node-one" />
            <span className="art-node art-node-two" />
            <span className="art-cross art-cross-one">+</span>
            <span className="art-cross art-cross-two">+</span>
          </div>
        </section>
        <section id="work" className="wrap section">
          <h2 className="section-title">{t.projects}</h2>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.slug} project={project} locale={locale} />)}
          </div>
          <div className="repo-section">
            <div className="section-heading">
              <h3>{t.githubWork}</h3>
              <a href={person.github} className="text-link">GitHub</a>
            </div>
            <ul className="lined-list" role="list">
              {repositories.map((repo) => (
                <li key={repo.title}>
                  <div><a className="text-link" href={repo.url}>{repo.title}</a>
                    {repo[locale] && <p>{repo[locale]}</p>}</div>
                  <span className="mono">{repo.technology}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section id="about" className="wrap section about">
          <div className="about-grid">
            <div>
              <h2 className="section-title">{t.education}</h2>
              <ul className="education-list" role="list">
                {studies.map(({ school, degree, project }) => (
                  <li key={school}>
                    <p className="kicker">{degree}</p>
                    <h3>{school}</h3>
                    <a className="text-link" href={pathFor(locale, project.slug)}>{project.title}</a>
                  </li>
                ))}
              </ul>
            </div>
            <CertificateGallery certificates={certificates} labels={t.certificateGallery} />
          </div>
          <div className="toolkit">
            <div><h2 className="section-title">{t.toolkit}</h2><p>{t.workflow}</p></div>
            <Tags items={technologies} />
          </div>
        </section>
        <section id="studio" className="wrap section">
          <div className="studio-panel">
            <div>
              <h2 className="studio-title"><a href={studio.url}><strong>POGON</strong> Studio</a></h2>
              <p>{t.studio}</p>
            </div>
            <div className="studio-projects">
              <h3 className="kicker">{t.studioWork}</h3>
              <ul className="studio-list" role="list">
                {studio.projects.map(({ title, url, image }) => (
                  <li key={title}>
                    <a className="text-link studio-link" href={url}>
                      {/* eslint-disable-next-line @next/next/no-img-element -- A pre-sized thumbnail for the static export. */}
                      <img src={image} alt="" width={264} height={165} loading="lazy" decoding="async" />
                      <span>{title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Contact labels={t.contact} email={person.email} github={person.github} />
      </main>
      <Footer locale={locale} />
    </>
  );
}
