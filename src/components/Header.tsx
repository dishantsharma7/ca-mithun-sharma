import { useEffect, useRef, useState } from 'react'
import { firm, navItems } from '../data/site'
import { useScrollSpy } from '../hooks/useScrollSpy'
import { useTheme } from '../hooks/useTheme'
import { whatsappUrl } from '../lib/links'
import { Icon } from './Icon'
import { Mark } from './Mark'

const SECTION_IDS = navItems.map((item) => item.id)

export function Header() {
  const active = useScrollSpy(SECTION_IDS)
  const { theme, toggle } = useTheme()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const barRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
      setScrolled(doc.scrollTop > 12)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const previous = document.activeElement as HTMLElement | null
    document.body.classList.add('is-locked')
    const sheet = sheetRef.current
    const focusables = () =>
      Array.from(
        sheet?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )

    focusables()[0]?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setOpen(false)
        return
      }
      if (event.key !== 'Tab') return
      const items = focusables()
      if (!items.length) return
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.classList.remove('is-locked')
      if (previous) previous.focus()
      else toggleRef.current?.focus()
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={scrolled ? 'site-head is-scrolled' : 'site-head'}>
      <div className="shell site-head__inner">
        <a className="brand" href="#top">
          <Mark size={38} />
          <span className="brand__text">
            <span className="brand__name">
              Mithun Sharma <em>&amp;</em> Associates
            </span>
            <span className="brand__name brand__name--short">Mithun Sharma</span>
            <span className="brand__role">Chartered Accountants · Jammu</span>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.id}
              className="nav__link"
              href={`#${item.id}`}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="head-actions">
          <button
            className="icon-btn theme-toggle"
            type="button"
            onClick={toggle}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} appearance`}
            aria-pressed={theme === 'dark'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>

          <a
            className="btn btn--primary btn--sm head-cta"
            href={whatsappUrl()}
            aria-label={`WhatsApp ${firm.phone.display}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={16} />
            <span className="head-cta__label">WhatsApp</span>
          </a>

          <button
            ref={toggleRef}
            className="icon-btn nav-toggle"
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      <div className="progress" aria-hidden="true">
        <div className="progress__bar" ref={barRef} />
      </div>

      {open ? (
        <div
          className="sheet"
          id="mobile-menu"
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <nav className="sheet__nav" aria-label="Mobile">
            {navItems.map((item) => (
              <a key={item.id} className="sheet__link" href={`#${item.id}`} onClick={close}>
                <span>{item.label}</span>
                <Icon name="arrow-right" size={20} />
              </a>
            ))}
          </nav>
          <div className="sheet__contact">
            <a className="sheet__row" href={`tel:${firm.phone.e164}`}>
              <Icon name="phone" size={18} />
              <span>{firm.phone.display}</span>
            </a>
            <a className="sheet__row" href={`mailto:${firm.email}`}>
              <Icon name="mail" size={18} />
              <span>{firm.email}</span>
            </a>
            <p className="sheet__hours">
              <Icon name="clock" size={18} />
              <span>
                {firm.hours.days}
                <br />
                {firm.hours.display}
              </span>
            </p>
          </div>
          <a
            className="btn btn--primary btn--block"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" size={18} />
            Message the office
          </a>
        </div>
      ) : null}
    </header>
  )
}
