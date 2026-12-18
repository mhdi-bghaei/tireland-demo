// src/context/cart-context.tsx
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SITE_INFO } from "@/data/site";
import type { CartItem } from "@/types/tire";

const STORAGE_KEY = "tireland-cart-v1";
const COUPON_KEY = "tireland-coupon-v1";

interface CartContextValue {
  items: CartItem[];
  isHydrated: boolean;
  totalQuantity: number;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  appliedCoupon: string | null;
  addItem: (item: CartItem) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed);
      }
      const savedCoupon = window.localStorage.getItem(COUPON_KEY);
      if (savedCoupon) setAppliedCoupon(savedCoupon);
    } catch {
      // اگر localStorage در دسترس نبود، با سبد خالی ادامه می‌دهیم
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items, isHydrated]);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      if (appliedCoupon) {
        window.localStorage.setItem(COUPON_KEY, appliedCoupon);
      } else {
        window.localStorage.removeItem(COUPON_KEY);
      }
    } catch {
      // ignore
    }
  }, [appliedCoupon, isHydrated]);

  const addItem = useCallback((incoming: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.variantId === incoming.variantId);
      if (existing) {
        return prev.map((i) =>
          i.variantId === incoming.variantId
            ? { ...i, quantity: Math.min(8, i.quantity + incoming.quantity) }
            : i
        );
      }
      return [...prev, { ...incoming, quantity: Math.min(8, incoming.quantity) }];
    });
  }, []);

  const updateQuantity = useCallback((variantId: string, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.variantId !== variantId));
      return;
    }
    setItems((prev) =>
      prev.map((i) =>
        i.variantId === variantId ? { ...i, quantity: Math.min(8, quantity) } : i
      )
    );
  }, []);

  const removeItem = useCallback((variantId: string) => {
    setItems((prev) => prev.filter((i) => i.variantId !== variantId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setAppliedCoupon(null);
  }, []);

  const applyCoupon = useCallback((rawCode: string) => {
    const code = rawCode.trim().toUpperCase();
    if (code === SITE_INFO.demoCouponCode) {
      setAppliedCoupon(code);
      return { ok: true, message: "کد تخفیف ۱۰٪ دمو با موفقیت اعمال شد." };
    }
    return {
      ok: false,
      message: `کد نامعتبر است. برای تست از کد ${SITE_INFO.demoCouponCode} استفاده کنید.`,
    };
  }, []);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
    const discount =
      appliedCoupon === SITE_INFO.demoCouponCode
        ? Math.round((subtotal * SITE_INFO.demoCouponPercent) / 100)
        : 0;
    const shippingFee =
      totalQuantity === 0 || totalQuantity >= SITE_INFO.freeShippingMinTires
        ? 0
        : SITE_INFO.flatShippingFee;
    const total = Math.max(0, subtotal - discount + shippingFee);

    return {
      items,
      isHydrated,
      totalQuantity,
      subtotal,
      discount,
      shippingFee,
      total,
      appliedCoupon,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyCoupon,
      removeCoupon,
    };
  }, [
    items,
    isHydrated,
    appliedCoupon,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
  ]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}