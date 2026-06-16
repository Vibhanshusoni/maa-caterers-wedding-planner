import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Gallery() {
  const { t } = useLanguage();

  const categories = [
    { titleKey: 'gallery.wedding',    img: '/images/service-wedding.png' },
    { titleKey: 'gallery.corporate',  img: '/images/service-corporate.png' },
    { titleKey: 'gallery.birthday',   img: '/images/service-birthday.png' },
    { titleKey: 'gallery.temple',     img: '/images/service-temple.png' },
    { titleKey: 'gallery.bhandara',   img: '/images/service-bhandara.png' },
    { titleKey: 'gallery.outdoor',    img: '/images/service-outdoor.png' },
    { titleKey: 'gallery.reception',  img: '/images/service-reception.png' },
    { titleKey: 'gallery.engagement', img: '/images/service-engagement.png' },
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
            <div className="absolute inset-0 bg-background/40 group-hover:bg-background/10 transition-colors z-10" />
            <img src={item.img} alt={t(item.titleKey)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute bottom-4 left-4 z-20">
              <span className="bg-background/80 backdrop-blur text-foreground px-3 py-1 rounded text-sm font-medium border border-primary/30">
                {t(item.titleKey)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
