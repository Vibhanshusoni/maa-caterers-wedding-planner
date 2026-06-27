import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text mb-4">{t('about.title')}</h1>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-serif text-primary mb-4">{t('about.story.title')}</h2>
          <p className="text-muted-foreground leading-relaxed">{t('about.story.text')}</p>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 border border-primary/35 rounded-xl bg-card shadow-sm">
            <h3 className="text-3xl font-serif font-bold gold-gradient-text mb-2">20+</h3>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">{t('about.stat.years')}</p>
          </div>
          <div className="p-6 border border-primary/35 rounded-xl bg-card shadow-sm">
            <h3 className="text-3xl font-serif font-bold gold-gradient-text mb-2">700+</h3>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">{t('about.stat.events')}</p>
          </div>
          <div className="p-6 border border-primary/35 rounded-xl bg-card shadow-sm">
            <h3 className="text-3xl font-serif font-bold gold-gradient-text mb-2">100%</h3>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">{t('about.stat.veg')}</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif text-primary mb-4">{t('about.mvv.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border border-border rounded-lg bg-card">
              <h3 className="font-bold mb-2 text-primary">{t('about.mission.title')}</h3>
              <p className="text-sm text-muted-foreground">{t('about.mission.text')}</p>
            </div>
            <div className="p-6 border border-border rounded-lg bg-card">
              <h3 className="font-bold mb-2 text-primary">{t('about.vision.title')}</h3>
              <p className="text-sm text-muted-foreground">{t('about.vision.text')}</p>
            </div>
            <div className="p-6 border border-border rounded-lg bg-card">
              <h3 className="font-bold mb-2 text-primary">{t('about.values.title')}</h3>
              <p className="text-sm text-muted-foreground">{t('about.values.text')}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
