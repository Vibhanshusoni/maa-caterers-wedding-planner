import React from 'react';
import { ArrowRight, CheckCircle2, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { QuickEnquiry } from '@/components/QuickEnquiry';
import { locationLandings, serviceLandings, type LocationLanding, type ServiceLanding } from '@/data/landing-content';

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
  return (
    <section className="border-t border-border/60 bg-secondary/30 py-14">
      <div className="container mx-auto px-4">
        <div className="mb-7">
          <p className="text-xs uppercase tracking-[0.22em] text-primary">Explore more</p>
          <h2 className="mt-2 text-2xl font-serif font-bold text-foreground">Catering services and service areas</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {serviceLandings.filter((service) => service.path !== currentPath).map((service) => (
            <Link key={service.path} href={service.path} className="rounded-lg border border-border bg-card p-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              {service.shortName} in Jabalpur
            </Link>
          ))}
          {locationLandings.filter((city) => `/wedding-caterers-in-${city.slug}` !== currentPath).map((city) => (
            <Link key={city.slug} href={`/wedding-caterers-in-${city.slug}`} className="rounded-lg border border-border bg-card p-3 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary">
              Wedding caterers in {city.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LocationLandingPage({ city }: { city: LocationLanding }) {
  const currentPath = `/wedding-caterers-in-${city.slug}`;
  return (
    <div>
      <section className="relative overflow-hidden border-b border-primary/20 bg-secondary/40 py-16 md:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/.16),transparent_50%)]" />
        <div className="container relative mx-auto grid gap-10 px-4 lg:grid-cols-[1.15fr_.85fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-background/70 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-primary">
              <MapPin className="h-3.5 w-3.5" /> {city.region}
            </div>
            <h1 className="max-w-3xl text-4xl font-serif font-bold leading-tight text-foreground md:text-6xl">
              Wedding caterers in <span className="gold-gradient-text">{city.name}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{city.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book"><Button className="gold-shimmer gap-2"><MessageCircle className="h-4 w-4" />Start an enquiry</Button></Link>
              <a href="tel:+918120327181"><Button variant="outline">Call +91 8120327181</Button></a>
            </div>
          </div>
          <QuickEnquiry compact />
        </div>
      </section>

      <main className="container mx-auto grid gap-12 px-4 py-16 lg:grid-cols-[1fr_360px]">
        <article className="space-y-12">
          <section>
            <h2 className="text-3xl font-serif font-bold text-foreground">Plan your {city.name} event with a clear brief</h2>
            <p className="mt-4 leading-8 text-muted-foreground">{city.planningFocus}</p>
          </section>
          <section>
            <h2 className="text-3xl font-serif font-bold text-foreground">Events to discuss</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {city.eventExamples.map((event) => <div key={event} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{event}</div>)}
            </div>
          </section>
          <section className="rounded-2xl border border-primary/25 bg-primary/5 p-6">
            <h2 className="text-2xl font-serif font-bold text-foreground">Local coordination note</h2>
            <p className="mt-3 leading-7 text-muted-foreground">{city.coordinationNote}</p>
            <p className="mt-4 rounded-lg border border-dashed border-primary/40 bg-background/60 p-4 text-sm leading-6 text-muted-foreground"><strong className="text-primary">Business detail to confirm:</strong> [PLACEHOLDER: add the approved travel radius, delivery areas, minimum guest count, travel charges and setup timing for {city.name}.]</p>
          </section>
          <section>
            <h2 className="mb-5 text-3xl font-serif font-bold text-foreground">FAQs about catering in {city.name}</h2>
            <FAQList faqs={city.faqs} />
          </section>
        </article>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Next step</p>
            <h2 className="mt-2 text-2xl font-serif font-bold text-foreground">Share your date and venue</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">The team can confirm availability and discuss the right scope after reviewing your event details.</p>
            <Link href="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Contact Maa Caterers <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="rounded-2xl border border-primary/25 bg-secondary/40 p-6">
            <h2 className="text-xl font-serif font-bold text-foreground">Jabalpur base</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">Maa Caterers &amp; Wedding Planner is based in Jabalpur, Madhya Pradesh. Service availability outside Jabalpur should be confirmed for the event.</p>
            <Link href="/about" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">About the business <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </aside>
      </main>
      <RelatedLinks currentPath={currentPath} />
    </div>
  );
}

export function ServiceLandingPage({ service }: { service: ServiceLanding }) {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-primary/20 bg-secondary/40 py-16 md:py-24">
        <div className="container relative mx-auto grid gap-10 px-4 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Maa Caterers &amp; Wedding Planner</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-serif font-bold leading-tight text-foreground md:text-6xl">{service.name}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">{service.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/book"><Button className="gold-shimmer">Plan your event</Button></Link>
              <a href="tel:+918120327181"><Button variant="outline">Call +91 8120327181</Button></a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-primary/25 shadow-xl shadow-primary/10">
            <img src={service.image} alt={`${service.name} event setup`} width={service.imageWidth} height={service.imageHeight} loading="eager" className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
      </section>
      <main className="container mx-auto grid gap-12 px-4 py-16 lg:grid-cols-[1fr_360px]">
        <article className="space-y-12">
          {service.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-3xl font-serif font-bold text-foreground">{section.title}</h2>
              <p className="mt-4 leading-8 text-muted-foreground">{section.body}</p>
            </section>
          ))}
          <section>
            <h2 className="text-3xl font-serif font-bold text-foreground">What to include in your enquiry</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {service.checklist.map((item) => <li key={item} className="flex gap-3 rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{item}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="mb-5 text-3xl font-serif font-bold text-foreground">Frequently asked questions</h2>
            <FAQList faqs={service.faqs} />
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