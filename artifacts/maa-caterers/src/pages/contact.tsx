import React, { useState } from 'react';
import { useSubmitContact } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Phone, Mail, Loader2 } from 'lucide-react';

export default function Contact() {
  const { toast } = useToast();
  const submitContact = useSubmitContact();
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitContact.mutateAsync({ data: formData });
      toast({ title: "Message sent!", description: "We will get back to you shortly." });
      setFormData({ name: '', mobile: '', email: '', message: '' });
    } catch (error) {
      toast({ title: "Error", description: "Failed to send message.", variant: "destructive" });
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text mb-4">Contact Us</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">Get in touch to plan your next extraordinary event.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        <div className="space-y-8">
          <div className="flex gap-4">
            <div className="mt-1"><MapPin className="h-6 w-6 text-primary" /></div>
            <div>
              <h3 className="font-bold text-lg">Address</h3>
              <p className="text-muted-foreground">Amkhera, Kudwari, Near Khermai Mandir, Ward No. 74, Jabalpur, MP 482004</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="mt-1"><Phone className="h-6 w-6 text-primary" /></div>
            <div>
              <h3 className="font-bold text-lg">Phone</h3>
              <p className="text-muted-foreground">+91 8120327181<br />+91 8827947091 (WhatsApp)</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="mt-1"><Mail className="h-6 w-6 text-primary" /></div>
            <div>
              <h3 className="font-bold text-lg">Email</h3>
              <p className="text-muted-foreground">ravindramohansoni@gmail.com</p>
            </div>
          </div>
          <div className="aspect-video w-full rounded-xl overflow-hidden border border-border">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117361.35467645014!2d79.8654921648053!3d23.1831388657683!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3981ae3a1a1f0a8b%3A0xc1b94420ce07ed!2sJabalpur%2C%20Madhya%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-8">
          <h2 className="text-2xl font-serif text-primary mb-6">Send us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label>Name</Label>
              <Input name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label>Mobile</Label>
              <Input name="mobile" value={formData.mobile} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input name="email" type="email" value={formData.email} onChange={handleChange} />
            </div>
            <div className="space-y-2">
              <Label>Message</Label>
              <Textarea name="message" value={formData.message} onChange={handleChange} required rows={4} />
            </div>
            <Button type="submit" className="w-full gold-shimmer" disabled={submitContact.isPending}>
              {submitContact.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
