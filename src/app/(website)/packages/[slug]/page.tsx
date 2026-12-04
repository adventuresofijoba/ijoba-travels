import Footer from "@/components/website/_shared/footer";
import Header from "@/components/website/_shared/header";
import HeroSection from "@/components/website/packages-page/details-page/hero-section";
import PackagesIncludes from "@/components/website/packages-page/details-page/packages-includes";
import Timeline from "@/components/website/packages-page/details-page/timeline";
import { supabase } from "@/lib/supabase";
import { notFound, permanentRedirect } from "next/navigation";
import { isUuid, SITE_URL } from "@/lib/utils";
import React from "react";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = isUuid(slug) ? "id" : "slug";
  const { data: pkg } = await supabase
    .from("packages")
    .select("title, slug, description, image_urls")
    .eq(key, slug)
    .single();

  if (!pkg) return { title: "Package Not Found" };

  return {
    title: `${pkg.title} | Ijoba Travels`,
    description: pkg.description || `Book ${pkg.title} with Ijoba Travels.`,
    alternates: {
      canonical: `${SITE_URL}/packages/${pkg.slug}`,
    },
    openGraph: {
      title: `${pkg.title} | Ijoba Travels`,
      description: pkg.description || `Book ${pkg.title} with Ijoba Travels.`,
      images: pkg.image_urls?.[0] ? [pkg.image_urls[0]] : [],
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

  const { data: pkg } = await supabase
    .from("packages")
    .select("*")
    .eq(key, slug)
    .eq("is_active", true)
    .single();

  if (!pkg) {
    notFound();
  }

  // Old links used the database id; send them to the slug URL.
  if (key === "id" && pkg.slug) {
    permanentRedirect(`/packages/${pkg.slug}`);
  }

  return (
    <main>
      <Header variant="variant-2" />
      <HeroSection pkg={pkg} />
      <PackagesIncludes pkg={pkg} />
      <Timeline pkg={pkg} />
      <Footer />
    </main>
  );
}
