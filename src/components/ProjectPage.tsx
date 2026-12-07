import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import projects, { type Project } from '../data/projects'
import { site, type ServiceId } from '../data/site'
import { cdn, srcSet } from '../lib/image'
import { useReveal } from '../lib/useReveal'
import { SiteFooter, SiteHeader, WhatsAppButton } from './Chrome'
import { QuoteForm } from './QuoteForm'

export function ProjectPage({ project }: { project: Project }) {
  const [serviceId, setServiceId] = useState<ServiceId>(project.serviceId)
  useReveal([project.slug])
  const index = projects.findIndex((item) => item.slug === project.slug)
  const next = projects[(index + 1) % projects.length]

  const facts = [
    ['Location', project.location],
    ['Plot', project.plot],
    ['Covered area', project.coveredArea],
    ['Est. build time', project.duration],
    ['Status', 'Design concept'],
  ]

  return (
    <>
      <SiteHeader overlay />
      <main>
        <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-ink text-stone">
          <img
            src={cdn(project.image, 1600)}
            srcSet={srcSet(project.image, [800, 1200, 1600, 2000])}
            sizes="100vw"
            alt={project.imageAlt}
            fetchPriority="high"
            className="slow-zoom absolute inset-0 -z-20 h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
          <div className="mx-auto w-full max-w-[1400px] px-5 pb-16 pt-40 sm:px-8">
            <Link to="/" hash="work" className="rise eyebrow inline-flex items-center gap-3 text-stone/70 hover:text-stone">
              <span aria-hidden="true">←</span> All concepts
            </Link>
            <p className="eyebrow rise mt-10 text-brass" style={{ animationDelay: '150ms' }}>
              {project.category}
            </p>
            <h1 className="display rise mt-5 max-w-5xl text-[clamp(3rem,8vw,7.5rem)]" style={{ animationDelay: '280ms' }}>
              {project.name}
            </h1>
            <p className="rise mt-5 max-w-2xl text-lg text-stone/75" style={{ animationDelay: '400ms' }}>
              {project.summary}
            </p>
          </div>
        </section>

        <section className="border-b border-ink/10 bg-sand">
          <dl className="mx-auto grid max-w-[1400px] grid-cols-2 px-5 sm:px-8 md:grid-cols-5">
            {facts.map(([label, value], i) => (
              <div key={label} className={`border-ink/15 py-7 ${i > 0 ? 'md:border-l md:pl-8' : ''} ${i % 2 === 1 ? 'border-l pl-6 md:pl-8' : ''}`}>
                <dt className="eyebrow text-[0.75rem] text-concrete">{label}</dt>
                <dd className="display mt-2 text-2xl">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mx-auto grid max-w-[1400px] gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-32">
          <div className="lg:col-span-7">
            <p className="eyebrow reveal text-brick">The design brief</p>
            {project.description.map((paragraph, i) => (
              <p
                key={i}
                className={`reveal mt-8 leading-relaxed ${i === 0 ? 'display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.15]' : 'max-w-2xl text-lg text-ink/70'}`}
              >
                {paragraph}
              </p>
            ))}
          </div>
          <aside className="reveal lg:col-span-4 lg:col-start-9">
            <div className="border-t-2 border-brick pt-6">
              <p className="eyebrow text-brick">Highlights</p>
              <ul className="mt-6 space-y-5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex gap-4 border-b border-ink/10 pb-5">
                    <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-brick" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-sm text-ink/60">
                Illustrative design concept by {site.name}. Not a completed
                project.
              </p>
              <a href="#quote" className="btn-ink mt-6 w-full">
                Plan a project like this
              </a>
            </div>
          </aside>
        </section>

        <section className="mx-auto max-w-[1400px] px-5 pb-24 sm:px-8">
          <Link
            to="/projects/$projectId"
            params={{ projectId: next.slug }}
            className="group grid items-center gap-8 border-y border-ink/15 py-10 md:grid-cols-12"
          >
            <span className="eyebrow text-concrete md:col-span-2">Next concept</span>
            <span className="display text-4xl transition-colors group-hover:text-brick md:col-span-6 lg:text-6xl">
              {next.name}
            </span>
            <span className="overflow-hidden md:col-span-4">
              <img
                src={cdn(next.image, 700)}
                alt=""
                loading="lazy"
                className="aspect-[16/9] w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
              />
            </span>
          </Link>
        </section>

        <section id="quote" aria-labelledby="quote-heading" className="scroll-mt-16 bg-sand">
          <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:py-32">
            <div className="lg:col-span-4">
              <p className="eyebrow text-brick">Start a project</p>
              <h2 id="quote-heading" className="display mt-6 text-[clamp(2.4rem,4vw,3.8rem)]">
                Want something like {project.name}?
              </h2>
              <p className="mt-6 text-ink/65">
                Share a few details and we’ll call to arrange a site visit. Or
                ring us directly on{' '}
                <a href={site.contact.phoneHref} className="font-semibold text-ink underline decoration-brick underline-offset-4">
                  {site.contact.phoneDisplay}
                </a>
                .
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <QuoteForm serviceId={serviceId} onServiceChange={setServiceId} projectReference={project.name} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  )
}
