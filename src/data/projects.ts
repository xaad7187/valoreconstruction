import type { ServiceId } from './site'

export interface Project {
  slug: string
  name: string
  location: string
  category: string
  serviceId: ServiceId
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
 * Design concepts. Valoré is a new company and these are illustrative designs,
 * not completed projects. Replace each entry with a real project (and real
 * site photography) as work is completed, and remove the "concept" wording
 * then.
 */
const projects: Array<Project> = [
  {
    slug: 'dha-phase-6-residence',
    name: 'The Brick Jaali House',
    location: 'DHA Phase 6, Lahore',
    category: 'Turnkey residence concept',
    serviceId: 'new-home',
    plot: '1 Kanal',
    coveredArea: '7,400 sq ft',
    duration: '16 months',
    image: '/img/hero.png',
    imageAlt:
      'Contemporary three-storey house at dusk with a red brick lattice wall, white plaster volumes and glowing windows',
    summary:
      'A design concept for a corner-plot family home where a brick jaali screens the stairwell from the afternoon sun.',
    description: [
      'The brief: a modern house that still feels rooted in Lahore. The concept sets the main volumes in white plaster and wraps the stair core in a perforated wall of Lahori brick, laid in a pattern that filters the western sun and glows at night.',
      'Double-height glazing opens the living room onto a lawn bordered by a low stone-clad boundary wall. The roof terrace is shaded by a steel-framed canopy so it stays usable through the summer. This is an illustrative design, not a completed project.',
    ],
    highlights: [
      'Brick jaali, 3 storeys tall',
      'Full basement with waterproofing membrane',
      'Steel-framed roof canopy',
      'Designed to meet DHA map-approval requirements',
    ],
  },
  {
    slug: 'gulberg-office-plaza',
    name: 'Boulevard Office Plaza',
    location: 'Gulberg III, Lahore',
    category: 'Commercial building concept',
    serviceId: 'commercial',
    plot: '4 Kanal',
    coveredArea: '62,000 sq ft',
    duration: '22 months',
    image: '/img/project-gulberg.png',
    imageAlt:
      'Seven-storey office building with a glass curtain wall and terracotta vertical fins on a tree-lined Lahore boulevard',
    summary:
      'A design concept: seven floors of offices behind a glass curtain wall shaded by terracotta fins.',
    description: [
      'The brief: a plaza on one of Gulberg’s busiest boulevards, with column-free floor plates for flexible leasing and a façade that keeps cooling loads down.',
      'The concept uses a post-tensioned slab system and vertical terracotta fins spaced to cut direct sun on the south and west faces, while keeping clear views of the street. This is an illustrative design, not a completed project.',
    ],
    highlights: [
      'Post-tensioned slabs for open floor plates',
      'Terracotta fin sun-shading',
      'Two basement parking levels',
      'Planned around a fixed construction programme',
    ],
  },
  {
    slug: 'bedian-road-farmhouse',
    name: 'Verandah Farmhouse',
    location: 'Bedian Road, Lahore',
    category: 'Farmhouse concept',
    serviceId: 'new-home',
    plot: '8 Kanal',
    coveredArea: '9,600 sq ft',
    duration: '14 months',
    image: '/img/project-bedian.png',
    imageAlt:
      'Low red brick and concrete farmhouse with an arched verandah facing a swimming pool and mango trees',
    summary:
      'A design concept for a single-storey weekend house built around an existing grove of mango trees.',
    description: [
      'The brief: keep every mature mango tree on the site. The house threads between them as a long, low bar of brick and fair-faced concrete, fronted by a deep arched verandah.',
      'The pool sits on the cooler north side, and the verandah’s depth is set so the summer sun does not reach the glazing behind it. This is an illustrative design, not a completed project.',
    ],
    highlights: [
      'Designed to retain every existing mango tree',
      'Fair-faced concrete and exposed brick',
      'Solar-ready roof and borehole water',
      'Pool and deck designed with the house',
    ],
  },
  {
    slug: 'dha-phase-8-villa',
    name: 'Stone & Teak Villa',
    location: 'DHA Phase 8, Lahore',
    category: 'Turnkey residence concept',
    serviceId: 'new-home',
    plot: '1 Kanal',
    coveredArea: '6,900 sq ft',
    duration: '15 months',
    image: '/img/project-dha.png',
    imageAlt:
      'Two-storey modern house with grey stone cladding, teak wood louvers and a double-height glazed entrance',
    summary:
      'A design concept with grey stone cladding, teak louvers and a double-height entrance for a quiet DHA street.',
    description: [
      'A calm, symmetrical elevation in honed grey stone, softened by teak louvers that slide to shade the upper bedrooms.',
      'Inside, a double-height entrance hall brings light deep into the plan. Design, map approval, structure and finishing would be managed as a single contract. This is an illustrative design, not a completed project.',
    ],
    highlights: [
      'Honed grey stone façade',
      'Sliding teak louvers',
      'Design, approval and build under one contract',
      'Written structural warranty',
    ],
  },
]

export default projects

export function findProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}
