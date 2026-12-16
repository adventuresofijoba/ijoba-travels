import type { Metadata } from "next";

export const SITE_NAME = "Ijoba Travels";
export const DEFAULT_DESCRIPTION =
  "Curated holiday packages and travel experiences from Nigeria. Seamless travel, tailored adventures and unforgettable memories with Ijoba Travels.";
const DEFAULT_IMAGE = {
  url: "/og-default.jpg",
  width: 1200,
  height: 630,
  alt: "Travellers laughing together on an Ijoba Travels adventure",
};

/** Plain-text summary for meta descriptions: strips HTML/Markdown, ~155 chars. */
export function toDescription(text: string | null | undefined, max = 155) {
  if (!text) return undefined;
  const plain = text
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "'")
    .replace(/[#*_>`~]+/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= max) return plain || undefined;
  const cut = plain.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ") > 80 ? cut.lastIndexOf(" ") : cut.length) + "…";
}

/**
 * Title, description, canonical URL and social-preview (Open Graph / Twitter)
 * tags for one page. Next.js replaces rather than merges `openGraph` between
 * the layout and a page, so every page builds the full set here.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
}: {
  title?: string;
  description?: string | null;
  path: string;
  image?: string | null;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = title
    ? `${title.trim()} | ${SITE_NAME}`
    : `${SITE_NAME} | Curated Travel Experiences`;
  const desc = description || DEFAULT_DESCRIPTION;
  const images = image
    ? [
        {
          url: `/og-image?src=${encodeURIComponent(image)}`,
          width: 1200,
          height: 630,
          alt: title || SITE_NAME,
        },
      ]
    : [DEFAULT_IMAGE];

  return {
    title: title ? title.trim() : { absolute: fullTitle },
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description: desc,
      url: path,
      siteName: SITE_NAME,
      locale: "en_NG",
      type,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: images.map((i) => i.url),
    },
  };
}
