import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ExternalLink } from 'lucide-react';
import { googleListingUrl, googlePhotos } from '@/data/google-profile';

export default function Gallery() {
  const { t, language } = useLanguage();

  const categories = [
    { titleKey: 'gallery.wedding',    img: '/images/service-wedding.webp' },
    { titleKey: 'gallery.corporate',  img: '/images/service-corporate.webp' },
    { titleKey: 'gallery.birthday',   img: '/images/service-birthday.webp' },
    { titleKey: 'gallery.temple',     img: '/images/service-temple.webp' },
    { titleKey: 'gallery.bhandara',   img: '/images/service-bhandara.webp' },
    { titleKey: 'gallery.outdoor',    img: '/images/service-outdoor.webp' },
    { titleKey: 'gallery.reception',  img: '/images/service-reception.webp' },
    { titleKey: 'gallery.engagement', img: '/images/service-engagement.webp' },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text mb-4">{t('gallery.title')}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{t('gallery.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((item, i) => (
          <div key={i} className="group relative aspect-square overflow-hidden rounded-lg border border-primary/20">
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition-colors z-10" />
            <img src={item.img} alt={`${t(item.titleKey)} event setup by Maa Caterers`} width={1280} height={896} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute bottom-4 left-4 z-20">
              <span className="bg-black/60 backdrop-blur text-white px-3 py-1 rounded text-sm font-medium border border-primary/40">
                {t(item.titleKey)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-primary mb-2">{t('gallery.listing.eyebrow')}</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold gold-gradient-text">{t('gallery.listing.title')}</h2>
            <p className="text-muted-foreground mt-2 max-w-2xl">
              {t('gallery.listing.subtitle')}
            </p>
          </div>
          <a
            href={googleListingUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-primary hover:underline shrink-0"
          >
            {t('gallery.listing.view')} <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {googlePhotos.map((photo) => (
            <a
              key={photo.image}
              href={googleListingUrl}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-lg border border-primary/20 bg-muted"
            >
              <img
                src={photo.image}
                alt={photo.alt}
                width={512}
                height={512}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute bottom-2 left-2 right-2 rounded bg-black/65 px-2 py-1 text-[10px] uppercase tracking-wider text-white">
                {language === 'hi'
                  ? (photo.label === 'Google customer photo' ? 'Google ग्राहक फ़ोटो' : 'बिज़नेस प्रोफ़ाइल फ़ोटो')
                  : photo.label}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
