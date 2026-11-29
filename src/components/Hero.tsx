import { firm, intro } from '../data/site'
import { directionsUrl, whatsappUrl } from '../lib/links'
import { Icon } from './Icon'
import { Seal } from './Seal'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell hero__grid">
        <div className="hero__main">
          <h1 className="hero__title">
            <span className="hero__line">
              <span>Mithun Sharma{' '}</span>
            </span>
            <span className="hero__line">
              <span>
                <em>&amp;</em> Associates
              </span>
            </span>
          </h1>

          <p className="hero__role">
            <span className="hero__rule" aria-hidden="true" />
            Chartered Accountants
          </p>

          <p className="hero__lede">{intro}</p>

          <div className="hero__actions">
            <a
              className="btn btn--primary"
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={18} />
              WhatsApp {firm.phone.display}
            </a>
            <a
              className="btn btn--ghost"
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="pin" size={18} />
              Get directions
            </a>
          </div>

          <p className="hero__where">
            <Icon name="clock" size={15} />
            {firm.hours.days}, {firm.hours.display} · {firm.address.area}, {firm.city}
          </p>
        </div>

        <div className="hero__side">
          <Seal />
        </div>
      </div>

      <div className="shell">
        <dl className="facts" data-reveal>
          <div className="facts__item">
            <dt>Practice</dt>
            <dd>Income tax, GST, audit &amp; bank finance</dd>
          </div>
          <div className="facts__item">
            <dt>Clients</dt>
            <dd>Businesses, contractors &amp; professionals</dd>
          </div>
          <div className="facts__item">
            <dt>Office</dt>
            <dd>
              {firm.address.area}, {firm.city} — {firm.address.pin}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
