/** Serve local images through the Netlify Image CDN at a sensible size. */
export function cdn(src: string, width: number, quality = 72) {
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&fm=webp&q=${quality}`
}

export function srcSet(src: string, widths: Array<number>) {
  return widths.map((w) => `${cdn(src, w)} ${w}w`).join(', ')
}
