import { siteConfig } from '../siteConfig'
import Icon from './Icons'

export default function Hero() {
  const { hero, booking, contact } = siteConfig
  return (
    <section
      className="hero"
      id="top"
      aria-labelledby="hero-title"
      style={{
        '--hero-800-webp': `url(${import.meta.env.BASE_URL}img/owl-desk-hero-800.webp)`,
        '--hero-800-jpg': `url(${import.meta.env.BASE_URL}img/owl-desk-hero-800.jpg)`,
        '--hero-1600-webp': `url(${import.meta.env.BASE_URL}img/owl-desk-hero-1600.webp)`,
        '--hero-1600-jpg': `url(${import.meta.env.BASE_URL}img/owl-desk-hero-1600.jpg)`,
      }}
    >
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title">{hero.headline}</h1>
          <p className="lead">{hero.subline}</p>
          <div className="btn-row">
            <a className="btn btn-gold" href={booking.url} target="_blank" rel="noopener noreferrer">
              <Icon name="calendar" size={20} />
              {booking.label}
              <span className="sr-only"> (opens the booking page in a new tab)</span>
            </a>
            <a className="btn btn-outline" href={`tel:${contact.phone.tel}`}>
              <Icon name="phone" size={20} />
              Call {contact.phone.display}
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}
