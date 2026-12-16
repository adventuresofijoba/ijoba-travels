import Footer from "@/components/website/_shared/footer";
import Header from "@/components/website/_shared/header";
import DetailsPage from "@/components/website/stories-and-tips-page/details-page";
import { supabase } from "@/lib/supabase";
import { findLive, resolveOrRedirect } from "@/lib/resolve-slug";
import { pageMetadata, toDescription } from "@/lib/seo";
import { Metadata } from "next";
import RecommendedPackages from "@/components/website/_shared/recommended-packages";
import Link from "next/link";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Package } from "@/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = await findLive("stories", slug);
  if (!story) return { title: "Story not found" };

  return pageMetadata({
    title: story.title,
    description:
      toDescription(story.content) || `Read ${story.title} on Ijoba Travels.`,
    path: `/stories-and-tips/${story.slug}`,
    image: story.cover_image,
    type: "article",
  });
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = await resolveOrRedirect("stories", slug);

  let packages: Package[] = [];
  let recommendedIds: string[] = [];

  if (story.recommended_packages) {
    if (Array.isArray(story.recommended_packages)) {
      recommendedIds = story.recommended_packages;
    } else if (typeof story.recommended_packages === "string") {
      try {
        recommendedIds = JSON.parse(story.recommended_packages);
      } catch (e) {
        // Handle comma separated string just in case
        recommendedIds = story.recommended_packages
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
      <Header variant="variant-2" />
      <DetailsPage story={story} />
      <div className="flex items-center gap-5 mx-auto w-max mt-5">
        <Link
          href={"https://wa.me/+447470524596"}
          target="_blank"
          className="hover:opacity-50 transition-all"
        >
          <Icon icon={"mage:whatsapp-filled"} width="32" color="#F4A261" />
        </Link>
        <Link
          href={"https://www.instagram.com/ijoba.travel"}
          target="_blank"
          className="hover:opacity-50 transition-all"
        >
          <Icon icon={"mage:instagram-circle"} width="32" color="#F4A261" />
        </Link>
        <Link
          href={"https://www.youtube.com/@adventuresofijoba"}
          target="_blank"
          className="hover:opacity-50 transition-all"
        >
          <Icon
            icon={"entypo-social:youtube-with-circle"}
            width="32"
            color="#F4A261"
          />
        </Link>
        <Link
          href={"https://www.tiktok.com/@ijoba.travel"}
          target="_blank"
          className="hover:opacity-50 transition-all"
        >
          <Icon icon={"mage:tiktok-circle"} width="32" color="#F4A261" />
        </Link>
      </div>

      <RecommendedPackages packages={packages} />
      <Footer />
    </main>
  );
}
