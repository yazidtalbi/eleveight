import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: process.env.SITE_URL || undefined,
  trailingSlash: 'ignore',
  redirects: {
    '/insights/case-studies/bollore-logistics': '/insights?type=case#library',
    '/insights/case-studies/cepsa': '/insights?type=case#library',
    '/insights/case-studies/gerdau': '/insights?type=case#library',
    '/insights/case-studies/econocom': '/insights?type=case#library',
  },
  devToolbar: { enabled: false },
  vite: {
    optimizeDeps: {
      include: [
        'gsap',
        'lenis',
        'three',
        'three/addons/loaders/SVGLoader.js',
        'three/addons/utils/BufferGeometryUtils.js',
      ],
    },
  },
  integrations: [
    tailwind({ applyBaseStyles: false }),
    ...(process.env.SITE_URL && process.env.PUBLIC_CONTENT_PREVIEW !== 'true' ? [sitemap({
      filter: (page) => !['/legal-notice', '/privacy-policy', '/cookies', '/diversity-and-inclusion'].includes(new URL(page).pathname.replace(/\/$/, '')),
    })] : []),
  ],
});
