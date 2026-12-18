import type { Metadata } from "next";
import { HeroSection } from "@/components/hero-section";
import {
  AllSeasonTrioSection,
  BestSellersSection,
  SeasonalDiagonalBanner,
  TrustAboutSection,
} from "@/components/home-sections";
import { QuickFinder } from "@/components/quick-finder";
import { SITE_INFO } from "@/data/site";

export const metadata: Metadata = {
  title: `${SITE_INFO.name} | خرید تخصصی لاستیک خودروهای ایرانی و وارداتی`,
  description: SITE_INFO.description,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuickFinder />
      <BestSellersSection />
      <SeasonalDiagonalBanner />
      <AllSeasonTrioSection />
      <TrustAboutSection />
    </>
  );
}