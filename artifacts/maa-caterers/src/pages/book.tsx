import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCreateBooking } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, Loader2, FileDown, MessageCircle } from 'lucide-react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

// Extend jsPDF type
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

export default function Book() {
  const { selectedItems, totalItems } = useCart();
  const { t, language } = useLanguage();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createBooking = useCreateBooking();

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    customerName: '',
    mobile: '',
    whatsapp: '',
    email: '',
    functionType: '',
    bookingDate: new Date().toISOString().split('T')[0],
    eventDate: '',
    venueName: '',
    venueAddress: '',
    city: 'Jabalpur',
    guestCount: '',
    budgetRange: '',
    specialRequirements: '',
    preferredContactTime: ''
  });
  const [bookingRef, setBookingRef] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      // Format selected menu for API
      const formattedMenu: Record<string, string[]> = {};
      Object.entries(selectedItems).forEach(([catId, items]) => {
        formattedMenu[catId] = items.map(i => i.nameEn);
      });

      const payload = {
        ...formData,
        guestCount: parseInt(formData.guestCount, 10),
        selectedMenu: formattedMenu
      };

      const result = await createBooking.mutateAsync({ data: payload });
      setBookingRef(result.refNumber);
      setStep(5); // Success step
    } catch (error) {
      toast({
        title: "Error submitting booking",
        description: "Please check your details and try again.",
        variant: "destructive"
      });
    }
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Add styling and content
    doc.setFillColor(11, 11, 11);
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(212, 175, 55); // Gold
    doc.setFontSize(24);
    doc.text("Maa Caterers & Wedding Planner", 105, 20, { align: "center" });
    
    doc.setFontSize(12);
    doc.setTextColor(255, 255, 255);
    doc.text(`Booking Reference: ${bookingRef}`, 105, 30, { align: "center" });

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.text("Customer Details", 20, 60);
    
    doc.setFontSize(10);
    doc.text(`Name: ${formData.customerName}`, 20, 70);
    doc.text(`Mobile: ${formData.mobile}`, 20, 75);
    doc.text(`Event Date: ${formData.eventDate}`, 20, 80);
    doc.text(`Guests: ${formData.guestCount}`, 20, 85);
    doc.text(`Venue: ${formData.venueName}, ${formData.city}`, 20, 90);

    // Selected Menu
    doc.setFontSize(14);
    doc.text("Selected Menu", 20, 110);
    
    let yPos = 120;
    Object.entries(selectedItems).forEach(([catId, items]) => {
      if (items.length > 0) {
        doc.setFontSize(11);
        doc.setTextColor(212, 175, 55);
        doc.text(`Category: ${catId}`, 20, yPos);
        yPos += 7;
        
        doc.setTextColor(0, 0, 0);
        doc.setFontSize(10);
        items.forEach(item => {
          doc.text(`• ${item.nameEn}`, 25, yPos);
          yPos += 6;
        });
        yPos += 5;
      }
    });

    doc.save(`Maa_Caterers_Booking_${bookingRef}.pdf`);
  };

  const sendWhatsApp = () => {
    const categories = Object.entries(selectedItems).map(([k, v]) => `${k}: ${v.length} items`).join(", ");
    
    const message = `🙏 *Maa Caterers Booking*\n
Name: ${formData.customerName}
Mobile: ${formData.mobile}
Event: ${formData.functionType}
Date: ${formData.eventDate}
Venue: ${formData.venueName}
Guests: ${formData.guestCount}
Menu: ${categories}
Ref: ${bookingRef}`;

    window.open(`https://wa.me/918827947091?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-serif font-bold gold-gradient-text text-center mb-4">Book Your Event</h1>
        
        {/* Progress Bar */}
        <div className="flex items-center justify-between mt-8 relative">
          <div className="absolute left-0 top-1/2 w-full h-0.5 bg-border -z-10" />
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 ${
              step >= s ? 'bg-primary border-primary text-primary-foreground' : 'bg-background border-border text-muted-foreground'
            }`}>
              {s}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl p-6 md:p-8 shadow-2xl">
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">Customer Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Full Name *</Label>
                <Input name="customerName" value={formData.customerName} onChange={handleInputChange} placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <Label>Mobile Number *</Label>
                <Input name="mobile" value={formData.mobile} onChange={handleInputChange} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="space-y-2">
                <Label>WhatsApp Number</Label>
                <Input name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} placeholder="If different from mobile" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="john@example.com" />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={() => setStep(2)} disabled={!formData.customerName || !formData.mobile}>Next Step</Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">Event Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>Function Type *</Label>
                <Select value={formData.functionType} onValueChange={(v) => handleSelectChange('functionType', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select event type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Wedding">Wedding</SelectItem>
                    <SelectItem value="Reception">Reception</SelectItem>
                    <SelectItem value="Birthday">Birthday</SelectItem>
                    <SelectItem value="Corporate">Corporate Event</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Event Date *</Label>
                <Input name="eventDate" type="date" value={formData.eventDate} onChange={handleInputChange} />
              </div>
              <div className="space-y-2">
                <Label>Guest Count *</Label>
                <Input name="guestCount" type="number" value={formData.guestCount} onChange={handleInputChange} placeholder="e.g. 500" />
              </div>
              <div className="space-y-2">
                <Label>Venue Name</Label>
                <Input name="venueName" value={formData.venueName} onChange={handleInputChange} placeholder="Hotel / Hall Name" />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>Special Requirements</Label>
                <Textarea name="specialRequirements" value={formData.specialRequirements} onChange={handleInputChange} placeholder="Any specific dietary needs or notes?" />
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)} disabled={!formData.functionType || !formData.eventDate || !formData.guestCount}>Next Step</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">Menu Selection</h2>
            <div className="p-6 border border-border rounded-lg bg-background/50 text-center">
              <p className="text-xl font-bold text-foreground mb-2">{totalItems} Dishes Selected</p>
              <p className="text-muted-foreground text-sm mb-6">Review your selection or add more items.</p>
              <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={() => setLocation('/menu')}>Edit Menu</Button>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
              <Button onClick={() => setStep(4)} disabled={totalItems === 0}>Review Booking</Button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">Review & Submit</h2>
            <div className="bg-background/50 p-6 rounded-lg border border-border space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-muted-foreground">Name:</span> {formData.customerName}</div>
                <div><span className="text-muted-foreground">Mobile:</span> {formData.mobile}</div>
                <div><span className="text-muted-foreground">Event:</span> {formData.functionType}</div>
                <div><span className="text-muted-foreground">Date:</span> {formData.eventDate}</div>
                <div><span className="text-muted-foreground">Guests:</span> {formData.guestCount}</div>
                <div><span className="text-muted-foreground">Dishes:</span> {totalItems}</div>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(3)}>Back</Button>
              <Button 
                onClick={handleSubmit} 
                disabled={createBooking.isPending}
                className="gold-shimmer"
              >
                {createBooking.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Confirm Booking
              </Button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="text-center py-12 space-y-6">
            <div className="mx-auto w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-foreground">Booking Submitted!</h2>
            <p className="text-muted-foreground">Your request has been received. Our team will contact you shortly.</p>
            
            <div className="inline-block bg-background border border-primary/30 rounded-lg px-6 py-4 mt-4">
              <p className="text-sm text-muted-foreground mb-1">Reference Number</p>
              <p className="text-2xl font-mono font-bold text-primary tracking-wider">{bookingRef}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 pt-8 border-t border-border">
              <Button onClick={sendWhatsApp} className="bg-[#25D366] hover:bg-[#128C7E] text-white">
                <MessageCircle className="mr-2 h-5 w-5" />
                Send via WhatsApp
              </Button>
              <Button variant="outline" onClick={generatePDF} className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <FileDown className="mr-2 h-5 w-5" />
                Download PDF
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
