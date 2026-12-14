import { siteConfig } from '../siteConfig'

export default function Testimonials() {
  const { testimonials } = siteConfig
  return (
    <section className="section section-alt" id="reviews" aria-labelledby="reviews-title">
      <div className="container">
        <p className="eyebrow">Reviews</p>
        <h2 id="reviews-title">What clients say</h2>
        <p className="section-intro">{testimonials.intro}</p>
        <div className="card-grid cols-3">
          {testimonials.cards.map((c) => (
            <figure className="card ph-card" key={c.id}>
              <span className="ph-tag">Placeholder</span>
              <blockquote>Client review placeholder.</blockquote>
              <figcaption>Client name, city</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
