import { capabilities, industries, services } from '../content/directories';
import { articles, caseStudies } from '../content/editorial';
import { jobs, team, testimonials } from '../content/site';

const directories = { services, capabilities, industries };
export type Directory = keyof typeof directories;

export const previewContent = !import.meta.env.SITE || import.meta.env.PUBLIC_CONTENT_PREVIEW === 'true';

export const getDirectory = (kind: Directory) => directories[kind];
export const directoryEntryHref = (kind: Directory, slug: string) => `/${kind}/${slug}`;
export const tabLink = (kind: Directory, slug: string) => `/${kind}?tab=${slug}`;
export const getArticle = (slug: string) => getArticles().find(item => item.slug === slug);
export const getCase = (slug: string) => getCases().find(item => item.slug === slug);
export const getArticles = () => articles.filter(item => item.status === 'approved' || previewContent);
export const getCases = () => caseStudies.filter(item => item.status === 'approved' || previewContent);
export const getJobs = () => jobs.filter(item => item.status === 'approved');
export const getTeam = () => team.filter(item => item.status === 'approved');
export const getTestimonials = () => testimonials.filter(item => item.status === 'approved');
export const caseHref = (slug: string) => `/insights/case-studies/${slug}`;
export const caseLibraryHref = '/insights?type=case#library';
export const articleHref = (slug: string) => `/insights/${slug}`;
export const capabilityLabel = (slug: string) => capabilities.find(item => item.slug === slug)?.label ?? '';
export const serviceLabel = (slug: string) => services.find(item => item.slug === slug)?.label ?? '';
