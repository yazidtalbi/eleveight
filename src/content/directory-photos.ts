import type { Media } from './models';

// Temporary photography from https://www.pexels.com/photo/{id}/.
// These images use the license at https://www.pexels.com/license/.
const photo = (id: number, alt: string, position?: string): Media => ({
  src: `/images/directory/${id}.webp`,
  small: `/images/directory/${id}-small.webp`,
  width: 1440,
  height: 960,
  alt,
  position,
});

export const directoryPhotos = {
  'services-hero': photo(5945809, 'Colleagues reviewing documents around a meeting table'),
  'capabilities-hero': photo(4682187, 'Rows of network cables connected to a patch panel'),
  'industries-hero': photo(32845683, 'Three workers in blue safety gear talking inside a steel factory'),
  staffing: photo(36766682, 'Two business professionals in discussion', 'center 42%'),
  consulting: photo(4872033, 'A consultant presenting a chart to colleagues'),
  delivery: photo(32866726, 'A team collaborating around a laptop in a studio'),
  'change-transformation': photo(7651717, 'A team working through ideas together in a meeting room'),
  'business-applications': photo(7731371, 'A person pointing to information on a laptop screen'),
  'architecture-strategy': photo(19784799, 'A row of glass fins along a modern office building'),
  'data-ai': photo(4974920, 'Two colleagues reviewing information on a monitor'),
  'cloud-technology': photo(4508751, 'Rows of servers in a data centre'),
  'cybersecurity-risk': photo(5073493, 'A close-up of network connections on server hardware'),
  'industrial-energy': photo(32845694, 'An engineer using a tablet on a factory floor'),
  'technology-telecoms': photo(6466141, 'Network equipment and cabling in a server rack'),
  consumer: photo(7451936, 'A bright aisle in a modern supermarket'),
  'financial-services': photo(7681085, 'Two colleagues reviewing financial documents at a table'),
  'public-sector': photo(1837726, 'White staircases and bookshelves inside Stuttgart City Library'),
  'private-equity-venture-capital': photo(3626622, 'Colleagues meeting in a glass-walled conference room', 'center 65%'),
};
