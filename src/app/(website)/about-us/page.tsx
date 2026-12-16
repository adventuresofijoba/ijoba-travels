import Footer from "@/components/website/_shared/footer";
import Header from "@/components/website/_shared/header";
import HeroSection from "@/components/website/about-us-page/hero-section";
import PointsSection from "@/components/website/about-us-page/points-section";
import FaqSection from "@/components/website/landing-page/faq";
import React from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Ijoba Travels is a travel and tourism company creating thoughtfully curated journeys for individuals, groups and organisations, with authentic local insight.",
  path: "/about-us",
});

export default function Page() {
  return (
    <main>
      <Header variant="variant-2" />
      <HeroSection />
      <PointsSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
