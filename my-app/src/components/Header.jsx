import { useState } from 'react'
import { siteConfig } from '../siteConfig'
import Icon from './Icons'

const links = [
  ['services', 'Services'],
  ['about', 'About'],
  ['appointments', 'Appointments'],
  ['reviews', 'Reviews'],
  ['contact', 'Contact'],
]

export default function Header() {
  const { business, contact } = siteConfig
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#top" onClick={close} aria-label={`${business.name}, home`}>
          <img
            src={`${import.meta.env.BASE_URL}logo.jpg`}
            alt=""
            width="1408"
            height="1408"
            className="wordmark-logo"
          />
          <span className="wordmark-text">
            <span className="wordmark-name">{business.name}</span>
            <span className="wordmark-sub">{business.tagline}</span>
          </span>
        </a>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? 'close' : 'menu'} />
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>

        <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Primary">
          <ul>
            {links.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} onClick={close}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-gold nav-cta" href={`tel:${contact.phone.tel}`} onClick={close}>
            <Icon name="phone" size={18} />
            {contact.phone.display}
          </a>
        </nav>
      </div>
    </header>
  )
}
