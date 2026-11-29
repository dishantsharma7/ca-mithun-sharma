import type { CSSProperties } from 'react'
import { useId, useState } from 'react'
import { faqs } from '../data/site'
import { Icon } from './Icon'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId().replace(/[:]/g, '')

  return (
    <section id="faq" className="section section--tint" aria-labelledby="faq-title">
      <div className="shell faq">
        <div className="faq__head" data-reveal>
          <h2 className="section__title" id="faq-title">
            Frequently asked questions
          </h2>
          <p className="faq__note">
            Anything not answered here is best asked directly — the office replies on WhatsApp
            during working hours.
          </p>
        </div>

        <div className="faq__list" data-reveal style={{ '--d': '80ms' } as CSSProperties}>
          {faqs.map((item, index) => {
            const isOpen = open === index
            const triggerId = `${base}-q-${index}`
            const panelId = `${base}-a-${index}`

            return (
              <div className={isOpen ? 'qa is-open' : 'qa'} key={item.q}>
                <h3 className="qa__heading">
                  <button
                    type="button"
                    className="qa__trigger"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : index)}
                  >
                    <span>{item.q}</span>
                    <Icon name="chevron-down" size={18} className="qa__chevron" />
                  </button>
                </h3>
                <div
                  className="qa__panel"
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  inert={!isOpen}
                >
                  <div className="qa__inner">
                    <p>{item.a}</p>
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
