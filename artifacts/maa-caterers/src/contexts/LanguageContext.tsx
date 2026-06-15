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
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.menu': 'Menu',
    'nav.gallery': 'Gallery',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    'nav.book': 'Book Event',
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
    'footer.description': 'A luxury catering brand that has served thousands of families at their most precious life moments.',
    'footer.rights': '© 2024 Maa Caterers & Wedding Planner. All rights reserved.',
  },
  hi: {
    'nav.home': 'होम',
    'nav.services': 'सेवाएं',
    'nav.menu': 'मेनू',
    'nav.gallery': 'गैलरी',
    'nav.about': 'हमारे बारे में',
    'nav.contact': 'संपर्क करें',
    'nav.book': 'इवेंट बुक करें',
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
    'footer.description': 'एक लक्जरी कैटरिंग ब्रांड जिसने हजारों परिवारों की उनके सबसे कीमती पलों में सेवा की है।',
    'footer.rights': '© 2024 माँ कैटरर्स एंड वेडिंग प्लानर। सर्वाधिकार सुरक्षित।',
  }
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
