import React, { useState } from 'react';
import { CalendarDays, MessageCircle, Users } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';

const WHATSAPP_NUMBER = '918827947091';

export function QuickEnquiry({ compact = false }: { compact?: boolean }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    city: 'Jabalpur',
    guests: '',
  });

  const update = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const message = [
      'Hello Maa Caterers, I would like an event enquiry.',
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Event date: ${formData.date}`,
      `City: ${formData.city}`,
      `Guests: ${formData.guests}`,
    ].join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={submit} className={`rounded-2xl border border-primary/25 bg-card/80 p-5 shadow-sm ${compact ? '' : 'md:p-6'}`}>
      <div className="mb-4">
        <p className="text-xs uppercase tracking-[0.22em] text-primary">{t('quick.eyebrow')}</p>
        <h2 className="mt-2 text-xl font-serif font-bold text-foreground">{t('quick.title')}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t('quick.subtitle')}</p>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="quick-name">{t('quick.name')}</Label>
          <Input id="quick-name" name="name" value={formData.name} onChange={update} required placeholder={t('quick.namePh')} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="quick-phone">{t('quick.phone')}</Label>
          <Input id="quick-phone" name="phone" type="tel" inputMode="tel" value={formData.phone} onChange={update} required placeholder="+91" />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="quick-date">{t('quick.date')}</Label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input id="quick-date" name="date" type="date" value={formData.date} onChange={update} required className="pl-9" />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="quick-city">{t('quick.city')}</Label>
          <Input id="quick-city" name="city" value={formData.city} onChange={update} required placeholder={t('quick.cityPh')} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="quick-guests">{t('quick.guests')}</Label>
          <div className="relative">
            <Users className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input id="quick-guests" name="guests" type="number" min="1" value={formData.guests} onChange={update} required className="pl-9" placeholder={t('quick.guestsPh')} />
          </div>
        </div>
      </div>
      <button type="submit" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0d7135] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#095426]">
        <MessageCircle className="h-4 w-4" />
        {t('quick.submit')}
      </button>
    </form>
  );
}