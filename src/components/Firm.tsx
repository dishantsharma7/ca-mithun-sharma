import type { CSSProperties } from 'react'
import { about, areasOfPractice, firm } from '../data/site'
import { directionsUrl } from '../lib/links'
import { Icon } from './Icon'

const record = [
  { label: 'Firm', value: `${firm.name}, Chartered Accountants` },
  { label: 'Firm Registration No.', value: `${firm.frn} (ICAI)` },
  { label: 'Proprietor', value: `${firm.proprietor}, M.No. ${firm.membershipNo}` },
  { label: 'Constitution', value: firm.constitution },
]

export function Firm() {
  return (
    <section id="firm" className="band section" aria-labelledby="firm-title">
      <div className="shell band__grid">
        <div className="band__col" data-reveal>
          <h2 className="band__title" id="firm-title">
            The firm
          </h2>
          <p className="band__prose">{about}</p>
        </div>

        <div className="band__col" data-reveal style={{ '--d': '90ms' } as CSSProperties}>
          <dl className="record">
            {record.map((row) => (
              <div className="record__row" key={row.label}>
                <dt>{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}

            <div className="record__row">
              <dt>Office</dt>
              <dd>
                {firm.address.line1}
                <br />
                {firm.address.line2}
                <a
                  className="record__link"
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Directions
                  <Icon name="arrow-up-right" size={14} />
                </a>
              </dd>
            </div>

            <div className="record__row">
              <dt>Areas of practice</dt>
              <dd>{areasOfPractice.join(', ')}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
