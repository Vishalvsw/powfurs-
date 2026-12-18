import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  CatalogItem,
  FREE_SHIPPING_THRESHOLD_INR,
  STANDARD_SHIPPING_FEE_INR,
  buildCustomComboId,
  resolveBagCatalogItem,
} from '../data/catalog';

export interface BagLineItem {
  item: CatalogItem;
  quantity: number;
}

interface CartContextValue {
  items: BagLineItem[];
  totalCount: number;
  subtotalInr: number;
  shippingInr: number;
  totalInr: number;
  amountToFreeShippingInr: number;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (itemId: string, openOnAdd?: boolean) => void;
  addComboSelection: (selectedIds: string[], openOnAdd?: boolean) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearBag: () => void;
  lastAddedItemName: string | null;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'pawfurrs_order_bag_v1';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, unknown>;
        const clean: Record<string, number> = {};
        for (const [id, qty] of Object.entries(parsed)) {
          if (resolveBagCatalogItem(id) && typeof qty === 'number' && Number.isInteger(qty) && qty > 0 && qty <= 20) {
            clean[id] = qty;
          }
        }
        return clean;
      }
    } catch {
      // Ignore storage read errors
    }
    return {};
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastAddedItemName, setLastAddedItemName] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Ignore storage write errors
    }
  }, [quantities]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback((itemId: string, openOnAdd = true) => {
    const catalogItem = resolveBagCatalogItem(itemId);
    if (!catalogItem) return;

    setQuantities((prev) => {
      const current = prev[catalogItem.id] || 0;
      const next = Math.min(20, current + 1);
      return { ...prev, [catalogItem.id]: next };
    });

    setLastAddedItemName(catalogItem.name);
    if (openOnAdd) {
      setIsDrawerOpen(true);
    }
  }, []);

  const addComboSelection = useCallback(
    (selectedIds: string[], openOnAdd = true) => {
      const targetId = buildCustomComboId(selectedIds);
      if (!targetId) return;
      addItem(targetId, openOnAdd);
    },
    [addItem]
  );

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (!resolveBagCatalogItem(itemId)) return;
    setQuantities((prev) => {
      if (quantity <= 0) {
        const copy = { ...prev };
        delete copy[itemId];
        return copy;
      }
      return { ...prev, [itemId]: Math.min(20, quantity) };
    });
  }, []);

  const removeItem = useCallback((itemId: string) => {
    setQuantities((prev) => {
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
  }, []);

  const clearBag = useCallback(() => {
    setQuantities({});
  }, []);

  const items: BagLineItem[] = Object.entries(quantities)
    .map(([id, quantity]) => {
      const resolved = resolveBagCatalogItem(id);
      return resolved && quantity > 0 ? { item: resolved, quantity } : null;
    })
    .filter((entry): entry is BagLineItem => entry !== null);

  const totalCount = items.reduce((sum, line) => sum + line.quantity, 0);
  const subtotalInr = items.reduce((sum, line) => sum + line.item.priceInr * line.quantity, 0);
  const shippingInr =
    subtotalInr === 0 || subtotalInr >= FREE_SHIPPING_THRESHOLD_INR ? 0 : STANDARD_SHIPPING_FEE_INR;
  const totalInr = subtotalInr + shippingInr;
  const amountToFreeShippingInr = Math.max(0, FREE_SHIPPING_THRESHOLD_INR - subtotalInr);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotalInr,
        shippingInr,
        totalInr,
        amountToFreeShippingInr,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
        addItem,
        addComboSelection,
        updateQuantity,
        removeItem,
        clearBag,
        lastAddedItemName,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
