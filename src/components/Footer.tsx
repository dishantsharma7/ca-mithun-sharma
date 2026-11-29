import { disclaimer, firm, navItems } from '../data/site'
import { directionsUrl, mailUrl, telUrl, whatsappUrl } from '../lib/links'
import { Icon } from './Icon'
import { Mark } from './Mark'

export function Footer() {
  return (
    <footer className="site-foot">
      <div className="shell">
        <div className="site-foot__top">
          <a className="foot-brand" href="#top">
            <Mark size={40} />
            <span>
              <span className="foot-brand__name">
                Mithun Sharma <em>&amp;</em> Associates
              </span>
              <span className="foot-brand__role">Chartered Accountants · Jammu</span>
            </span>
          </a>

          <nav className="foot-nav" aria-label="Footer">
            {navItems.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="site-foot__cols">
          <div className="foot-col">
            <h4>Office</h4>
            <p>
              {firm.address.line1}
              <br />
              {firm.address.line2}
            </p>
            <a
              className="foot-link"
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Directions
              <Icon name="arrow-up-right" size={13} />
            </a>
          </div>

          <div className="foot-col">
            <h4>Phone / WhatsApp</h4>
            <p>
              <a href={telUrl}>{firm.phone.display}</a>
            </p>
            <p className="foot-col__muted">{firm.phone.e164}</p>
            <a
              className="foot-link"
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message on WhatsApp
              <Icon name="whatsapp" size={13} />
            </a>
          </div>

          <div className="foot-col">
            <h4>Email</h4>
            <p>
              <a href={mailUrl()}>{firm.email}</a>
            </p>
          </div>

          <div className="foot-col">
            <h4>Office hours</h4>
            <p>
              {firm.hours.days}
              <br />
              {firm.hours.display}
            </p>
          </div>
        </div>

        <p className="foot-disclaimer">
          <strong>Disclaimer:</strong> {disclaimer}
        </p>

        <div className="site-foot__base">
          <p>© Mithun Sharma &amp; Associates, Chartered Accountants, Jammu</p>
          <a className="foot-top" href="#top">
            Back to top
            <Icon name="arrow-up" size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
