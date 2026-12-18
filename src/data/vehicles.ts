// src/data/vehicles.ts
import type { VehicleProfile } from "@/types/tire";

export const VEHICLES: VehicleProfile[] = [
  {
    slug: "peugeot-206-207",
    name: "پژو ۲۰۶ / ۲۰۷",
    brand: "ایران‌خودرو",
    segment: "هاچ‌بک",
    factorySize: "185/65R14",
    compatibleSizes: ["185/65R14", "195/60R14", "205/55R15", "205/45R16"],
  },
  {
    slug: "dena-plus",
    name: "دنا / دنا پلاس",
    brand: "ایران‌خودرو",
    segment: "سدان",
    factorySize: "205/60R15",
    compatibleSizes: ["195/60R15", "205/60R15", "205/55R16"],
  },
  {
    slug: "tara",
    name: "تارا دنده‌ای و اتومات",
    brand: "ایران‌خودرو",
    segment: "سدان",
    factorySize: "205/55R16",
    compatibleSizes: ["195/60R16", "205/55R16", "205/60R15"],
  },
  {
    slug: "shahin",
    name: "شاهین G / اتومات",
    brand: "سایپا",
    segment: "سدان",
    factorySize: "205/60R15",
    compatibleSizes: ["195/60R15", "205/60R15", "205/55R16"],
  },
  {
    slug: "soren-plus",
    name: "سمند / سورن پلاس",
    brand: "ایران‌خودرو",
    segment: "سدان",
    factorySize: "195/65R15",
    compatibleSizes: ["185/65R15", "195/65R15", "205/60R15"],
  },
  {
    slug: "jac-s5",
    name: "جک S5 / KMC X5",
    brand: "کرمان‌موتور",
    segment: "کراس‌اوور و SUV",
    factorySize: "225/55R18",
    compatibleSizes: ["225/60R17", "225/55R18", "235/55R18"],
  },
  {
    slug: "tiggo-7-8",
    name: "تیگو ۷ / تیگو ۸ پرو",
    brand: "فونیکس",
    segment: "کراس‌اوور و SUV",
    factorySize: "225/60R18",
    compatibleSizes: ["225/60R18", "235/55R18", "235/50R19"],
  },
  {
    slug: "haima-s7",
    name: "هایما S7 / S8",
    brand: "ایران‌خودرو",
    segment: "کراس‌اوور و SUV",
    factorySize: "235/65R17",
    compatibleSizes: ["225/65R17", "235/65R17", "225/60R18"],
  },
];