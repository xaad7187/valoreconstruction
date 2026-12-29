import { site } from '../data/site'

/** Absolute URL on the canonical origin. */
export function absUrl(path = '/') {
  return `${site.origin}${path}`
}

/** Absolute, Netlify-Image-CDN URL for social previews (1200px JPEG). */
export function ogImage(src: string) {
  return `${site.origin}/.netlify/images?url=${encodeURIComponent(src)}&w=1200&fm=jpg`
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
