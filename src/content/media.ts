import type { Media } from './models';
import { directoryPhotos } from './directory-photos';
import { companyTeam, teamProfiles } from './team';

const placeholder = (width: number, height: number): Media => ({ width, height, alt: '' });

export const media: Record<string, Media> = {
  ...directoryPhotos,
  ...Object.fromEntries([...teamProfiles, ...companyTeam].map(({ media: portrait, portraitFocus }) => [portrait, {
    src: `/images/team/${portrait}.webp`,
    small: `/images/team/${portrait}-small.webp`,
    width: 800,
    height: 1200,
    alt: '',
    position: portraitFocus,
  }])),
  'industries-loops': { src: '/brand/industries-loops.svg', width: 736, height: 462, alt: '' },
  architecture: { src: '/images/architecture.webp', small: '/images/architecture-small.webp', width: 808, height: 654, alt: 'Curved glass building against a blue sky' },
  industries: { src: '/images/industries.webp', width: 433, height: 351, alt: 'A professional speaking in a meeting' },
  services: { src: '/images/services.webp', width: 433, height: 332, alt: 'A technology professional in front of a bank of screens' },
  bollore: { src: '/images/bollore.webp', small: '/images/bollore-small.webp', width: 680, height: 455, alt: 'Container ships and gantry cranes at a port at dusk' },
  cepsa: { src: '/images/cepsa.webp', width: 1280, height: 640, alt: 'Illustration of an energy refinery at dusk' },
  gerdau: { src: '/images/gerdau.webp', width: 1280, height: 720, alt: 'Illustration of a steel production line' },
  econocom: { src: '/images/econocom.webp', width: 1280, height: 720, alt: 'Illustration of a specialist in a server room' },
  'case-bollore': { src: '/images/case-studies/bollore.webp', width: 800, height: 1200, alt: 'Illustration of a container port at dusk' },
  'case-bollore-wide': { src: '/images/case-studies/bollore-wide.webp', width: 1500, height: 858, alt: 'Illustration of gantry cranes along a container dock at sunset' },
  'case-cepsa': { src: '/images/case-studies/cepsa.webp', width: 800, height: 1200, alt: 'Illustration of fuel storage tanks at sunset' },
  'case-gerdau': { src: '/images/case-studies/gerdau.webp', width: 800, height: 1200, alt: 'Illustration of rolled steel coils in a mill' },
  'case-econocom': { src: '/images/case-studies/econocom.webp', width: 800, height: 1200, alt: 'Illustration of a glass office building reflecting the sunset' },
  'office-paris': { src: '/images/office-paris.webp', width: 1280, height: 720, alt: 'Illustrated Paris streetscape with Haussmann buildings' },
  'office-casablanca': { src: '/images/office-casablanca.webp', width: 1280, height: 640, alt: 'Illustrated Casablanca boulevard lined with palms' },
  'home-careers': { src: '/images/home-careers.webp', small: '/images/home-careers-small.webp', width: 1440, height: 960, alt: 'Two colleagues talking over a laptop in an office' },
  'home-about': { src: '/images/home-about.webp', small: '/images/home-about-small.webp', width: 1440, height: 941, alt: 'Four colleagues gathered around laptops in an office' },
  'careers-hero': placeholder(1200, 780),
  'careers-life': { src: '/images/careers-life.webp', width: 1280, height: 720, alt: 'Illustration of colleagues discussing a project around a table' },
  'about-hero': placeholder(1200, 780),
  'sap-article': { src: '/images/services.webp', width: 433, height: 332, alt: 'A technology professional in front of a bank of screens' },
  'sap-article-support': placeholder(760, 420),
  'omar-lahbabi': placeholder(800, 675),
  'zine-megzari': placeholder(800, 675),
};

export const getMedia = (id: string): Media => media[id] ?? placeholder(1200, 770);
