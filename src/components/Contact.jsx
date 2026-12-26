import { useEffect, useRef, useState } from 'react'
import { company } from '../data/site'
import { services } from '../data/services'

const empty = { name: '', email: '', service: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Enter your name.'
  if (!form.email.trim()) errors.email = 'Enter your email so we can reply.'
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter an email address like name@example.com.'
  if (form.message.trim().length < 10) errors.message = 'Tell us a little about the project, at least a sentence.'
  return errors
}

function Field({ id, label, error, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="block font-medium">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-mist/65">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-turmeric">
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass =
  'w-full rounded-lg border border-mist/25 bg-tide-2 px-4 py-3 text-mist placeholder:text-mist/60 focus:border-turmeric focus:outline-none aria-[invalid=true]:border-turmeric'

export default function Contact({ inquiry }) {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const sectionRef = useRef(null)
  const messageRef = useRef(null)
  const [lastInquiry, setLastInquiry] = useState(null)

  // Prefill from "Ask about…" buttons elsewhere on the page.
  if (inquiry && inquiry !== lastInquiry) {
    setLastInquiry(inquiry)
    setSent(false)
    setForm((f) => ({
      ...f,
      service: inquiry.service ?? f.service,
      message: f.message.trim() ? f.message : (inquiry.message ?? ''),
    }))
  }

  useEffect(() => {
    if (!inquiry) return
    // Wait a frame so a closing dialog has handed focus back first.
    const id = requestAnimationFrame(() => {
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      messageRef.current?.focus({ preventScroll: true })
    })
    return () => cancelAnimationFrame(id)
  }, [inquiry])

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }))
    if (errors[key]) setErrors((err) => ({ ...err, [key]: undefined }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    const serviceTitle = services.find((s) => s.id === form.service)?.title ?? 'Not sure yet'
    const subject = `Project inquiry: ${serviceTitle}`
    const body = `${form.message.trim()}\n\nService: ${serviceTitle}\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}`
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const describedBy = (key, hint) =>
    [hint && `contact-${key}-hint`, errors[key] && `contact-${key}-error`].filter(Boolean).join(' ') || undefined

  return (
    <section id="contact" ref={sectionRef} aria-labelledby="contact-title" className="bg-tide py-20 text-mist md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:grid-cols-[1fr_1.2fr] md:px-10">
        <div>
          <h2 id="contact-title" className="display text-5xl font-semibold md:text-7xl">
            Tell us what you are building
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-mist/75">
            A few lines is enough. {company.responseTime}
          </p>
          <dl className="mt-10 space-y-5">
            <div>
              <dt className="text-sm text-mist/60">Email</dt>
              <dd>
                <a href={`mailto:${company.email}`} className="text-lg font-medium underline decoration-mist/30 underline-offset-4 hover:decoration-mist">
                  {company.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-mist/60">Phone and WhatsApp</dt>
              <dd className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <a href={`tel:${company.phone.replace(/\s+/g, '')}`} className="text-lg font-medium underline decoration-mist/30 underline-offset-4 hover:decoration-mist">
                  {company.phone}
                </a>
                <a href={company.whatsapp} target="_blank" rel="noreferrer" className="font-medium text-turmeric underline decoration-turmeric/40 underline-offset-4 hover:decoration-turmeric">
                  Message on WhatsApp
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-mist/60">Studio</dt>
              <dd className="text-lg font-medium">
                {company.location} ({company.timezone})
              </dd>
            </div>
          </dl>
        </div>

        <form noValidate onSubmit={onSubmit} className="space-y-6 rounded-2xl bg-tide-2/60 p-6 md:p-9">
          <div className="grid gap-6 sm:grid-cols-2">
            <Field id="contact-name" label="Your name" error={errors.name}>
              <input
                id="contact-name"
                autoComplete="name"
                value={form.name}
                onChange={update('name')}
                aria-invalid={!!errors.name}
                aria-describedby={describedBy('name')}
                className={inputClass}
              />
            </Field>
            <Field id="contact-email" label="Email" error={errors.email}>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={update('email')}
                aria-invalid={!!errors.email}
                aria-describedby={describedBy('email')}
                className={inputClass}
              />
            </Field>
          </div>

          <Field id="contact-service" label="What do you need?">
            <select id="contact-service" value={form.service} onChange={update('service')} className={inputClass}>
              <option value="">Not sure yet</option>
              {services.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          </Field>

          <Field
            id="contact-message"
            label="About the project"
            hint="Who it is for, what it should do, and any deadline."
            error={errors.message}
          >
            <textarea
              id="contact-message"
              ref={messageRef}
              rows={5}
              value={form.message}
              onChange={update('message')}
              aria-invalid={!!errors.message}
              aria-describedby={describedBy('message', true)}
              className={`${inputClass} resize-y`}
            />
          </Field>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              className="rounded-full bg-turmeric px-7 py-3.5 font-medium text-ink transition-colors hover:bg-mist"
            >
              Write the email
            </button>
            <p className="text-sm text-mist/65">Opens your email app with the message ready to send.</p>
          </div>

          <p role="status" className="text-sm text-seafoam">
            {sent && `Your email app should now be open with the message ready. If nothing opened, write to ${company.email}.`}
          </p>
        </form>
      </div>
    </section>
  )
}
