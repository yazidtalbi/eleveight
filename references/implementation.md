# Implementation report

The local Astro build includes the English and French homepages, three business directories, the Insights hub, the SAP article and four case studies, careers, company and contact pages, four supporting pages and a custom 404.

The homepage follows the supplied navy, cyan and soft-blue art direction. It uses live text, a photographic loop, the supplied client imagery, an SVG world map and a carousel that places the photo beside the story. Supplementary pages share centralised typography, spacing, image and interaction primitives. Photo slots without a supplied image render as neutral gray.

## Features

- Three service, six capability and six industry tabs. URL parameters support direct visits, refresh and history navigation.
- Case navigation, a pausable client-logo strip, Insights type and topic filters, incremental loading, and careers search by keyword, capability, contract and location.
- Client and talent journeys with validation, PDF checks, consent fields and local feedback. Form details and files stay in the browser.
- Shared editorial templates, typed content relationships, a section registry, reduced-motion support and locally served fonts.
- Route metadata, Open Graph cards, breadcrumbs and release-build sitemap, canonical and robots configuration.

## Content and release dependencies

The local preview includes editorial drafts. Release builds with a canonical origin omit draft articles, case studies and client logos until their publication status changes. Corporate totals, unapproved case links, sample vacancies, unnamed experts and testimonials are withheld. Review the [content and asset inventory](content-inventory.md) for remaining decisions, including the provisional Cybersecurity and Risk tab, the Casablanca address discrepancy and the master logo and loop asset.

The main site is available in English, with a French homepage and a language selector in the navigation. French interior-page translations are pending. Legal copy and the future backend for contact and applications need approval. The site was built locally without a Strapi instance or a deployment. [Strapi integration architecture](strapi.md)

## Verification

- Astro type checking passed with zero errors or warnings. The local production build emitted all 19 pages, including the custom 404. A release configuration smoke test confirmed canonical URLs, sitemap generation and draft filtering.
- Headless Chrome visited all 19 page routes across nine widths from 320px to 1920px. It checked 39 internal destinations, all 15 business tabs, keyboard tab navigation, browser history, mobile navigation, homepage header transparency and scroll state, English and French language switching, both carousel directions, Insights filters and incremental results, careers filters with a temporary test fixture, both form journeys, and valid and invalid PDF files.
- The Chrome sweep reported zero horizontal overflows, failed asset requests, script errors or automated axe violations across the audited pages. Axe provides automated coverage alongside the keyboard and interaction checks.
- Local Lighthouse homepage performance scored 99 on mobile and 100 on desktop. Largest Contentful Paint measured 2.3 seconds on mobile and 0.5 seconds on desktop in that run.
- [Desktop homepage](screenshots/home-desktop.webp) · [Mobile homepage](screenshots/home-mobile.webp)
