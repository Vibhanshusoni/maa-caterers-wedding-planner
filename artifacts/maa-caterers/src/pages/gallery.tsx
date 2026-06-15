import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function Gallery() {
  const { t } = useLanguage();

  const categories = [
    { title: "Wedding", img: "/images/service-wedding.png" },
    { title: "Corporate", img: "/images/service-corporate.png" },
    { title: "Birthday", img: "/images/service-birthday.png" },
    { title: "Temple", img: "/images/service-temple.png" },
    { title: "Bhandara", img: "/images/service-bhandara.png" },
    { title: "Outdoor", img: "/images/service-outdoor.png" },
    { title: "Reception", img: "/images/service-reception.png" },
    { title: "Engagement", img: "/images/service-engagement.png" }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text mb-4">Photo Gallery</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">Glimpses of our successful events and luxurious setups.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((item, i) => (
          <div key={i} className="group relative aspect-square overflow-hidden rounded-lg border border-primary/20">
            <div className="absolute inset-0 bg-background/40 group-hover:bg-background/10 transition-colors z-10" />
            <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
            <div className="absolute bottom-4 left-4 z-20">
              <span className="bg-background/80 backdrop-blur text-foreground px-3 py-1 rounded text-sm font-medium border border-primary/30">
                {item.title}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
