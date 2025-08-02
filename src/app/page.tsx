import React from "react";
import type { Metadata } from "next";
import { HeroSection } from "@/features/sections/HeroSection";
import { AdvantagesSection } from "@/features/sections/AdvantagesSection";
import { ServicesSection } from "@/features/sections/ServicesSection";
import CalculatorSection from "@/features/calculator/CalculatorSection";
import { ReviewsSection } from "@/features/sections/ReviewsSection";
import { CtaSection } from "@/features/sections/CtaSection";
import {
  COMPANY_NAME,
  COMPANY_TAGLINE,
  COMPANY_DESCRIPTION,
} from "@/data/business/company";

export const metadata: Metadata = {
  title: `${COMPANY_NAME} - ${COMPANY_TAGLINE}`,
  description: COMPANY_DESCRIPTION,
  keywords: [
    "переносные дома",
    "дома под ключ",
    "строительство домов",
    "каркасные дома",
    "модульные дома",
    "ДомВектор",
    "быстровозводимые дома",
  ],
  openGraph: {
    title: `${COMPANY_NAME} - ${COMPANY_TAGLINE}`,
    description: COMPANY_DESCRIPTION,
    type: "website",
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <AdvantagesSection />
      <ServicesSection />
      <CalculatorSection />
      <ReviewsSection />
      <CtaSection />
    </>
  );
}
