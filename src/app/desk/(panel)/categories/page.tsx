import { CategoryForm } from "@/components/staff-forms";
import { requireStaff } from "@/server/auth";

export default async function CategoriesPage() {
  const { supabase } = await requireStaff("admin");
  const { data } = await supabase.from("categories").select("id, name").order("sort_order");
  return (
    <div>
      <h1 className="text-3xl font-light">Categories</h1>
      <ul className="mt-6 text-sm">
        {(data ?? []).map((category) => (
          <li key={category.id} className="border-b border-line py-3">
            {category.name}
          </li>
        ))}
      </ul>
      <CategoryForm />
    </div>
  );
}
