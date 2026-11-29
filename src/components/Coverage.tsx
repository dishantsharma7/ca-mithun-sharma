import type { CSSProperties } from 'react'
import { districts, firm } from '../data/site'
import { mapEmbedUrl, mapOpenUrl } from '../lib/links'
import { Icon } from './Icon'

export function Coverage() {
  return (
    <section id="coverage" className="section" aria-labelledby="coverage-title">
      <div className="shell">
        <header className="section__head" data-reveal>
          <h2 className="section__title" id="coverage-title">
            Jammu &amp; Kashmir
          </h2>
          <p className="section__note">One office at Bahu Plaza. Clients across the region.</p>
        </header>

        <div className="coverage">
          <div className="coverage__text" data-reveal>
            <p className="coverage__lede">
              Clients are served from across Jammu &amp; Kashmir, including:
            </p>
            <ul className="districts">
              {districts.map((district) => (
                <li key={district}>{district}</li>
              ))}
            </ul>
          </div>

          <figure className="map" data-reveal style={{ '--d': '80ms' } as CSSProperties}>
            <div className="map__frame">
              <iframe
                title="Office location — North Block, Bahu Plaza, Jammu"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <figcaption className="map__caption">
              <span className="mono">
                {firm.geo.lat}° N · {firm.geo.lng}° E
              </span>
              <a
                className="text-link"
                href={mapOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps
                <Icon name="arrow-up-right" size={15} />
              </a>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
