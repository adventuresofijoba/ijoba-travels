import Footer from "@/components/website/_shared/footer";
import Header from "@/components/website/_shared/header";
import HeroSection from "@/components/website/destinations-page/details-page/hero-section";
import RecommendedPackages from "@/components/website/_shared/recommended-packages";
import TopExperiences from "@/components/website/destinations-page/details-page/top-experiences";
import WhyVisit from "@/components/website/destinations-page/details-page/why-visit";
import { supabase } from "@/lib/supabase";
import { notFound, permanentRedirect } from "next/navigation";
import { isUuid, SITE_URL } from "@/lib/utils";
import { Package } from "@/types";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = isUuid(slug) ? "id" : "slug";
  const { data: destination } = await supabase
    .from("destinations")
    .select("name, slug, description, image_url")
    .eq(key, slug)
    .single();

  if (!destination) return { title: "Destination Not Found" };

  return {
    title: `${destination.name} | Ijoba Travels`,
    description:
      destination.description ||
      `Explore ${destination.name} with Ijoba Travels.`,
    alternates: {
      canonical: `${SITE_URL}/destinations/${destination.slug}`,
    },
    openGraph: {
      title: `${destination.name} | Ijoba Travels`,
      description:
        destination.description ||
        `Explore ${destination.name} with Ijoba Travels.`,
      images: destination.image_url ? [destination.image_url] : [],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const key = isUuid(slug) ? "id" : "slug";

  const { data: destination } = await supabase
    .from("destinations")
    .select("*")
    .eq(key, slug)
    .single();

  if (!destination) {
    notFound();
  }

  // Old links used the database id; send them to the slug URL.
  if (key === "id" && destination.slug) {
    permanentRedirect(`/destinations/${destination.slug}`);
  }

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
