import { siteConfig } from '../siteConfig'
import Icon from './Icons'
import ResponsivePicture from './ResponsivePicture'

export default function Appointments() {
  const { appointments, appointmentsNote, booking } = siteConfig
  return (
    <section className="section" id="appointments" aria-labelledby="appt-title">
      <div className="container">
        <div className="appt-head">
          <div>
            <p className="eyebrow">Appointments</p>
            <h2 id="appt-title">Book the visit that fits</h2>
            <p className="section-intro">
              Booking opens on the Foss Professional Tax Services scheduling page, where you can see available dates and times.
            </p>
          </div>
          {/* Supplied owl-branded photo, used compressed copies; sized with CSS only. */}
          <ResponsivePicture
            name="owl-handshake"
            className="appt-photo"
            alt="Client and tax professional shaking hands"
            sizes="(min-width: 900px) 540px, calc(100vw - 2.5rem)"
          />
        </div>
        <div className="card-grid cols-4">
          {appointments.map((a) => (
            <article className="card appt" key={a.id}>
              <p className="appt-duration">{a.duration}</p>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
              <a className="btn btn-outline btn-block" href={a.href} target="_blank" rel="noopener noreferrer">
                Book this
                <Icon name="external" size={16} />
                <span className="sr-only"> {a.title} (opens in a new tab)</span>
              </a>
            </article>
          ))}
        </div>
        <p className="fineprint">{appointmentsNote}</p>
        <p>
          <a className="text-link" href={booking.url} target="_blank" rel="noopener noreferrer">
            See all booking options
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  )
}
