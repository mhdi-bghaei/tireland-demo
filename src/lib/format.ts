// src/lib/format.ts
const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function formatToman(amount: number): string {
  const formatted = new Intl.NumberFormat("fa-IR").format(Math.round(amount));
  return `${formatted} تومان`;
}

export function formatNumberFa(amount: number): string {
  return new Intl.NumberFormat("fa-IR").format(amount);
}

export function getDiscountPercent(original: number, current: number): number {
  if (original <= current || original <= 0) return 0;
  return Math.round(((original - current) / original) * 100);
}