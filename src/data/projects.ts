import type { ServiceId } from './site'

export interface Project {
  slug: string
  name: string
  location: string
  category: string
  serviceId: ServiceId
  year: string
  plot: string
  coveredArea: string
  duration: string
  image: string
  imageAlt: string
  summary: string
  description: Array<string>
  highlights: Array<string>
}

/**
 * Portfolio entries. Replace with Valoré's own completed projects and site
 * photography as they become available.
 */
const projects: Array<Project> = [
  {
    slug: 'dha-phase-6-residence',
    name: 'The Brick Jaali House',
    location: 'DHA Phase 6, Lahore',
    category: 'Turnkey residence',
    serviceId: 'new-home',
    year: '2025',
    plot: '1 Kanal',
    coveredArea: '7,400 sq ft',
    duration: '16 months',
    image: '/img/hero.png',
    imageAlt:
      'Contemporary three-storey house at dusk with a red brick lattice wall, white plaster volumes and glowing windows',
    summary:
      'A corner-plot family home where a hand-laid brick jaali screens the stairwell from the afternoon sun.',
    description: [
      'The family wanted a modern house that still felt rooted in Lahore. We built the main volumes in white plaster and wrapped the stair core in a perforated wall of handmade Lahori brick, laid in a pattern that filters the western sun and glows at night.',
      'Double-height glazing opens the living room onto a lawn bordered by a low stone-clad boundary wall. The roof terrace is shaded by a steel-framed canopy so it stays usable through the summer.',
    ],
    highlights: [
      'Hand-laid brick jaali, 3 storeys tall',
      'Full basement with waterproofing membrane',
      'Steel-framed roof canopy',
      'Approved by DHA with no revisions',
    ],
  },
  {
    slug: 'gulberg-office-plaza',
    name: 'Boulevard Office Plaza',
    location: 'Gulberg III, Lahore',
    category: 'Commercial building',
    serviceId: 'commercial',
    year: '2024',
    plot: '4 Kanal',
    coveredArea: '62,000 sq ft',
    duration: '22 months',
    image: '/img/project-gulberg.png',
    imageAlt:
      'Seven-storey office building with a glass curtain wall and terracotta vertical fins on a tree-lined Lahore boulevard',
    summary:
      'Seven floors of offices behind a glass curtain wall shaded by terracotta fins.',
    description: [
      'Built for a developer on one of Gulberg’s busiest boulevards, the plaza needed column-free floor plates for flexible leasing and a façade that would keep cooling loads down.',
      'We engineered a post-tensioned slab system and clad the building in vertical terracotta fins spaced to cut direct sun on the south and west faces, while keeping clear views of the street.',
    ],
    highlights: [
      'Post-tensioned slabs for open floor plates',
      'Terracotta fin sun-shading',
      'Two basement parking levels',
      'Handed over two weeks ahead of programme',
    ],
  },
  {
    slug: 'bedian-road-farmhouse',
    name: 'Verandah Farmhouse',
    location: 'Bedian Road, Lahore',
    category: 'Farmhouse',
    serviceId: 'new-home',
    year: '2023',
    plot: '8 Kanal',
    coveredArea: '9,600 sq ft',
    duration: '14 months',
    image: '/img/project-bedian.png',
    imageAlt:
      'Low red brick and concrete farmhouse with an arched verandah facing a swimming pool and mango trees',
    summary:
      'A single-storey weekend house built around an existing grove of mango trees.',
    description: [
      'Every mature mango tree on the site was surveyed and kept. The house threads between them as a long, low bar of brick and fair-faced concrete, fronted by a deep arched verandah.',
      'The pool sits on the cooler north side, and the verandah’s depth was set so the summer sun never reaches the glazing behind it.',
    ],
    highlights: [
      'Every existing mango tree retained',
      'Fair-faced concrete and exposed brick',
      'Solar-ready roof and borehole water',
      'Pool and deck by our in-house team',
    ],
  },
  {
    slug: 'dha-phase-8-villa',
    name: 'Stone & Teak Villa',
    location: 'DHA Phase 8, Lahore',
    category: 'Turnkey residence',
    serviceId: 'new-home',
    year: '2024',
    plot: '1 Kanal',
    coveredArea: '6,900 sq ft',
    duration: '15 months',
    image: '/img/project-dha.png',
    imageAlt:
      'Two-storey modern house with grey stone cladding, teak wood louvers and a double-height glazed entrance',
    summary:
      'Grey stone cladding, teak louvers and a double-height entrance on a quiet DHA street.',
    description: [
      'A calm, symmetrical elevation in honed grey stone, softened by teak louvers that slide to shade the upper bedrooms.',
      'Inside, a double-height entrance hall brings light deep into the plan. We managed the design, map approval, structure and finishing as a single contract.',
    ],
    highlights: [
      'Honed grey stone façade',
      'Sliding teak louvers',
      'Design, approval and build under one contract',
      'Ten-year structural warranty',
    ],
  },
]

export default projects

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
