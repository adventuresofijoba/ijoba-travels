import Footer from "@/components/website/_shared/footer";
import Header from "@/components/website/_shared/header";
import HeroSection from "@/components/website/stories-and-tips-page/hero-section";
import React from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Travel Stories & Tips",
  description:
    "Get inspired with travel guides, tips and stories from the road, from the Ijoba Travels team.",
  path: "/stories-and-tips",
});

export default function Page() {
  return (
    <main>
      <Header variant="variant-2" />
      <HeroSection />
      <Footer />
    </main>
  );
}
