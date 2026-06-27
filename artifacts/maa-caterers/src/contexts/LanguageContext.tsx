import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // ── Nav ──────────────────────────────────────────────────────────────────
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.menu': 'Menu',
    'nav.gallery': 'Gallery',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.book': 'Book Event',

    // ── Footer ───────────────────────────────────────────────────────────────
    'footer.description': 'A luxury catering brand that has served thousands of families at their most precious life moments.',
    'footer.rights': '© 2024 Maa Caterers & Wedding Planner. All rights reserved.',
    'footer.quickLinks': 'Quick Links',
    'footer.contact': 'Contact',
    'footer.owner': 'Owner: Ravindra Mohan Soni',

    // ── Home ─────────────────────────────────────────────────────────────────
    'hero.badge': 'Premium Pure-Vegetarian',
    'hero.title': '20+ Years of Excellence',
    'hero.subtitle': 'Premium Pure-Vegetarian Catering & Wedding Planning in Jabalpur',
    'hero.cta.book': 'Book Event',
    'hero.cta.menu': 'Explore Menu',
    'hero.cta.call': 'Call Now',
    'hero.cta.whatsapp': 'WhatsApp Now',
    'stats.years': 'Years Experience',
    'stats.events': 'Successful Events',
    'stats.veg': 'Pure Vegetarian',
    'stats.team': 'Professional Team',
    'home.services.title': 'Our Royal Services',
    'home.services.subtitle': 'Elevating your special moments with impeccable service and extraordinary culinary experiences.',
    'home.services.viewAll': 'View All Services',
    'home.service.wedding': 'Wedding Catering',
    'home.service.corporate': 'Corporate Events',
    'home.service.birthday': 'Birthday Parties',

    // ── Services ─────────────────────────────────────────────────────────────
    'services.title': 'Our Services',
    'services.subtitle': 'We provide premium catering and planning services for all your precious life moments.',
    'services.bookNow': 'Book Now',
    'service.wedding.title': 'Wedding Catering',
    'service.wedding.desc': 'A luxurious spread for your special day.',
    'service.planner.title': 'Wedding Planner',
    'service.planner.desc': 'End-to-end planning for a royal wedding.',
    'service.reception.title': 'Reception',
    'service.reception.desc': 'Opulent presentation for grand receptions.',
    'service.engagement.title': 'Engagement',
    'service.engagement.desc': 'Intimate and luxurious engagement catering.',
    'service.birthday.title': 'Birthday Party',
    'service.birthday.desc': 'Elegant and fun catering for birthdays.',
    'service.corporate.title': 'Corporate Events',
    'service.corporate.desc': 'Professional and sleek corporate catering.',
    'service.housewarming.title': 'Housewarming',
    'service.housewarming.desc': 'Traditional food for a warm welcome.',
    'service.outdoor.title': 'Outdoor Catering',
    'service.outdoor.desc': 'Beautiful outdoor buffet setups.',
    'service.bhandara.title': 'Bhandara',
    'service.bhandara.desc': 'Community food distribution with respect.',
    'service.temple.title': 'Temple Events',
    'service.temple.desc': 'Sacred and pure vegetarian temple food.',

    // ── Gallery ──────────────────────────────────────────────────────────────
    'gallery.title': 'Photo Gallery',
    'gallery.subtitle': 'Glimpses of our successful events and luxurious setups.',
    'gallery.wedding': 'Wedding',
    'gallery.corporate': 'Corporate',
    'gallery.birthday': 'Birthday',
    'gallery.temple': 'Temple',
    'gallery.bhandara': 'Bhandara',
    'gallery.outdoor': 'Outdoor',
    'gallery.reception': 'Reception',
    'gallery.engagement': 'Engagement',

    // ── About ────────────────────────────────────────────────────────────────
    'about.title': 'About Us',
    'about.story.title': 'Our Story',
    'about.story.text': 'Founded in 2005 by Ravindra Mohan Soni, Maa Caterers & Wedding Planner has grown from a humble local service to Jabalpur\'s premier luxury catering brand. With 20+ years of excellence and over 700 successful events, we bring the grandeur of a royal banquet to every occasion. Our foundation is built on pure vegetarian culinary traditions, meticulous planning, and an unwavering commitment to hospitality.',
    'about.stat.years': 'Years Experience',
    'about.stat.events': 'Successful Events',
    'about.stat.veg': 'Pure Vegetarian',
    'about.mvv.title': 'Mission, Vision & Values',
    'about.mission.title': 'Mission',
    'about.mission.text': 'To deliver unforgettable culinary and event experiences with impeccable service.',
    'about.vision.title': 'Vision',
    'about.vision.text': 'To be the most trusted luxury catering and event planning brand in Central India.',
    'about.values.title': 'Values',
    'about.values.text': 'Purity, Professionalism, Passion, and a Personal touch in everything we do.',

    // ── Contact ──────────────────────────────────────────────────────────────
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Get in touch to plan your next extraordinary event.',
    'contact.address.title': 'Address',
    'contact.address.text': 'Amkhera, Kudwari, Near Khermai Mandir, Ward No. 74, Jabalpur, MP 482004',
    'contact.phone.title': 'Phone',
    'contact.email.title': 'Email',
    'contact.form.title': 'Send us a Message',
    'contact.form.name': 'Name',
    'contact.form.mobile': 'Mobile',
    'contact.form.email': 'Email',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.toast.success.title': 'Message sent!',
    'contact.toast.success.desc': 'We will get back to you shortly.',
    'contact.toast.error.title': 'Error',
    'contact.toast.error.desc': 'Failed to send message.',

    // ── Menu ─────────────────────────────────────────────────────────────────
    'menu.title': 'Royal Menu Selection',
    'menu.subtitle': 'Select individual delicacies to craft your perfect event menu. Each dish is prepared with pure vegetarian ingredients and authentic spices.',
    'menu.cart.title': 'Selected Menu',
    'menu.cart.items': 'items',
    'menu.cart.empty1': 'No dishes selected yet.',
    'menu.cart.empty2': 'Select items from the menu to build your custom spread.',
    'menu.cart.clear': 'Clear Selection',
    'menu.cart.proceed': 'Proceed to Book',
    'menu.cart.continue': 'Continue to Booking',
    'menu.noItems': 'No items available in this category.',

    // ── Book ─────────────────────────────────────────────────────────────────
    'book.title': 'Book Your Event',
    'book.step1': 'Customer Details',
    'book.step2': 'Event Details',
    'book.step3': 'Menu Selection',
    'book.step4': 'Review & Submit',
    'book.fullName': 'Full Name *',
    'book.mobile': 'Mobile Number *',
    'book.whatsapp': 'WhatsApp Number',
    'book.waDiff': 'If different from mobile',
    'book.email': 'Email',
    'book.functionType': 'Function Type *',
    'book.selectEvent': 'Select event type',
    'book.eventDate': 'Event Date *',
    'book.guestCount': 'Guest Count *',
    'book.guestPh': 'e.g. 500',
    'book.venueName': 'Venue Name',
    'book.venuePh': 'Hotel / Hall Name',
    'book.city': 'City',
    'book.specialReq': 'Special Requirements',
    'book.specialReqPh': 'Any specific dietary needs or notes?',
    'book.back': 'Back',
    'book.next': 'Next Step',
    'book.editMenu': 'Edit Menu',
    'book.reviewBooking': 'Review Booking',
    'book.confirm': 'Confirm Booking',
    'book.dishesSelected': 'Dishes Selected',
    'book.reviewNote': 'Review your selection or add more items.',
    'book.nameLabel': 'Name',
    'book.eventLabel': 'Event',
    'book.dateLabel': 'Date',
    'book.guestsLabel': 'Guests',
    'book.dishesLabel': 'Dishes',
    'book.submitted': 'Booking Submitted!',
    'book.submittedMsg': 'Your request has been received. Our team will contact you shortly.',
    'book.refNumber': 'Reference Number',
    'book.whatsappBtn': 'Send via WhatsApp',
    'book.pdfEn': 'Download PDF (English)',
    'book.pdfHi': 'Download PDF (हिंदी)',
    'book.error.title': 'Error submitting booking',
    'book.error.desc': 'Please check your details and try again.',
  },

  hi: {
    // ── Nav ──────────────────────────────────────────────────────────────────
    'nav.home': 'होम',
    'nav.services': 'सेवाएं',
    'nav.menu': 'मेनू',
    'nav.gallery': 'गैलरी',
    'nav.about': 'हमारे बारे में',
    'nav.contact': 'संपर्क करें',
    'nav.book': 'इवेंट बुक करें',

    // ── Footer ───────────────────────────────────────────────────────────────
    'footer.description': 'एक लक्जरी कैटरिंग ब्रांड जिसने हजारों परिवारों की उनके सबसे कीमती पलों में सेवा की है।',
    'footer.rights': '© 2024 माँ कैटरर्स एंड वेडिंग प्लानर। सर्वाधिकार सुरक्षित।',
    'footer.quickLinks': 'त्वरित लिंक',
    'footer.contact': 'संपर्क',
    'footer.owner': 'स्वामी: रविंद्र मोहन सोनी',

    // ── Home ─────────────────────────────────────────────────────────────────
    'hero.badge': 'प्रीमियम शुद्ध-शाकाहारी',
    'hero.title': '20+ वर्षों की उत्कृष्टता',
    'hero.subtitle': 'जबलपुर में प्रीमियम शुद्ध-शाकाहारी कैटरिंग और वेडिंग प्लानिंग',
    'hero.cta.book': 'इवेंट बुक करें',
    'hero.cta.menu': 'मेनू देखें',
    'hero.cta.call': 'कॉल करें',
    'hero.cta.whatsapp': 'व्हाट्सएप करें',
    'stats.years': 'वर्षों का अनुभव',
    'stats.events': 'सफल आयोजन',
    'stats.veg': 'शुद्ध शाकाहारी',
    'stats.team': 'पेशेवर टीम',
    'home.services.title': 'हमारी शाही सेवाएं',
    'home.services.subtitle': 'बेमिसाल सेवा और असाधारण पाक अनुभव के साथ आपके खास पलों को यादगार बनाते हैं।',
    'home.services.viewAll': 'सभी सेवाएं देखें',
    'home.service.wedding': 'विवाह कैटरिंग',
    'home.service.corporate': 'कॉर्पोरेट इवेंट',
    'home.service.birthday': 'जन्मदिन पार्टी',

    // ── Services ─────────────────────────────────────────────────────────────
    'services.title': 'हमारी सेवाएं',
    'services.subtitle': 'हम आपके जीवन के सभी कीमती पलों के लिए प्रीमियम कैटरिंग और प्लानिंग सेवाएं प्रदान करते हैं।',
    'services.bookNow': 'अभी बुक करें',
    'service.wedding.title': 'विवाह कैटरिंग',
    'service.wedding.desc': 'आपके खास दिन के लिए शाही पकवानों की भव्य व्यवस्था।',
    'service.planner.title': 'वेडिंग प्लानर',
    'service.planner.desc': 'शाही विवाह के लिए संपूर्ण योजना और प्रबंधन।',
    'service.reception.title': 'रिसेप्शन',
    'service.reception.desc': 'भव्य रिसेप्शन के लिए शानदार प्रस्तुति।',
    'service.engagement.title': 'सगाई',
    'service.engagement.desc': 'अंतरंग और शानदार सगाई कैटरिंग।',
    'service.birthday.title': 'जन्मदिन पार्टी',
    'service.birthday.desc': 'जन्मदिन के लिए सुरुचिपूर्ण और मजेदार कैटरिंग।',
    'service.corporate.title': 'कॉर्पोरेट इवेंट',
    'service.corporate.desc': 'पेशेवर और आधुनिक कॉर्पोरेट कैटरिंग।',
    'service.housewarming.title': 'गृह प्रवेश',
    'service.housewarming.desc': 'गर्मजोशी से स्वागत के लिए पारंपरिक भोजन।',
    'service.outdoor.title': 'आउटडोर कैटरिंग',
    'service.outdoor.desc': 'सुंदर आउटडोर बुफे व्यवस्था।',
    'service.bhandara.title': 'भंडारा',
    'service.bhandara.desc': 'सम्मान के साथ सामुदायिक भोजन वितरण।',
    'service.temple.title': 'मंदिर आयोजन',
    'service.temple.desc': 'पवित्र और शुद्ध शाकाहारी मंदिर भोजन।',

    // ── Gallery ──────────────────────────────────────────────────────────────
    'gallery.title': 'फोटो गैलरी',
    'gallery.subtitle': 'हमारे सफल आयोजनों और शानदार सेटअप की झलकियां।',
    'gallery.wedding': 'विवाह',
    'gallery.corporate': 'कॉर्पोरेट',
    'gallery.birthday': 'जन्मदिन',
    'gallery.temple': 'मंदिर',
    'gallery.bhandara': 'भंडारा',
    'gallery.outdoor': 'आउटडोर',
    'gallery.reception': 'रिसेप्शन',
    'gallery.engagement': 'सगाई',

    // ── About ────────────────────────────────────────────────────────────────
    'about.title': 'हमारे बारे में',
    'about.story.title': 'हमारी कहानी',
    'about.story.text': 'रविंद्र मोहन सोनी द्वारा 2005 में स्थापित, माँ कैटरर्स एंड वेडिंग प्लानर एक साधारण स्थानीय सेवा से बढ़कर जबलपुर का प्रमुख लक्जरी कैटरिंग ब्रांड बन गया है। 20+ वर्षों की उत्कृष्टता और 700 से अधिक सफल आयोजनों के साथ, हम हर अवसर पर शाही भोज की भव्यता लाते हैं। हमारी नींव शुद्ध शाकाहारी पाक परंपराओं, सूक्ष्म योजना और आतिथ्य के प्रति अटूट प्रतिबद्धता पर बनी है।',
    'about.stat.years': 'वर्षों का अनुभव',
    'about.stat.events': 'सफल आयोजन',
    'about.stat.veg': 'शुद्ध शाकाहारी',
    'about.mvv.title': 'मिशन, विज़न और मूल्य',
    'about.mission.title': 'मिशन',
    'about.mission.text': 'बेमिसाल सेवा के साथ अविस्मरणीय पाक और आयोजन अनुभव प्रदान करना।',
    'about.vision.title': 'विज़न',
    'about.vision.text': 'मध्य भारत में सबसे विश्वसनीय लक्जरी कैटरिंग और इवेंट प्लानिंग ब्रांड बनना।',
    'about.values.title': 'मूल्य',
    'about.values.text': 'पवित्रता, व्यावसायिकता, जुनून और हर कार्य में व्यक्तिगत स्पर्श।',

    // ── Contact ──────────────────────────────────────────────────────────────
    'contact.title': 'संपर्क करें',
    'contact.subtitle': 'अपने अगले असाधारण आयोजन की योजना बनाने के लिए संपर्क करें।',
    'contact.address.title': 'पता',
    'contact.address.text': 'अमखेरा, कुदवारी, खेरमाई मंदिर के पास, वार्ड नं. 74, जबलपुर, म.प्र. 482004',
    'contact.phone.title': 'फ़ोन',
    'contact.email.title': 'ईमेल',
    'contact.form.title': 'हमें संदेश भेजें',
    'contact.form.name': 'नाम',
    'contact.form.mobile': 'मोबाइल',
    'contact.form.email': 'ईमेल',
    'contact.form.message': 'संदेश',
    'contact.form.submit': 'संदेश भेजें',
    'contact.toast.success.title': 'संदेश भेजा गया!',
    'contact.toast.success.desc': 'हम जल्द ही आपसे संपर्क करेंगे।',
    'contact.toast.error.title': 'त्रुटि',
    'contact.toast.error.desc': 'संदेश भेजने में विफल।',

    // ── Menu ─────────────────────────────────────────────────────────────────
    'menu.title': 'शाही मेनू चयन',
    'menu.subtitle': 'अपने आयोजन के लिए सही मेनू बनाने हेतु व्यक्तिगत व्यंजन चुनें। प्रत्येक व्यंजन शुद्ध शाकाहारी सामग्री और प्रामाणिक मसालों से तैयार किया जाता है।',
    'menu.cart.title': 'चयनित मेनू',
    'menu.cart.items': 'आइटम',
    'menu.cart.empty1': 'अभी कोई व्यंजन नहीं चुना।',
    'menu.cart.empty2': 'अपना कस्टम मेनू बनाने के लिए आइटम चुनें।',
    'menu.cart.clear': 'चयन साफ़ करें',
    'menu.cart.proceed': 'बुकिंग के लिए आगे बढ़ें',
    'menu.cart.continue': 'बुकिंग जारी रखें',
    'menu.noItems': 'इस श्रेणी में कोई आइटम उपलब्ध नहीं।',

    // ── Book ─────────────────────────────────────────────────────────────────
    'book.title': 'अपना आयोजन बुक करें',
    'book.step1': 'ग्राहक विवरण',
    'book.step2': 'आयोजन विवरण',
    'book.step3': 'मेनू चयन',
    'book.step4': 'समीक्षा करें और सबमिट करें',
    'book.fullName': 'पूरा नाम *',
    'book.mobile': 'मोबाइल नंबर *',
    'book.whatsapp': 'व्हाट्सएप नंबर',
    'book.waDiff': 'यदि मोबाइल से अलग हो',
    'book.email': 'ईमेल',
    'book.functionType': 'आयोजन प्रकार *',
    'book.selectEvent': 'आयोजन प्रकार चुनें',
    'book.eventDate': 'आयोजन तिथि *',
    'book.guestCount': 'अतिथि संख्या *',
    'book.guestPh': 'जैसे 500',
    'book.venueName': 'स्थान का नाम',
    'book.venuePh': 'होटल / हॉल का नाम',
    'book.city': 'शहर',
    'book.specialReq': 'विशेष अनुरोध',
    'book.specialReqPh': 'कोई विशेष आहार संबंधी जरूरत या नोट्स?',
    'book.back': 'वापस',
    'book.next': 'अगला चरण',
    'book.editMenu': 'मेनू संपादित करें',
    'book.reviewBooking': 'बुकिंग की समीक्षा',
    'book.confirm': 'बुकिंग की पुष्टि करें',
    'book.dishesSelected': 'व्यंजन चुने गए',
    'book.reviewNote': 'अपना चयन देखें या अधिक आइटम जोड़ें।',
    'book.nameLabel': 'नाम',
    'book.eventLabel': 'आयोजन',
    'book.dateLabel': 'तारीख',
    'book.guestsLabel': 'अतिथि',
    'book.dishesLabel': 'व्यंजन',
    'book.submitted': 'बुकिंग सबमिट हो गई!',
    'book.submittedMsg': 'आपका अनुरोध प्राप्त हो गया है। हमारी टीम जल्द ही आपसे संपर्क करेगी।',
    'book.refNumber': 'संदर्भ क्रमांक',
    'book.whatsappBtn': 'व्हाट्सएप पर भेजें',
    'book.pdfEn': 'PDF डाउनलोड (अंग्रेज़ी)',
    'book.pdfHi': 'PDF डाउनलोड (हिंदी)',
    'book.error.title': 'बुकिंग सबमिट करने में त्रुटि',
    'book.error.desc': 'कृपया अपनी जानकारी जांचें और पुनः प्रयास करें।',
  },
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('app-language') as Language;
    if (saved && (saved === 'en' || saved === 'hi')) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app-language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
