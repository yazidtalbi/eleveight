import type { Link, Locale } from '../content/models';
import { homeLabelsFr } from '../content/home-fr';
import { directoryEntryHref, getDirectory, type Directory } from './content';

export type SubmenuLink = Link & { lang?: Locale };

export function getSubmenuLinks(href: string, locale: Locale): SubmenuLink[][] {
  if (href === '/services' || href === '/capabilities' || href === '/industries') {
    const key = href.slice(1) as Directory;
    const links = getDirectory(key).map(item => {
      const french = locale === 'fr' ? homeLabelsFr[item.slug] : undefined;
      return { href: directoryEntryHref(key, item.slug), label: french ?? item.label, lang: french ? 'fr' as const : 'en' as const };
    });
    return links.length > 3 ? [links.slice(0, 3), links.slice(3)] : [links];
  }

  return [];
}
