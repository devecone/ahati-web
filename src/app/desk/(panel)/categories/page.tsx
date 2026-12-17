import { CategoryForm } from "@/components/staff-forms";
import { publicImage } from "@/lib/media";
import { requireStaff } from "@/server/auth";

export default async function CategoriesPage() {
  const { supabase } = await requireStaff("admin");
  const { data } = await supabase.from("categories").select("id, name, image_path").order("sort_order");
  return (
    <div>
      <h1 className="text-3xl font-light">Categories</h1>
      <ul className="mt-6 text-sm">
        {(data ?? []).map((category) => (
          <li key={category.id} className="flex items-center gap-3 border-b border-line py-3">
            {publicImage(category.image_path) ? (
              <img src={publicImage(category.image_path)!} alt="" className="h-14 w-20 bg-cream object-cover" />
            ) : (
              <span className="h-14 w-20 bg-cream" />
            )}
            {category.name}
          </li>
        ))}
      </ul>
      <CategoryForm />
    </div>
  );
}
