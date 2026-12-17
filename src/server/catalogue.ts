import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { Artist, Category, Work } from "@/lib/types";

const WORK_COLUMNS =
  "id, slug, artist_id, category_id, title, medium, year, dimensions, description, price_minor, currency, availability, featured, image_path, image_alt, secondary_image_path, publish_state, published_at, published_by, updated_at, artists(id, slug, name), categories(id, slug, name)";

const ARTIST_COLUMNS =
  "id, slug, name, mediums, city, bio, portrait_path, featured, accepts_commissions, publish_state, published_at, published_by, updated_at";

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("catalogue");
  const supabase = createPublicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("categories")
    .select("id, slug, name, sort_order, image_path")
    .order("sort_order");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getPublishedWorks(): Promise<Work[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("catalogue");
  const supabase = createPublicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("works")
    .select(WORK_COLUMNS)
    .eq("publish_state", "published")
    .order("published_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as unknown as Work[];
}

export async function getWorkBySlug(slug: string): Promise<Work | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("catalogue");
  const supabase = createPublicClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("works")
    .select(WORK_COLUMNS)
    .eq("slug", slug)
    .eq("publish_state", "published")
    .maybeSingle();
  if (error) throw new Error(error.message);
  return (data as unknown as Work | null) ?? null;
}

export async function getPublishedArtists(): Promise<Artist[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("catalogue");
  const supabase = createPublicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("artists")
    .select(ARTIST_COLUMNS)
    .eq("publish_state", "published")
    .order("name");
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function getArtistBySlug(slug: string): Promise<Artist | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("catalogue");
  const supabase = createPublicClient();
  if (!supabase) return null;
  const { data, error } = await supabase
    .from("artists")
    .select(ARTIST_COLUMNS)
    .eq("slug", slug)
    .eq("publish_state", "published")
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data;
}
