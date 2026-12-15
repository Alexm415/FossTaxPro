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
          <picture>
            <source
              type="image/webp"
              srcSet={`${import.meta.env.BASE_URL}img/logo-192.webp 192w, ${import.meta.env.BASE_URL}img/logo-512.webp 512w`}
              sizes="68px"
            />
            <img
              src={`${import.meta.env.BASE_URL}img/logo-192.jpg`}
              srcSet={`${import.meta.env.BASE_URL}img/logo-192.jpg 192w, ${import.meta.env.BASE_URL}img/logo-512.jpg 512w`}
              sizes="68px"
              alt=""
              width="192"
              height="192"
              className="wordmark-logo"
              fetchPriority="high"
            />
          </picture>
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
