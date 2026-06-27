import React, { useState, useEffect } from 'react';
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
import autoTable from 'jspdf-autotable';

// Sanitize user-provided text before inserting into HTML
function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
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

  // Persist form progress across menu navigation using sessionStorage
  const STORAGE_KEY = 'maa-booking-form';
  const saved = typeof window !== 'undefined' ? sessionStorage.getItem(STORAGE_KEY) : null;
  const savedState = saved ? JSON.parse(saved) : null;

  const [step, setStep] = useState<number>(savedState?.step ?? 1);
  const [formData, setFormData] = useState({
    customerName: savedState?.formData?.customerName ?? '',
    mobile:       savedState?.formData?.mobile ?? '',
    whatsapp:     savedState?.formData?.whatsapp ?? '',
    email:        savedState?.formData?.email ?? '',
    functionType: savedState?.formData?.functionType ?? '',
    bookingDate:  savedState?.formData?.bookingDate ?? new Date().toISOString().split('T')[0],
    eventDate:    savedState?.formData?.eventDate ?? '',
    venueName:    savedState?.formData?.venueName ?? '',
    venueAddress: savedState?.formData?.venueAddress ?? '',
    city:         savedState?.formData?.city ?? 'Jabalpur',
    guestCount:   savedState?.formData?.guestCount ?? '',
    budgetRange:  savedState?.formData?.budgetRange ?? '',
    specialRequirements:     savedState?.formData?.specialRequirements ?? '',
    preferredContactTime:     savedState?.formData?.preferredContactTime ?? '',
  });
  const [bookingRef, setBookingRef] = useState('');
  const [pdfLoading, setPdfLoading] = useState<'en' | 'hi' | null>(null);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step, formData }));
  }, [step, formData]);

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
      sessionStorage.removeItem(STORAGE_KEY);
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
      autoTable(doc, {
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

  // ── Hindi PDF — opens a print-ready tab with Noto Devanagari font ─────────
  // html2canvas cannot render Devanagari script correctly (garbled output).
  // Browser-native print dialog handles Unicode fonts perfectly.
  const generateHindiPDF = () => {
    const menuLines = buildMenuLines('hi');
    const eventLabel = eventTypes.find(e => e.value === formData.functionType)?.hi || formData.functionType;

    const menuHTML = menuLines.length > 0
      ? menuLines.map(({ catName, itemNames }) => `
          <div class="menu-cat">
            <div class="cat-name">📋 ${esc(catName)}</div>
            <ul>${itemNames.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
          </div>`).join('')
      : '<p class="empty">कोई व्यंजन नहीं चुना गया।</p>';

    const html = `<!DOCTYPE html>
<html lang="hi">
<head>
  <meta charset="utf-8"/>
  <title>माँ कैटरर्स — बुकिंग ${esc(bookingRef)}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&display=swap" rel="stylesheet"/>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Noto Sans Devanagari', Arial, sans-serif;
      font-size: 13px;
      color: #111;
      background: #fff;
      padding: 32px 40px;
      max-width: 800px;
      margin: 0 auto;
    }

    /* ── Header ── */
    .header {
      background: #0b0b0b;
      color: #fff;
      padding: 20px 24px;
      border-radius: 6px;
      text-align: center;
      margin-bottom: 28px;
    }
    .header h1 { color: #D4AF37; font-size: 22px; font-weight: 700; margin-bottom: 6px; }
    .header .sub { color: #bbb; font-size: 11px; margin-bottom: 6px; }
    .header .ref { color: #fff; font-size: 12px; }
    .header .ref strong { color: #D4AF37; }

    /* ── Section ── */
    .section { margin-bottom: 24px; }
    .section-title {
      font-size: 15px;
      font-weight: 700;
      color: #0b0b0b;
      border-bottom: 2px solid #D4AF37;
      padding-bottom: 5px;
      margin-bottom: 14px;
    }

    /* ── Detail table ── */
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    td { padding: 6px 10px; vertical-align: top; }
    tr:nth-child(even) td { background: #f7f7f7; }
    .lbl { font-weight: 600; color: #555; width: 22%; white-space: nowrap; }

    /* ── Menu ── */
    .menu-cat { margin-bottom: 14px; }
    .cat-name { font-weight: 700; color: #a07800; font-size: 13px; margin-bottom: 4px; }
    ul { padding-left: 20px; }
    li { margin-bottom: 3px; font-size: 12px; }
    .empty { color: #888; font-size: 12px; font-style: italic; }

    /* ── Footer ── */
    .footer {
      margin-top: 32px;
      padding-top: 12px;
      border-top: 1px solid #ddd;
      text-align: center;
      font-size: 10px;
      color: #888;
    }

    /* ── Print button (hidden on print) ── */
    .print-btn {
      display: block;
      margin: 0 auto 24px;
      padding: 10px 28px;
      background: #D4AF37;
      color: #000;
      border: none;
      border-radius: 5px;
      font-size: 14px;
      font-family: inherit;
      font-weight: 700;
      cursor: pointer;
    }
    @media print {
      .print-btn { display: none !important; }
      body { padding: 16px 24px; }
    }
  </style>
</head>
<body>

  <button class="print-btn" onclick="window.print()">🖨️ PDF सेव करें / प्रिंट करें</button>

  <div class="header">
    <h1>माँ कैटरर्स एंड वेडिंग प्लानर</h1>
    <div class="sub">जबलपुर, मध्य प्रदेश &nbsp;|&nbsp; +91 8120327181 &nbsp;|&nbsp; +91 8827947091</div>
    <div class="ref">बुकिंग संदर्भ क्रमांक: <strong>${esc(bookingRef)}</strong></div>
  </div>

  <div class="section">
    <div class="section-title">ग्राहक विवरण</div>
    <table>
      <tr>
        <td class="lbl">नाम:</td><td>${esc(formData.customerName)}</td>
        <td class="lbl">मोबाइल:</td><td>${esc(formData.mobile)}</td>
      </tr>
      <tr>
        <td class="lbl">ईमेल:</td><td>${esc(formData.email || '—')}</td>
        <td class="lbl">व्हाट्सएप:</td><td>${esc(formData.whatsapp || formData.mobile)}</td>
      </tr>
    </table>
  </div>

  <div class="section">
    <div class="section-title">आयोजन विवरण</div>
    <table>
      <tr>
        <td class="lbl">आयोजन प्रकार:</td><td>${esc(eventLabel)}</td>
        <td class="lbl">आयोजन तिथि:</td><td>${esc(formData.eventDate)}</td>
      </tr>
      <tr>
        <td class="lbl">स्थान का नाम:</td><td>${esc(formData.venueName || '—')}</td>
        <td class="lbl">शहर:</td><td>${esc(formData.city)}</td>
      </tr>
      <tr>
        <td class="lbl">अतिथि संख्या:</td><td>${esc(formData.guestCount.toString())}</td>
        <td class="lbl">विशेष अनुरोध:</td><td>${esc(formData.specialRequirements || '—')}</td>
      </tr>
    </table>
  </div>

  <div class="section">
    <div class="section-title">चयनित मेनू &nbsp;(कुल ${totalItems} व्यंजन)</div>
    ${menuHTML}
  </div>

  <div class="footer">
    © माँ कैटरर्स एंड वेडिंग प्लानर &nbsp;|&nbsp; जबलपुर, मध्य प्रदेश
  </div>

</body>
</html>`;

    const win = window.open('', '_blank');
    if (!win) {
      alert('पॉप-अप ब्लॉक है। कृपया पॉप-अप अनुमति दें और पुनः प्रयास करें।\n(Pop-up blocked — please allow pop-ups and try again.)');
      return;
    }
    win.document.write(html);
    win.document.close();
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
