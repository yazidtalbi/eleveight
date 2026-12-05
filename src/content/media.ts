import type { Media } from './models';

const placeholder = (width: number, height: number): Media => ({ width, height, alt: '' });

export const media: Record<string, Media> = {
  'industries-loops': { src: '/brand/industries-loops.svg', width: 736, height: 462, alt: '' },
  architecture: { src: '/images/architecture.webp', small: '/images/architecture-small.webp', width: 808, height: 654, alt: 'Curved glass building against a blue sky' },
  industries: { src: '/images/industries.webp', width: 433, height: 351, alt: 'A professional speaking in a meeting' },
  services: { src: '/images/services.webp', width: 433, height: 332, alt: 'A technology professional in front of a bank of screens' },
  bollore: { src: '/images/bollore.webp', small: '/images/bollore-small.webp', width: 680, height: 455, alt: 'Container ships and gantry cranes at a port at dusk' },
  cepsa: { src: '/images/cepsa.webp', width: 1280, height: 640, alt: 'Illustration of an energy refinery at dusk' },
  gerdau: { src: '/images/gerdau.webp', width: 1280, height: 720, alt: 'Illustration of a steel production line' },
  econocom: { src: '/images/econocom.webp', width: 1280, height: 720, alt: 'Illustration of a specialist in a server room' },
  'office-paris': { src: '/images/office-paris.webp', width: 1280, height: 720, alt: 'Illustrated Paris streetscape with Haussmann buildings' },
  'office-casablanca': { src: '/images/office-casablanca.webp', width: 1280, height: 640, alt: 'Illustrated Casablanca boulevard lined with palms' },
  'home-careers': { src: '/images/home-careers.webp', small: '/images/home-careers-small.webp', width: 1440, height: 960, alt: 'Two colleagues talking over a laptop in an office' },
  'home-about': { src: '/images/home-about.webp', small: '/images/home-about-small.webp', width: 1440, height: 941, alt: 'Four colleagues gathered around laptops in an office' },
  'careers-hero': placeholder(1200, 780),
  'careers-life': { src: '/images/careers-life.webp', width: 1280, height: 720, alt: 'Illustration of colleagues discussing a project around a table' },
  'about-hero': placeholder(1200, 780),
  'sap-article': { src: '/images/services.webp', width: 433, height: 332, alt: 'A technology professional in front of a bank of screens' },
  'sap-article-support': placeholder(760, 420),
  'staffing': placeholder(1200, 770),
  'consulting': placeholder(1200, 770),
  'delivery': placeholder(1200, 770),
  'change-transformation': placeholder(1200, 770),
  'business-applications': placeholder(1200, 770),
  'architecture-strategy': placeholder(1200, 770),
  'data-ai': placeholder(1200, 770),
  'cloud-technology': placeholder(1200, 770),
  'cybersecurity-risk': placeholder(1200, 770),
  'industrial-energy': placeholder(1600, 800),
  'technology-telecoms': placeholder(1600, 800),
  'consumer': placeholder(1600, 800),
  'financial-services': placeholder(1600, 800),
  'public-sector': placeholder(1600, 800),
  'private-equity-venture-capital': placeholder(1600, 800),
  'omar-lahbabi': placeholder(800, 675),
  'zine-megzari': placeholder(800, 675),
};

export const getMedia = (id: string): Media => media[id] ?? placeholder(1200, 770);
