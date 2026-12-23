import React from 'react';
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Phone, MessageCircle, Calendar, Star, Users, Leaf, MapPin, ExternalLink } from 'lucide-react';
import { googleListingUrl, googleReviews } from '@/data/google-profile';
import { locationLandings, serviceLandings, locationNameHi, serviceNameHi } from '@/data/landing-content';

export default function Home() {
  const { t, language } = useLanguage();

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/65 z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/50 z-20" />
          <img
            src="/images/hero-wedding.webp"
            alt="Pure vegetarian wedding catering and banquet setup by Maa Caterers"
            width={1280}
            height={698}
            fetchPriority="high"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container relative z-30 px-4 flex flex-col items-center text-center min-h-[380px] justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/50 bg-black/70 backdrop-blur-sm mb-8">
            <Star className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium tracking-widest text-white uppercase drop-shadow-sm">{t('hero.badge')}</span>
            <Star className="h-4 w-4 text-primary" />
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 gold-gradient-text drop-shadow-2xl">
            {t('hero.title')}
          </h1>

          <p className="text-lg md:text-2xl text-white max-w-3xl mb-12 font-light leading-relaxed drop-shadow-md">
            {t('hero.subtitle')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/book">
              <Button size="lg" className="gold-shimmer h-14 px-8 text-lg font-serif tracking-widest uppercase">
                {t('hero.cta.book')}
              </Button>
            </Link>
            <Link href="/menu">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-serif tracking-widest uppercase border-2 border-primary text-white bg-black/40 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all">
                {t('hero.cta.menu')}
              </Button>
            </Link>
          </div>

          {/* Google Rating + Location */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <a
              href={googleListingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/45 bg-black/65 backdrop-blur-md hover:border-primary/80 transition-colors shadow-sm"
            >
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="h-3.5 w-3.5 fill-primary text-primary" />
                ))}
              </div>
              <span className="text-sm font-bold text-white">4.8</span>
              <span className="text-xs text-white/95 drop-shadow-sm">{t('footer.googleRating')}</span>
            </a>
            <a
              href="https://maps.app.goo.gl/8PLQhS1EzmectqZL7"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/45 bg-black/65 backdrop-blur-md hover:border-primary/80 transition-colors shadow-sm"
            >
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs text-white/95 drop-shadow-sm">{language === 'hi' ? 'जबलपुर, म.प्र.' : 'Jabalpur, MP'}</span>
            </a>
          </div>

          <div className="flex items-center gap-6 mt-12">
            <a href="tel:+918120327181" className="flex items-center gap-2 text-white hover:text-primary transition-colors drop-shadow-md">
              <div className="h-10 w-10 rounded-full border border-primary/50 bg-black/40 flex items-center justify-center">
                <Phone className="h-4 w-4" />
              </div>
              <span className="text-sm tracking-wider uppercase font-medium drop-shadow-sm">{t('hero.cta.call')}</span>
            </a>
            <a href="https://wa.me/918827947091" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-white hover:text-primary transition-colors drop-shadow-md">
              <div className="h-10 w-10 rounded-full border border-primary/50 bg-black/40 flex items-center justify-center">
                <MessageCircle className="h-4 w-4" />
              </div>
              <span className="text-sm tracking-wider uppercase font-medium drop-shadow-sm">{t('hero.cta.whatsapp')}</span>
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-border/50 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {[
              { icon: Calendar, stat: '20+', label: t('stats.years') },
              { icon: Star,     stat: '700+', label: t('stats.events') },
              { icon: Leaf,     stat: '100%', label: t('stats.veg') },
              { icon: Users,    stat: '50+',  label: t('stats.team') },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center gap-4 p-6 rounded-2xl border border-primary/30 bg-card shadow-sm hover:border-primary/50 transition-colors">
                <item.icon className="h-8 w-8 text-primary" />
                <p className="text-4xl font-serif font-bold gold-gradient-text">{item.stat}</p>
                <p className="text-sm tracking-widest uppercase text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-serif font-bold gold-gradient-text mb-4">{t('home.services.title')}</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">{t('home.services.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { titleKey: 'home.service.wedding',   img: '/images/service-wedding-card.webp' },
              { titleKey: 'home.service.corporate',  img: '/images/service-corporate-card.webp' },
              { titleKey: 'home.service.birthday',   img: '/images/service-birthday-card.webp' },
            ].map((service, i) => (
              <Link key={i} href="/services" className="group block relative overflow-hidden rounded-xl border border-primary/20 hover:border-primary/50 transition-all">
                <div className="aspect-[4/3] w-full relative">
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-background/0 transition-colors z-10" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-20" />
                  <img src={service.img} alt={`${t(service.titleKey)} by Maa Caterers`} width={1280} height={896} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute bottom-6 left-6 z-30">
                    <h3 className="text-2xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">{t(service.titleKey)}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-primary-foreground tracking-widest uppercase">
                {t('home.services.viewAll')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Search-friendly service areas */}
      <section className="border-y border-border/50 bg-background py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-primary">{t('home.areas.eyebrow')}</p>
            <h2 className="mt-3 text-3xl font-serif font-bold gold-gradient-text md:text-5xl">{t('home.areas.title')}</h2>
            <p className="mt-4 text-muted-foreground">
              {t('home.areas.subtitle')}
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {serviceLandings.map((service) => (
              <Link key={service.path} href={service.path} className="group rounded-xl border border-primary/20 bg-card p-5 transition-colors hover:border-primary/60">
                <span className="text-lg font-serif font-bold text-foreground group-hover:text-primary">
                  {language === 'hi' ? (serviceNameHi[service.slug]?.name || service.name) : service.name}
                </span>
                <span className="mt-2 flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">{t('home.areas.explore')} <ExternalLink className="h-3 w-3" /></span>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-x-5 gap-y-3">
            {locationLandings.map((city) => (
              <Link key={city.slug} href={`/wedding-caterers-in-${city.slug}`} className="text-sm text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
                {t('home.areas.cityPrefix')} {language === 'hi' ? (locationNameHi[city.slug] || city.name) : city.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Google reviews */}
      <section className="py-24 border-y border-border/50 bg-secondary/40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-primary mb-3">{t('home.reviews.eyebrow')}</p>
              <h2 className="text-3xl md:text-5xl font-serif font-bold gold-gradient-text">{t('home.reviews.title')}</h2>
              <p className="text-muted-foreground max-w-2xl mt-4">{t('home.reviews.subtitle')}</p>
            </div>
            <a
              href={googleListingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-primary hover:underline shrink-0"
            >
              {t('home.reviews.viewAll')} <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {googleReviews.map((review) => (
              <article key={review.name} className="rounded-2xl border border-primary/20 bg-background/70 p-6 shadow-sm">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-1" role="img" aria-label={`${review.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`h-4 w-4 ${star <= review.rating ? 'fill-primary text-primary' : 'text-muted-foreground/30'}`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{t('home.reviews.badge')}</span>
                </div>
                <p className="text-foreground leading-relaxed min-h-24">“{review.review}”</p>
                <p className="mt-6 text-sm font-semibold text-primary">{review.name}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
