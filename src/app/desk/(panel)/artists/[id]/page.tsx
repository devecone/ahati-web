import { ArtistForm } from "@/components/catalogue-forms";
import { requireStaff } from "@/server/auth";
import type { Artist } from "@/lib/types";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ id: string }> };

export default function EditArtistPage({ params }: Props) {
  return (
    <Suspense fallback={<p className="text-sm">Loading the artist…</p>}>
      <Editor params={params} />
    </Suspense>
  );
}

async function Editor({ params }: Props) {
  const { id } = await params;
  const { supabase, profile } = await requireStaff();
  const { data } = await supabase
    .from("artists")
    .select(
      "id, slug, name, mediums, city, bio, portrait_path, featured, accepts_commissions, publish_state, published_at, published_by, updated_at",
    )
    .eq("id", id)
    .maybeSingle();
  if (!data) notFound();
  return (
    <div>
      <h1 className="mb-8 text-3xl font-light">Edit artist</h1>
      <ArtistForm artist={data as Artist} role={profile.role} />
    </div>
  );
}
