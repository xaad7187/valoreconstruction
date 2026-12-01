import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '../components/HomePage'
import { absUrl, businessSchema, jsonLd } from '../lib/seo'

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [{ property: 'og:url', content: absUrl('/') }],
    links: [{ rel: 'canonical', href: absUrl('/') }],
    scripts: [jsonLd(businessSchema())],
  }),
  component: HomePage,
})
