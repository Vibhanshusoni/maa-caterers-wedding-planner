import React from 'react';
import { Link, useLocation } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Menu, X, Phone, Mail, MapPin, Sun, Moon, Star, ExternalLink } from 'lucide-react';
import logoUrl from '@assets/image_1782561315019.png';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location] = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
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
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        {/* Top bar: location + rating */}
        <div className="bg-primary/5 border-b border-border/30">
          <div className="container mx-auto px-4 h-8 flex items-center justify-between">
            <a
              href="https://maps.app.goo.gl/8PLQhS1EzmectqZL7"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <MapPin className="h-3 w-3" />
              <span className="hidden sm:inline">Amkhera, Kudwari, Near Khermai Mandir, Ward 74, Jabalpur MP 482004</span>
              <span className="sm:hidden">Jabalpur, MP</span>
              <ExternalLink className="h-3 w-3" />
            </a>
            <a
              href="https://www.google.com/search?q=Maa+Caterers+Jabalpur"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
            >
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                ))}
              </div>
              <span className="font-semibold">4.9</span>
              <span className="hidden sm:inline">Google Rating</span>
            </a>
          </div>
        </div>

        {/* Main nav bar */}
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-12 w-12 rounded-full overflow-hidden border-2 border-primary/50 group-hover:border-primary transition-colors">
              <img src={logoUrl} alt="Maa Caterers & Wedding Planner" className="object-cover w-full h-full" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base font-bold gold-gradient-text uppercase tracking-widest leading-none">Maa</span>
              <span className="text-[9px] text-muted-foreground uppercase tracking-widest">Caterers & Wedding Planner</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[11px] lg:text-xs uppercase tracking-wider font-medium transition-colors hover:text-primary whitespace-nowrap ${location === link.href ? 'text-primary' : 'text-muted-foreground'}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center h-8 w-8 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              className="text-xs font-bold px-2 py-1 border border-primary/30 rounded text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {language === 'en' ? 'हिंदी' : 'EN'}
            </button>

            <Link href="/menu" className="relative hidden sm:flex items-center justify-center h-8 w-8 rounded-full bg-secondary text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link href="/book" className="hidden sm:inline-flex">
              <Button className="gold-shimmer font-serif uppercase tracking-widest text-xs h-8 px-4">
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

      {/* Spacer for fixed header */}
      <div className="h-24" />

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-secondary border-t border-border pt-16 pb-8">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-16 w-16 rounded-full overflow-hidden border-2 border-primary/50">
                <img src={logoUrl} alt="Maa Caterers & Wedding Planner" className="object-cover w-full h-full" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold gold-gradient-text uppercase tracking-widest leading-none">Maa</span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest">Caterers & Wedding Planner</span>
              </div>
            </div>
            <p className="text-muted-foreground max-w-md mb-6 leading-relaxed">
              {t('footer.description')}
            </p>
            {/* Google Rating in footer */}
            <a
              href="https://www.google.com/search?q=Maa+Caterers+Jabalpur"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-primary/20 bg-background/50 hover:border-primary/40 transition-colors"
            >
              <div className="flex items-center gap-0.5">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-foreground">4.9 / 5</span>
                <span className="text-[10px] text-muted-foreground">Google Reviews</span>
              </div>
            </a>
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
                <a
                  href="https://maps.app.goo.gl/8PLQhS1EzmectqZL7"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm leading-relaxed hover:text-primary transition-colors"
                >
                  {t('contact.address.text')}
                </a>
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
