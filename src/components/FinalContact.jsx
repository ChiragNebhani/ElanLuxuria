import { contact, finale, nav } from '../content/site'
import { Arrow } from './DisplayHeading'

/** Contact rows — only details that actually exist in site.js are rendered. */
export function ContactRows() {
  const rows = [
    ['Location', contact.address || contact.locality, contact.mapUrl],
    contact.phone && ['Phone', contact.phone.display, contact.phone.href],
    contact.whatsapp && ['WhatsApp', contact.whatsapp.display, contact.whatsapp.href],
    contact.email && ['Email', contact.email.display, contact.email.href],
  ].filter(Boolean)
  return rows.map(([k, v, href]) => (
    <div className="contact-row" key={k}>
      <dt className="label">{k}</dt>
      <dd>
        {href ? (
          <a className="u-line" href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
            {v}
          </a>
        ) : (
          v
        )}
      </dd>
    </div>
  ))
}

/** 09 — Closing frame + footer. */
export default function FinalContact() {
  const year = new Date().getFullYear()
  return (
    <footer className="finale grain" data-nav-theme="dark" aria-labelledby="finale-title">
      <div className="finale__head">
        <img className="finale__mark" src="/media/logo/elanluxuria-mark.webp" alt="" width="504" height="199" loading="lazy" data-reveal />
        <h2 className="finale__title" id="finale-title" data-split aria-label={finale.title}>
          <span className="line" aria-hidden="true"><span>{finale.title}</span></span>
        </h2>
        <p className="label finale__loc" data-reveal>{finale.location}</p>
        <a className="link-line finale__cta" href="#plan" data-reveal>
          Plan your stay <Arrow />
        </a>
      </div>

      <div className="finale__cols">
        <div className="finale__col" data-reveal>
          <h3 className="label">Find us</h3>
          {contact.address ? <address>{contact.address}</address> : <address>Élan Luxuria<br />{contact.locality}</address>}
          {contact.mapUrl && (
            <a className="u-line" href={contact.mapUrl} target="_blank" rel="noreferrer">View on map</a>
          )}
        </div>
        <div className="finale__col" data-reveal>
          <h3 className="label">Contact</h3>
          <ul>
            {contact.phone && <li><a className="u-line" href={contact.phone.href}>{contact.phone.display}</a></li>}
            {contact.whatsapp && <li><a className="u-line" href={contact.whatsapp.href} target="_blank" rel="noreferrer">WhatsApp {contact.whatsapp.display}</a></li>}
            {contact.email && <li><a className="u-line" href={contact.email.href}>{contact.email.display}</a></li>}
            <li><a className="u-line" href="#plan">Send an enquiry</a></li>
          </ul>
        </div>
        <div className="finale__col" data-reveal>
          <h3 className="label">Explore</h3>
          <ul>
            {nav.filter((n) => n.id !== 'plan').map((n) => (
              <li key={n.id}><a className="u-line" href={`#${n.id}`}>{n.label}</a></li>
            ))}
            {contact.social.map((s) => (
              <li key={s.href}><a className="u-line" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="finale__base">
        <p>© {year} Élan Luxuria · {finale.parent}</p>
        <a className="u-line" href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
