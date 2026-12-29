# Valoré Construction website: agent notes

Marketing website for a Lahore construction company. TanStack Start (React 19, SSR on Netlify) + Tailwind v4. There's no database or auth. The only backend feature is Netlify Forms.

## Layout

- `src/routes/__root.tsx`: document shell, global meta, Google Fonts, and an inline script that adds the `js` class to `<html>` (this enables scroll-reveal CSS).
- `src/routes/index.tsx` → `src/components/HomePage.tsx`: the whole landing page (hero, firm, services, cost guide, process, quote).
- `src/components/Chrome.tsx`: logo/wordmark, fixed header (transparent over hero, solid on scroll, mobile menu), footer, floating WhatsApp button.
- `src/components/QuoteForm.tsx`: Netlify Forms AJAX submission with pending, error and success states.
- `src/components/CostEstimator.tsx`: client-side cost range calculator. "Attach" passes a summary string into the quote form's hidden `estimate` field.
- `src/data/site.ts`: **all company copy**: contact details, areas, commitments, services, process, estimator rates, form name/endpoint.
- There is no portfolio: Valoré has not completed a project yet, so the owner had the design-concept section and `/projects/*` pages removed. Don't add project or concept showcases until there are real, built projects with real photography. `/projects/*` redirects to `/` in `netlify.toml`; remove that redirect if project pages return.
- `public/sitemap.xml` and `public/robots.txt`: static SEO files served by the CDN. `src/data/sitemap.test.ts` checks the listed URLs, so update it when you add a page. The canonical origin is `https://www.valoreconstruction.org`.
- `src/lib/image.ts`: `cdn()` and `srcSet()` build Netlify Image CDN URLs (`/.netlify/images?url=…&w=…&fm=webp`). Always use them for images in `public/img`.
- `src/lib/useReveal.ts`: IntersectionObserver that adds `is-in` to `.reveal` elements.

## Conventions and non-obvious decisions

- **Netlify Forms registration:** `public/__forms.html` holds the static `project-quote` form. Every `name` field rendered by `QuoteForm` must also exist there, and `QuoteForm.test.tsx` checks this. The React form POSTs URL-encoded data to `/__forms.html` (not `/`, which the SSR function handles). Hidden fields (`estimate`, `project-reference`, `subject`) always render, even when empty.
- **Design tokens** are in `src/styles.css` `@theme`: `ink`, `ink-soft`, `stone`, `sand`, `clay`, `concrete`, `brick`, `brick-deep`, `brass`. Fonts are `.display` (Instrument Serif) for headings and Archivo for UI text. Button classes are `btn-brick`, `btn-ink` and `btn-ghost-light`. Form controls use `field` and `field-label`. Motifs: `.blueprint` grid and `.jaali` lattice.
- Stagger delays use the `--delay` CSS variable (see `delay()` in HomePage). Animations respect `prefers-reduced-motion`.
- Images in `public/img` are PNGs generated for the site. Replace them with real photography while keeping the paths.
- Contact details and rates are starting content for the owner to confirm. Don't present them as verified facts in new copy.
- Number formatting uses `en-US` grouping to avoid SSR/client hydration mismatches. Currency is shown as PKR lakh/crore via `formatPKR`.
- Don't run build or dev commands to validate in agent sessions. The deploy pipeline builds the site.
