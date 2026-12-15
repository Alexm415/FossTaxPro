import { siteConfig } from '../siteConfig'
import PhotoSlot from './PhotoSlot'

export default function About() {
  const { about, person, photos } = siteConfig
  return (
    <section className="section section-alt" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div className="about-photo">
          <PhotoSlot {...photos.about} />
          <p className="photo-caption">
            <strong>{person.name}</strong>
            <span>{person.title}</span>
          </p>
        </div>
        <div className="about-copy">
          <p className="eyebrow">About</p>
          <h2 id="about-title">{about.heading}</h2>
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="placeholder-stack">
            <p className="ph-box">
              <span className="ph-tag">Placeholder</span>
              {about.bioPlaceholder}
            </p>
            <p className="ph-box">
              <span className="ph-tag">Placeholder</span>
              {about.credentialsPlaceholder}
            </p>
            <p className="ph-box">
              <span className="ph-tag">Placeholder</span>
              {about.experiencePlaceholder}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
