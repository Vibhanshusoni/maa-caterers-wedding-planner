import { googleListingUrl } from '@/data/google-profile';
import { locationLandings, serviceLandings, type LandingFaq } from '@/data/landing-content';

export const SITE_URL = 'https://maa-caterers-wedding-planner-nwm1-beige.vercel.app';
export const SITE_NAME = 'Maa Caterers & Wedding Planner';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/google/google-cover.webp`;
export const SITE_TELEPHONE = '+918120327181';
export const SITE_EMAIL = 'ravindramohansoni@gmail.com';
export const SITE_ADDRESS = 'Amkhera, Kudwari, Near Khermai Mandir, Ward No. 74, Jabalpur, MP 482004';

export type SeoConfig = {
  title: string;
  description: string;
  path: string;
  image?: string;
  noIndex?: boolean;
  faqs?: LandingFaq[];
  showAggregateRating?: boolean;
};

const publicSeo: Record<string, Omit<SeoConfig, 'path'>> = {
  '/': {
    title: 'Maa Caterers & Wedding Planner | Wedding Caterers in Jabalpur',
    description: 'Maa Caterers & Wedding Planner offers pure vegetarian wedding catering, event planning and party menus in Jabalpur, Madhya Pradesh. Enquire for your date.',
    showAggregateRating: true,
  },
  '/services': {
    title: 'Catering & Wedding Planning Services | Jabalpur',
    description: 'Explore wedding catering, party food, corporate events, decoration and wedding planning services from Maa Caterers in Jabalpur.',
  },
  '/menu': {
    title: 'Pure Vegetarian Catering Menu | Maa Caterers Jabalpur',
    description: 'Browse the Maa Caterers menu selection for pure vegetarian weddings, parties, family functions and corporate events in Jabalpur.',
  },
  '/book': {
    title: 'Book Catering for Your Event in Jabalpur',
    description: 'Share your event date, venue, guests and menu preferences with Maa Caterers to begin planning catering in Jabalpur and nearby areas.',
  },
  '/gallery': {
    title: 'Catering & Wedding Event Gallery | Jabalpur',
    description: 'See catering, wedding and event moments from Maa Caterers & Wedding Planner in Jabalpur, including photos from the official Google listing.',
  },
  '/about': {
    title: 'About Maa Caterers & Wedding Planner | Jabalpur',
    description: 'Learn about Maa Caterers & Wedding Planner, a pure vegetarian catering and event planning business serving Jabalpur, Madhya Pradesh.',
  },
  '/contact': {
    title: 'Contact Wedding Caterers in Jabalpur',
    description: 'Contact Maa Caterers in Jabalpur for wedding catering, pure vegetarian menus, event planning, party catering and date availability.',
  },
};

const serviceByPath = new Map(serviceLandings.map((service) => [service.path, service]));
const locationByPath = new Map(locationLandings.map((city) => [`/wedding-caterers-in-${city.slug}`, city]));

export const allPublicPaths = [
  ...Object.keys(publicSeo),
  ...serviceLandings.map((service) => service.path),
  ...locationLandings.map((city) => `/wedding-caterers-in-${city.slug}`),
];

function businessSchema(includeAggregateRating: boolean) {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'FoodEstablishment'],
    '@id': `${SITE_URL}/#business`,
    name: SITE_NAME,
    description: 'Pure vegetarian catering and wedding planning for events in Jabalpur and Madhya Pradesh.',
    url: SITE_URL,
    image: DEFAULT_OG_IMAGE,
    telephone: SITE_TELEPHONE,
    email: SITE_EMAIL,
    servesCuisine: 'Pure vegetarian',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Amkhera, Kudwari, Near Khermai Mandir, Ward No. 74',
      addressLocality: 'Jabalpur',
      addressRegion: 'Madhya Pradesh',
      postalCode: '482004',
      addressCountry: 'IN',
    },
    areaServed: locationLandings.map((city) => ({
      '@type': 'City',
      name: city.name,
      addressRegion: 'Madhya Pradesh',
      addressCountry: 'IN',
    })),
    sameAs: [googleListingUrl],
    ...(includeAggregateRating
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.8',
            reviewCount: '11',
            bestRating: '5',
          },
        }
      : {}),
  };
}

function faqSchema(faqs: LandingFaq[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function getJsonLd(config: SeoConfig) {
  const graph: Record<string, unknown>[] = [
    businessSchema(Boolean(config.showAggregateRating)),
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      inLanguage: 'en-IN',
    },
  ];

  if (config.faqs?.length) {
    graph.push(faqSchema(config.faqs));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph.map((item) => ({
      ...item,
      ...(item['@type'] === 'WebSite' ? { url: `${SITE_URL}${config.path}` } : {}),
    })),
  };
}

export function getSeoConfig(pathname: string): SeoConfig {
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const base = publicSeo[normalizedPath];

  if (base) {
    return { ...base, path: normalizedPath };
  }

  const service = serviceByPath.get(normalizedPath);
  if (service) {
    return {
      title: `${service.name} | Maa Caterers`,
      description: `${service.intro.slice(0, 145).replace(/[.!?]$/, '')}. Enquire with Maa Caterers.`,
      path: normalizedPath,
      image: service.image,
      faqs: service.faqs,
    };
  }

  const city = locationByPath.get(normalizedPath);
  if (city) {
    return {
      title: `Wedding Caterers in ${city.name} | Maa Caterers`,
      description: `${city.intro.slice(0, 145).replace(/[.!?]$/, '')}. Enquire for your ${city.name} event.`,
      path: normalizedPath,
      faqs: city.faqs,
    };
  }

  return {
    title: 'Maa Caterers & Wedding Planner | Jabalpur',
    description: 'Pure vegetarian catering and wedding planning for celebrations in Jabalpur and Madhya Pradesh.',
    path: normalizedPath,
    noIndex: true,
  };
}