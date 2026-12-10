import type { Page } from './models';
import { pageSEO } from './site';

export const directoryPages = {
  services: {
    id: 'services', locale: 'en', seo: pageSEO['/services'],
    sections: [
      { type: 'hero', title: 'Services', intro: 'Technology expertise tailored to your industry, driving transformation and sustainable growth' },
      { type: 'tabs', collection: 'services' },
    ],
  },
  capabilities: {
    id: 'capabilities', locale: 'en', seo: pageSEO['/capabilities'],
    sections: [
      { type: 'hero', title: 'Expertise', intro: 'Each area brings together specialists with industry and market knowledge.' },
      { type: 'tabs', collection: 'capabilities' },
    ],
  },
  industries: {
    id: 'industries', locale: 'en', seo: pageSEO['/industries'],
    sections: [
      { type: 'hero', title: 'Industries', intro: 'Technology expertise grounded in your sector.' },
      { type: 'tabs', collection: 'industries' },
    ],
  },
} satisfies Record<string, Page>;
