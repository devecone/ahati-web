import { StaffManager } from "@/components/staff-forms";
import { requireStaff } from "@/server/auth";
import type { StaffProfile } from "@/lib/types";

export default async function StaffPage() {
  const { supabase } = await requireStaff("admin");
  const { data: staff } = await supabase
    .from("staff_profiles")
    .select("id, role, display_name, created_at")
    .order("display_name");

  return (
    <div>
      <h1 className="mb-8 text-3xl font-light">Staff</h1>
      <StaffManager staff={(staff ?? []) as StaffProfile[]} />
    </div>
  );
}
