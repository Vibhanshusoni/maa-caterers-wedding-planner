import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    { title: "Wedding Catering", img: "/images/service-wedding.png", desc: "A luxurious spread for your special day." },
    { title: "Wedding Planner", img: "/images/hero-wedding.png", desc: "End-to-end planning for a royal wedding." },
    { title: "Reception", img: "/images/service-reception.png", desc: "Opulent presentation for grand receptions." },
    { title: "Engagement", img: "/images/service-engagement.png", desc: "Intimate and luxurious engagement catering." },
    { title: "Birthday Party", img: "/images/service-birthday.png", desc: "Elegant and fun catering for birthdays." },
    { title: "Corporate Events", img: "/images/service-corporate.png", desc: "Professional and sleek corporate catering." },
    { title: "Housewarming", img: "/images/service-housewarming.png", desc: "Traditional food for a warm welcome." },
    { title: "Outdoor Catering", img: "/images/service-outdoor.png", desc: "Beautiful outdoor buffet setups." },
    { title: "Bhandara", img: "/images/service-bhandara.png", desc: "Community food distribution with respect." },
    { title: "Temple Events", img: "/images/service-temple.png", desc: "Sacred and pure vegetarian temple food." }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text mb-4">Our Services</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">We provide premium catering and planning services for all your precious life moments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, i) => (
          <div key={i} className="group rounded-xl border border-primary/20 bg-card overflow-hidden hover:border-primary/50 transition-all">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-serif font-bold text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{service.desc}</p>
              <Link href="/book">
                <Button variant="outline" className="w-full border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground tracking-widest uppercase">
                  Book Now
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
