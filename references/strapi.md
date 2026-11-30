# Future Strapi integration

The Astro pages render typed records defined in `src/content/models.ts`. The local access layer in `src/lib/content.ts` resolves directories, editorial collections, people, jobs and stable slug relationships. Templates own presentation. The future Strapi adapter can populate the same shapes at build time.

| Current contract | Future Strapi representation |
| --- | --- |
| Site, header, footer and office settings | Single types for site settings and navigation, with office and client-logo relations |
| Page, SEO and locale | Localised page collection with SEO component and ordered dynamic zone |
| Service, capability and industry | Localised collection types with stable slugs, media, sections and relations |
| Article and case study | Distinct localised collections with editor-approved metadata, rich blocks and named relations |
| Job, team and testimonial | Collections with approval status and a testimonial-to-person relation |
| Media | Managed asset relation with alternative text, dimensions, aspect ratio and focal position |
| Metrics | Repeatable components with a value, a precise label and explicit approval status |

The section registry in `src/components/PageSections.astro` is a controlled mapping for heroes, rich text, image and text, statistics, logo strips, features, tabs, case studies, related content, testimonials, CTAs and form placements. The Services, Capabilities and Industries pages already use registry records. Bespoke page templates can continue to use the same approved primitives.

At integration time, normalise Strapi document IDs, relationship slugs, file URLs, locales and publication status in the adapter. Validate incoming records and relation targets before passing them to templates. Keep the build credential server-side. `RichText.astro` renders known blocks as escaped Astro markup. Extend its typed block model for new approved Strapi block formats. Keep draft preview separate from public builds.

The default locale is English. Add French records with stable translation relationships, generate French routes, translate shared labels and add hreflang only for confirmed counterparts. Expose the language selector when the current route has an approved translation.

The browser preview form currently validates and returns a local result through `src/lib/submission.ts`. A future live integration should provide a server-side submission endpoint or an approved intake integration, revalidate fields and files, apply the approved consent policy, and route client and candidate submissions to their respective teams. Keep inquiry and CV records outside the public content API.
