export type Locale = 'en' | 'fr';
export type Publication = 'approved' | 'draft';
export type Link = { label: string; href: string };
export type SEO = { title: string; description: string; social?: string };
export type Media = {
  src?: string;
  small?: string;
  alt: string;
  width: number;
  height: number;
  position?: string;
};
export type RichBlock =
  | { type: 'paragraph' | 'heading' | 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; media: string; caption?: string };
export type Metric = { id?: string; label: string; value: string; previewValue?: string; status: Publication };
export type Entry = {
  slug: string;
  label: string;
  heading: string;
  intro: string;
  media: string;
  sections: { title: string; layout?: 'specialists' | 'scope' | 'process'; items: { title?: string; text: string; summary?: string }[] }[];
  cases?: string[];
  capabilities?: string[];
  related?: string[];
  contactLabel?: string;
};
export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  topic: string;
  kind: 'article' | 'news';
  media: string;
  body: RichBlock[];
  pdf?: string;
  takeaways?: string[];
  author?: string;
  date?: string;
  related?: string[];
  status: Publication;
  seo?: SEO;
};
export type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  intro: string;
  card?: {
    title: string;
    subtitle?: string;
    artwork?: 'services' | 'industries' | 'capabilities';
    media?: string;
    landscape?: string;
  };
  writtenBy?: { name: string; role: string }[];
  sector: string;
  scope: string;
  media: string;
  body: { challenge: string; solution: string; results: string };
  pdf?: string;
  metrics: Metric[];
  services: string[];
  capabilities: string[];
  status: Publication;
  seo?: SEO;
};
export type Job = {
  slug: string;
  title: string;
  location: string;
  contract: string;
  capability: string;
  description: string;
  application: string;
  datePosted?: string;
  validThrough?: string;
  status: Publication;
};
export type Person = {
  id: string;
  name: string;
  role: string;
  bio?: string;
  media?: string;
  status: Publication;
};
export type Testimonial = { id: string; person: string; quote: string; status: Publication };
export type Office = { id: string; city: string; country: string; media: string; address?: string };
export type PageSection =
  | { type: 'hero'; title: string; intro?: string; media?: string }
  | { type: 'text'; title?: string; body: RichBlock[] }
  | { type: 'imageText'; title: string; text: string; media: string; link?: Link }
  | { type: 'metrics'; items: Metric[] }
  | { type: 'logos' }
  | { type: 'features'; title: string; items: { title: string; text: string }[] }
  | { type: 'tabs'; collection: 'services' | 'capabilities' | 'industries' }
  | { type: 'cases'; slugs?: string[] }
  | { type: 'related'; slugs: string[] }
  | { type: 'testimonials' }
  | { type: 'cta'; title: string; text?: string; link?: Link }
  | { type: 'contact' };
export type Page = { id: string; locale: Locale; seo: SEO; sections: PageSection[] };
