import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { useListMenuCategories } from '@workspace/api-client-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { Loader2, ShoppingBag, Trash2, X } from 'lucide-react';
import type { MenuItem } from '@workspace/api-client-react';

export default function Menu() {
  const { t, language } = useLanguage();
  const { data: categories, isLoading } = useListMenuCategories();
  const { selectedItems, addItem, removeItem, clearCart, totalItems } = useCart();

  const [hasSavedBooking, setHasSavedBooking] = useState(false);
  useEffect(() => {
    const raw = sessionStorage.getItem('maa-booking-form');
    setHasSavedBooking(!!raw && totalItems > 0);
  }, [totalItems]);

  const isSelected = (categoryId: number, itemId: number) =>
    selectedItems[categoryId]?.some(i => i.id === itemId) || false;

  const toggleItem = (categoryId: number, item: MenuItem) => {
    if (isSelected(categoryId, item.id)) {
      removeItem(categoryId, item.id);
    } else {
      addItem(categoryId, item);
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold gold-gradient-text mb-4">{t('menu.title')}</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">{t('menu.subtitle')}</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 relative">
        {/* Menu List */}
        <div className="flex-1 space-y-12">
          {categories?.map((category) => (
            <div key={category.id} className="scroll-mt-24" id={`category-${category.id}`}>
              <h2 className="text-2xl font-serif font-bold text-primary mb-6 pb-2 border-b border-border">
                {language === 'hi' && category.nameHi ? category.nameHi : category.nameEn}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.items?.filter(item => item.enabled).map(item => (
                  <label
                    key={item.id}
                    className={`flex items-start gap-4 p-4 rounded-lg border transition-colors cursor-pointer ${
                      isSelected(category.id, item.id)
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Checkbox
                      checked={isSelected(category.id, item.id)}
                      onCheckedChange={() => toggleItem(category.id, item)}
                      className="mt-1 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground">
                        {language === 'hi' && item.nameHi ? item.nameHi : item.nameEn}
                      </h3>
                      {item.description && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {item.description.includes('•')
                            ? (language === 'hi'
                                ? item.description.split('•')[1]?.trim() || item.description
                                : item.description.split('•')[0]?.trim() || item.description)
                            : item.description}
                        </p>
                      )}
                    </div>
                  </label>
                ))}
                {(!category.items || category.items.filter(i => i.enabled).length === 0) && (
                  <p className="text-muted-foreground text-sm italic">{t('menu.noItems')}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Cart Sidebar */}
        <div className="w-full lg:w-96 shrink-0">
          <div className="sticky top-24 rounded-xl border border-primary/20 bg-card p-6 shadow-xl shadow-primary/5">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
              <h3 className="text-xl font-serif font-bold flex items-center gap-2 text-foreground">
                <ShoppingBag className="h-5 w-5 text-primary" />
                {t('menu.cart.title')}
              </h3>
              <span className="bg-primary/20 text-primary px-3 py-1 rounded-full text-sm font-bold">
                {totalItems} {t('menu.cart.items')}
              </span>
            </div>

            {totalItems === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <p>{t('menu.cart.empty1')}</p>
                <p className="text-sm mt-2">{t('menu.cart.empty2')}</p>
              </div>
            ) : (
              <div className="space-y-6 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
                {Object.entries(selectedItems).map(([catIdStr, items]) => {
                  if (!items || items.length === 0) return null;
                  const category = categories?.find(c => c.id === parseInt(catIdStr));
                  if (!category) return null;
                  return (
                    <div key={catIdStr} className="space-y-2">
                      <div className="flex items-center justify-between text-sm font-bold text-primary">
                        <h4>{language === 'hi' && category.nameHi ? category.nameHi : category.nameEn}</h4>
                        <span>{items.length}</span>
                      </div>
                      <ul className="space-y-1">
                        {items.map(item => (
                          <li key={item.id} className="text-sm text-foreground flex items-start justify-between group">
                            <span className="pr-2">
                              • {language === 'hi' && item.nameHi ? item.nameHi : item.nameEn}
                            </span>
                            <button
                              onClick={() => removeItem(category.id, item.id)}
                              className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-8 pt-6 border-t border-border space-y-4">
              <Button
                variant="outline"
                className="w-full text-destructive border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
                onClick={clearCart}
                disabled={totalItems === 0}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                {t('menu.cart.clear')}
              </Button>
              <Link
                href="/book"
                onClick={() => sessionStorage.setItem('maa-booking-return-from-menu', '1')}
              >
                <Button className="w-full gold-shimmer text-primary-foreground font-bold tracking-widest uppercase" disabled={totalItems === 0}>
                  {hasSavedBooking ? t('menu.cart.continue') : t('menu.cart.proceed')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
