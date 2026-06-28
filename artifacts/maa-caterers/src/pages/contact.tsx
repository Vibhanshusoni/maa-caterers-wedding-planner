import React, { useState } from 'react';
import { useSubmitContact } from '@workspace/api-client-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Phone, Mail, Loader2 } from 'lucide-react';

export default function Contact() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const submitContact = useSubmitContact();
  const [formData, setFormData] = useState({ name: '', mobile: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitContact.mutateAsync({ data: formData });
      toast({ title: t('contact.toast.success.title'), description: t('contact.toast.success.desc') });
      setFormData({ name: '', mobile: '', email: '', message: '' });
    } catch {
      toast({ title: t('contact.toast.error.title'), description: t('contact.toast.error.desc'), variant: 'destructive' });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text mb-4">{t('contact.title')}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{t('contact.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div className="space-y-8">
          <div className="flex gap-4 p-4 rounded-lg border border-border bg-card">
            <div className="mt-1"><MapPin className="h-6 w-6 text-primary shrink-0" /></div>
            <div>
              <h3 className="font-bold text-lg text-foreground">{t('contact.address.title')}</h3>
              <p className="text-muted-foreground">{t('contact.address.text')}</p>
            </div>
          </div>
          <div className="flex gap-4 p-4 rounded-lg border border-border bg-card">
            <div className="mt-1"><Phone className="h-6 w-6 text-primary shrink-0" /></div>
            <div>
              <h3 className="font-bold text-lg text-foreground">{t('contact.phone.title')}</h3>
              <p className="text-muted-foreground">
                +91 8120327181<br />+91 8827947091 (WhatsApp)
              </p>
            </div>
          </div>
          <div className="flex gap-4 p-4 rounded-lg border border-border bg-card">
            <div className="mt-1"><Mail className="h-6 w-6 text-primary shrink-0" /></div>
            <div>
              <h3 className="font-bold text-lg text-foreground">{t('contact.email.title')}</h3>
              <p className="text-muted-foreground">ravindramohansoni@gmail.com</p>
            </div>
          </div>
          <div className="aspect-video w-full rounded-xl overflow-hidden border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3662.0!2d79.932583!3d23.217315!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3981a0e0e0e0e0e0%3A0x0!2sMaa+Caterers+Amkhera+Kudwari+Khermai+Mandir+Ward+74+Jabalpur+482004!5e0!3m2!1sen!2sin!4v1!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="rounded-lg border border-border bg-card p-4 space-y-2">
            <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              Exact Coordinates
            </h4>
            <div className="text-xs text-muted-foreground space-y-1">
              <p className="font-mono text-foreground">23°13'02.3"N 79°55'57.3"E</p>
              <p className="font-mono text-foreground">23.217315, 79.932583</p>
              <p className="font-mono text-foreground">6W8M+W2G Jabalpur, Madhya Pradesh</p>
            </div>
          </div>
          <a
            href="https://maps.app.goo.gl/8PLQhS1EzmectqZL7"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-lg border border-primary bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium text-sm uppercase tracking-wider"
          >
            <MapPin className="h-4 w-4" />
            Get Exact Directions on Google Maps
          </a>
        </div>

        <div className="bg-card border border-border rounded-xl p-8">
          <h2 className="text-2xl font-serif text-primary mb-6">{t('contact.form.title')}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>{t('contact.form.name')}</Label>
              <Input name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label>{t('contact.form.mobile')}</Label>
              <Input name="mobile" value={formData.mobile} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label>{t('contact.form.email')}</Label>
              <Input name="email" type="email" value={formData.email} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label>{t('contact.form.message')}</Label>
              <Textarea name="message" value={formData.message} onChange={handleChange} required rows={4} />
            </div>
            <Button type="submit" className="w-full gold-shimmer" disabled={submitContact.isPending}>
              {submitContact.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {t('contact.form.submit')}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
