import { useRef, useState, type FormEvent } from 'react'
import { enquiryForm, quoteOptions, services, site, type ServiceId } from '../data/site'

type Status = 'idle' | 'pending' | 'success' | 'error'

export function QuoteForm({
  serviceId,
  onServiceChange,
  estimate = '',
  onClearEstimate,
  projectReference = '',
}: {
  serviceId: ServiceId
  onServiceChange: (id: ServiceId) => void
  estimate?: string
  onClearEstimate?: () => void
  projectReference?: string
}) {
  const [status, setStatus] = useState<Status>('idle')
  const [firstName, setFirstName] = useState('')
  const submitting = useRef(false)
  const service = services.find((item) => item.id === serviceId)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current || status === 'success') return
    const data = new FormData(event.currentTarget)
    const body = new URLSearchParams()
    data.forEach((value, key) => body.append(key, String(value)))
    submitting.current = true
    setStatus('pending')
    try {
      const response = await fetch(enquiryForm.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
        signal: AbortSignal.timeout(15000),
      })
      if (!response.ok || /\bdata-netlify\s*=/i.test(await response.text()))
        throw new Error('Quote request was not accepted')
      setFirstName(String(data.get('name') ?? '').trim().split(/\s+/)[0] ?? '')
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex min-h-[520px] flex-col justify-center">
        <svg viewBox="0 0 64 64" className="h-16 w-16 text-brick" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="4" y="4" width="56" height="56" />
          <path d="M18 33 L28 43 L47 22" />
        </svg>
        <h3 className="display mt-8 text-5xl">
          Thank you{firstName ? `, ${firstName}` : ''}.
        </h3>
        <p className="mt-4 max-w-md text-lg text-ink/70">
          Your request for {service?.title.toLowerCase() ?? 'a project'} has
          reached our estimating team. Expect a call within one working day to
          arrange a site visit.
        </p>
        <p className="mt-2 text-sm text-concrete">
          Can’t wait? Call {site.contact.phoneDisplay} or message us on WhatsApp.
        </p>
        <button
          type="button"
          className="mt-10 self-start text-sm font-semibold underline decoration-brick underline-offset-4"
          onClick={() => setStatus('idle')}
        >
          Send another request
        </button>
      </div>
    )
  }

  const locked = status === 'pending'

  return (
    <form
      name={enquiryForm.name}
      method="POST"
      action={enquiryForm.endpoint}
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={submit}
      aria-busy={locked}
      onChange={() => {
        if (!submitting.current && status === 'error') setStatus('idle')
      }}
    >
      <input type="hidden" name="form-name" value={enquiryForm.name} />
      <input
        type="hidden"
        name="subject"
        value={`Quote request: ${service?.title ?? 'Project'}${projectReference ? ` (ref. ${projectReference})` : ''}`}
      />
      <input type="hidden" name="estimate" value={estimate} />
      <input type="hidden" name="project-reference" value={projectReference} />
      <p hidden>
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>
      <fieldset disabled={locked} className="grid gap-x-8 gap-y-7 sm:grid-cols-2 disabled:opacity-60">
        <legend className="sr-only">Tell us about your project</legend>
        <div className="sm:col-span-2">
          <label htmlFor="quote-service" className="field-label">
            What are we building?
          </label>
          <select
            id="quote-service"
            name="service"
            className="field"
            value={serviceId}
            onChange={(event) => onServiceChange(event.target.value as ServiceId)}
            required
          >
            {services.map((item) => (
              <option key={item.id} value={item.id}>
                {item.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="quote-location" className="field-label">
            Plot location
          </label>
          <select id="quote-location" name="location" className="field" defaultValue="" required>
            <option value="" disabled>
              Choose an area
            </option>
            {site.areas.map((area) => (
              <option key={area}>{area}</option>
            ))}
            <option>Elsewhere in Lahore</option>
            <option>Outside Lahore</option>
          </select>
        </div>
        <div>
          <label htmlFor="quote-plot" className="field-label">
            Plot size
          </label>
          <input
            id="quote-plot"
            name="plot-size"
            className="field"
            placeholder="e.g. 10 marla, 1 kanal"
            maxLength={60}
          />
        </div>
        <div>
          <label htmlFor="quote-budget" className="field-label">
            Budget
          </label>
          <select id="quote-budget" name="budget" className="field" defaultValue="Not sure yet">
            {quoteOptions.budgets.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="quote-timeline" className="field-label">
            When would you like to start?
          </label>
          <select id="quote-timeline" name="timeline" className="field" defaultValue={quoteOptions.timelines[1]}>
            {quoteOptions.timelines.map((timeline) => (
              <option key={timeline}>{timeline}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="quote-name" className="field-label">
            Your name
          </label>
          <input id="quote-name" name="name" className="field" autoComplete="name" required maxLength={100} />
        </div>
        <div>
          <label htmlFor="quote-phone" className="field-label">
            Phone / WhatsApp
          </label>
          <input
            id="quote-phone"
            name="phone"
            type="tel"
            className="field"
            autoComplete="tel"
            placeholder="03xx xxxxxxx"
            required
            pattern="[0-9 +]{10,20}"
            title="Digits only, e.g. 0321 1234567 or +92 321 1234567"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-email" className="field-label">
            Email <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input id="quote-email" name="email" type="email" className="field" autoComplete="email" maxLength={254} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-message" className="field-label">
            Anything else we should know?
          </label>
          <textarea
            id="quote-message"
            name="message"
            rows={3}
            maxLength={2000}
            className="field resize-y"
            placeholder="Number of storeys, basement, approvals already done, a house you admire…"
          />
        </div>
        {estimate && (
          <div className="flex items-start justify-between gap-4 border border-dashed border-brick/50 bg-brick/5 px-4 py-3 text-sm sm:col-span-2">
            <p>
              <span className="eyebrow block text-brick">Attached estimate</span>
              <span className="mt-1 block">{estimate}</span>
            </p>
            {onClearEstimate && (
              <button
                type="button"
                onClick={onClearEstimate}
                className="shrink-0 text-xs font-semibold underline underline-offset-4"
              >
                Remove
              </button>
            )}
          </div>
        )}
        <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-concrete">
            We use these details only to prepare your quote.
          </p>
          <button type="submit" className="btn-ink min-w-52">
            {locked ? 'Sending…' : 'Request my quote'}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </fieldset>
      <p role="status" className="sr-only">
        {locked ? 'Sending your quote request…' : ''}
      </p>
      {status === 'error' && (
        <p role="alert" className="mt-6 border-l-2 border-brick pl-4 text-sm text-brick-deep">
          We couldn’t confirm your request was sent. Your details are still
          here — please try again, or call us on {site.contact.phoneDisplay}.
        </p>
      )}
    </form>
  )
}
