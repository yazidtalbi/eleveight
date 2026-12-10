import type { Link, Locale } from '../content/models';
import { homeLabelsFr } from '../content/home-fr';
import { articleHref, caseHref, directoryEntryHref, getArticles, getCases, getDirectory, type Directory } from './content';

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

  if (href === '/insights') {
    const articles = getArticles().map(item => ({ label: item.title, href: articleHref(item.slug) }));
    const cases = getCases().map(item => ({ label: item.title, href: caseHref(item.slug) }));
    return [[{ label: 'Library', href: '/insights#library' }, ...articles], ...(cases.length ? [cases] : [])];
  }

  return [];
}
