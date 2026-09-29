import { useEffect } from 'react';
import { getJsonLd, getSeoConfig, SITE_URL } from '@/data/seo';

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    element.dataset.seoManaged = 'true';
    document.head.appendChild(element);
  }
  element.content = content;
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    link.dataset.seoManaged = 'true';
    document.head.appendChild(link);
  }
  link.href = href;
}

export function SEO({ pathname }: { pathname: string }) {
  useEffect(() => {
    const config = getSeoConfig(pathname);
    const canonical = `${SITE_URL}${config.path === '/' ? '/' : config.path}`;
    const image = config.image?.startsWith('http') ? config.image : `${SITE_URL}${config.image ?? '/images/google/google-cover.webp'}`;

    document.title = config.title;
    document.documentElement.lang = 'en-IN';
    upsertMeta('name', 'description', config.description);
    upsertMeta('name', 'robots', config.noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.description);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', 'Maa Caterers & Wedding Planner');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.description);
    upsertMeta('name', 'twitter:image', image);
    upsertCanonical(canonical);

    const existingSchema = document.head.querySelector<HTMLScriptElement>('script[data-seo-jsonld]');
    const schema = existingSchema ?? document.createElement('script');
    schema.type = 'application/ld+json';
    schema.dataset.seoJsonld = 'true';
    schema.textContent = JSON.stringify(getJsonLd(config));
    if (!existingSchema) document.head.appendChild(schema);
  }, [pathname]);

  return null;
}