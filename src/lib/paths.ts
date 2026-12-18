// src/lib/paths.ts
const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.github.io/tireland-demo";

/**
 * مسیر صحیح فایل‌های داخل پوشه public در محیط لوکال و GitHub Pages
 */
export function assetPath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}