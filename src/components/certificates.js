'use client';

import { useState } from 'react';

export function CertificateGallery({ certificates, labels }) {
  const [index, setIndex] = useState(0);
  const count = certificates.length;
  const { title, year, image, preview = image } = certificates[index];

  function move(offset) {
    setIndex((current) => (current + offset + count) % count);
  }

  return (
    <section aria-labelledby="certificates-title">
      <h2 id="certificates-title" className="section-title">{labels.title}</h2>
      <div className="certificate-gallery">
        <figure>
          <a className="certificate-image text-link" href={image} target="_blank" rel="noopener"
            aria-label={`${labels.open} · ${title} · ${labels.newTab}`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- A pre-sized preview with the original available via its link. */}
            <img src={preview} alt={`${labels.imageAlt} · ${title}`} width={1600} height={1190}
              loading="lazy" decoding="async" />
            <span>{labels.open}</span>
          </a>
          <figcaption className="certificate-caption" aria-live="polite" aria-atomic="true">
            <span lang="en">{title}</span>
            <span className="mono">Udemy · <time dateTime={String(year)}>{year}</time></span>
            <span className="sr-only">{index + 1} {labels.position} {count}</span>
          </figcaption>
        </figure>
        <div className="certificate-controls">
          <button type="button" className="button button-small" onClick={() => move(-1)}>{labels.previous}</button>
          <span className="mono" aria-hidden="true">{index + 1} / {count}</span>
          <button type="button" className="button button-small" onClick={() => move(1)}>{labels.next}</button>
        </div>
      </div>
    </section>
  );
}
