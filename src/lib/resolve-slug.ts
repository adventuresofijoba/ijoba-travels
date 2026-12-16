import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { supabase } from "./supabase";
import { isUuid } from "./utils";

type Entity = "packages" | "destinations" | "stories";

const ENTITIES = {
  packages: { path: "/packages", live: "is_active" },
  destinations: { path: "/destinations", live: "is_active" },
  stories: { path: "/stories-and-tips", live: "is_published" },
} as const;

type Lookup =
  | { row: any } // eslint-disable-line @typescript-eslint/no-explicit-any
  | { redirectTo: string; permanent: boolean }
  | null;

// Unpublished stories are hidden from the public key by row-level security.
// The service key (server-only) lets us tell "unpublished" apart from "never
// existed", so those URLs redirect to the listing instead of returning 404.
function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;
}

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function decode(param: string) {
  try {
    return decodeURIComponent(param).trim();
  } catch {
    return param.trim();
  }
}

const lookup = cache(async (entity: Entity, param: string): Promise<Lookup> => {
  const { path, live } = ENTITIES[entity];
  const isLive = (row: Record<string, unknown>) => row[live] !== false;
  const slug = decode(param);

  const find = async (column: "id" | "slug", value: string) => {
    const { data } = await supabase.from(entity).select("*").eq(column, value).maybeSingle();
    if (data) return { row: data, hidden: false };
    const admin = adminClient();
    if (!admin) return null;
    const { data: hidden } = await admin
      .from(entity)
      .select("id, slug")
      .eq(column, value)
      .maybeSingle();
    return hidden ? { row: hidden, hidden: true } : null;
  };

  // Where a known item's URL should point: its page if live, else the listing.
  const target = (found: { row: Record<string, unknown>; hidden: boolean }): Lookup =>
    !found.hidden && isLive(found.row)
      ? { redirectTo: `${path}/${found.row.slug}`, permanent: true }
      : { redirectTo: path, permanent: false };

  // 1. Legacy database-id URLs.
  if (isUuid(slug)) {
    const found = await find("id", slug);
    return found ? target(found) : null;
  }

  // 2. Current slug.
  const found = await find("slug", slug);
  if (found) {
    return !found.hidden && isLive(found.row) ? { row: found.row } : target(found);
  }

  // 3. A slug the item used to have (recorded by a database trigger).
  const { data: moved } = await supabase
    .from("slug_redirects")
    .select("target_id")
    .eq("entity", entity)
    .eq("old_slug", slug)
    .maybeSingle();
  if (moved) {
    const current = await find("id", moved.target_id);
    if (current) return target(current);
  }

  // 4. Malformed URL (spaces, capitals, accents): try its clean form.
  const clean = slugify(slug);
  if (clean && clean !== slug) {
    const result = await lookup(entity, clean);
    return result && "row" in result
      ? { redirectTo: `${path}/${result.row.slug}`, permanent: true }
      : result;
  }

  return null;
});

/** The live item for a detail page, or null (for generateMetadata). */
export async function findLive(entity: Entity, param: string) {
  const result = await lookup(entity, param);
  return result && "row" in result ? result.row : null;
}

/**
 * The live item for a detail page. Otherwise: renamed or legacy-id URLs
 * 308-redirect to the current URL, unpublished items 307-redirect to their
 * listing page, and anything unknown is a real 404.
 */
export async function resolveOrRedirect(entity: Entity, param: string) {
  const result = await lookup(entity, param);
  if (!result) notFound();
  if ("redirectTo" in result) {
    if (result.permanent) permanentRedirect(result.redirectTo);
    redirect(result.redirectTo);
  }
  return result.row;
}
