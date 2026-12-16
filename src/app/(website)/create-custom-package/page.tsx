import Footer from "@/components/website/_shared/footer";
import Header from "@/components/website/_shared/header";
import HeroSection from "@/components/website/create-custom-package-page/hero-section";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Create a Custom Travel Package",
  description:
    "Tell us where you want to go, when and with whom, and Ijoba Travels will plan a holiday package tailored to you.",
  path: "/create-custom-package",
});

export default async function Page() {
  return (
    <main>
      <Header variant="variant-2" />
      <HeroSection />
      <Footer hideSubscribe />
    </main>
  );
}
