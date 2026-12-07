import { site } from '../data/site'
import type { Project } from '../data/projects'

/** Absolute URL on the canonical origin. */
export function absUrl(path = '/') {
  return `${site.origin}${path}`
}

/** Absolute, Netlify-Image-CDN URL for social previews (1200px JPEG). */
export function ogImage(src: string) {
  return `${site.origin}/.netlify/images?url=${encodeURIComponent(src)}&w=1200&fm=jpg`
}

/** Trim to a search-snippet friendly length without cutting mid-word. */
export function clip(text: string, max: number) {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

export function jsonLd(data: unknown) {
  return { type: 'application/ld+json', children: JSON.stringify(data) }
}

/** GeneralContractor block. Add geo coordinates, logo and sameAs links once verified. */
export function businessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    '@id': `${site.origin}/#business`,
    name: site.name,
    alternateName: 'Valore Construction',
    url: absUrl('/'),
    description: site.description,
    image: ogImage('/img/hero.png'),
    telephone: '+923134437121',
    email: site.contact.email,
    priceRange: 'PKR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '33 Nishter Commercial, Main Blvd, Sector E, Bahria Town',
      addressLocality: 'Lahore',
      addressRegion: 'Punjab',
      addressCountry: 'PK',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:30',
        closes: '18:30',
      },
    ],
    areaServed: site.areas.map((name) => ({ '@type': 'Place', name: `${name}, Lahore` })),
  }
}

export function breadcrumbSchema(project: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: absUrl('/') },
      { '@type': 'ListItem', position: 2, name: 'Design concepts', item: absUrl('/#work') },
      {
        '@type': 'ListItem',
        position: 3,
        name: project.name,
        item: absUrl(`/projects/${project.slug}`),
      },
    ],
  }
}

export function projectTitle(p: Project) {
  return `${p.category}, ${p.location} | ${site.shortName}`
}

export function projectDescription(p: Project) {
  return clip(
    `${p.category} in ${p.location}: ${p.plot} plot, ${p.coveredArea} covered area, estimated build ${p.duration}. ${p.summary}`,
    158,
  )
}
