import { WorkForm } from "@/components/catalogue-forms";
import { requireStaff } from "@/server/auth";
import type { Artist, Category, Work } from "@/lib/types";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ id: string }> };

export default function EditWorkPage({ params }: Props) {
  return (
    <Suspense fallback={<p className="text-sm">Loading the work…</p>}>
      <Editor params={params} />
    </Suspense>
  );
}

async function Editor({ params }: Props) {
  const { id } = await params;
  const { supabase, profile } = await requireStaff();
  const [{ data: work }, { data: artists }, { data: categories }] = await Promise.all([
    supabase
      .from("works")
      .select(
        "id, slug, artist_id, category_id, title, medium, year, dimensions, description, price_minor, currency, availability, featured, image_path, image_alt, secondary_image_path, publish_state, published_at, published_by, updated_at, artists(id, slug, name), categories(id, slug, name)",
      )
      .eq("id", id)
      .maybeSingle(),
    supabase.from("artists").select("id, name").order("name"),
    supabase.from("categories").select("id, slug, name, sort_order").order("sort_order"),
  ]);
  if (!work) notFound();
  return (
    <div>
      <h1 className="mb-8 text-3xl font-light">Edit work</h1>
      <WorkForm
        work={work as unknown as Work}
        role={profile.role}
        artists={(artists ?? []) as Pick<Artist, "id" | "name">[]}
        categories={(categories ?? []) as Category[]}
      />
    </div>
  );
}
