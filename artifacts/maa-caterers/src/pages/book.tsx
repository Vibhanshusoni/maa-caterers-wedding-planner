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

// ── Bilingual text helper ────────────────────────────────────────────────────
function bi(lang: 'en' | 'hi', en: string, hi: string) {
  return lang === 'hi' ? hi : en;
}

// ── Event type translations ──────────────────────────────────────────────────
const eventTypes = [
  { value: 'Wedding',    en: 'Wedding',         hi: 'विवाह' },
  { value: 'Reception',  en: 'Reception',        hi: 'रिसेप्शन' },
  { value: 'Engagement', en: 'Engagement',       hi: 'सगाई' },
  { value: 'Birthday',   en: 'Birthday Party',   hi: 'जन्मदिन पार्टी' },
  { value: 'Corporate',  en: 'Corporate Event',  hi: 'कॉर्पोरेट इवेंट' },
  { value: 'Housewarming', en: 'Housewarming',   hi: 'गृह प्रवेश' },
  { value: 'Bhandara',   en: 'Bhandara',         hi: 'भंडारा' },
  { value: 'Other',      en: 'Other',            hi: 'अन्य' },
];

export default function Book() {
  const { selectedItems, totalItems } = useCart();
  const { language } = useLanguage();
  const lang = language as 'en' | 'hi';
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const createBooking = useCreateBooking();

  // Fetch categories so we can show their names in the PDF and WhatsApp message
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
      const payload = {
        ...formData,
        guestCount: parseInt(formData.guestCount, 10),
        selectedMenu: formattedMenu,
      };
      const result = await createBooking.mutateAsync({ data: payload });
      setBookingRef(result.refNumber);
      setStep(5);
    } catch {
      toast({
        title: bi(lang, 'Error submitting booking', 'बुकिंग सबमिट करने में त्रुटि'),
        description: bi(lang, 'Please check your details and try again.', 'कृपया अपनी जानकारी जांचें और पुनः प्रयास करें।'),
        variant: 'destructive',
      });
    }
  };

  // ── Build structured menu for output ──────────────────────────────────────
  const buildMenuLines = (pdfLang: 'en' | 'hi') =>
    Object.entries(selectedItems)
      .filter(([, items]) => items.length > 0)
      .map(([catId, items]) => {
        const cat = catMap[Number(catId)];
        const catName = cat
          ? pdfLang === 'hi' ? cat.nameHi : cat.nameEn
          : `Category ${catId}`;
        const itemNames = items.map(i => (pdfLang === 'hi' ? i.nameHi : i.nameEn));
        return { catName, itemNames };
      });

  // ── English PDF ──────────────────────────────────────────────────────────
  const generateEnglishPDF = () => {
    const doc = new jsPDF();

    // Header bar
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

    // Customer Details
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Customer Details', 15, 58);
    doc.setDrawColor(212, 175, 55);
    doc.line(15, 61, 195, 61);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    const details = [
      ['Name', formData.customerName],
      ['Mobile', formData.mobile],
      ['Email', formData.email || '—'],
      ['WhatsApp', formData.whatsapp || formData.mobile],
    ];
    details.forEach(([label, value], i) => {
      const x = i % 2 === 0 ? 15 : 110;
      const y = 70 + Math.floor(i / 2) * 8;
      doc.setFont('helvetica', 'bold');
      doc.text(`${label}:`, x, y);
      doc.setFont('helvetica', 'normal');
      doc.text(value, x + 22, y);
    });

    // Event Details
    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('Event Details', 15, 95);
    doc.line(15, 98, 195, 98);

    const eventLabel = eventTypes.find(e => e.value === formData.functionType)?.en || formData.functionType;
    const eventDetails = [
      ['Event Type', eventLabel],
      ['Event Date', formData.eventDate],
      ['Venue', formData.venueName || '—'],
      ['City', formData.city],
      ['Guests', formData.guestCount.toString()],
      ['Special Notes', formData.specialRequirements || '—'],
    ];
    doc.setFontSize(10);
    eventDetails.forEach(([label, value], i) => {
      const x = i % 2 === 0 ? 15 : 110;
      const y = 106 + Math.floor(i / 2) * 8;
      doc.setFont('helvetica', 'bold');
      doc.text(`${label}:`, x, y);
      doc.setFont('helvetica', 'normal');
      const text = doc.splitTextToSize(value, 70);
      doc.text(text, x + (label === 'Special Notes' ? 28 : 22), y);
    });

    // Selected Menu
    const menuLines = buildMenuLines('en');
    if (menuLines.length > 0) {
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('Selected Menu', 15, 138);
      doc.line(15, 141, 195, 141);

      const tableBody: string[][] = [];
      menuLines.forEach(({ catName, itemNames }) => {
        tableBody.push([catName, itemNames.join('\n')]);
      });

      doc.autoTable({
        startY: 144,
        head: [['Category', 'Selected Dishes']],
        body: tableBody,
        headStyles: {
          fillColor: [11, 11, 11],
          textColor: [212, 175, 55],
          fontStyle: 'bold',
        },
        alternateRowStyles: { fillColor: [248, 248, 248] },
        styles: { fontSize: 9, cellPadding: 4 },
        columnStyles: { 0: { cellWidth: 55, fontStyle: 'bold' }, 1: { cellWidth: 130 } },
      });
    }

    // Footer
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

  // ── Hindi PDF (via html → canvas → PDF) ─────────────────────────────────
  const generateHindiPDF = async () => {
    const menuLines = buildMenuLines('hi');
    const eventLabel = eventTypes.find(e => e.value === formData.functionType)?.hi || formData.functionType;

    const menuHTML = menuLines.map(({ catName, itemNames }) => `
      <div style="margin-bottom:10px;">
        <div style="font-weight:700;color:#b8860b;font-size:13px;margin-bottom:4px;">📋 ${catName}</div>
        <ul style="margin:0;padding-left:18px;">
          ${itemNames.map(n => `<li style="font-size:11px;margin-bottom:2px;">${n}</li>`).join('')}
        </ul>
      </div>`).join('');

    const html = `
      <div style="width:750px;font-family:'Noto Sans Devanagari','Arial Unicode MS',Arial,sans-serif;color:#111;background:#fff;padding:20px;">
        <!-- Header -->
        <div style="background:#0b0b0b;padding:18px 20px;margin-bottom:20px;border-radius:4px;">
          <div style="color:#D4AF37;font-size:22px;font-weight:700;text-align:center;">माँ कैटरर्स एंड वेडिंग प्लानर</div>
          <div style="color:#ccc;font-size:10px;text-align:center;margin-top:4px;">जबलपुर, मध्य प्रदेश | +91 8120327181 | +91 8827947091</div>
          <div style="color:#fff;font-size:11px;text-align:center;margin-top:6px;">बुकिंग संदर्भ क्रमांक: <strong style="color:#D4AF37;">${bookingRef}</strong></div>
        </div>

        <!-- Customer Details -->
        <div style="margin-bottom:16px;">
          <div style="font-size:14px;font-weight:700;border-bottom:2px solid #D4AF37;padding-bottom:4px;margin-bottom:10px;color:#0b0b0b;">ग्राहक विवरण</div>
          <table style="width:100%;font-size:11px;border-collapse:collapse;">
            <tr>
              <td style="padding:4px 8px;width:25%;font-weight:600;color:#555;">नाम:</td>
              <td style="padding:4px 8px;width:25%;">${formData.customerName}</td>
              <td style="padding:4px 8px;width:25%;font-weight:600;color:#555;">मोबाइल:</td>
              <td style="padding:4px 8px;width:25%;">${formData.mobile}</td>
            </tr>
            <tr style="background:#f9f9f9;">
              <td style="padding:4px 8px;font-weight:600;color:#555;">ईमेल:</td>
              <td style="padding:4px 8px;">${formData.email || '—'}</td>
              <td style="padding:4px 8px;font-weight:600;color:#555;">व्हाट्सएप:</td>
              <td style="padding:4px 8px;">${formData.whatsapp || formData.mobile}</td>
            </tr>
          </table>
        </div>

        <!-- Event Details -->
        <div style="margin-bottom:16px;">
          <div style="font-size:14px;font-weight:700;border-bottom:2px solid #D4AF37;padding-bottom:4px;margin-bottom:10px;color:#0b0b0b;">आयोजन विवरण</div>
          <table style="width:100%;font-size:11px;border-collapse:collapse;">
            <tr>
              <td style="padding:4px 8px;width:25%;font-weight:600;color:#555;">आयोजन प्रकार:</td>
              <td style="padding:4px 8px;width:25%;">${eventLabel}</td>
              <td style="padding:4px 8px;width:25%;font-weight:600;color:#555;">आयोजन तिथि:</td>
              <td style="padding:4px 8px;width:25%;">${formData.eventDate}</td>
            </tr>
            <tr style="background:#f9f9f9;">
              <td style="padding:4px 8px;font-weight:600;color:#555;">स्थान का नाम:</td>
              <td style="padding:4px 8px;">${formData.venueName || '—'}</td>
              <td style="padding:4px 8px;font-weight:600;color:#555;">शहर:</td>
              <td style="padding:4px 8px;">${formData.city}</td>
            </tr>
            <tr>
              <td style="padding:4px 8px;font-weight:600;color:#555;">अतिथि संख्या:</td>
              <td style="padding:4px 8px;">${formData.guestCount}</td>
              <td style="padding:4px 8px;font-weight:600;color:#555;">विशेष अनुरोध:</td>
              <td style="padding:4px 8px;">${formData.specialRequirements || '—'}</td>
            </tr>
          </table>
        </div>

        <!-- Menu -->
        <div>
          <div style="font-size:14px;font-weight:700;border-bottom:2px solid #D4AF37;padding-bottom:4px;margin-bottom:12px;color:#0b0b0b;">चयनित मेनू (कुल व्यंजन: ${totalItems})</div>
          ${menuHTML || '<p style="color:#888;font-size:11px;">कोई व्यंजन नहीं चुना गया।</p>'}
        </div>

        <!-- Footer -->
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
        callback: (d) => {
          d.save(`Maa_Caterers_Booking_${bookingRef}_HI.pdf`);
        },
        margin: [20, 20, 20, 20],
        autoPaging: 'text',
        width: 555,
        windowWidth: 750,
      });
    } finally {
      document.body.removeChild(container);
    }
  };

  // ── WhatsApp message ──────────────────────────────────────────────────────
  const sendWhatsApp = () => {
    const menuLines = buildMenuLines(lang);
    const eventLabel =
      eventTypes.find(e => e.value === formData.functionType)?.[lang === 'hi' ? 'hi' : 'en']
      || formData.functionType;

    const menuText = menuLines
      .map(({ catName, itemNames }) => `📋 *${catName}*\n${itemNames.map(n => `  • ${n}`).join('\n')}`)
      .join('\n\n');

    const message =
      lang === 'hi'
        ? `🙏 *माँ कैटरर्स - बुकिंग अनुरोध*

📌 *संदर्भ:* ${bookingRef}

👤 *ग्राहक विवरण*
नाम: ${formData.customerName}
मोबाइल: ${formData.mobile}
ईमेल: ${formData.email || '—'}

🎊 *आयोजन विवरण*
आयोजन: ${eventLabel}
तारीख: ${formData.eventDate}
स्थान: ${formData.venueName || '—'}, ${formData.city}
अतिथि संख्या: ${formData.guestCount}
${formData.specialRequirements ? `विशेष अनुरोध: ${formData.specialRequirements}` : ''}

🍽️ *चयनित मेनू (${totalItems} व्यंजन)*
${menuText}

धन्यवाद 🙏`
        : `🙏 *Maa Caterers - Booking Request*

📌 *Reference:* ${bookingRef}

👤 *Customer Details*
Name: ${formData.customerName}
Mobile: ${formData.mobile}
Email: ${formData.email || '—'}

🎊 *Event Details*
Event: ${eventLabel}
Date: ${formData.eventDate}
Venue: ${formData.venueName || '—'}, ${formData.city}
Guests: ${formData.guestCount}
${formData.specialRequirements ? `Special Notes: ${formData.specialRequirements}` : ''}

🍽️ *Selected Menu (${totalItems} dishes)*
${menuText}

Thank you 🙏`;

    window.open(`https://wa.me/918827947091?text=${encodeURIComponent(message)}`, '_blank');
  };

  // ── Label helpers ─────────────────────────────────────────────────────────
  const L = {
    step1: bi(lang, 'Customer Details', 'ग्राहक विवरण'),
    step2: bi(lang, 'Event Details', 'आयोजन विवरण'),
    step3: bi(lang, 'Menu Selection', 'मेनू चयन'),
    step4: bi(lang, 'Review & Submit', 'समीक्षा करें और सबमिट करें'),
    fullName: bi(lang, 'Full Name *', 'पूरा नाम *'),
    mobile: bi(lang, 'Mobile Number *', 'मोबाइल नंबर *'),
    whatsapp: bi(lang, 'WhatsApp Number', 'व्हाट्सएप नंबर'),
    email: bi(lang, 'Email', 'ईमेल'),
    waDiff: bi(lang, 'If different from mobile', 'यदि मोबाइल से अलग हो'),
    functionType: bi(lang, 'Function Type *', 'आयोजन प्रकार *'),
    selectEvent: bi(lang, 'Select event type', 'आयोजन प्रकार चुनें'),
    eventDate: bi(lang, 'Event Date *', 'आयोजन तिथि *'),
    guestCount: bi(lang, 'Guest Count *', 'अतिथि संख्या *'),
    venueName: bi(lang, 'Venue Name', 'स्थान का नाम'),
    venueNamePh: bi(lang, 'Hotel / Hall Name', 'होटल / हॉल का नाम'),
    city: bi(lang, 'City', 'शहर'),
    specialReq: bi(lang, 'Special Requirements', 'विशेष अनुरोध'),
    specialReqPh: bi(lang, 'Any specific dietary needs or notes?', 'कोई विशेष आहार संबंधी जरूरत या नोट्स?'),
    back: bi(lang, 'Back', 'वापस'),
    next: bi(lang, 'Next Step', 'अगला चरण'),
    editMenu: bi(lang, 'Edit Menu', 'मेनू संपादित करें'),
    reviewBooking: bi(lang, 'Review Booking', 'बुकिंग की समीक्षा'),
    confirmBooking: bi(lang, 'Confirm Booking', 'बुकिंग की पुष्टि करें'),
    bookingSubmitted: bi(lang, 'Booking Submitted!', 'बुकिंग सबमिट हो गई!'),
    bookingMsg: bi(lang, 'Your request has been received. Our team will contact you shortly.', 'आपका अनुरोध प्राप्त हो गया है। हमारी टीम जल्द ही आपसे संपर्क करेगी।'),
    refNumber: bi(lang, 'Reference Number', 'संदर्भ क्रमांक'),
    whatsappBtn: bi(lang, 'Send via WhatsApp', 'व्हाट्सएप पर भेजें'),
    pdfEn: bi(lang, 'Download PDF (English)', 'PDF डाउनलोड (अंग्रेज़ी)'),
    pdfHi: bi(lang, 'Download PDF (हिंदी)', 'PDF डाउनलोड (हिंदी)'),
    dishesSelected: bi(lang, 'Dishes Selected', 'व्यंजन चुने गए'),
    reviewNote: bi(lang, 'Review your selection or add more items.', 'अपना चयन देखें या अधिक आइटम जोड़ें।'),
    name: bi(lang, 'Name', 'नाम'),
    eventLabel: bi(lang, 'Event', 'आयोजन'),
    date: bi(lang, 'Date', 'तारीख'),
    guests: bi(lang, 'Guests', 'अतिथि'),
    dishes: bi(lang, 'Dishes', 'व्यंजन'),
    bookTitle: bi(lang, 'Book Your Event', 'अपना आयोजन बुक करें'),
  };

  const [pdfLoading, setPdfLoading] = useState<'en' | 'hi' | null>(null);

  const handleHindiPDF = async () => {
    setPdfLoading('hi');
    try {
      await generateHindiPDF();
    } finally {
      setPdfLoading(null);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="mb-8">
        <h1 className="text-4xl font-serif font-bold gold-gradient-text text-center mb-4">{L.bookTitle}</h1>

        {/* Progress Bar */}
        <div className="flex items-center justify-between mt-8 relative">
          <div className="absolute left-0 top-1/2 w-full h-0.5 bg-border -z-10" />
          {[1, 2, 3, 4].map(s => (
            <div
              key={s}
              className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm border-2 ${
                step >= s
                  ? 'bg-primary border-primary text-primary-foreground'
                  : 'bg-background border-border text-muted-foreground'
              }`}
            >
              {s}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border/50 rounded-xl p-6 md:p-8 shadow-2xl">

        {/* ── Step 1: Customer Details ── */}
        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{L.step1}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>{L.fullName}</Label>
                <Input name="customerName" value={formData.customerName} onChange={handleInputChange} placeholder={bi(lang, 'John Doe', 'राजेश शर्मा')} />
              </div>
              <div className="space-y-2">
                <Label>{L.mobile}</Label>
                <Input name="mobile" value={formData.mobile} onChange={handleInputChange} placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="space-y-2">
                <Label>{L.whatsapp}</Label>
                <Input name="whatsapp" value={formData.whatsapp} onChange={handleInputChange} placeholder={L.waDiff} />
              </div>
              <div className="space-y-2">
                <Label>{L.email}</Label>
                <Input name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="example@email.com" />
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <Button onClick={() => setStep(2)} disabled={!formData.customerName || !formData.mobile}>
                {L.next}
              </Button>
            </div>
          </div>
        )}

        {/* ── Step 2: Event Details ── */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{L.step2}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label>{L.functionType}</Label>
                <Select value={formData.functionType} onValueChange={(v) => handleSelectChange('functionType', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder={L.selectEvent} />
                  </SelectTrigger>
                  <SelectContent>
                    {eventTypes.map(e => (
                      <SelectItem key={e.value} value={e.value}>
                        {lang === 'hi' ? e.hi : e.en}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>{L.eventDate}</Label>
                <Input name="eventDate" type="date" value={formData.eventDate} onChange={handleInputChange} />
              </div>
              <div className="space-y-2">
                <Label>{L.guestCount}</Label>
                <Input name="guestCount" type="number" value={formData.guestCount} onChange={handleInputChange} placeholder={bi(lang, 'e.g. 500', 'जैसे 500')} />
              </div>
              <div className="space-y-2">
                <Label>{L.venueName}</Label>
                <Input name="venueName" value={formData.venueName} onChange={handleInputChange} placeholder={L.venueNamePh} />
              </div>
              <div className="space-y-2">
                <Label>{L.city}</Label>
                <Input name="city" value={formData.city} onChange={handleInputChange} />
              </div>
              <div className="space-y-2 md:col-span-2">
                <Label>{L.specialReq}</Label>
                <Textarea name="specialRequirements" value={formData.specialRequirements} onChange={handleInputChange} placeholder={L.specialReqPh} />
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(1)}>{L.back}</Button>
              <Button onClick={() => setStep(3)} disabled={!formData.functionType || !formData.eventDate || !formData.guestCount}>
                {L.next}
              </Button>
            </div>
          </div>
        )}

        {/* ── Step 3: Menu ── */}
        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{L.step3}</h2>
            <div className="p-6 border border-border rounded-lg bg-background/50 text-center">
              <p className="text-xl font-bold text-foreground mb-2">{totalItems} {L.dishesSelected}</p>
              <p className="text-muted-foreground text-sm mb-6">{L.reviewNote}</p>

              {/* Show selected items summary */}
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
                <Button variant="outline" onClick={() => setLocation('/menu')}>{L.editMenu}</Button>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(2)}>{L.back}</Button>
              <Button onClick={() => setStep(4)} disabled={totalItems === 0}>{L.reviewBooking}</Button>
            </div>
          </div>
        )}

        {/* ── Step 4: Review & Submit ── */}
        {step === 4 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-serif text-primary">{L.step4}</h2>
            <div className="bg-background/50 p-6 rounded-lg border border-border space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div><span className="text-muted-foreground">{L.name}:</span> {formData.customerName}</div>
                <div><span className="text-muted-foreground">{L.mobile}:</span> {formData.mobile}</div>
                <div><span className="text-muted-foreground">{L.eventLabel}:</span> {eventTypes.find(e => e.value === formData.functionType)?.[lang === 'hi' ? 'hi' : 'en'] || formData.functionType}</div>
                <div><span className="text-muted-foreground">{L.date}:</span> {formData.eventDate}</div>
                <div><span className="text-muted-foreground">{L.guests}:</span> {formData.guestCount}</div>
                <div><span className="text-muted-foreground">{L.dishes}:</span> {totalItems}</div>
              </div>
            </div>
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(3)}>{L.back}</Button>
              <Button onClick={handleSubmit} disabled={createBooking.isPending} className="gold-shimmer">
                {createBooking.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {L.confirmBooking}
              </Button>
            </div>
          </div>
        )}

        {/* ── Step 5: Success ── */}
        {step === 5 && (
          <div className="text-center py-12 space-y-6">
            <div className="mx-auto w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-foreground">{L.bookingSubmitted}</h2>
            <p className="text-muted-foreground">{L.bookingMsg}</p>

            <div className="inline-block bg-background border border-primary/30 rounded-lg px-6 py-4 mt-4">
              <p className="text-sm text-muted-foreground mb-1">{L.refNumber}</p>
              <p className="text-2xl font-mono font-bold text-primary tracking-wider">{bookingRef}</p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8 pt-8 border-t border-border flex-wrap">
              {/* WhatsApp */}
              <Button onClick={sendWhatsApp} className="bg-[#25D366] hover:bg-[#128C7E] text-white">
                <MessageCircle className="mr-2 h-5 w-5" />
                {L.whatsappBtn}
              </Button>

              {/* English PDF */}
              <Button
                variant="outline"
                onClick={() => { setPdfLoading('en'); generateEnglishPDF(); setPdfLoading(null); }}
                disabled={pdfLoading === 'en'}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                {pdfLoading === 'en'
                  ? <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  : <FileDown className="mr-2 h-5 w-5" />}
                {L.pdfEn}
              </Button>

              {/* Hindi PDF */}
              <Button
                variant="outline"
                onClick={handleHindiPDF}
                disabled={pdfLoading === 'hi'}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                {pdfLoading === 'hi'
                  ? <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  : <FileDown className="mr-2 h-5 w-5" />}
                {L.pdfHi}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
