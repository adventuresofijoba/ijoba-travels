import sharp from "sharp";

export const runtime = "nodejs";

// Only resize images from our own Supabase storage, never arbitrary URLs.
const ALLOWED_PREFIX = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/`;

/**
 * Social-preview version of an uploaded image: 1200×630 JPEG, usually
 * 60–150 KB. WhatsApp drops preview images over ~600 KB, and many uploads are
 * 2–4 MB, so link previews point here instead of at the original file.
 * Upload filenames are unique, so responses are cached for a year.
 */
export async function GET(request: Request) {
  const src = new URL(request.url).searchParams.get("src");
  if (!src || !src.startsWith(ALLOWED_PREFIX)) {
    return new Response("Invalid image", { status: 400 });
  }

  const upstream = await fetch(src);
  if (!upstream.ok) {
    return new Response("Image not found", { status: 404 });
  }

  try {
    const image = await sharp(Buffer.from(await upstream.arrayBuffer()))
      .rotate()
      .resize(1200, 630, { fit: "cover", position: "attention" })
      .jpeg({ quality: 80, mozjpeg: true })
      .toBuffer();

    return new Response(new Uint8Array(image), {
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch {
    return Response.redirect(src, 302);
  }
}
