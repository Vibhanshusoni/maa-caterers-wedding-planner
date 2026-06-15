import React from 'react';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text mb-4">About Us</h1>
      </div>
      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-serif text-primary mb-4">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed">
            Founded in 2005 by Ravindra Mohan Soni, Maa Caterers & Wedding Planner has grown from a humble local service to Jabalpur's premier luxury catering brand. With 20+ years of excellence and over 700 successful events, we bring the grandeur of a royal banquet to every occasion. Our foundation is built on pure vegetarian culinary traditions, meticulous planning, and an unwavering commitment to hospitality.
          </p>
        </section>
        
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-6 border border-primary/20 rounded-xl bg-background/50">
            <h3 className="text-3xl font-serif font-bold gold-gradient-text mb-2">20+</h3>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Years Experience</p>
          </div>
          <div className="p-6 border border-primary/20 rounded-xl bg-background/50">
            <h3 className="text-3xl font-serif font-bold gold-gradient-text mb-2">700+</h3>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Successful Events</p>
          </div>
          <div className="p-6 border border-primary/20 rounded-xl bg-background/50">
            <h3 className="text-3xl font-serif font-bold gold-gradient-text mb-2">100%</h3>
            <p className="text-muted-foreground uppercase tracking-widest text-sm">Pure Vegetarian</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-serif text-primary mb-4">Mission, Vision, Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border border-border rounded-lg bg-card">
              <h3 className="font-bold mb-2">Mission</h3>
              <p className="text-sm text-muted-foreground">To deliver unforgettable culinary and event experiences with impeccable service.</p>
            </div>
            <div className="p-6 border border-border rounded-lg bg-card">
              <h3 className="font-bold mb-2">Vision</h3>
              <p className="text-sm text-muted-foreground">To be the most trusted luxury catering and event planning brand in Central India.</p>
            </div>
            <div className="p-6 border border-border rounded-lg bg-card">
              <h3 className="font-bold mb-2">Values</h3>
              <p className="text-sm text-muted-foreground">Purity, Professionalism, Passion, and a Personal touch in everything we do.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
