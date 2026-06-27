import React from 'react';
import { Link, useLocation } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Menu, X, Phone, Mail, MapPin } from 'lucide-react';
import logoUrl from '@assets/logo_1781533335362.jpeg';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location] = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const { totalItems } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { href: '/',         label: t('nav.home') },
    { href: '/services', label: t('nav.services') },
    { href: '/menu',     label: t('nav.menu') },
    { href: '/gallery',  label: t('nav.gallery') },
    { href: '/about',    label: t('nav.about') },
    { href: '/contact',  label: t('nav.contact') },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans">
      <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-primary/50 group-hover:border-primary transition-colors">
              <img src={logoUrl} alt="Maa Caterers Logo" className="object-cover w-full h-full" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-bold gold-gradient-text uppercase tracking-widest leading-none">Maa</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest">Caterers & Wedding Planner</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm uppercase tracking-wider font-medium transition-colors hover:text-primary ${location === link.href ? 'text-primary' : 'text-muted-foreground'}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="text-xs font-bold px-2 py-1 border border-primary/30 rounded text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {language === 'en' ? 'हिंदी' : 'EN'}
            </button>

            <Link href="/menu" className="relative hidden sm:flex items-center justify-center h-10 w-10 rounded-full bg-secondary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link href="/book" className="hidden sm:inline-flex">
              <Button className="gold-shimmer font-serif uppercase tracking-widest">
                {t('nav.book')}
              </Button>
            </Link>

            <button className="md:hidden text-primary" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background py-4 px-4 flex flex-col gap-4 absolute w-full shadow-xl">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm uppercase tracking-wider font-medium p-2 rounded ${location === link.href ? 'bg-primary/10 text-primary' : 'text-muted-foreground'}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="h-px bg-border my-2" />
            <Link href="/book" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full gold-shimmer font-serif uppercase tracking-widest">
                {t('nav.book')}
              </Button>
            </Link>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-secondary border-t border-border pt-16 pb-8">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-primary/50">
                <img src={logoUrl} alt="Maa Caterers Logo" className="object-cover w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold gold-gradient-text uppercase tracking-widest leading-none">Maa</span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest">Caterers & Wedding Planner</span>
              </div>
            </div>
            <p className="text-muted-foreground max-w-sm mb-6 leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg text-primary mb-6 uppercase tracking-widest">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary transition-colors text-sm uppercase tracking-wider">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg text-primary mb-6 uppercase tracking-widest">{t('footer.contact')}</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm leading-relaxed">{t('contact.address.text')}</span>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <div className="flex flex-col text-sm">
                  <a href="tel:+918120327181" className="hover:text-primary transition-colors">+91 8120327181</a>
                  <a href="tel:+918827947091" className="hover:text-primary transition-colors">+91 8827947091 (WhatsApp)</a>
                </div>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:ravindramohansoni@gmail.com" className="text-sm hover:text-primary transition-colors">ravindramohansoni@gmail.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container mx-auto px-4 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">{t('footer.rights')}</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>{t('footer.owner')}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
