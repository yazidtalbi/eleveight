# Eleveight

An English-first, static Astro website for Eleveight’s technology consulting, talent and delivery services.

## Development

Requires Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Astro prints the local URL. Confirm types and render the static site with:

```sh
npm run check
npm run build
npm run preview
```

The local build includes the four case studies and the SAP article for editorial review. It blocks indexing. Contact and talent forms validate in the browser and send no requests or uploaded files.

The language selector switches between the English homepage at `/` and the French homepage at `/fr`. The French homepage and shared navigation are translated. The other pages currently open in English.

For a release build, set `SITE_URL` to the approved canonical origin before running `npm run build`. This enables canonical URLs, the sitemap and organisation and breadcrumb structured data. Editorial drafts are omitted. To review drafts with a configured origin in a private environment, also set `PUBLIC_CONTENT_PREVIEW=true`. Use the output in `dist/`. Configure the static host to serve `404.html` for unknown routes.

## Editing

| Location | Contents |
| --- | --- |
| `src/content/site.ts` | Navigation, footer, offices, client logos, jobs, team, testimonials and corporate statistics |
| `src/content/pages.ts` | Page records and reusable section definitions |
| `src/content/directories.ts` | Service, capability and industry copy and relationships |
| `src/content/editorial.ts` | Insights, case studies and draft metrics |
| `src/content/legal.ts` | Draft legal and diversity pages |
| `src/content/media.ts` | Photography, alternative text, dimensions, crop positions and placeholder slots |
| `src/styles/typography.css` and `src/styles/global.css` | Font sources, type scale, palette, visual primitives and responsive layout |
| `public/brand` | Brand mark, provisional loop mask, maps, logos and social image |

To replace a gray placeholder, add the approved file and update its entry in `media.ts` with its path, dimensions and alternative text. Update the `Media` entry for a supplied photo using the same media ID. The CSS applies each placement’s aspect ratio or mask. The hero and Bolloré imagery support an optional smaller source for narrow screens.

- [Reference inventory and approvals](references/content-inventory.md)
- [Strapi integration architecture](references/strapi.md)
- [Implementation report](references/implementation.md)
# eleveight
