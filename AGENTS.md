# Valoré Construction website: agent notes

Marketing website for a Lahore construction company. TanStack Start (React 19, SSR on Netlify) + Tailwind v4. There's no database or auth. The only backend feature is Netlify Forms.

## Layout

- `src/routes/__root.tsx`: document shell, global meta, Google Fonts, and an inline script that adds the `js` class to `<html>` (this enables scroll-reveal CSS).
- `src/routes/index.tsx` → `src/components/HomePage.tsx`: the whole landing page (hero, firm, services, work, cost guide, process, quote).
- `src/routes/projects/$projectId.tsx` → `src/components/ProjectPage.tsx`: project detail, loaded by slug via `findProject`. Unknown slugs throw `notFound()`, which renders `NotFoundPage`.
- `src/components/Chrome.tsx`: logo/wordmark, fixed header (transparent over hero, solid on scroll, mobile menu), footer, floating WhatsApp button.
- `src/components/QuoteForm.tsx`: Netlify Forms AJAX submission with pending, error and success states.
- `src/components/CostEstimator.tsx`: client-side cost range calculator. "Attach" passes a summary string into the quote form's hidden `estimate` field.
- `src/data/site.ts`: **all company copy**: contact details, areas, commitments, services, process, estimator rates, form name/endpoint.
- `src/data/projects.ts`: design-concept entries (Valoré is new; these are NOT completed projects and the UI says so — only drop the "concept" wording once an entry is a real, built project with real photography) (slug, facts, copy, image). When you add or rename a project, update `public/sitemap.xml` too. `src/data/sitemap.test.ts` fails if they drift.
- `public/sitemap.xml` and `public/robots.txt`: static SEO files served by the CDN. The canonical origin is `https://www.valoreconstruction.org`.
- `src/lib/image.ts`: `cdn()` and `srcSet()` build Netlify Image CDN URLs (`/.netlify/images?url=…&w=…&fm=webp`). Always use them for images in `public/img`.
- `src/lib/useReveal.ts`: IntersectionObserver that adds `is-in` to `.reveal` elements.

## Conventions and non-obvious decisions

- **Netlify Forms registration:** `public/__forms.html` holds the static `project-quote` form. Every `name` field rendered by `QuoteForm` must also exist there, and `QuoteForm.test.tsx` checks this. The React form POSTs URL-encoded data to `/__forms.html` (not `/`, which the SSR function handles). Hidden fields (`estimate`, `project-reference`, `subject`) always render, even when empty.
- **Design tokens** are in `src/styles.css` `@theme`: `ink`, `ink-soft`, `stone`, `sand`, `clay`, `concrete`, `brick`, `brick-deep`, `brass`. Fonts are `.display` (Instrument Serif) for headings and Archivo for UI text. Button classes are `btn-brick`, `btn-ink` and `btn-ghost-light`. Form controls use `field` and `field-label`. Motifs: `.blueprint` grid and `.jaali` lattice.
- Stagger delays use the `--delay` CSS variable (see `delay()` in HomePage). Animations respect `prefers-reduced-motion`.
- Images in `public/img` are PNGs generated for the site. Replace them with real project photography while keeping the paths, or update `projects.ts`.
- Contact details, rates and portfolio entries are starting content for the owner to confirm. Don't present them as verified facts in new copy.
- Number formatting uses `en-US` grouping to avoid SSR/client hydration mismatches. Currency is shown as PKR lakh/crore via `formatPKR`.
- Don't run build or dev commands to validate in agent sessions. The deploy pipeline builds the site.
