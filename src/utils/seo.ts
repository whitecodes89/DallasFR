import { SITE_CONFIG } from '../config/siteConfig';
import type { ServiceFaq } from '../data/servicesData';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface SeoStructuredDataOptions {
  title: string;
  description: string;
  path: string;
  origin?: string;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqs?: ServiceFaq[];
}

const DEFAULT_BASE_PATH =
  typeof import.meta !== 'undefined' && import.meta.env
    ? import.meta.env.BASE_URL
    : '/';

export function buildCanonicalUrl(
  path: string,
  origin?: string,
  basePath: string = DEFAULT_BASE_PATH
): string {
  const cleanOrigin = (
    origin ||
    SITE_CONFIG.company.canonicalBaseUrl ||
    ''
  ).replace(/\/+$/, '');
  const normalizedBase = basePath === '/' ? '' : `/${basePath.replace(/^\/+|\/+$/g, '')}`;
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const fullPath = `${normalizedBase}${normalizedPath}`;
  return cleanOrigin ? `${cleanOrigin}${fullPath}` : fullPath;
}

export function buildStructuredDataGraph(options: SeoStructuredDataOptions) {
  const canonicalUrl = buildCanonicalUrl(options.path, options.origin);
  const rootUrl = buildCanonicalUrl('/', options.origin);

  const areaServed = SITE_CONFIG.serviceAreas.map((area) => ({
    '@type': 'City',
    name: `${area.name}, TX`,
  }));

  // Only include telephone, email, or streetAddress if genuinely configured (never fabricate)
  const localBusinessNode: Record<string, unknown> = {
    '@type': 'GeneralContractor',
    '@id': `${rootUrl}#organization`,
    name: SITE_CONFIG.company.provisionalName,
    description:
      'Residential property reconstruction and repair contractor serving Dallas–Fort Worth homeowners after fire, water, flood, and burst pipe damage.',
    url: rootUrl,
    areaServed: [
      {
        '@type': 'AdministrativeArea',
        name: 'Dallas–Fort Worth Metropolitan Area, Texas',
      },
      ...areaServed,
    ],
  };

  if (SITE_CONFIG.contact.phoneHref) {
    localBusinessNode.telephone = SITE_CONFIG.contact.phoneHref;
  }
  if (SITE_CONFIG.contact.emailHref) {
    localBusinessNode.email = SITE_CONFIG.contact.emailHref;
  }

  const graph: Record<string, unknown>[] = [localBusinessNode];

  if (options.breadcrumbs && options.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: options.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: buildCanonicalUrl(crumb.path, options.origin),
      })),
    });
  }

  if (options.serviceSchema) {
    graph.push({
      '@type': 'Service',
      name: options.serviceSchema.name,
      description: options.serviceSchema.description,
      serviceType: options.serviceSchema.serviceType,
      url: canonicalUrl,
      provider: {
        '@id': `${rootUrl}#organization`,
      },
      areaServed: {
        '@type': 'AdministrativeArea',
        name: 'Dallas–Fort Worth, Texas',
      },
    });
  }

  if (options.faqs && options.faqs.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: options.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
