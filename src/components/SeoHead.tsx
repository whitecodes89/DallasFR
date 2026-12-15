import { useEffect } from 'react';
import {
  buildCanonicalUrl,
  buildStructuredDataGraph,
  type SeoStructuredDataOptions,
} from '../utils/seo';

interface SeoHeadProps extends Omit<SeoStructuredDataOptions, 'origin'> {}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let meta = document.querySelector(`meta[${attribute}="${key}"]`) as HTMLMetaElement | null;
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  breadcrumbs,
  serviceSchema,
  faqs,
}: SeoHeadProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = buildCanonicalUrl(path, origin);

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const jsonLd = buildStructuredDataGraph({
      title,
      description,
      path,
      origin,
      breadcrumbs,
      serviceSchema,
      faqs,
    });

    const scriptId = 'page-structured-data';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [title, description, path, breadcrumbs, serviceSchema, faqs]);

  return null;
}
