import { copy, pathFor } from '../content/site';

export function ProjectVisual({ project, locale, screenshot, sizes, eager = false }) {
  return (
    <div className={`project-visual visual-${project.slug}`}>
      {screenshot ? (
        // eslint-disable-next-line @next/next/no-img-element -- Pre-sized static images with a native srcset.
        <img src={screenshot.src} alt={screenshot.alt[locale]} width={screenshot.width} height={screenshot.height}
          srcSet={screenshot.smallSrc ? `${screenshot.smallSrc} 720w, ${screenshot.src} ${screenshot.width}w` : undefined}
          sizes={screenshot.smallSrc ? sizes : undefined} loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined} decoding="async" />
      ) : (
        <div className="preview-label">
          <span className="image-symbol" aria-hidden="true" />
          {copy[locale].missing}
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ project, locale }) {
  const t = copy[locale];
  const data = project[locale];
  const sizes = project.slug === 'fvtracker'
    ? '(max-width: 34rem) calc(100vw - 2rem), (max-width: 49rem) calc(100vw - 3rem), min(42.5rem, 61vw)'
    : '(max-width: 34rem) calc(100vw - 2rem), min(34.4rem, 50vw)';
  return (
    <article className={`project-card card-${project.slug}`}>
      <ProjectVisual project={project} locale={locale} screenshot={project.screenshots[0]} sizes={sizes} />
      <div className="project-copy">
        <p className="kicker">{data.category}</p>
        <h3>{project.title}</h3>
        <p>{data.intro}</p>
        <div className="actions">
          {project.demo && <a className="button button-small button-primary" href={project.demo}
            aria-label={`${t.demo} · ${project.title}`}>{t.demo}</a>}
          <a className="button button-small" href={pathFor(locale, project.slug)}
            aria-label={`${t.caseStudy} · ${project.title}`}>{t.caseStudy}</a>
        </div>
      </div>
    </article>
  );
}

export function Tags({ items }) {
  return <ul className="tags" role="list">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}
