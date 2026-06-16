import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCreateBooking, useListMenuCategories } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CheckCircle2, Loader2, FileDown, MessageCircle } from 'lucide-react';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

const eventTypes = [
  { value: 'Wedding',      en: 'Wedding',          hi: 'विवाह' },
  { value: 'Reception',    en: 'Reception',         hi: 'रिसेप्शन' },
  { value: 'Engagement',   en: 'Engagement',        hi: 'सगाई' },
  { value: 'Birthday',     en: 'Birthday Party',    hi: 'जन्मदिन पार्टी' },
  { value: 'Corporate',    en: 'Corporate Event',   hi: 'कॉर्पोरेट इवेंट' },
  { value: 'Housewarming', en: 'Housewarming',      hi: 'गृह प्रवेश' },
  { value: 'Bhandara',     en: 'Bhandara',          hi: 'भंडारा' },
  { value: 'Other',        en: 'Other',             hi: 'अन्य' },
];

export default function Book() {
  const { selectedItems, totalItems } = useCart();
  const { t, language } = useLanguage();
  const lang = language as 'en' | 'hi';
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createBooking = useCreateBooking();

  const { data: categories = [] } = useListMenuCategories();
  const catMap = React.useMemo(() => {
    const m: Record<number, { nameEn: string; nameHi: string }> = {};
    categories.forEach(c => { m[c.id] = { nameEn: c.nameEn, nameHi: c.nameHi }; });
    return m;
  }, [categories]);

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
    preferredContactTime: '',
  });
  const [bookingRef, setBookingRef] = useState('');
  const [pdfLoading, setPdfLoading] = useState<'en' | 'hi' | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      const formattedMenu: Record<string, string[]> = {};
      Object.entries(selectedItems).forEach(([catId, items]) => {
        formattedMenu[catId] = items.map(i => i.nameEn);
      });
      const payload = { ...formData, guestCount: parseInt(formData.guestCount, 10), selectedMenu: formattedMenu };
      const result = await createBooking.mutateAsync({ data: payload });
      setBookingRef(result.refNumber);
      setStep(5);
    } catch {
      toast({ title: t('book.error.title'), description: t('book.error.desc'), variant: 'destructive' });
    }
  };

  const buildMenuLines = (pdfLang: 'en' | 'hi') =>
    Object.entries(selectedItems)
      .filter(([, items]) => items.length > 0)
      .map(([catId, items]) => {
        const cat = catMap[Number(catId)];
        const catName = cat ? (pdfLang === 'hi' ? cat.nameHi : cat.nameEn) : `Category ${catId}`;
        return { catName, itemNames: items.map(i => pdfLang === 'hi' ? i.nameHi : i.nameEn) };
      });

  // ── English PDF ────────────────────────────────────────────────────────────
  const generateEnglishPDF = () => {
    const doc = new jsPDF();
    doc.setFillColor(11, 11, 11);
    doc.rect(0, 0, 210, 45, 'F');
    doc.setTextColor(212, 175, 55);
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('Maa Caterers & Wedding Planner', 105, 18, { align: 'center' });
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(200, 200, 200);
    doc.text('Jabalpur, Madhya Pradesh | +91 8120327181 | +91 8827947091', 105, 27, { align: 'center' });
    doc.text(`Booking Reference: ${bookingRef}`, 105, 35, { align: 'center' });

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Customer Details', 15, 58);
    doc.setDrawColor(212, 175, 55);
    doc.line(15, 61, 195, 61);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const details = [
      ['Name', formData.customerName], ['Mobile', formData.mobile],
      ['Email', formData.email || '—'], ['WhatsApp', formData.whatsapp || formData.mobile],
    ];
    details.forEach(([label, value], i) => {
      const x = i % 2 === 0 ? 15 : 110;
      const y = 70 + Math.floor(i / 2) * 8;
      doc.setFont('helvetica', 'bold'); doc.text(`${label}:`, x, y);
      doc.setFont('helvetica', 'normal'); doc.text(value, x + 22, y);
    });

    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Event Details', 15, 95);
    doc.line(15, 98, 195, 98);

    const eventLabel = eventTypes.find(e => e.value === formData.functionType)?.en || formData.functionType;
    const eventDetails = [
      ['Event Type', eventLabel], ['Event Date', formData.eventDate],
      ['Venue', formData.venueName || '—'], ['City', formData.city],
      ['Guests', formData.guestCount.toString()], ['Special Notes', formData.specialRequirements || '—'],
    ];
    doc.setFontSize(10);
    eventDetails.forEach(([label, value], i) => {
      const x = i % 2 === 0 ? 15 : 110;
      const y = 106 + Math.floor(i / 2) * 8;
      doc.setFont('helvetica', 'bold'); doc.text(`${label}:`, x, y);
      doc.setFont('helvetica', 'normal');
      doc.text(doc.splitTextToSize(value, 70), x + (label === 'Special Notes' ? 28 : 22), y);
    });

    const menuLines = buildMenuLines('en');
    if (menuLines.length > 0) {
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('Selected Menu', 15, 138);
      doc.line(15, 141, 195, 141);
      doc.autoTable({
        startY: 144,
        head: [['Category', 'Selected Dishes']],
        body: menuLines.map(({ catName, itemNames }) => [catName, itemNames.join('\n')]),
        headStyles: { fillColor: [11, 11, 11], textColor: [212, 175, 55], fontStyle: 'bold' },
        alternateRowStyles: { fillColor: [248, 248, 248] },
        styles: { fontSize: 9, cellPadding: 4 },
        columnStyles: { 0: { cellWidth: 55, fontStyle: 'bold' }, 1: { cellWidth: 130 } },
      });
    }

    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      const pageH = doc.internal.pageSize.getHeight();
      doc.setFillColor(11, 11, 11);
      doc.rect(0, pageH - 12, 210, 12, 'F');
      doc.setTextColor(212, 175, 55);
      doc.setFontSize(8);
      doc.text('© Maa Caterers & Wedding Planner | Jabalpur', 105, pageH - 4, { align: 'center' });
    }
    doc.save(`Maa_Caterers_Booking_${bookingRef}_EN.pdf`);
  };

  // ── Hindi PDF (html → canvas → PDF) ───────────────────────────────────────
  const generateHindiPDF = async () => {
    const menuLines = buildMenuLines('hi');
    const eventLabel = eventTypes.find(e => e.value === formData.functionType)?.hi || formData.functionType;
    const menuHTML = menuLines.map(({ catName, itemNames }) => `
      <div style="margin-bottom:10px;">
        <div style="font-weight:700;color:#b8860b;font-size:13px;margin-bottom:4px;">📋 ${catName}</div>
        <ul style="margin:0;padding-left:18px;">${itemNames.map(n => `<li style="font-size:11px;margin-bottom:2px;">${n}</li>`).join('')}</ul>
      </div>`).join('');

    const html = `
      <div style="width:750px;font-family:'Noto Sans Devanagari','Arial Unicode MS',Arial,sans-serif;color:#111;background:#fff;padding:20px;">
        <div style="background:#0b0b0b;padding:18px 20px;margin-bottom:20px;border-radius:4px;">
          <div style="color:#D4AF37;font-size:22px;font-weight:700;text-align:center;">माँ कैटरर्स एंड वेडिंग प्लानर</div>
          <div style="color:#ccc;font-size:10px;text-align:center;margin-top:4px;">जबलपुर, मध्य प्रदेश | +91 8120327181 | +91 8827947091</div>
          <div style="color:#fff;font-size:11px;text-align:center;margin-top:6px;">बुकिंग संदर्भ: <strong style="color:#D4AF37;">${bookingRef}</strong></div>
        </div>
        <div style="margin-bottom:16px;">
          <div style="font-size:14px;font-weight:700;border-bottom:2px solid #D4AF37;padding-bottom:4px;margin-bottom:10px;">ग्राहक विवरण</div>
          <table style="width:100%;font-size:11px;border-collapse:collapse;">
            <tr><td style="padding:4px 8px;width:25%;font-weight:600;color:#555;">नाम:</td><td style="padding:4px 8px;width:25%;">${formData.customerName}</td><td style="padding:4px 8px;width:25%;font-weight:600;color:#555;">मोबाइल:</td><td style="padding:4px 8px;">${formData.mobile}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:4px 8px;font-weight:600;color:#555;">ईमेल:</td><td style="padding:4px 8px;">${formData.email || '—'}</td><td style="padding:4px 8px;font-weight:600;color:#555;">व्हाट्सएप:</td><td style="padding:4px 8px;">${formData.whatsapp || formData.mobile}</td></tr>
          </table>
        </div>
        <div style="margin-bottom:16px;">
          <div style="font-size:14px;font-weight:700;border-bottom:2px solid #D4AF37;padding-bottom:4px;margin-bottom:10px;">आयोजन विवरण</div>
          <table style="width:100%;font-size:11px;border-collapse:collapse;">
            <tr><td style="padding:4px 8px;width:25%;font-weight:600;color:#555;">आयोजन प्रकार:</td><td style="padding:4px 8px;">${eventLabel}</td><td style="padding:4px 8px;font-weight:600;color:#555;">तिथि:</td><td style="padding:4px 8px;">${formData.eventDate}</td></tr>
            <tr style="background:#f9f9f9;"><td style="padding:4px 8px;font-weight:600;color:#555;">स्थान:</td><td style="padding:4px 8px;">${formData.venueName || '—'}</td><td style="padding:4px 8px;font-weight:600;color:#555;">शहर:</td><td style="padding:4px 8px;">${formData.city}</td></tr>
            <tr><td style="padding:4px 8px;font-weight:600;color:#555;">अतिथि संख्या:</td><td style="padding:4px 8px;">${formData.guestCount}</td><td style="padding:4px 8px;font-weight:600;color:#555;">विशेष अनुरोध:</td><td style="padding:4px 8px;">${formData.specialRequirements || '—'}</td></tr>
          </table>
        </div>
        <div>
          <div style="font-size:14px;font-weight:700;border-bottom:2px solid #D4AF37;padding-bottom:4px;margin-bottom:12px;">चयनित मेनू (कुल: ${totalItems} व्यंजन)</div>
          ${menuHTML || '<p style="color:#888;font-size:11px;">कोई व्यंजन नहीं चुना गया।</p>'}
        </div>
        <div style="margin-top:24px;padding-top:12px;border-top:1px solid #ddd;text-align:center;font-size:9px;color:#888;">
          © माँ कैटरर्स एंड वेडिंग प्लानर | जबलपुर, मध्य प्रदेश
        </div>
      </div>`;

    const container = document.createElement('div');
    container.style.cssText = 'position:fixed;top:-99999px;left:-99999px;z-index:-1;';
    container.innerHTML = html;
    document.body.appendChild(container);
    try {
      const doc = new jsPDF({ unit: 'pt', format: 'a4' });
      await doc.html(container.firstElementChild as HTMLElement, {
        callback: d => { d.save(`Maa_Caterers_Booking_${bookingRef}_HI.pdf`); },
        margin: [20, 20, 20, 20],
        autoPaging: 'text',
        width: 555,
        windowWidth: 750,
      });
    } finally {
      document.body.removeChild(container);
    }
  };

  // ── WhatsApp ───────────────────────────────────────────────────────────────
  const sendWhatsApp = () => {
    const menuLines = buildMenuLines(lang);
    const eventLabel = eventTypes.find(e => e.value === formData.functionType)?.[lang === 'hi' ? 'hi' : 'en'] || formData.functionType;
    const menuText = menuLines.map(({ catName, itemNames }) => `📋 *${catName}*\n${itemNames.map(n => `  • ${n}`).join('\n')}`).join('\n\n');

    const message = lang === 'hi'
      ? `🙏 *माँ कैटरर्स - बुकिंग अनुरोध*\n\n📌 *संदर्भ:* ${bookingRef}\n\n👤 *ग्राहक विवरण*\nनाम: ${formData.customerName}\nमोबाइल: ${formData.mobile}\nईमेल: ${formData.email || '—'}\n\n🎊 *आयोजन विवरण*\nआयोजन: ${eventLabel}\nतारीख: ${formData.eventDate}\nस्थान: ${formData.venueName || '—'}, ${formData.city}\nअतिथि: ${formData.guestCount}${formData.specialRequirements ? `\nविशेष अनुरोध: ${formData.specialRequirements}` : ''}\n\n🍽️ *चयनित मेनू (${totalItems} व्यंजन)*\n${menuText}\n\nधन्यवाद 🙏`
      : `🙏 *Maa Caterers - Booking Request*\n\n📌 *Reference:* ${bookingRef}\n\n👤 *Customer Details*\nName: ${formData.customerName}\nMobile: ${formData.mobile}\nEmail: ${formData.email || '—'}\n\n🎊 *Event Details*\nEvent: ${eventLabel}\nDate: ${formData.eventDate}\nVenue: ${formData.venueName || '—'}, ${formData.city}\nGuests: ${formData.guestCount}${formData.specialRequirements ? `\nSpecial Notes: ${formData.specialRequirements}` : ''}\n\n🍽️ *Selected Menu (${totalItems} dishes)*\n${menuText}\n\nThank you 🙏`;

    window.open(`https://wa.me/918827947091?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-serif font-bold gold-gradient-text text-center mb-4">{t('book.title')}</h1>
        <div className="flex items-center justify-between mt-8 relative">
          <div className="absolute left-0 top-1/2 w-full h-0.5 bg-border -z-10" />
          {[1, 2, 3, 4].map(s => (
            <div key={s} className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 ${step >= s ? 'bg-primary border-primary text-primary-foreground' : 'bg-background border-border text-muted-foreground'}`}>
              {s}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl p-6 md:p-8 shadow-2xl">

        {/* Step 1 */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{t('book.step1')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>{t('book.fullName')}</Label>
                <Input name="customerName" value={formData.customerName} onChange={handleInputChange} placeholder={lang === 'hi' ? 'राजेश शर्मा' : 'John Doe'} />
              </div>
              <div className="space-y-2">
                <Label>{t('book.mobile')}</Label>
                <Input name="mobile" value={formData.mobile} onChange={handleInputChange} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="space-y-2">
                <Label>{t('book.whatsapp')}</Label>
                <Input name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} placeholder={t('book.waDiff')} />
              </div>
              <div className="space-y-2">
                <Label>{t('book.email')}</Label>
                <Input name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="example@email.com" />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={() => setStep(2)} disabled={!formData.customerName || !formData.mobile}>{t('book.next')}</Button>
            </div>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{t('book.step2')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>{t('book.functionType')}</Label>
                <Select value={formData.functionType} onValueChange={v => handleSelectChange('functionType', v)}>
                  <SelectTrigger><SelectValue placeholder={t('book.selectEvent')} /></SelectTrigger>
                  <SelectContent>
                    {eventTypes.map(e => (
                      <SelectItem key={e.value} value={e.value}>{lang === 'hi' ? e.hi : e.en}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{t('book.eventDate')}</Label>
                <Input name="eventDate" type="date" value={formData.eventDate} onChange={handleInputChange} />
              </div>
              <div className="space-y-2">
                <Label>{t('book.guestCount')}</Label>
                <Input name="guestCount" type="number" value={formData.guestCount} onChange={handleInputChange} placeholder={t('book.guestPh')} />
              </div>
              <div className="space-y-2">
                <Label>{t('book.venueName')}</Label>
                <Input name="venueName" value={formData.venueName} onChange={handleInputChange} placeholder={t('book.venuePh')} />
              </div>
              <div className="space-y-2">
                <Label>{t('book.city')}</Label>
                <Input name="city" value={formData.city} onChange={handleInputChange} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>{t('book.specialReq')}</Label>
                <Textarea name="specialRequirements" value={formData.specialRequirements} onChange={handleInputChange} placeholder={t('book.specialReqPh')} />
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(1)}>{t('book.back')}</Button>
              <Button onClick={() => setStep(3)} disabled={!formData.functionType || !formData.eventDate || !formData.guestCount}>{t('book.next')}</Button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{t('book.step3')}</h2>
            <div className="p-6 border border-border rounded-lg bg-background/50 text-center">
              <p className="text-xl font-bold text-foreground mb-2">{totalItems} {t('book.dishesSelected')}</p>
              <p className="text-muted-foreground text-sm mb-6">{t('book.reviewNote')}</p>
              {totalItems > 0 && (
                <div className="text-left mt-4 space-y-3 max-h-60 overflow-y-auto border border-border/30 rounded-lg p-4">
                  {buildMenuLines(lang).map(({ catName, itemNames }) => (
                    <div key={catName}>
                      <p className="font-semibold text-primary text-sm">{catName}</p>
                      <p className="text-muted-foreground text-xs">{itemNames.join(', ')}</p>
                    </div>
                  ))}
                </div>
              )}
              <div className="flex justify-center gap-4 mt-6">
                <Button variant="outline" onClick={() => setLocation('/menu')}>{t('book.editMenu')}</Button>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(2)}>{t('book.back')}</Button>
              <Button onClick={() => setStep(4)} disabled={totalItems === 0}>{t('book.reviewBooking')}</Button>
            </div>
          </div>
        )}

        {/* Step 4 */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{t('book.step4')}</h2>
            <div className="bg-background/50 p-6 rounded-lg border border-border space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-muted-foreground">{t('book.nameLabel')}:</span> {formData.customerName}</div>
                <div><span className="text-muted-foreground">{t('book.mobile')}:</span> {formData.mobile}</div>
                <div><span className="text-muted-foreground">{t('book.eventLabel')}:</span> {eventTypes.find(e => e.value === formData.functionType)?.[lang === 'hi' ? 'hi' : 'en'] || formData.functionType}</div>
                <div><span className="text-muted-foreground">{t('book.dateLabel')}:</span> {formData.eventDate}</div>
                <div><span className="text-muted-foreground">{t('book.guestsLabel')}:</span> {formData.guestCount}</div>
                <div><span className="text-muted-foreground">{t('book.dishesLabel')}:</span> {totalItems}</div>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(3)}>{t('book.back')}</Button>
              <Button onClick={handleSubmit} disabled={createBooking.isPending} className="gold-shimmer">
                {createBooking.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('book.confirm')}
              </Button>
            </div>
          </div>
        )}

        {/* Step 5 – Success */}
        {step === 5 && (
          <div className="text-center py-12 space-y-6">
            <div className="mx-auto w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-foreground">{t('book.submitted')}</h2>
            <p className="text-muted-foreground">{t('book.submittedMsg')}</p>

            <div className="inline-block bg-background border border-primary/30 rounded-lg px-6 py-4 mt-4">
              <p className="text-sm text-muted-foreground mb-1">{t('book.refNumber')}</p>
              <p className="text-2xl font-mono font-bold text-primary tracking-wider">{bookingRef}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 pt-8 border-t border-border flex-wrap">
              <Button onClick={sendWhatsApp} className="bg-[#25D366] hover:bg-[#128C7E] text-white">
                <MessageCircle className="mr-2 h-5 w-5" />
                {t('book.whatsappBtn')}
              </Button>

              <Button
                variant="outline"
                onClick={() => { setPdfLoading('en'); generateEnglishPDF(); setPdfLoading(null); }}
                disabled={pdfLoading === 'en'}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                {pdfLoading === 'en' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileDown className="mr-2 h-5 w-5" />}
                {t('book.pdfEn')}
              </Button>

              <Button
                variant="outline"
                onClick={async () => { setPdfLoading('hi'); await generateHindiPDF(); setPdfLoading(null); }}
                disabled={pdfLoading === 'hi'}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                {pdfLoading === 'hi' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileDown className="mr-2 h-5 w-5" />}
                {t('book.pdfHi')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
