// src/data/tires.ts
import type { TireProduct, TireSeason } from "@/types/tire";

export const SEASON_LABELS: Record<TireSeason, string> = {
  summer: "تابستانی",
  "all-season": "چهارفصل",
  winter: "زمستانی",
};

export const TIRES: TireProduct[] = [
  {
    id: "pirelli-pzero",
    slug: "pirelli-p-zero-sport",
    brand: "پیرلی",
    brandEn: "PIRELLI",
    country: "ایتالیا / رومانی",
    model: "P Zero",
    title: "لاستیک پیرلی مدل P Zero (عملکرد فوق‌العاده)",
    season: "summer",
    category: "sport",
    image: "/images/tire-summer.webp",
    shortDescription: "فرمان‌پذیری دقیق و ترمزگیری کوتاه در سرعت‌های بالا و آسفالت گرم.",
    description:
      "پیرلی P Zero برای خودروهای سدان اسپرت و رانندگانی طراحی شده که در جاده‌های خشک و خیس به حداکثر پایداری در پیچ‌ها نیاز دارند. شیارهای طولی پهن آن آب را به‌سرعت تخلیه می‌کند و از هیدروپلنینگ جلوگیری می‌کند.",
    features: [
      "شیارهای نامتقارن برای پایداری عالی در پیچ‌ها",
      "ترکیب سیلیکا برای ترمزگیری مطمئن روی آسفالت خیس",
      "دیواره تقویت‌شده (XL) در سایزهای اسپرت",
    ],
    warranty: "۳ سال گارانتی تعویض اصالت و سلامت",
    fuelGrade: "C",
    wetGripGrade: "A",
    noiseDb: 70,
    rating: 4.9,
    reviewCount: 42,
    isFeatured: true,
    isBestSeller: true,
    compatibleVehicles: ["tara", "dena-plus", "peugeot-206-207"],
    variants: [
      { id: "pz-205-45-16", size: "205/45R16", width: 205, aspectRatio: 45, rim: 16, loadSpeedIndex: "87W", price: 11200000, originalPrice: 12400000, stock: 8, dotYear: 2026 },
      { id: "pz-205-55-16", size: "205/55R16", width: 205, aspectRatio: 55, rim: 16, loadSpeedIndex: "91V", price: 9850000, originalPrice: 10900000, stock: 12, dotYear: 2026 },
      { id: "pz-225-45-17", size: "225/45R17", width: 225, aspectRatio: 45, rim: 17, loadSpeedIndex: "94Y", price: 14600000, stock: 6, dotYear: 2026 },
      { id: "pz-235-50-19", size: "235/50R19", width: 235, aspectRatio: 50, rim: 19, loadSpeedIndex: "99V", price: 19800000, stock: 4, dotYear: 2025 },
    ],
  },
  {
    id: "michelin-primacy4",
    slug: "michelin-primacy-4-plus",
    brand: "میشلن",
    brandEn: "MICHELIN",
    country: "آلمان / اسپانیا",
    model: "Primacy 4+",
    title: "لاستیک میشلن مدل Primacy 4+ (راحتی و دوام بالا)",
    season: "all-season",
    category: "passenger",
    image: "/images/tire-allseason.webp",
    shortDescription: "سواری فوق‌العاده نرم، کم‌صدا و عمر طولانی با حفظ ایمنی تا آخرین میلی‌متر آج.",
    description:
      "میشلن پرایماسی ۴ پلاس یکی از محبوب‌ترین انتخاب‌ها برای استفاده روزمره و مسافرت‌های جاده‌ای در ایران است. طراحی هوشمند بلوک‌های آج باعث کاهش محسوس صدای داخل کابین و حفظ عملکرد ترمزگیری در طول عمر تایر می‌شود.",
    features: [
      "صدای بسیار کم و جذب عالی ضربات دست‌انداز",
      "عمر آج بالا و کاهش مصرف سوخت",
      "عملکرد پایدار روی جاده خشک و بارانی",
    ],
    warranty: "۳ سال گارانتی کتبی و تضمین تاریخ تولید",
    fuelGrade: "B",
    wetGripGrade: "A",
    noiseDb: 68,
    rating: 4.9,
    reviewCount: 68,
    isFeatured: true,
    isBestSeller: true,
    compatibleVehicles: ["peugeot-206-207", "dena-plus", "tara", "shahin", "soren-plus"],
    variants: [
      { id: "mp-185-65-14", size: "185/65R14", width: 185, aspectRatio: 65, rim: 14, loadSpeedIndex: "86H", price: 7900000, originalPrice: 8600000, stock: 16, dotYear: 2026 },
      { id: "mp-195-65-15", size: "195/65R15", width: 195, aspectRatio: 65, rim: 15, loadSpeedIndex: "91H", price: 8950000, stock: 20, dotYear: 2026 },
      { id: "mp-205-60-15", size: "205/60R15", width: 205, aspectRatio: 60, rim: 15, loadSpeedIndex: "91V", price: 9600000, originalPrice: 10500000, stock: 10, dotYear: 2026 },
      { id: "mp-205-55-16", size: "205/55R16", width: 205, aspectRatio: 55, rim: 16, loadSpeedIndex: "91V", price: 11400000, stock: 14, dotYear: 2026 },
    ],
  },
  {
    id: "hankook-kinergy",
    slug: "hankook-kinergy-eco2",
    brand: "هانکوک",
    brandEn: "HANKOOK",
    country: "کره جنوبی",
    model: "Kinergy Eco 2",
    title: "لاستیک هانکوک مدل Kinergy Eco 2 (کره‌ای چهارفصل)",
    season: "all-season",
    category: "passenger",
    image: "/images/tire-allseason.webp",
    shortDescription: "ترکیب ایده‌آل نرمی، چسبندگی مطمئن و قیمت اقتصادی‌تر نسبت به برندهای اروپایی.",
    description:
      "هانکوک کینرجی اکو ۲ برای شرایط آب‌وهوایی متنوع ایران ساخته شده است. فناوری ترکیبی سیلیکا در این تایر مقاومت غلتشی را پایین آورده و کنترل خودرو را روی آسفالت خیس بهبود می‌بخشد.",
    features: [
      "اصلی کره جنوبی با تاریخ تولید به‌روز",
      "مقاومت غلتشی پایین و کمک به کاهش مصرف بنزین",
      "پایداری خوب در رانندگی شهری و بزرگراهی",
    ],
    warranty: "۵ سال ضمانت کیفیت ساخت (نمایشی)",
    fuelGrade: "B",
    wetGripGrade: "B",
    noiseDb: 69,
    rating: 4.8,
    reviewCount: 53,
    isFeatured: true,
    isBestSeller: true,
    compatibleVehicles: ["peugeot-206-207", "dena-plus", "shahin", "soren-plus", "tara"],
    variants: [
      { id: "hk-185-65-14", size: "185/65R14", width: 185, aspectRatio: 65, rim: 14, loadSpeedIndex: "86H", price: 5450000, originalPrice: 5900000, stock: 24, dotYear: 2026 },
      { id: "hk-195-65-15", size: "195/65R15", width: 195, aspectRatio: 65, rim: 15, loadSpeedIndex: "91H", price: 6250000, stock: 18, dotYear: 2026 },
      { id: "hk-205-60-15", size: "205/60R15", width: 205, aspectRatio: 60, rim: 15, loadSpeedIndex: "91H", price: 6750000, originalPrice: 7200000, stock: 12, dotYear: 2026 },
      { id: "hk-205-55-16", size: "205/55R16", width: 205, aspectRatio: 55, rim: 16, loadSpeedIndex: "91V", price: 7650000, stock: 10, dotYear: 2025 },
    ],
  },
  {
    id: "kumho-wintercraft",
    slug: "kumho-wintercraft-wp52",
    brand: "کومهو",
    brandEn: "KUMHO",
    country: "کره جنوبی",
    model: "WinterCraft WP52",
    title: "لاستیک کومهو مدل WinterCraft WP52 (زمستانی و برفی)",
    season: "winter",
    category: "passenger",
    image: "/images/tire-winter.webp",
    shortDescription: "آج جهت‌دار V شکل با چسبندگی فوق‌العاده در جاده‌های لغزنده، برفی و سرد.",
    description:
      "اگر در شهرهای سردسیر و کوهستانی تردد می‌کنید، کومهو WinterCraft WP52 با انبوهی از شیارهای ریز (Sipes) و ترکیب لاستیکی مقاوم در سرمای زیر صفر، فاصله ترمز را در جاده‌های خیس و برفی به طرز محسوسی کاهش می‌دهد.",
    features: [
      "دارای نشان سه‌قله برفی (3PMSF) برای جاده‌های برفی",
      "آج جهت‌دار V شکل جهت تخلیه سریع برفاب و آب",
      "حفظ نرمی لاستیک در دماهای زیر صفر",
    ],
    warranty: "۳ سال گارانتی اصالت و سلامت",
    fuelGrade: "C",
    wetGripGrade: "B",
    noiseDb: 71,
    rating: 4.7,
    reviewCount: 29,
    isFeatured: true,
    isBestSeller: false,
    compatibleVehicles: ["dena-plus", "tara", "shahin", "soren-plus"],
    variants: [
      { id: "kw-195-65-15", size: "195/65R15", width: 195, aspectRatio: 65, rim: 15, loadSpeedIndex: "91T", price: 6400000, originalPrice: 7100000, stock: 10, dotYear: 2025 },
      { id: "kw-205-55-16", size: "205/55R16", width: 205, aspectRatio: 55, rim: 16, loadSpeedIndex: "91H", price: 7950000, stock: 8, dotYear: 2026 },
      { id: "kw-225-60-17", size: "225/60R17", width: 225, aspectRatio: 60, rim: 17, loadSpeedIndex: "99H", price: 10600000, stock: 6, dotYear: 2026 },
    ],
  },
  {
    id: "nexen-roadian-htx",
    slug: "nexen-roadian-atx-suv",
    brand: "نکسن",
    brandEn: "NEXEN",
    country: "کره جنوبی",
    model: "Roadian ATX",
    title: "لاستیک نکسن مدل Roadian ATX (مخصوص کراس‌اوور و SUV)",
    season: "all-season",
    category: "suv",
    image: "/images/tire-suv.webp",
    shortDescription: "استحکام بالا برای شاسی‌بلندها، مناسب جاده آسفالت و مسیرهای خاکی سبک.",
    description:
      "نکسن رودین ATX مخصوص کراس‌اوورها و خودروهای شاسی‌بلند شهری طراحی شده است. بلوک‌های درشت شانه و ساختار تقویت‌شده بدنه، تحمل وزن بالا و دوام عالی در مسیرهای ناهموار و مسافرت‌های طبیعت‌گردی را فراهم می‌کنند.",
    features: [
      "شانه تقویت‌شده در برابر ضربات سنگ و جدول",
      "مناسب جاده‌های آسفالت، خاکی و بارانی",
      "طراحی کم‌صدا در مقایسه با تایرهای آفرودی کلاسیک",
    ],
    warranty: "۳ سال گارانتی اصالت و سلامت",
    fuelGrade: "C",
    wetGripGrade: "B",
    noiseDb: 72,
    rating: 4.8,
    reviewCount: 34,
    isBestSeller: true,
    compatibleVehicles: ["jac-s5", "tiggo-7-8", "haima-s7"],
    variants: [
      { id: "nx-225-65-17", size: "225/65R17", width: 225, aspectRatio: 65, rim: 17, loadSpeedIndex: "102H", price: 9800000, originalPrice: 10600000, stock: 12, dotYear: 2026 },
      { id: "nx-235-65-17", size: "235/65R17", width: 235, aspectRatio: 65, rim: 17, loadSpeedIndex: "104H", price: 10900000, stock: 8, dotYear: 2026 },
      { id: "nx-225-55-18", size: "225/55R18", width: 225, aspectRatio: 55, rim: 18, loadSpeedIndex: "98V", price: 11800000, originalPrice: 12900000, stock: 10, dotYear: 2026 },
      { id: "nx-225-60-18", size: "225/60R18", width: 225, aspectRatio: 60, rim: 18, loadSpeedIndex: "100H", price: 12100000, stock: 6, dotYear: 2026 },
    ],
  },
  {
    id: "barez-p648",
    slug: "barez-p648-brilliant",
    brand: "بارز",
    brandEn: "BAREZ",
    country: "ایران",
    model: "P648 Brilliant",
    title: "لاستیک بارز گل P648 (چهارفصل اقتصادی ایرانی)",
    season: "all-season",
    category: "passenger",
    image: "/images/tire-allseason.webp",
    shortDescription: "پرفروش‌ترین تایر ایرانی با نرمی مناسب، دسترسی آسان و ارزش خرید بسیار بالا.",
    description:
      "گل P648 بارز یکی از متوازن‌ترین تایرهای داخلی برای خودروهای پرتیراژ ایران‌خودرو و سایپا است. طراحی چهارفصل آن چسبندگی قابل‌قبولی در باران و آسفالت شهری ارائه می‌دهد و در برابر چاله‌های جاده‌ای دوام خوبی دارد.",
    features: [
      "ساخت ایران با گارانتی رسمی شرکت سازنده",
      "مقاومت مناسب در شرایط جاده‌های داخلی",
      "قیمت اقتصادی و موجودی همیشگی سایزهای پرمصرف",
    ],
    warranty: "۴ سال گارانتی رسمی کارخانه (نمایشی)",
    fuelGrade: "D",
    wetGripGrade: "C",
    noiseDb: 71,
    rating: 4.3,
    reviewCount: 95,
    isBestSeller: true,
    compatibleVehicles: ["peugeot-206-207", "dena-plus", "soren-plus", "shahin"],
    variants: [
      { id: "br-185-65-14", size: "185/65R14", width: 185, aspectRatio: 65, rim: 14, loadSpeedIndex: "86H", price: 2250000, stock: 40, dotYear: 2026 },
      { id: "br-195-65-15", size: "195/65R15", width: 195, aspectRatio: 65, rim: 15, loadSpeedIndex: "91H", price: 2680000, originalPrice: 2950000, stock: 36, dotYear: 2026 },
      { id: "br-205-60-15", size: "205/60R15", width: 205, aspectRatio: 60, rim: 15, loadSpeedIndex: "91H", price: 2980000, stock: 28, dotYear: 2026 },
    ],
  },
  {
    id: "kavir-kb77",
    slug: "kavir-tire-kb77",
    brand: "کویر تایر",
    brandEn: "KAVIR",
    country: "ایران",
    model: "KB77",
    title: "لاستیک کویر تایر گل KB77 (نرم و مناسب شهر)",
    season: "summer",
    category: "passenger",
    image: "/images/tire-summer.webp",
    shortDescription: "نرمی و کم‌صدایی چشمگیر در بین تولیدات داخلی، مناسب دنا، تارا و شاهین.",
    description:
      "کویر تایر KB77 با الگوی آج مدرن و چهار شیار طولی پهن، تخلیه آب مناسب و فرمان‌پذیری روانی در هوای گرم و معتدل دارد. یکی از محبوب‌ترین انتخاب‌ها برای جایگزینی لاستیک فابریک خودروهای داخلی است.",
    features: [
      "چهار شیار طولی برای عبور ایمن از مسیرهای خیس",
      "دیواره نرم و کاهش لرزش‌های داخل کابین",
      "تولید به‌روز و کنترل کیفیت استاندارد",
    ],
    warranty: "۴ سال گارانتی رسمی کارخانه (نمایشی)",
    fuelGrade: "C",
    wetGripGrade: "C",
    noiseDb: 70,
    rating: 4.5,
    reviewCount: 64,
    compatibleVehicles: ["peugeot-206-207", "dena-plus", "tara", "shahin"],
    variants: [
      { id: "kv-205-60-15", size: "205/60R15", width: 205, aspectRatio: 60, rim: 15, loadSpeedIndex: "91H", price: 3150000, originalPrice: 3450000, stock: 22, dotYear: 2026 },
      { id: "kv-205-55-16", size: "205/55R16", width: 205, aspectRatio: 55, rim: 16, loadSpeedIndex: "91V", price: 3650000, stock: 18, dotYear: 2026 },
    ],
  },
  {
    id: "yazd-uranus",
    slug: "yazd-tire-uranus-suv",
    brand: "یزد تایر",
    brandEn: "YAZD",
    country: "ایران",
    model: "Uranus SUV",
    title: "لاستیک یزد تایر مدل Uranus (چهارفصل کراس‌اوور)",
    season: "all-season",
    category: "suv",
    image: "/images/tire-suv.webp",
    shortDescription: "انتخاب اقتصادی و جان‌سخت برای کراس‌اوورهای مونتاژی در جاده‌های ایران.",
    description:
      "یزد تایر اورانوس با الگوگیری از تایرهای کراس‌اوور اروپایی، دوام بالا و پایداری قابل‌اعتمادی برای خودروهایی مثل جک S5، هایما S7 و تیگو در ترددهای شهری و بین‌شهری به ارمغان می‌آورد.",
    features: [
      "استحکام عالی دیواره در برابر ضربه",
      "مناسب برای رانندگی بین‌شهری طولانی‌مدت",
      "قیمت بسیار رقابتی در میان تایرهای رینگ ۱۷ و ۱۸",
    ],
    warranty: "۴ سال گارانتی رسمی کارخانه (نمایشی)",
    fuelGrade: "D",
    wetGripGrade: "C",
    noiseDb: 72,
    rating: 4.4,
    reviewCount: 41,
    compatibleVehicles: ["jac-s5", "tiggo-7-8", "haima-s7"],
    variants: [
      { id: "yz-225-65-17", size: "225/65R17", width: 225, aspectRatio: 65, rim: 17, loadSpeedIndex: "102H", price: 4450000, stock: 14, dotYear: 2026 },
      { id: "yz-235-65-17", size: "235/65R17", width: 235, aspectRatio: 65, rim: 17, loadSpeedIndex: "104H", price: 4890000, originalPrice: 5250000, stock: 10, dotYear: 2026 },
      { id: "yz-225-60-18", size: "225/60R18", width: 225, aspectRatio: 60, rim: 18, loadSpeedIndex: "100H", price: 5400000, stock: 12, dotYear: 2026 },
    ],
  },
];

export const ALL_SIZES = Array.from(
  new Set(TIRES.flatMap((t) => t.variants.map((v) => v.size)))
).sort();

export const ALL_RIMS = Array.from(
  new Set(TIRES.flatMap((t) => t.variants.map((v) => v.rim)))
).sort((a, b) => a - b);

export const ALL_BRANDS = Array.from(new Set(TIRES.map((t) => t.brand)));

export function getProductBySlug(slug: string): TireProduct | undefined {
  return TIRES.find((t) => t.slug === slug);
}

export function getLowestPrice(product: TireProduct): {
  price: number;
  originalPrice?: number;
} {
  return product.variants.reduce(
    (min, v) => (v.price < min.price ? { price: v.price, originalPrice: v.originalPrice } : min),
    { price: product.variants[0].price, originalPrice: product.variants[0].originalPrice }
  );
}