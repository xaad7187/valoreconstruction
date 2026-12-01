# Valoré Construction

The website for **Valoré Construction**, a design-build contractor in Lahore, Pakistan. It presents the company's services and portfolio, gives visitors an indicative construction-cost guide in PKR, and collects quote requests through Netlify Forms.

## What's on the site

- **Home page**: hero, company introduction, six services, a portfolio of selected projects, an interactive cost guide (plot size, covered area, finish package), the five-stage process, and a quote request form with contact details.
- **Project pages** (`/projects/<slug>`): a full-bleed photo, key facts (plot, covered area, build time), the story of the build, highlights, a link to the next project, and a quote form pre-filled with the project's service.
- **Quote requests**: submitted to Netlify Forms as `project-quote`, with service, location, plot size, budget, timeline, phone, optional email, message and any attached cost estimate.
- A floating WhatsApp button and click-to-call links throughout.

## Technologies

- [TanStack Start](https://tanstack.com/start) + React 19 (server-rendered on Netlify)
- Tailwind CSS v4
- Netlify Forms for quote requests
- Netlify Image CDN for responsive WebP images
- Google Fonts: Instrument Serif and Archivo

## Editing content

| What | Where |
| --- | --- |
| Company name, phone, WhatsApp, email, address, hours, areas served | `src/data/site.ts` → `site` |
| Services, process steps, budget/timeline options | `src/data/site.ts` |
| Cost-guide rates (PKR per sq ft) and plot presets | `src/data/site.ts` → `estimator` |
| Portfolio projects | `src/data/projects.ts` |
| Images | `public/img/` |

The contact details and cost rates are starting values. Replace them with the company's real details before launch.

## Running locally

```bash
pnpm install
netlify dev        # http://localhost:8888, emulates Netlify features
pnpm test          # unit tests (form, estimator)
```

Form submissions are only processed on a deployed Netlify site.
