import Footer from "@/components/website/_shared/footer";
import Header from "@/components/website/_shared/header";
import HeroSection from "@/components/website/packages-page/details-page/hero-section";
import PackagesIncludes from "@/components/website/packages-page/details-page/packages-includes";
import Timeline from "@/components/website/packages-page/details-page/timeline";
import { findLive, resolveOrRedirect } from "@/lib/resolve-slug";
import { pageMetadata, toDescription } from "@/lib/seo";
import React from "react";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await findLive("packages", slug);
  if (!pkg) return { title: "Package not found" };

  return pageMetadata({
    title: pkg.title,
    description:
      toDescription(pkg.description) ||
      `Book ${pkg.title} with Ijoba Travels.`,
    path: `/packages/${pkg.slug}`,
    image: pkg.image_urls?.[0],
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = await resolveOrRedirect("packages", slug);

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
