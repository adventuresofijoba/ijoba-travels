import Footer from "@/components/website/_shared/footer";
import Header from "@/components/website/_shared/header";
import HeroSection from "@/components/website/destinations-page/details-page/hero-section";
import RecommendedPackages from "@/components/website/_shared/recommended-packages";
import TopExperiences from "@/components/website/destinations-page/details-page/top-experiences";
import WhyVisit from "@/components/website/destinations-page/details-page/why-visit";
import { supabase } from "@/lib/supabase";
import { findLive, resolveOrRedirect } from "@/lib/resolve-slug";
import { pageMetadata, toDescription } from "@/lib/seo";
import { Package } from "@/types";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = await findLive("destinations", slug);
  if (!destination) return { title: "Destination not found" };

  return pageMetadata({
    title: `${destination.name.trim()} Holidays & Travel Guide`,
    description:
      toDescription(destination.description) ||
      `Explore ${destination.name.trim()} with Ijoba Travels.`,
    path: `/destinations/${destination.slug}`,
    image: destination.image_url,
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = await resolveOrRedirect("destinations", slug);

  let packages: Package[] = [];
  let recommendedIds: string[] = [];

  if (destination.recommended_packages) {
    if (Array.isArray(destination.recommended_packages)) {
      recommendedIds = destination.recommended_packages;
    } else if (typeof destination.recommended_packages === "string") {
      try {
        recommendedIds = JSON.parse(destination.recommended_packages);
      } catch (e) {
        // Handle comma separated string just in case
        recommendedIds = destination.recommended_packages
          .split(",")
          .map((s: string) => s.trim());
      }
    }
  }

  if (recommendedIds.length > 0) {
    const { data } = await supabase
      .from("packages")
      .select("*")
      .in("id", recommendedIds)
      .eq("is_active", true);
    packages = data || [];
  }

  return (
    <main>
      <div className="relative">
        <Header />
        <HeroSection destination={destination} />
      </div>
      <WhyVisit destination={destination} />
      <TopExperiences destination={destination} />
      <RecommendedPackages packages={packages} />
      <Footer />
    </main>
  );
}
