import { siteConfig } from '../siteConfig'

const year = new Date().getFullYear()

export default function Footer() {
  const { business, contact, person, disclaimer } = siteConfig
  const a = contact.address
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-name">{business.name}</p>
          <p className="footer-tag">{business.tagline}</p>
        </div>
        <div>
          <p>
            {person.name}, {person.title}
          </p>
          <p>
            {a.line1}, {a.city}, {a.state} {a.zip}
          </p>
          <p>
            <a href={`tel:${contact.phone.tel}`}>{contact.phone.display}</a> ·{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
      </div>
      <div className="container footer-legal">
        <p>{disclaimer}</p>
        <p>© {year} {business.name}</p>
      </div>
    </footer>
  )
}
