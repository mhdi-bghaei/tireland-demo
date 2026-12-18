import type { Metadata } from "next";
import { CartView } from "@/components/cart-view";

export const metadata: Metadata = {
  title: "سبد خرید و ثبت سفارش دمو",
  description: "مدیریت سبد خرید لاستیک، اعمال کد تخفیف دمو DEMO10 و ثبت پیش‌فاکتور نمایشی.",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return <CartView />;
}