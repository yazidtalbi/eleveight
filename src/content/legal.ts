import type { RichBlock } from './models';
export const legalPages: Record<string, { title: string; description: string; blocks: RichBlock[] }> = {
  'legal-notice': {
    title: 'Legal notice', description: 'Publisher and hosting information for the Eleveight website preview.',
    blocks: [
      { type: 'paragraph', text: 'Eleveight is preparing the legal notice for this website. Publisher details and hosting information will be added after review.' },
    ],
  },
  'privacy-policy': {
    title: 'Privacy policy', description: 'Information about the Eleveight website preview and its forms.',
    blocks: [
      { type: 'paragraph', text: 'This preview checks the contact and application forms in your browser. It sends no form details or files to Eleveight.' },
      { type: 'paragraph', text: 'The policy for the live website is pending review.' },
    ],
  },
  'cookies': {
    title: 'Cookies', description: 'Cookie information for the Eleveight website preview.',
    blocks: [
      { type: 'paragraph', text: 'The website preview uses no analytics or advertising cookies.' },
      { type: 'paragraph', text: 'The cookie notice for the live website is pending review.' },
    ],
  },
  'diversity-and-inclusion': {
    title: 'Diversity and inclusion', description: 'Eleveight’s diversity and inclusion statement.',
    blocks: [
      { type: 'paragraph', text: 'Eleveight’s diversity and inclusion statement is pending review.' },
    ],
  },
};
