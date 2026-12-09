/**
 * All company copy and contact details live here so they can be edited in one
 * place. Phone, email, address, hours and rates are starting values — replace
 * them with Valoré Construction's real details before going live.
 */
export const site = {
  /** Canonical origin, used for canonical tags, Open Graph and structured data. */
  origin: 'https://www.valoreconstruction.org',
  name: 'Valoré Construction',
  shortName: 'Valoré',
  tagline: 'Design-build contractors · Lahore',
  description:
    'Valoré Construction builds new homes and commercial buildings across Lahore — from grey structure to the final coat of paint, under one contract.',
  contact: {
    phoneDisplay: '+92 313 4437121',
    phoneHref: 'tel:+923134437121',
    whatsappHref: 'https://wa.me/923134437121',
    email: 'valoreconstruction@hotmail.com',
    address: '33 Nishter Commercial, Main Blvd, Sector E, Bahria Town, Lahore',
    hours: 'Monday – Saturday, 9:30 am – 6:30 pm',
  },
  areas: [
    'Bahria Town',
    'Lake City',
    'Union Town',
    'Union Living',
    'Etihad Town',
    'New Lahore City',
  ],
  commitments: [
    {
      figure: 'One',
      label: 'contract',
      detail: 'Design, approvals, grey structure and finishing under one roof.',
    },
    {
      figure: 'Itemised',
      label: 'BOQ',
      detail:
        'A line-by-line bill of quantities before a single brick is laid.',
    },
    {
      figure: 'Weekly',
      label: 'site reports',
      detail: 'Photos and progress notes on WhatsApp, wherever you are.',
    },
  ],
}

export type ServiceId =
  | 'new-home'
  | 'grey-structure'
  | 'finishing'
  | 'commercial'
  | 'design-build'

export const services: Array<{
  id: ServiceId
  title: string
  summary: string
  includes: Array<string>
}> = [
  {
    id: 'new-home',
    title: 'New home construction',
    summary:
      'Complete turnkey houses on 5-marla to 4-kanal plots — we hand you the keys to a finished, inspected home.',
    includes: ['Turnkey', 'Basements', 'Smart wiring', 'Landscaping'],
  },
  {
    id: 'grey-structure',
    title: 'Grey structure',
    summary:
      'Excavation, foundations, RCC frame, brickwork and roof slabs built to the approved structural drawings, with cube tests on every pour.',
    includes: ['Foundations', 'RCC frame', 'Brick masonry', 'Plumbing rough-in'],
  },
  {
    id: 'finishing',
    title: 'Finishing & interiors',
    summary:
      'Flooring, woodwork, kitchens, bathrooms, false ceilings and paint — specified with you, sourced and installed by our own teams.',
    includes: ['Marble & tile', 'Kitchens', 'Woodwork', 'Lighting'],
  },
  {
    id: 'commercial',
    title: 'Commercial buildings',
    summary:
      'Offices, plazas, showrooms and mixed-use buildings delivered against a programme, with façades engineered for Lahore’s summers.',
    includes: ['Plazas', 'Offices', 'Showrooms', 'Fit-outs'],
  },
  {
    id: 'design-build',
    title: 'Architecture & approvals',
    summary:
      'Architectural and structural design, 3D elevations and map approvals with LDA, DHA and housing-society authorities.',
    includes: ['3D elevations', 'Structural design', 'Map approval', 'BOQ'],
  },
]

export const process = [
  {
    title: 'Site visit',
    detail:
      'We walk the plot with you, check access, soil and neighbouring structures, and listen to how you want to live or work.',
  },
  {
    title: 'Design & approvals',
    detail:
      'Plans, elevations and structural drawings, then submission to LDA, DHA or your society for map approval.',
  },
  {
    title: 'Fixed BOQ',
    detail:
      'An itemised bill of quantities with material brands named, so the price you sign is the price you pay.',
  },
  {
    title: 'Build',
    detail:
      'A dedicated site engineer, staged payments tied to milestones, and weekly photo reports.',
  },
  {
    title: 'Handover',
    detail:
      'Snag list, final walk-through, as-built drawings and written warranty terms.',
  },
]

/**
 * Indicative construction rates in PKR per square foot of covered area.
 * These are starting values for the estimator; update them as material
 * prices change.
 */
export const estimator = {
  packages: [
    {
      id: 'grey',
      label: 'Grey structure',
      note: 'Foundations, frame, brickwork, roof, rough plumbing & electrical conduits.',
      rate: [3500, 3800] as const,
    },
    {
      id: 'standard',
      label: 'Standard finish',
      note: 'Grey structure plus local tiles, standard fittings, doors, paint and wiring.',
      rate: [5000, 6000] as const,
    },
    {
      id: 'premium',
      label: 'Premium finish',
      note: 'Imported fittings, marble, solid wood, false ceilings and designer lighting.',
      rate: [7000, 8000] as const,
    },
  ],
  plots: [
    { id: '5-marla', label: '5 Marla', coveredArea: 2250 },
    { id: '10-marla', label: '10 Marla', coveredArea: 4000 },
    { id: '1-kanal', label: '1 Kanal', coveredArea: 7200 },
    { id: '2-kanal', label: '2 Kanal', coveredArea: 12500 },
  ],
}

export const quoteOptions = {
  plotSizes: ['5 marla', '10 marla', '1 kanal', '2 kanal or more', 'Not sure yet'],
  budgets: [
    'Under PKR 1.5 crore',
    'PKR 1.5 – 3 crore',
    'PKR 3 – 6 crore',
    'PKR 6 – 10 crore',
    'Above PKR 10 crore',
    'Not sure yet',
  ],
  timelines: [
    'As soon as possible',
    'Within 3 months',
    '3 – 6 months',
    'Later this year or beyond',
  ],
}

export const enquiryForm = {
  name: 'project-quote',
  endpoint: '/__forms.html',
}
