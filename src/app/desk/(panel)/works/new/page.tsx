import { WorkForm } from "@/components/catalogue-forms";
import { requireStaff } from "@/server/auth";
import type { Artist, Category } from "@/lib/types";

export default async function NewWorkPage() {
  const { supabase, profile } = await requireStaff();
  const [{ data: artists }, { data: categories }] = await Promise.all([
    supabase.from("artists").select("id, name").order("name"),
    supabase.from("categories").select("id, slug, name, sort_order").order("sort_order"),
  ]);
  return (
    <div>
      <h1 className="mb-8 text-3xl font-light">New work</h1>
      <WorkForm
        role={profile.role}
        artists={(artists ?? []) as Pick<Artist, "id" | "name">[]}
        categories={(categories ?? []) as Category[]}
      />
    </div>
  );
}
