import { useId, useState } from 'react'
import { estimator } from '../data/site'

export function formatPKR(amount: number) {
  if (amount >= 1e7) return `${(amount / 1e7).toFixed(2)} crore`
  return `${(amount / 1e5).toFixed(1)} lakh`
}

const MIN_AREA = 800
const MAX_AREA = 20000

export function CostEstimator({ onAttach }: { onAttach: (summary: string) => void }) {
  const [plotId, setPlotId] = useState(estimator.plots[1].id)
  const [area, setArea] = useState(estimator.plots[1].coveredArea)
  const [packageId, setPackageId] = useState(estimator.packages[1].id)
  const [attached, setAttached] = useState(false)
  const areaId = useId()

  const pack = estimator.packages.find((item) => item.id === packageId)!
  const plot = estimator.plots.find((item) => item.id === plotId)
  const low = area * pack.rate[0]
  const high = area * pack.rate[1]
  const summary = `${pack.label}, ${area.toLocaleString('en-US')} sq ft${plot ? ` (${plot.label})` : ''}: PKR ${formatPKR(low)} – ${formatPKR(high)}`

  function change(update: () => void) {
    update()
    setAttached(false)
  }

  return (
    <div className="grid gap-px overflow-hidden bg-stone/10 lg:grid-cols-12">
      <div className="space-y-10 bg-ink p-6 sm:p-10 lg:col-span-7">
        <fieldset>
          <legend className="eyebrow text-brass">1 · Plot size</legend>
          <div className="mt-4 flex flex-wrap gap-2">
            {estimator.plots.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={plotId === item.id}
                onClick={() =>
                  change(() => {
                    setPlotId(item.id)
                    setArea(item.coveredArea)
                  })
                }
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  plotId === item.id
                    ? 'border-brick bg-brick text-stone'
                    : 'border-stone/25 text-stone/80 hover:border-stone/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={areaId} className="eyebrow text-brass">
              2 · Covered area
            </label>
            <output htmlFor={areaId} className="display text-3xl text-stone tabular-nums">
              {area.toLocaleString('en-US')}
              <span className="ml-2 font-sans text-sm text-stone/55">sq ft</span>
            </output>
          </div>
          <input
            id={areaId}
            type="range"
            min={MIN_AREA}
            max={MAX_AREA}
            step={50}
            value={area}
            onChange={(event) =>
              change(() => {
                setArea(Number(event.target.value))
                setPlotId('')
              })
            }
            className="mt-5 w-full cursor-pointer accent-brick"
          />
          <div className="mt-2 flex justify-between text-xs text-stone/40 tabular-nums">
            <span>{MIN_AREA.toLocaleString('en-US')}</span>
            <span>{MAX_AREA.toLocaleString('en-US')} sq ft</span>
          </div>
        </div>

        <fieldset>
          <legend className="eyebrow text-brass">3 · Package</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {estimator.packages.map((item) => {
              const active = item.id === packageId
              return (
                <label
                  key={item.id}
                  className={`relative cursor-pointer border p-4 transition ${
                    active ? 'border-brick bg-brick/10' : 'border-stone/15 hover:border-stone/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="estimate-package"
                    value={item.id}
                    checked={active}
                    onChange={() => change(() => setPackageId(item.id))}
                    className="sr-only"
                  />
                  <span className="block font-semibold text-stone">{item.label}</span>
                  <span className="mt-1 block text-xs tabular-nums text-brass">
                    PKR {item.rate[0].toLocaleString('en-US')}–{item.rate[1].toLocaleString('en-US')} / sq ft
                  </span>
                  <span className="mt-3 block text-xs leading-relaxed text-stone/55">{item.note}</span>
                  {active && <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-brick" />}
                </label>
              )
            })}
          </div>
        </fieldset>
      </div>

      <div className="relative flex flex-col justify-between bg-ink-soft p-6 sm:p-10 lg:col-span-5">
        <div className="jaali pointer-events-none absolute inset-0 opacity-[0.12]" aria-hidden="true" />
        <div className="relative" aria-live="polite">
          <p className="eyebrow text-stone/55">Indicative cost</p>
          <p className="display mt-5 text-[clamp(2.6rem,5vw,4.2rem)] text-stone tabular-nums">
            PKR {formatPKR(low)}
          </p>
          <p className="display text-[clamp(1.6rem,3vw,2.4rem)] text-stone/55 tabular-nums">
            to {formatPKR(high)}
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-stone/15 pt-6 text-sm">
            <div>
              <dt className="text-stone/45">Package</dt>
              <dd className="mt-1 text-stone">{pack.label}</dd>
            </div>
            <div>
              <dt className="text-stone/45">Covered area</dt>
              <dd className="mt-1 text-stone tabular-nums">{area.toLocaleString('en-US')} sq ft</dd>
            </div>
          </dl>
        </div>
        <div className="relative mt-10">
          <button
            type="button"
            className="btn-brick w-full"
            onClick={() => {
              onAttach(summary)
              setAttached(true)
              document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            {attached ? 'Attached to your quote ✓' : 'Attach to my quote request'}
          </button>
          <p className="mt-4 text-xs leading-relaxed text-stone/45">
            A guide based on current Lahore rates, excluding land, approvals
            fees and boundary walls. Your fixed price comes from an itemised
            BOQ after a site visit.
          </p>
        </div>
      </div>
    </div>
  )
}
