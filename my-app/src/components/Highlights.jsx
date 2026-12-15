import { siteConfig } from '../siteConfig'
import Icon from './Icons'

export default function Highlights() {
  return (
    <section className="highlights" aria-label="At a glance">
      <div className="container">
        <ul className="highlight-list">
          {siteConfig.highlights.map((h) => (
            <li key={h.title}>
              <Icon name="check" size={22} className="hl-icon" />
              <div>
                <strong>{h.title}</strong>
                <span>{h.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
