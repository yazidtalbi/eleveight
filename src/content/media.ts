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
  'case-s4hana-global-rollout': { src: '/images/case-studies/s4hana-industrial.jpg', width: 1800, height: 1200, alt: 'Steel coils in an industrial warehouse' },
  'case-servicenow-deployments': { src: '/images/insights/server-room.jpg', width: 1800, height: 1200, alt: 'Server room in cool light' },
  'insight-container-port': { src: '/images/insights/container-port.jpg', width: 1800, height: 1200, alt: 'Container port at sunset' },
  'insight-server-room': { src: '/images/insights/server-room.jpg', width: 1800, height: 1200, alt: 'Server room in cool light' },
  'insight-team-meeting': { src: '/images/insights/team-meeting.jpg', width: 1800, height: 1200, alt: 'Colleagues collaborating around a table' },
  'insight-hiring-interview': { src: '/images/insights/hiring-interview.jpg', width: 1800, height: 1200, alt: 'Recruiter and candidate reviewing an application' },
  'insight-ai-agents-production': { src: '/images/insights/ai-agents-production.jpg', width: 1800, height: 1200, alt: 'AI microchip on a circuit board' },
  'insight-digital-transformation-2027': { src: '/images/insights/digital-transformation-2027.jpg', width: 1800, height: 1200, alt: 'Colleagues working at computers' },
  'insight-dynamics-365-agent-billing': { src: '/images/insights/dynamics-365-agent-billing.jpg', width: 1800, height: 1200, alt: 'Colleagues working on a laptop' },
  'insight-eu-ai-act-omnibus': { src: '/images/insights/eu-ai-act-omnibus.jpg', width: 1800, height: 1200, alt: 'Colleagues working together at a table' },
  'insight-morocco-digital-talent': { src: '/images/insights/morocco-digital-talent.jpg', width: 1800, height: 1200, alt: 'Office buildings in Casablanca' },
  'insight-palantir-platform-releases-2026': { src: '/images/insights/palantir-platform-releases-2026.jpg', width: 1800, height: 1200, alt: 'Laptop displaying computer code' },
  'insight-sap-s4hana-rollouts-2026': { src: '/images/insights/sap-s4hana-rollouts-2026.jpg', width: 1800, height: 1200, alt: 'Technology team in an office' },
  'insight-sap-consultant-careers-ecc-2027': { src: '/images/insights/sap-consultant-careers-ecc-2027.jpg', width: 1800, height: 1200, alt: 'Technology professional working at a computer' },
  'insight-sap-q3-2026-cloud': { src: '/images/insights/sap-q3-2026-cloud.jpg', width: 1800, height: 1200, alt: 'People working in a modern office' },
  'insight-servicenow-q3-2026-ai': { src: '/images/insights/servicenow-q3-2026-ai.jpg', width: 1800, height: 1200, alt: 'People working at computer monitors' },
  'insight-talent-shortage-ai-skills-2026': { src: '/images/insights/talent-shortage-ai-skills-2026.jpg', width: 1800, height: 1200, alt: 'Team working on computers in an office' },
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
