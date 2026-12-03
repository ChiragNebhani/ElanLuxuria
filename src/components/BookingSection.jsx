import { useId, useMemo, useState } from 'react'
import { plan, contact, enquiryEndpoint } from '../content/site'
import DisplayHeading, { Arrow } from './DisplayHeading'
import { ContactRows } from './FinalContact'

const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const initial = { name: '', phone: '', checkIn: '', checkOut: '', rooms: '1', guests: '2', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  const digits = v.phone.replace(/[^\d]/g, '')
  if (digits.length < 7 || digits.length > 15 || /[^\d\s()+-]/.test(v.phone)) e.phone = 'Please enter a valid phone number.'
  if (!v.checkIn) e.checkIn = 'Choose a check-in date.'
  else if (v.checkIn < todayISO()) e.checkIn = 'Check-in can’t be in the past.'
  if (!v.checkOut) e.checkOut = 'Choose a check-out date.'
  else if (v.checkIn && v.checkOut <= v.checkIn) e.checkOut = 'Check-out must be after check-in.'
  const r = Number(v.rooms)
  if (!Number.isInteger(r) || r < 1 || r > 20) e.rooms = 'Enter between 1 and 20 rooms.'
  const g = Number(v.guests)
  if (!Number.isInteger(g) || g < 1 || g > 60) e.guests = 'Enter the number of guests.'
  else if (Number.isInteger(r) && g < r) e.guests = 'At least one guest per room.'
  return e
}

/**
 * 08 — Plan your stay. A calm enquiry form with client-side validation.
 * Submits as JSON to `enquiryEndpoint` (src/content/site.js) when one is set.
 * With no endpoint, it never pretends to have sent anything.
 */
export default function BookingSection() {
  const uid = useId()
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | offline
  const minDate = useMemo(todayISO, [])

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched[k] || Object.keys(errors).length) setErrors(validate(next))
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched(Object.fromEntries(Object.keys(initial).map((k) => [k, true])))
    if (Object.keys(found).length) {
      const first = e.currentTarget.querySelector(`[name="${Object.keys(found)[0]}"]`)
      first?.focus()
      return
    }
    if (!enquiryEndpoint) {
      setStatus('offline')
      return
    }
    try {
      setStatus('sending')
      const res = await fetch(enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, rooms: Number(values.rooms), guests: Number(values.guests), source: 'website' }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setValues(initial)
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  const field = (k, label, props = {}, full = false) => {
    const id = `${uid}-${k}`
    const err = touched[k] && errors[k]
    const Tag = props.as || 'input'
    const { as: _as, ...rest } = props
    return (
      <div className={`field ${full ? 'field--full' : ''} ${err ? 'has-error' : ''} ${values[k] ? 'has-value' : ''}`}>
        <label htmlFor={id}>{label}</label>
        <Tag
          id={id}
          name={k}
          value={values[k]}
          onChange={set(k)}
          onBlur={blur(k)}
          aria-invalid={err ? 'true' : undefined}
          aria-describedby={err ? `${id}-err` : undefined}
          {...rest}
        />
        <span className="field__line" aria-hidden="true" />
        <p className="field__error" id={`${id}-err`} role={err ? 'alert' : undefined}>
          {err || ''}
        </p>
      </div>
    )
  }

  return (
    <section id="plan" className="plan" data-nav-theme="light" aria-labelledby="plan-title">
      <div className="plan__intro">
        <p className="label label--rule" data-reveal>{plan.label}</p>
        <DisplayHeading lines={plan.heading} id="plan-title" />
        <p className="prose" data-reveal>{plan.lede}</p>
        <dl className="plan__contact" data-reveal>
          <ContactRows />
        </dl>
      </div>

      <form className="plan__form" noValidate onSubmit={onSubmit} aria-describedby={`${uid}-status`} data-reveal>
        {field('name', 'Full name', { type: 'text', autoComplete: 'name', required: true }, true)}
        {field('phone', 'Phone number', { type: 'tel', autoComplete: 'tel', inputMode: 'tel', required: true }, true)}
        {field('checkIn', 'Check-in', { type: 'date', min: minDate, required: true })}
        {field('checkOut', 'Check-out', { type: 'date', min: values.checkIn || minDate, required: true })}
        {field('rooms', 'Rooms', { type: 'number', min: 1, max: 20, step: 1, inputMode: 'numeric', required: true })}
        {field('guests', 'Guests', { type: 'number', min: 1, max: 60, step: 1, inputMode: 'numeric', required: true })}
        {field('message', 'Message or special request (optional)', { as: 'textarea', rows: 3 }, true)}

        <div className="plan__actions">
          <button type="submit" className="btn" disabled={status === 'sending'}>
            <span>{status === 'sending' ? 'Sending' : 'Send enquiry'}</span>
            <Arrow />
          </button>
          <p className="plan__note">An enquiry, not a confirmed booking. Our team will reply with availability.</p>
        </div>

        <div className="plan__status" id={`${uid}-status`} role="status" aria-live="polite">
          {status === 'sent' && <p>Thank you. Your enquiry has reached our reservations team, and we will be in touch shortly.</p>}
          {status === 'error' && (
            <p>
              Something went wrong sending your enquiry.
              {contact.phone && <> Please call us on <a href={contact.phone.href}>{contact.phone.display}</a>.</>}
            </p>
          )}
          {status === 'offline' && (
            <p>
              Online enquiries are not connected yet, so this form has not been sent.
              {contact.phone && <> Please call us on <a href={contact.phone.href}>{contact.phone.display}</a> to plan your stay.</>}
            </p>
          )}
        </div>
      </form>
    </section>
  )
}
