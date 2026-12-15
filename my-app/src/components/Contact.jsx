import { siteConfig, mailto, mapHref } from '../siteConfig'
import Icon from './Icons'

export default function Contact() {
  const { contact, booking, hours, business } = siteConfig
  const a = contact.address
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <div className="container contact-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Start the conversation</h2>
          <p className="section-intro">Reach out to start with {business.name}.</p>
          <ul className="contact-list">
            <li>
              <Icon name="phone" size={22} />
              <div>
                <span className="label">Phone</span>
                <a href={`tel:${contact.phone.tel}`}>{contact.phone.display}</a>
              </div>
            </li>
            <li>
              <Icon name="mail" size={22} />
              <div>
                <span className="label">Email</span>
                <a href={mailto('Inquiry from the website')}>{contact.email}</a>
              </div>
            </li>
            <li>
              <Icon name="pin" size={22} />
              <div>
                <span className="label">Office</span>
                <address>
                  {a.line1}
                  <br />
                  {a.city}, {a.state} {a.zip}
                </address>
                <a className="text-link" href={mapHref()} target="_blank" rel="noopener noreferrer">
                  Get directions
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </li>
          </ul>
          <p className="ph-box">
            <span className="ph-tag">Placeholder</span>
            {hours.text}
          </p>
          <div className="btn-row">
            <a className="btn btn-gold" href={booking.url} target="_blank" rel="noopener noreferrer">
              <Icon name="calendar" size={20} />
              {booking.label}
              <span className="sr-only"> (opens the booking page in a new tab)</span>
            </a>
          </div>
        </div>
        <div className="contact-photo">
          {/* Supplied office exterior photo, used byte-for-byte; sized with CSS only. */}
          <img
            className="office-photo"
            src={`${import.meta.env.BASE_URL}office-exterior.jpg`}
            alt="Foss Professional Tax Services office building in Roseville"
            width="1792"
            height="1008"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  )
}
