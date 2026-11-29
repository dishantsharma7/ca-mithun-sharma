import type { CSSProperties } from 'react'
import { useId, useState } from 'react'
import { services, type Service } from '../data/site'
import { Icon } from './Icon'

type PracticeAreasProps = {
  onEnquire: (service: Service) => void
}

export function PracticeAreas({ onEnquire }: PracticeAreasProps) {
  const [openId, setOpenId] = useState<string | null>(services[0]?.id ?? null)
  const base = useId().replace(/[:]/g, '')

  return (
    <section id="practice" className="section" aria-labelledby="practice-title">
      <div className="shell">
        <header className="section__head" data-reveal>
          <h2 className="section__title" id="practice-title">
            Practice areas
          </h2>
          <p className="section__note">
            Eight areas of work. Open one to read what it covers.
          </p>
        </header>

        <div className="entries">
          {services.map((service, index) => {
            const isOpen = openId === service.id
            const triggerId = `${base}-trigger-${service.id}`
            const panelId = `${base}-panel-${service.id}`

            return (
              <div
                key={service.id}
                className={isOpen ? 'entry is-open' : 'entry'}
                data-reveal
                style={{ '--d': `${Math.min(index, 5) * 45}ms` } as CSSProperties}
              >
                <h3 className="entry__heading">
                  <button
                    type="button"
                    className="entry__trigger"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : service.id)}
                  >
                    <span className="entry__title">{service.title}</span>
                    <span className="entry__codes">{service.codes.join(' · ')}</span>
                    <span className="entry__sign" aria-hidden="true">
                      <span />
                      <span />
                    </span>
                  </button>
                </h3>

                <div
                  className="entry__panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="entry__inner">
                    <p className="entry__desc">{service.description}</p>
                    <div className="entry__foot">
                      <ul className="chips entry__chips">
                        {service.codes.map((code) => (
                          <li className="chip" key={code}>
                            {code}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        className="text-link"
                        onClick={() => onEnquire(service)}
                      >
                        Prepare an enquiry
                        <Icon name="arrow-right" size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
