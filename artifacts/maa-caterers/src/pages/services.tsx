import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    { titleKey: 'service.wedding.title',     descKey: 'service.wedding.desc',     img: '/images/service-wedding.webp' },
    { titleKey: 'service.planner.title',     descKey: 'service.planner.desc',     img: '/images/hero-wedding.webp' },
    { titleKey: 'service.reception.title',   descKey: 'service.reception.desc',   img: '/images/service-reception.webp' },
    { titleKey: 'service.engagement.title',  descKey: 'service.engagement.desc',  img: '/images/service-engagement.webp' },
    { titleKey: 'service.birthday.title',    descKey: 'service.birthday.desc',    img: '/images/service-birthday.webp' },
    { titleKey: 'service.corporate.title',   descKey: 'service.corporate.desc',   img: '/images/service-corporate.webp' },
    { titleKey: 'service.housewarming.title',descKey: 'service.housewarming.desc',img: '/images/service-housewarming.webp' },
    { titleKey: 'service.outdoor.title',     descKey: 'service.outdoor.desc',     img: '/images/service-outdoor.webp' },
    { titleKey: 'service.bhandara.title',    descKey: 'service.bhandara.desc',    img: '/images/service-bhandara.webp' },
    { titleKey: 'service.temple.title',      descKey: 'service.temple.desc',      img: '/images/service-temple.webp' },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text mb-4">{t('services.title')}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{t('services.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <div key={i} className="group rounded-xl border border-primary/30 bg-card overflow-hidden hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 transition-all">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={service.img} alt={`${t(service.titleKey)} by Maa Caterers`} width={1280} height={896} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-serif font-bold text-foreground mb-2">{t(service.titleKey)}</h3>
              <p className="text-muted-foreground text-sm mb-4">{t(service.descKey)}</p>
              <Link href="/book">
                <Button variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground tracking-widest uppercase">
                  {t('services.bookNow')}
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
