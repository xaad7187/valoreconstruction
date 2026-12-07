import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { site } from '../data/site'

export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <rect x="2" y="2" width="36" height="36" />
      <path d="M9 9 L20 31 L31 9" />
      <path d="M2 9 H38" strokeWidth="1" opacity="0.55" />
      <rect x="25" y="3" width="6" height="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Wordmark({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const color = tone === 'light' ? 'text-stone' : 'text-ink'
  return (
    <span className={`flex items-center gap-3 ${color}`}>
      <LogoMark className="h-9 w-9 text-brick" />
      <span className="flex flex-col leading-none">
        <span className="display text-[1.7rem]">{site.shortName}</span>
        <span className="eyebrow mt-1 text-[0.75rem] tracking-[0.42em] opacity-70">
          Construction
        </span>
      </span>
    </span>
  )
}

const nav = [
  { href: '/#services', label: 'Services' },
  { href: '/#work', label: 'Concepts' },
  { href: '/#estimate', label: 'Cost guide' },
  { href: '/#process', label: 'Process' },
  { href: '/#quote', label: 'Contact' },
]

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const solid = !overlay || scrolled || open
  const light = !solid

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ${
        solid
          ? 'bg-stone/92 py-3 shadow-[0_1px_0_rgb(29_27_24/0.08)] backdrop-blur-md'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8">
        <Link to="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <Wordmark tone={light ? 'light' : 'dark'} />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`group relative text-sm font-medium tracking-wide transition-colors ${
                light ? 'text-stone/85 hover:text-stone' : 'text-ink/75 hover:text-ink'
              }`}
            >
              {item.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-brick transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={site.contact.phoneHref}
            className={`hidden text-sm font-semibold tabular-nums xl:block ${light ? 'text-stone' : 'text-ink'}`}
          >
            {site.contact.phoneDisplay}
          </a>
          <a href="/#quote" className="btn-brick hidden px-5 py-2.5 sm:inline-flex">
            Get a quote
          </a>
          <button
            type="button"
            className={`relative h-11 w-11 lg:hidden ${light ? 'text-stone' : 'text-ink'}`}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            <span
              className={`absolute left-2.5 right-2.5 top-[17px] h-0.5 bg-current transition-transform duration-300 ${open ? 'translate-y-[5px] rotate-45' : ''}`}
            />
            <span
              className={`absolute left-2.5 right-2.5 top-[27px] h-0.5 bg-current transition-transform duration-300 ${open ? '-translate-y-[5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="border-t border-ink/10 bg-stone px-5 pb-8 pt-4 lg:hidden"
      >
        <ul className="space-y-1">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="display block py-2 text-4xl text-ink hover:text-brick"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="/#quote" onClick={() => setOpen(false)} className="btn-brick">
            Get a quote
          </a>
          <a href={site.contact.phoneHref} className="btn border border-ink/20">
            Call {site.contact.phoneDisplay}
          </a>
        </div>
      </nav>
    </header>
  )
}

export function WhatsAppButton() {
  return (
    <a
      href={site.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message Valoré Construction on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-ink py-3 pl-3 pr-3 text-stone shadow-[0_18px_40px_-12px_rgb(29_27_24/0.55)] transition-all duration-300 hover:bg-brick sm:pr-5"
    >
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
      </svg>
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp us</span>
    </a>
  )
}

export function SiteFooter() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-ink text-stone">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Wordmark tone="light" />
            <p className="mt-6 max-w-sm text-stone/65">{site.description}</p>
          </div>
          <div className="lg:col-span-3">
            <p className="eyebrow text-brass">Office</p>
            <address className="mt-4 space-y-2 not-italic text-stone/80">
              <p>{site.contact.address}</p>
              <p>{site.contact.hours}</p>
            </address>
          </div>
          <div className="lg:col-span-4">
            <p className="eyebrow text-brass">Talk to us</p>
            <ul className="mt-4 space-y-2 text-stone/80">
              <li>
                <a className="inline-block py-2.5 hover:text-stone" href={site.contact.phoneHref}>
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a className="inline-block py-2.5 hover:text-stone" href={`mailto:${site.contact.email}`}>
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  className="hover:text-stone"
                  href={site.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p
          aria-hidden="true"
          className="display pointer-events-none mt-16 select-none whitespace-nowrap text-[22vw] leading-[0.8] text-stone/[0.06] lg:text-[16rem]"
        >
          Valoré
        </p>
        <div className="mt-6 flex flex-col justify-between gap-3 border-t border-stone/10 pt-6 text-xs text-stone/45 sm:flex-row">
          <p suppressHydrationWarning>
            © {year} {site.name}, Lahore. All rights reserved.
          </p>
          <p>Serving {site.areas.slice(0, 6).join(' · ')} and beyond.</p>
        </div>
      </div>
    </footer>
  )
}
