import type { Job, Link, Metric, Office, Person, Publication, SEO, Testimonial } from './models';

const clientLogos: { name: string; status: Publication; src?: string; width?: number; height?: number }[] = [
    { name: 'Cepsa', src: '/brand/clients/cepsa.svg', width: 180, height: 49, status: 'draft' },
    { name: 'Gerdau', src: '/brand/clients/gerdau.svg', width: 1474, height: 570, status: 'draft' },
    { name: 'Econocom', src: '/brand/clients/econocom.svg', width: 1541, height: 149, status: 'draft' },
    { name: 'Bolloré Logistics', src: '/brand/clients/bollore-logistics.png', width: 768, height: 316, status: 'draft' },
    { name: 'ECCBC', src: '/brand/clients/eccbc.png', width: 480, height: 451, status: 'draft' },
    { name: 'Banque Populaire (BCP)', src: '/brand/clients/bcp.svg', width: 768, height: 212, status: 'draft' },
  ];

export const site = {
  name: 'Eleveight',
  locale: 'en',
  recruitment: 'https://recruiterflow.com/Eleveight/jobs',
  brand: {
    logo: { src: '/brand/eleveight-logo.png', width: 300, height: 103 },
    social: '/brand/social.jpg',
    favicon: '/brand/eleveight-icon.png',
    world: '/brand/world.svg',
  },
  description: 'We help you navigate complex technology challenges and bring your projects to life with the right expertise and talent.',
  statement: 'We work alongside you to bring the right technology talent into your business. We build tailored talent solutions for your evolving needs.',
  contact: {
    email: 'info@eleveight-group.com',
    phones: ['+33 1 89 71 39 31', '+212 661 45 50 19', '+212 601 90 14 52'],
    linkedIn: 'https://www.linkedin.com/company/eleveightgroup',
    hours: { weekdays: '9:00–18:00' },
  },
  navigation: [
    { label: 'Services', href: '/services' },
    { label: 'Capabilities', href: '/capabilities' },
    { label: 'Industries', href: '/industries' },
    { label: 'Insights', href: '/insights' },
    { label: 'Join us', href: '/join-us' },
    { label: 'About us', href: '/about-us' },
  ] satisfies Link[],
  legal: [
    { label: 'Terms and conditions', href: 'https://www.eleveight-group.com/terms-and-conditions' },
  ] satisfies Link[],
  offices: [
    { id: 'paris', city: 'Paris', country: 'France', media: 'office-paris', address: '7 rue d’Armaillé, 75017 Paris' },
    { id: 'casablanca', city: 'Casablanca', country: 'Morocco', media: 'office-casablanca', address: '290 bd Zoulikha Nassiri, Casablanca' },
  ] satisfies Office[],
  logos: clientLogos,
  technologyLogos: [
    { name: 'SAP', src: '/brand/technologies/sap.svg', width: 412, height: 204 },
    { name: 'Salesforce', src: '/brand/technologies/salesforce.jpg', width: 4000, height: 2250 },
    { name: 'Microsoft Dynamics 365', src: '/brand/technologies/dynamics-365.svg', width: 96, height: 96 },
    { name: 'ServiceNow', src: '/brand/technologies/servicenow.png', width: 960, height: 540 },
    { name: 'Data & AI', src: '/brand/technologies/data-ai.svg', width: 96, height: 96 },
  ],
};

export const statistics: (Metric & { labelFr: string })[] = [
  { id: 'consultants', label: 'Consultants placed', labelFr: 'Consultants placés', value: '', previewValue: '250+', status: 'draft' },
  { label: 'Countries', labelFr: 'Pays', value: '', previewValue: '12', status: 'draft' },
  { id: 'clients', label: 'Clients', labelFr: 'Clients', value: '', previewValue: '45+', status: 'draft' },
];
export const team: Person[] = [
  { id: 'omar-lahbabi', name: 'Omar Lahbabi', role: 'Co-founder', media: 'omar-lahbabi', status: 'approved' },
  { id: 'zine-megzari', name: 'Zine Megzari', role: 'Co-founder', media: 'zine-megzari', status: 'approved' },
];
export const testimonials: Testimonial[] = [];
export const jobs: Job[] = [];

export const pageSEO: Record<string, SEO> = {
  '/': { title: 'Eleveight | Technology consulting and talent', description: site.description },
  '/services': { title: 'Services', description: 'Explore staffing, consulting and technology delivery services from Eleveight.' },
  '/capabilities': { title: 'Capabilities', description: 'Explore six areas of technology expertise, from business applications to data and AI.' },
  '/industries': { title: 'Industries', description: 'Explore the sectors Eleveight serves and the technology expertise we bring to each.' },
  '/insights': { title: 'Insights', description: 'Read Eleveight’s perspectives on technology and explore client projects.' },
  '/join-us': { title: 'Join us', description: 'Explore opportunities at Eleveight and share your profile with our talent team.' },
  '/about-us': { title: 'About us', description: 'Meet Eleveight, a technology consulting and talent company with offices in Paris and Casablanca.' },
  '/contact': { title: 'Contact us', description: 'Discuss a technology project or share your profile with Eleveight.' },
};
