import React, { createContext, useContext, useState, useMemo } from 'react';
import type { MenuItem } from '@workspace/api-client-react';

interface CartContextType {
  selectedItems: Record<number, MenuItem[]>;
  addItem: (categoryId: number, item: MenuItem) => void;
  removeItem: (categoryId: number, itemId: number) => void;
  clearCart: () => void;
  totalItems: number;
  selectedCategories: number[];
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [selectedItems, setSelectedItems] = useState<Record<number, MenuItem[]>>({});

  const addItem = (categoryId: number, item: MenuItem) => {
    setSelectedItems(prev => {
      const catItems = prev[categoryId] || [];
      if (catItems.find(i => i.id === item.id)) return prev;
      return {
        ...prev,
        [categoryId]: [...catItems, item]
      };
    });
  };

  const removeItem = (categoryId: number, itemId: number) => {
    setSelectedItems(prev => {
      const catItems = prev[categoryId] || [];
      const updated = catItems.filter(i => i.id !== itemId);
      
      const newItems = { ...prev };
      if (updated.length === 0) {
        delete newItems[categoryId];
      } else {
        newItems[categoryId] = updated;
      }
      return newItems;
    });
  };

  const clearCart = () => {
    setSelectedItems({});
  };

  const totalItems = useMemo(() => {
    return Object.values(selectedItems).reduce((sum, items) => sum + items.length, 0);
  }, [selectedItems]);

  const selectedCategories = useMemo(() => {
    return Object.keys(selectedItems).map(Number);
  }, [selectedItems]);

  return (
    <CartContext.Provider value={{ 
      selectedItems, 
      addItem, 
      removeItem, 
      clearCart, 
      totalItems, 
      selectedCategories 
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
