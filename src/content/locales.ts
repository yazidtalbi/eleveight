import { site } from './site';
import type { Locale } from './models';

const labels: Record<string, string> = {
  '/': 'Accueil', '/services': 'Services', '/capabilities': 'Expertises',
  '/industries': 'Secteurs', '/insights': 'Publications', '/join-us': 'Carrières', '/about-us': 'À propos', '/contact': 'Contact',
  '/legal-notice': 'Mentions légales', '/privacy-policy': 'Confidentialité', '/cookies': 'Cookies',
  'https://www.eleveight-group.com/terms-and-conditions': 'Conditions générales',
  '/diversity-and-inclusion': 'Diversité et inclusion',
};

export const getLocale = (path: string): Locale => path === '/fr' ? 'fr' : 'en';
export const localizedLinks = (links: typeof site.navigation, locale: Locale) => links.map(link => ({
  href: locale === 'fr' && link.href === '/' ? '/fr' : link.href,
  label: locale === 'fr' ? labels[link.href] ?? link.label : link.label,
  hreflang: locale === 'fr' && link.href === '/' ? 'fr' : 'en',
}));
export const homeDescriptionFr = 'Nous vous aidons à relever vos défis technologiques et à concrétiser vos projets avec les compétences dont vous avez besoin.';
