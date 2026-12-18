export type TireSeason = "summer" | "all-season" | "winter";

export type TireCategory = "passenger" | "suv" | "sport";

export type EfficiencyGrade = "A" | "B" | "C" | "D" | "E";

export interface TireVariant {
  id: string;
  size: string;        // e.g. "205/55R16"
  width: number;       // 205
  aspectRatio: number; // 55
  rim: number;         // 16
  loadSpeedIndex: string; // e.g. "91V"
  price: number;       // قیمت هر حلقه به تومان
  originalPrice?: number;
  stock: number;       // تعداد موجود در انبار دمو
  dotYear: number;     // سال تولید (DOT)
}

export interface TireProduct {
  id: string;
  slug: string;
  brand: string;       // نام فارسی برند
  brandEn: string;     // نام لاتین برند
  country: string;     // کشور سازنده
  model: string;       // نام مدل
  title: string;       // عنوان فارسی سئوشده
  season: TireSeason;
  category: TireCategory;
  image: string;       // مسیر داخل public/images
  shortDescription: string;
  description: string;
  features: string[];
  warranty: string;
  fuelGrade: EfficiencyGrade;
  wetGripGrade: EfficiencyGrade;
  noiseDb: number;
  rating: number;
  reviewCount: number;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  compatibleVehicles: string[]; // slug خودروها
  variants: TireVariant[];
}

export interface VehicleProfile {
  slug: string;
  name: string;
  brand: string;
  segment: "سدان" | "هاچ‌بک" | "کراس‌اوور و SUV";
  factorySize: string;
  compatibleSizes: string[];
}

export interface CartItem {
  variantId: string;
  productId: string;
  slug: string;
  title: string;
  brand: string;
  size: string;
  loadSpeedIndex: string;
  season: TireSeason;
  image: string;
  unitPrice: number;
  dotYear: number;
  quantity: number;
}