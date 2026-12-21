import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { QuickEnquiry } from '@/components/QuickEnquiry';
import { useLanguage } from '@/contexts/LanguageContext';
import { locationLandings, locationNameHi, serviceLandings, type LocationLanding, type ServiceLanding } from '@/data/landing-content';
import { getLocationLandingHi, getServiceLandingHi, serviceLandingsHi } from '@/data/landing-content-hi';

function FAQList({ faqs }: { faqs: ServiceLanding['faqs'] }) {
  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <details key={faq.question} className="group rounded-xl border border-border bg-card px-5 py-4">
          <summary className="cursor-pointer list-none pr-8 font-semibold text-foreground marker:hidden">
            <span className="relative block after:absolute after:right-0 after:top-0 after:text-primary after:content-['+'] group-open:after:content-['−']">{faq.question}</span>
          </summary>
          <p className="mt-3 border-t border-border pt-3 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

function RelatedLinks({ currentPath }: { currentPath: string }) {
  const { language } = useLanguage();
  const isHi = language === 'hi';
  return (
    <section className="border-t border-border/60 bg-secondary/30 py-14">
      <div className="container mx-auto px-4">
        <div className="mb-7">
          <p className="text-xs uppercase tracking-[0.22em] text-primary">
            {isHi ? 'और देखें' : 'Explore more'}
          </p>
          <h2 className="mt-2 text-2xl font-serif font-bold text-foreground">
            {isHi ? 'कैटरिंग सेवाएं और सेवा क्षेत्र' : 'Catering services and service areas'}
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {serviceLandings.filter((service) => service.path !== currentPath).map((service) => (
            <Link key={service.path} href={service.path} className="rounded-lg border border-border bg-card p-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              {isHi ? (serviceLandingsHi[service.slug]?.name || service.name) : `${service.shortName} in Jabalpur`}
            </Link>
          ))}
          {locationLandings.filter((city) => `/wedding-caterers-in-${city.slug}` !== currentPath).map((city) => (
            <Link key={city.slug} href={`/wedding-caterers-in-${city.slug}`} className="rounded-lg border border-border bg-card p-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              {isHi ? `${locationNameHi[city.slug] || city.name} में विवाह कैटरर्स` : `Wedding caterers in ${city.name}`}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationLandingPage({ city }: { city: LocationLanding }) {
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const hi = getLocationLandingHi(city);
  const currentPath = `/wedding-caterers-in-${city.slug}`;
  const cityName = isHi ? hi.name : city.name;
  const region = isHi ? hi.region : city.region;
  const intro = isHi ? hi.intro : city.intro;
  const planningFocus = isHi ? hi.planningFocus : city.planningFocus;
  const eventExamples = isHi ? hi.eventExamples : city.eventExamples;
  const coordinationNote = isHi ? hi.coordinationNote : city.coordinationNote;
  const faqs = isHi ? hi.faqs : city.faqs;

  return (
    <div>
      <section className="relative overflow-hidden border-b border-primary/20 bg-secondary/40 py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/.16),transparent_50%)]" />
        <div className="container relative mx-auto grid gap-10 px-4 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/70 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-primary">
              <MapPin className="h-3.5 w-3.5" /> {region}
            </div>
            <h1 className="max-w-3xl text-4xl font-serif font-bold leading-tight text-foreground md:text-6xl">
              {isHi ? (
                <><span className="gold-gradient-text">{cityName}</span> में विवाह कैटरर्स</>
              ) : (
                <>Wedding caterers in <span className="gold-gradient-text">{cityName}</span></>
              )}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book"><Button className="gold-shimmer gap-2"><MessageCircle className="h-4 w-4" />{isHi ? 'पूछताछ शुरू करें' : 'Start an enquiry'}</Button></Link>
              <a href="tel:+918120327181"><Button variant="outline">{isHi ? 'कॉल करें +91 8120327181' : 'Call +91 8120327181'}</Button></a>
            </div>
          </div>
          <QuickEnquiry compact />
        </div>
      </section>

      <main className="container mx-auto grid gap-12 px-4 py-16 lg:grid-cols-[1fr_360px]">
        <article className="space-y-12">
          <section>
            <h2 className="text-3xl font-serif font-bold text-foreground">
              {isHi ? `स्पष्ट विवरण के साथ अपने ${cityName} इवेंट की योजना बनाएं` : `Plan your ${cityName} event with a clear brief`}
            </h2>
            <p className="mt-4 leading-8 text-muted-foreground">{planningFocus}</p>
          </section>
          <section>
            <h2 className="text-3xl font-serif font-bold text-foreground">
              {isHi ? 'आयोजन जिनके लिए आप संपर्क कर सकते हैं' : 'Events to discuss'}
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {eventExamples.map((event) => <div key={event} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{event}</div>)}
            </div>
          </section>
          <section className="rounded-2xl border border-primary/25 bg-primary/5 p-6">
            <h2 className="text-2xl font-serif font-bold text-foreground">
              {isHi ? 'स्थानीय समन्वय नोट' : 'Local coordination note'}
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">{coordinationNote}</p>
            <p className="mt-4 rounded-lg border border-primary/25 bg-background/60 p-4 text-sm leading-6 text-muted-foreground">
              <strong className="text-primary">{isHi ? 'सेवा जानकारी:' : 'Service note:'}</strong>{' '}
              {isHi
                ? `${cityName} के लिए सेवा उपलब्धता, दूरी और सेटअप समय की पुष्टि बुकिंग के समय की जाती है।`
                : `Service availability, travel distance, and setup timing for ${cityName} are confirmed at the time of booking.`}
            </p>
          </section>
          <section>
            <h2 className="mb-5 text-3xl font-serif font-bold text-foreground">
              {isHi ? `${cityName} में कैटरिंग से जुड़े सामान्य प्रश्न` : `FAQs about catering in ${cityName}`}
            </h2>
            <FAQList faqs={faqs} />
          </section>
        </article>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">{isHi ? 'अगला कदम' : 'Next step'}</p>
            <h2 className="mt-2 text-2xl font-serif font-bold text-foreground">{isHi ? 'अपनी तारीख और स्थान साझा करें' : 'Share your date and venue'}</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              {isHi
                ? 'आपकी इवेंट जानकारी की समीक्षा के बाद हमारी टीम उपलब्धता की पुष्टि करेगी और सही योजना पर चर्चा करेगी।'
                : 'The team can confirm availability and discuss the right scope after reviewing your event details.'}
            </p>
            <Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              {isHi ? 'माँ कैटरर्स से संपर्क करें' : 'Contact Maa Caterers'} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-2xl border border-primary/25 bg-secondary/40 p-6">
            <h2 className="text-xl font-serif font-bold text-foreground">{isHi ? 'जबलपुर मुख्य केंद्र' : 'Jabalpur base'}</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {isHi
                ? 'माँ कैटरर्स & वेडिंग प्लानर जबलपुर, मध्य प्रदेश में स्थित है। जबलपुर के बाहर के आयोजनों के लिए उपलब्धता की पुष्टि की जाती है।'
                : 'Maa Caterers & Wedding Planner is based in Jabalpur, Madhya Pradesh. Service availability outside Jabalpur should be confirmed for the event.'}
            </p>
            <Link href="/about" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              {isHi ? 'हमारे बारे में' : 'About the business'} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </main>
      <RelatedLinks currentPath={currentPath} />
    </div>
  );
}

export function ServiceLandingPage({ service }: { service: ServiceLanding }) {
  const { language } = useLanguage();
  const isHi = language === 'hi';
  const hi = getServiceLandingHi(service);
  const name = isHi ? hi.name : service.name;
  const intro = isHi ? hi.intro : service.intro;
  const sections = isHi ? hi.sections : service.sections;
  const checklist = isHi ? hi.checklist : service.checklist;
  const faqs = isHi ? hi.faqs : service.faqs;

  return (
    <div>
      <section className="relative overflow-hidden border-b border-primary/20 bg-secondary/40 py-16 md:py-24">
        <div className="container relative mx-auto grid gap-10 px-4 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-primary">
              {isHi ? 'माँ कैटरर्स एंड वेडिंग प्लानर' : 'Maa Caterers & Wedding Planner'}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-serif font-bold leading-tight text-foreground md:text-6xl">{name}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book"><Button className="gold-shimmer">{isHi ? 'अपना इवेंट प्लान करें' : 'Plan your event'}</Button></Link>
              <a href="tel:+918120327181"><Button variant="outline">{isHi ? 'कॉल करें +91 8120327181' : 'Call +91 8120327181'}</Button></a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-primary/25 shadow-xl shadow-primary/10">
            <img src={service.image} alt={`${name} event setup`} width={service.imageWidth} height={service.imageHeight} loading="eager" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
      </section>
      <main className="container mx-auto grid gap-12 px-4 py-16 lg:grid-cols-[1fr_360px]">
        <article className="space-y-12">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-3xl font-serif font-bold text-foreground">{section.title}</h2>
              <p className="mt-4 leading-8 text-muted-foreground">{section.body}</p>
            </section>
          ))}
          <section>
            <h2 className="text-3xl font-serif font-bold text-foreground">
              {isHi ? 'पूछताछ में क्या जानकारी शामिल करें' : 'What to include in your enquiry'}
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {checklist.map((item) => <li key={item} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="mb-5 text-3xl font-serif font-bold text-foreground">
              {isHi ? 'अक्सर पूछे जाने वाले प्रश्न' : 'Frequently asked questions'}
            </h2>
            <FAQList faqs={faqs} />
          </section>
        </article>
        <aside>
          <QuickEnquiry />
        </aside>
      </main>
      <RelatedLinks currentPath={service.path} />
    </div>
  );
}