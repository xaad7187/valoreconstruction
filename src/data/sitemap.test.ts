import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const origin = 'https://www.valoreconstruction.org'

describe('sitemap.xml', () => {
  const xml = readFileSync('public/sitemap.xml', 'utf8')
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])

  it('lists only the home page', () => {
    expect(locs).toEqual([`${origin}/`])
  })

  it('is referenced from robots.txt', () => {
    expect(readFileSync('public/robots.txt', 'utf8')).toContain(`Sitemap: ${origin}/sitemap.xml`)
  })
})
