import { useState, type CSSProperties } from 'react'
import { Link } from '@tanstack/react-router'
import projects from '../data/projects'
import { process, services, site, type ServiceId } from '../data/site'
import { cdn, srcSet } from '../lib/image'
import { useReveal } from '../lib/useReveal'
import { SiteFooter, SiteHeader, WhatsAppButton } from './Chrome'
import { CostEstimator } from './CostEstimator'
import { QuoteForm } from './QuoteForm'

const delay = (value: string) => ({ '--delay': value }) as CSSProperties

function SectionLabel({ index, children, tone = 'dark' }: { index: string; children: string; tone?: 'dark' | 'light' }) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${tone === 'light' ? 'text-brass' : 'text-brick'}`}>
      <span className="tabular-nums">{index}</span>
      <span className={`h-px w-10 ${tone === 'light' ? 'bg-brass/60' : 'bg-brick/60'}`} />
      {children}
    </p>
  )
}

export function HomePage() {
  const [serviceId, setServiceId] = useState<ServiceId>('new-home')
  const [estimate, setEstimate] = useState('')
  useReveal()
  const featured = projects[0]

  function quoteFor(id: ServiceId) {
    setServiceId(id)
  }

  return (
    <>
      <SiteHeader overlay />
      <main id="top">
        {/* HERO */}
        <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-stone">
          <img
            src={cdn('/img/hero.png', 1600)}
            srcSet={srcSet('/img/hero.png', [800, 1200, 1600, 2000])}
            sizes="100vw"
            alt="Contemporary three-storey house at dusk with a red brick lattice wall, white plaster volumes and glowing windows"
            fetchPriority="high"
            className="slow-zoom absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(29_27_24/0.92)_0%,rgb(29_27_24/0.7)_38%,rgb(29_27_24/0.1)_75%)]" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />

          <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center px-5 pb-16 pt-36 sm:px-8">
            <h1 className="eyebrow rise max-w-3xl text-brass" style={{ animationDelay: '150ms' }}>
              Construction company in Lahore for grey structure &amp; turnkey homes
            </h1>
            <p className="display rise mt-7 max-w-4xl text-[clamp(3.4rem,9vw,8.5rem)]" style={{ animationDelay: '300ms' }}>
              Built in brick, steel <em className="text-clay">&amp; good faith.</em>
            </p>
            <p className="rise mt-8 max-w-xl text-lg leading-relaxed text-stone/80" style={{ animationDelay: '480ms' }}>
              {site.description}
            </p>
            <div className="rise mt-10 flex flex-wrap gap-4" style={{ animationDelay: '620ms' }}>
              <a href="#quote" className="btn-brick">
                Request a free quote <span aria-hidden="true">→</span>
              </a>
              <a href="#estimate" className="btn-ghost-light">
                Estimate your build cost
              </a>
            </div>
          </div>

          <div className="mx-auto hidden w-full max-w-[1400px] justify-end px-8 pb-24 md:flex">
            <Link
              to="/projects/$projectId"
              params={{ projectId: featured.slug }}
              className="rise group flex max-w-xs items-center gap-5 border-l border-stone/40 pl-5 text-sm"
              style={{ animationDelay: '900ms' }}
            >
              <span>
                <span className="eyebrow block text-[0.75rem] text-stone/55">Design concept</span>
                <span className="display mt-1 block text-2xl">{featured.name}</span>
                <span className="text-stone/60">{featured.location}</span>
              </span>
              <span aria-hidden="true" className="text-xl transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <div className="relative border-t border-stone/15 bg-brick py-4">
            <p className="sr-only">Areas we build in: {site.areas.join(', ')}</p>
            <div aria-hidden="true" className="marquee flex w-max gap-10 whitespace-nowrap">
              {[...site.areas, ...site.areas].map((area, index) => (
                <span key={index} className="eyebrow flex items-center gap-10 text-stone/90">
                  {area}
                  <span className="inline-block h-1.5 w-1.5 rotate-45 bg-stone/60" />
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* THE FIRM */}
        <section aria-labelledby="firm-heading" className="mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-36">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="reveal">
                <SectionLabel index="01">The firm</SectionLabel>
              </div>
              <h2 id="firm-heading" className="display reveal mt-8 text-[clamp(2.4rem,4.6vw,4.4rem)]" style={delay('100ms')}>
                Builders first. Every Valoré site has an engineer on it, a priced
                BOQ behind it, and an owner who knows <em className="text-brick">exactly</em> where
                the money goes.
              </h2>
              <p className="reveal mt-8 max-w-lg text-lg leading-relaxed text-ink/70" style={delay('200ms')}>
                We are a Lahore construction company working across the city’s
                housing societies and commercial districts. Our own teams handle
                masonry, steel fixing, shuttering and finishing, so quality never
                depends on whoever a subcontractor sends that day.
              </p>
            </div>
            <figure className="reveal relative lg:col-span-6 lg:mt-24" style={delay('150ms')}>
              <img
                src={cdn('/img/site.png', 1100)}
                srcSet={srcSet('/img/site.png', [600, 900, 1100, 1400])}
                sizes="(min-width: 1024px) 45vw, 100vw"
                alt="A three-storey reinforced concrete grey structure under construction with timber shuttering and a stack of red bricks"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              {/* drawing annotations */}
              <div aria-hidden="true" className="pointer-events-none absolute -left-4 top-6 bottom-6 hidden w-px bg-ink/30 sm:block">
                <span className="absolute -left-1 top-0 h-px w-3 bg-ink/40" />
                <span className="absolute -left-1 bottom-0 h-px w-3 bg-ink/40" />
              </div>
              <figcaption className="absolute -bottom-6 right-4 bg-stone px-5 py-4 text-sm shadow-[0_20px_40px_-20px_rgb(29_27_24/0.4)] sm:right-8">
                <span className="eyebrow block text-[0.75rem] text-brick">Our process · Grey structure</span>
                <span className="mt-1 block">Grey structure, third-floor slab shuttering</span>
              </figcaption>
            </figure>
          </div>

          <dl className="mt-24 grid border-t border-ink/15 md:grid-cols-3">
            {site.commitments.map((item, index) => (
              <div
                key={item.label}
                className={`reveal border-b border-ink/15 py-8 md:border-b-0 md:py-10 ${index > 0 ? 'md:border-l md:pl-10' : ''} ${index === 1 ? 'md:translate-y-8' : ''}`}
                style={delay(`${index * 120}ms`)}
              >
                <dt className="display text-5xl lg:text-6xl">
                  {item.figure} <em className="text-brick">{item.label}</em>
                </dt>
                <dd className="mt-4 max-w-xs text-ink/65">{item.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* SERVICES */}
        <section id="services" aria-labelledby="services-heading" className="scroll-mt-20 bg-sand py-24 lg:py-32">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="reveal">
                <SectionLabel index="02">Services</SectionLabel>
                <h2 id="services-heading" className="display mt-6 max-w-2xl text-[clamp(2.6rem,5vw,4.8rem)]">
                  From an empty plot to a finished address.
                </h2>
              </div>
              <p className="reveal max-w-sm text-ink/65">
                Hire us for a single stage or the whole journey. Pick a service
                to start a quote with it pre-selected.
              </p>
            </div>

            <ol className="mt-16 border-t border-ink/20">
              {services.map((service, index) => (
                <li key={service.id} className="reveal group border-b border-ink/20" style={delay(`${index * 60}ms`)}>
                  <div className="grid items-start gap-4 py-8 transition-colors duration-500 md:grid-cols-12 md:gap-8 md:py-10">
                    <span className="eyebrow pt-3 text-brick tabular-nums md:col-span-1">0{index + 1}</span>
                    <h3 className="display text-4xl transition-transform duration-500 group-hover:translate-x-2 md:col-span-4 lg:text-5xl">
                      {service.title}
                    </h3>
                    <div className="md:col-span-5">
                      <p className="leading-relaxed text-ink/70">{service.summary}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {service.includes.map((tag) => (
                          <li key={tag} className="border border-ink/20 px-3 py-1 text-xs text-ink/70">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="md:col-span-2 md:text-right">
                      <a
                        href="#quote"
                        onClick={() => quoteFor(service.id)}
                        className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-ink underline decoration-brick/50 underline-offset-[6px] transition hover:text-brick hover:decoration-brick"
                        aria-label={`Get a quote for ${service.title.toLowerCase()}`}
                      >
                        Get a quote <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* WORK */}
        <section id="work" aria-labelledby="work-heading" className="scroll-mt-20 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-36">
          <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionLabel index="03">Design concepts</SectionLabel>
              <h2 id="work-heading" className="display mt-6 text-[clamp(2.6rem,5vw,4.8rem)]">
                Houses, plazas &amp; <em className="text-brick">farmhouses.</em>
              </h2>
            </div>
            <p className="max-w-sm text-ink/65">
              Valoré is a new company, building its first projects. These are
              design concepts that show how we plan and detail a build. Your
              project could be our first featured completed build.
            </p>
          </div>

          <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-12">
            {projects.map((project, index) => {
              const layout = [
                'md:col-span-7',
                'md:col-span-5 md:mt-40',
                'md:col-span-5',
                'md:col-span-7 md:mt-24',
                'md:col-span-8 md:col-start-3',
              ][index % 5]
              const aspect = index === 1 || index === 2 ? 'aspect-[4/5]' : 'aspect-[16/10]'
              return (
                <article key={project.slug} className={`reveal ${layout}`} style={delay(`${(index % 2) * 120}ms`)}>
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: project.slug }}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brick"
                  >
                    <div className="relative overflow-hidden bg-clay">
                      <img
                        src={cdn(project.image, 1000)}
                        srcSet={srcSet(project.image, [600, 1000, 1400])}
                        sizes="(min-width: 768px) 55vw, 100vw"
                        alt={project.imageAlt}
                        loading="lazy"
                        className={`${aspect} w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]`}
                      />
                      <span className="eyebrow absolute left-4 top-4 bg-stone/90 px-3 py-1.5 text-[0.75rem] text-ink">
                        {project.category}
                      </span>
                    </div>
                    <div className="mt-5 flex items-start justify-between gap-6">
                      <div>
                        <h3 className="display text-3xl transition-colors group-hover:text-brick lg:text-4xl">{project.name}</h3>
                        <p className="mt-1 text-sm text-ink/60">
                          {project.location} · {project.plot} · Concept
                        </p>
                      </div>
                      <span aria-hidden="true" className="mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/20 transition group-hover:border-brick group-hover:bg-brick group-hover:text-stone">
                        →
                      </span>
                    </div>
                  </Link>
                </article>
              )
            })}
          </div>
        </section>

        {/* ESTIMATOR */}
        <section id="estimate" aria-labelledby="estimate-heading" className="blueprint scroll-mt-20 bg-ink py-24 text-stone lg:py-32">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
            <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <SectionLabel index="04" tone="light">
                  Cost guide
                </SectionLabel>
                <h2 id="estimate-heading" className="display mt-6 text-[clamp(2.6rem,5vw,4.8rem)]">
                  What will it cost to build?
                </h2>
              </div>
              <p className="text-stone/60 lg:col-span-5">
                Get a realistic range in seconds using per-square-foot rates for
                grey structure and finished construction in Lahore. Attach it to
                your quote request and we’ll take it from there.
              </p>
            </div>
            <div className="reveal mt-14" style={delay('120ms')}>
              <CostEstimator onAttach={setEstimate} />
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" aria-labelledby="process-heading" className="scroll-mt-20 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:py-36">
          <div className="reveal max-w-3xl">
            <SectionLabel index="05">How we work</SectionLabel>
            <h2 id="process-heading" className="display mt-6 text-[clamp(2.6rem,5vw,4.8rem)]">
              Five stages. No surprises in between.
            </h2>
          </div>
          <ol className="relative mt-20 grid gap-12 lg:grid-cols-5 lg:gap-8">
            <span aria-hidden="true" className="absolute left-0 right-0 top-[1.4rem] hidden h-px bg-ink/15 lg:block" />
            {process.map((step, index) => (
              <li key={step.title} className="reveal relative" style={delay(`${index * 110}ms`)}>
                <span className="relative flex h-11 w-11 items-center justify-center border border-ink bg-stone text-sm font-semibold tabular-nums">
                  {index + 1}
                </span>
                <h3 className="display mt-8 text-3xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* QUOTE */}
        <section id="quote" aria-labelledby="quote-heading" className="scroll-mt-16 border-t border-ink/10">
          <div className="mx-auto grid max-w-[1400px] lg:grid-cols-12">
            <aside className="relative overflow-hidden bg-ink-soft px-5 py-20 text-stone sm:px-8 lg:col-span-5 lg:px-12 lg:py-28">
              <div className="jaali pointer-events-none absolute -right-20 bottom-0 h-80 w-80 opacity-25" aria-hidden="true" />
              <div className="relative">
                <SectionLabel index="06" tone="light">
                  Start a project
                </SectionLabel>
                <h2 id="quote-heading" className="display mt-6 text-[clamp(2.6rem,4.6vw,4.4rem)]">
                  Tell us about your plot.
                </h2>
                <p className="mt-6 max-w-sm text-stone/65">
                  We’ll call you within one working day to book a free site
                  visit anywhere in Lahore.
                </p>
                <ul className="mt-12 space-y-6">
                  <li>
                    <p className="eyebrow text-[0.75rem] text-stone/45">Call</p>
                    <a href={site.contact.phoneHref} className="display mt-1 block text-3xl tabular-nums hover:text-clay">
                      {site.contact.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <p className="eyebrow text-[0.75rem] text-stone/45">Email</p>
                    <a href={`mailto:${site.contact.email}`} className="mt-1 block py-2 text-lg hover:text-clay">
                      {site.contact.email}
                    </a>
                  </li>
                  <li>
                    <p className="eyebrow text-[0.75rem] text-stone/45">Office</p>
                    <p className="mt-1 text-lg">{site.contact.address}</p>
                    <p className="text-sm text-stone/55">{site.contact.hours}</p>
                  </li>
                </ul>
              </div>
            </aside>
            <div className="px-5 py-20 sm:px-8 lg:col-span-7 lg:px-16 lg:py-28">
              <QuoteForm
                serviceId={serviceId}
                onServiceChange={setServiceId}
                estimate={estimate}
                onClearEstimate={() => setEstimate('')}
              />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  )
}
