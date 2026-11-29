import type { CSSProperties, FormEvent } from 'react'
import { useEffect, useRef, useState } from 'react'
import { enquiryOptions, firm } from '../data/site'
import { useCopy } from '../hooks/useCopy'
import { useOfficeStatus } from '../hooks/useOfficeStatus'
import {
  directionsUrl,
  enquiryMessage,
  mailUrl,
  telUrl,
  whatsappUrl,
} from '../lib/links'
import { Icon } from './Icon'

type ContactProps = {
  requirement: string
  onRequirementChange: (value: string) => void
  enquiryNonce: number
}

export function Contact({ requirement, onRequirementChange, enquiryNonce }: ContactProps) {
  const [name, setName] = useState('')
  const [details, setDetails] = useState('')
  const [error, setError] = useState('')
  const [flash, setFlash] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const { copied, copy } = useCopy()
  const status = useOfficeStatus()

  useEffect(() => {
    if (!enquiryNonce) return
    setFlash(true)
    const focusTimer = window.setTimeout(() => {
      nameRef.current?.focus({ preventScroll: true })
    }, 500)
    const flashTimer = window.setTimeout(() => setFlash(false), 1600)
    return () => {
      window.clearTimeout(focusTimer)
      window.clearTimeout(flashTimer)
    }
  }, [enquiryNonce])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!name.trim()) {
      setError('Please add your name so the firm knows who is writing.')
      nameRef.current?.focus()
      return
    }
    setError('')
    const message = enquiryMessage(name.trim(), requirement, details)
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="shell contact">
        <div className="contact__details" data-reveal>
          <h2 className="section__title" id="contact-title">
            Contact
          </h2>
          <p className="contact__lede">
            Reach the office by phone, WhatsApp or email — or visit Bahu Plaza.
          </p>

          <dl className="details">
            <div className="details__row">
              <dt>Office</dt>
              <dd>
                <p>
                  {firm.address.line1}
                  <br />
                  {firm.address.line2}
                </p>
                <div className="details__actions">
                  <button
                    type="button"
                    className="mini"
                    onClick={() => copy('address', firm.address.full)}
                  >
                    <Icon name={copied === 'address' ? 'check' : 'copy'} size={14} />
                    <span aria-live="polite">
                      {copied === 'address' ? 'Copied' : 'Copy address'}
                    </span>
                  </button>
                  <a
                    className="mini"
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="compass" size={14} />
                    Directions
                  </a>
                </div>
              </dd>
            </div>

            <div className="details__row">
              <dt>Phone / WhatsApp</dt>
              <dd>
                <a className="details__big" href={telUrl}>
                  {firm.phone.display}
                </a>
                <div className="details__actions">
                  <a className="mini" href={telUrl}>
                    <Icon name="phone" size={14} />
                    Call
                  </a>
                  <a
                    className="mini"
                    href={whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="whatsapp" size={14} />
                    WhatsApp
                  </a>
                </div>
              </dd>
            </div>

            <div className="details__row">
              <dt>Email</dt>
              <dd>
                <a className="details__big details__email" href={mailUrl()}>
                  {firm.email}
                </a>
                <div className="details__actions">
                  <button
                    type="button"
                    className="mini"
                    onClick={() => copy('email', firm.email)}
                  >
                    <Icon name={copied === 'email' ? 'check' : 'copy'} size={14} />
                    <span aria-live="polite">
                      {copied === 'email' ? 'Copied' : 'Copy email'}
                    </span>
                  </button>
                </div>
              </dd>
            </div>

            <div className="details__row">
              <dt>Office hours</dt>
              <dd>
                <p>
                  {firm.hours.days}
                  <br />
                  {firm.hours.display}
                </p>
                <p className={status.open ? 'status is-open' : 'status'}>
                  <span className="status__dot" aria-hidden="true" />
                  <span className="status__label">{status.label}</span>
                  <span className="status__detail">{status.detail}</span>
                </p>
              </dd>
            </div>
          </dl>
        </div>

        <div
          className={flash ? 'enquiry is-flash' : 'enquiry'}
          id="enquiry"
          data-reveal
          style={{ '--d': '90ms' } as CSSProperties}
        >
          <h3 className="enquiry__title" id="enquiry-title">
            Send your requirement
          </h3>
          <p className="enquiry__note">
            Your message opens in WhatsApp. Tap Send there to reach us.
          </p>

          <form
            className="enquiry__form"
            aria-labelledby="enquiry-title"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="field">
              <label htmlFor="enquiry-name">Name</label>
              <input
                ref={nameRef}
                id="enquiry-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  if (error) setError('')
                }}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'enquiry-name-error' : undefined}
              />
              {error ? (
                <p className="field__error" id="enquiry-name-error" role="alert">
                  {error}
                </p>
              ) : null}
            </div>

            <div className="field">
              <label htmlFor="enquiry-requirement">Requirement</label>
              <div className="select">
                <select
                  id="enquiry-requirement"
                  name="requirement"
                  value={requirement}
                  onChange={(event) => onRequirementChange(event.target.value)}
                >
                  {enquiryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <Icon name="chevron-down" size={16} />
              </div>
            </div>

            <div className="field">
              <label htmlFor="enquiry-details">
                Details <span className="field__optional">(optional)</span>
              </label>
              <textarea
                id="enquiry-details"
                name="details"
                rows={4}
                value={details}
                onChange={(event) => setDetails(event.target.value)}
              />
            </div>

            <button className="btn btn--primary btn--block" type="submit">
              <Icon name="whatsapp" size={18} />
              Send on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
