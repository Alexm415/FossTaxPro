import { siteConfig } from '../siteConfig'
import Icon from './Icons'

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <p className="eyebrow">Services</p>
        <h2 id="services-title">Solutions for individuals and businesses</h2>
        <div className="card-grid cols-3">
          {siteConfig.services.map((s) => (
            <article className="card" key={s.id}>
              <span className="card-icon">
                <Icon name={s.icon} size={26} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              {s.note && <p className="card-note">{s.note}</p>}
              {s.tags && (
                <ul className="tag-list" aria-label="Business types">
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
