import Footer from "@/components/website/_shared/footer";
import Header from "@/components/website/_shared/header";
import HeroSection from "@/components/website/contact-us-page/hero-section";
import FaqSection from "@/components/website/landing-page/faq";
import React from "react";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with Ijoba Travels about holiday packages, group trips or custom travel plans. Reach us by phone, email or WhatsApp.",
  path: "/contact-us",
});

export default function Page() {
  return (
    <main>
      <Header variant="variant-2" />
      <HeroSection />
      <FaqSection />
      <Footer hideSubscribe />
    </main>
  );
}
