import { useRef, useState, type FormEvent } from 'react'
import { enquiryForm, quoteOptions, services, site, type ServiceId } from '../data/site'

type Status = 'idle' | 'pending' | 'success' | 'error'

const TOTAL_STEPS = 3

/**
 * Three-step quote form: what do you need → how big is the plot → name and
 * WhatsApp number. One question per screen keeps it short on a phone.
 *
 * Every field of the static Netlify registration (public/__forms.html) is
 * still submitted: answers that are no longer asked up front (location,
 * budget, timeline, email, message) go out empty and are covered on the call.
 */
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
  const [step, setStep] = useState(1)
  const [plot, setPlot] = useState('')
  const [firstName, setFirstName] = useState('')
  const [summary, setSummary] = useState('')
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
      const name = String(data.get('name') ?? '').trim()
      setFirstName(name.split(/\s+/)[0] ?? '')
      setSummary(
        `Hello ${site.name}, I'm ${name}. I need ${service?.title.toLowerCase() ?? 'a quote'}` +
          `${plot && plot !== 'Not sure yet' ? ` on a ${plot} plot` : ''}. Please send me a quote.`,
      )
      setStatus('success')
    } catch {
      setStatus('error')
    } finally {
      submitting.current = false
    }
  }

  function restart() {
    setStep(1)
    setPlot('')
    setStatus('idle')
  }

  if (status === 'success') {
    const whatsapp = `${site.contact.whatsappHref}?text=${encodeURIComponent(summary)}`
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
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn-brick mt-8 self-start">
          Message us on WhatsApp now
          <span aria-hidden="true">→</span>
        </a>
        <p className="mt-3 text-sm text-concrete">
          Or call {site.contact.phoneDisplay}. WhatsApp is the fastest way to reach us.
        </p>
        <button
          type="button"
          className="mt-10 self-start text-sm font-semibold underline decoration-brick underline-offset-4"
          onClick={restart}
        >
          Send another request
        </button>
      </div>
    )
  }

  const locked = status === 'pending'
  const choice = (selected: boolean) =>
    `w-full rounded-full border px-6 py-4 text-left text-base font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brick ${
      selected ? 'border-ink bg-ink text-stone' : 'border-ink/25 hover:border-ink'
    }`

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
      <input type="hidden" name="service" value={serviceId} />
      <input type="hidden" name="plot-size" value={plot} />
      <input type="hidden" name="location" value="" />
      <input type="hidden" name="budget" value="" />
      <input type="hidden" name="timeline" value="" />
      <input type="hidden" name="email" value="" />
      <input type="hidden" name="message" value="" />
      <p hidden>
        <label>
          Leave this empty
          <input name="bot-field" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <div className="min-h-[420px]">
        <p className="eyebrow text-brick">
          Step {step} of {TOTAL_STEPS}
        </p>
        <div
          className="mt-3 h-1 w-full bg-ink/10"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
          aria-valuenow={step}
          aria-label="Quote form progress"
        >
          <div className="h-full bg-brick transition-all duration-300" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
        </div>

        {step === 1 && (
          <fieldset className="mt-8">
            <legend className="display text-4xl sm:text-5xl">What do you need?</legend>
            <div className="mt-8 grid gap-3">
              {services.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.id === serviceId}
                  className={choice(item.id === serviceId)}
                  onClick={() => {
                    onServiceChange(item.id)
                    setStep(2)
                  }}
                >
                  {item.title}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset className="mt-8">
            <legend className="display text-4xl sm:text-5xl">How big is your plot?</legend>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {quoteOptions.plotSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={size === plot}
                  className={choice(size === plot)}
                  onClick={() => {
                    setPlot(size)
                    setStep(3)
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="mt-8 text-sm font-semibold underline decoration-brick underline-offset-4"
            >
              ← Back
            </button>
          </fieldset>
        )}

        {/* Always mounted (hidden until step 3) so typed details survive a Back
            and the name/phone fields exist for the Netlify form registration. */}
        <fieldset hidden={step !== 3} disabled={locked} className="mt-8 disabled:opacity-60">
            <legend className="display text-4xl sm:text-5xl">Where should we send your quote?</legend>
            <div className="mt-8 grid gap-7">
              <div>
                <label htmlFor="quote-name" className="field-label">
                  Your name
                </label>
                <input id="quote-name" name="name" className="field" autoComplete="name" required maxLength={100} />
              </div>
              <div>
                <label htmlFor="quote-phone" className="field-label">
                  WhatsApp number
                </label>
                <input
                  id="quote-phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  className="field"
                  autoComplete="tel"
                  placeholder="03xx xxxxxxx"
                  required
                  pattern="[0-9 +]{10,20}"
                  title="Digits only, e.g. 0321 1234567 or +92 321 1234567"
                />
              </div>
              {estimate && (
                <div className="flex items-start justify-between gap-4 border border-dashed border-brick/50 bg-brick/5 px-4 py-3 text-sm">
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
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="self-start text-sm font-semibold underline decoration-brick underline-offset-4"
                >
                  ← Back
                </button>
                <button type="submit" className="btn-ink min-w-52">
                  {locked ? 'Sending…' : 'Get my free quote'}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
              <p className="text-xs text-concrete">
                We use these details only to prepare your quote. We’ll ask about
                location, budget and timing when we call.
              </p>
            </div>
        </fieldset>
      </div>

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
