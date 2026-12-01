import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import projects from './projects'

const origin = 'https://www.valoreconstruction.org'

describe('sitemap.xml', () => {
  const xml = readFileSync('public/sitemap.xml', 'utf8')
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort()

  it('lists the home page and every portfolio project', () => {
    const expected = [`${origin}/`, ...projects.map((p) => `${origin}/projects/${p.slug}`)].sort()
    expect(locs).toEqual(expected)
  })

  it('is referenced from robots.txt', () => {
    expect(readFileSync('public/robots.txt', 'utf8')).toContain(`Sitemap: ${origin}/sitemap.xml`)
  })
})
