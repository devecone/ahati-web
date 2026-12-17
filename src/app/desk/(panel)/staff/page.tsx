import { StaffManager } from "@/components/staff-forms";
import { requireStaff } from "@/server/auth";
import type { StaffInvite, StaffProfile } from "@/lib/types";

export default async function StaffPage() {
  const { supabase } = await requireStaff("admin");
  const [{ data: staff }, { data: invites }] = await Promise.all([
    supabase.from("staff_profiles").select("id, role, display_name, created_at").order("display_name"),
    supabase.from("staff_invites").select("email, role, created_at").order("created_at", { ascending: false }),
  ]);

  return (
    <div>
      <h1 className="mb-8 text-3xl font-light">Staff</h1>
      <StaffManager
        staff={(staff ?? []) as StaffProfile[]}
        invites={(invites ?? []) as StaffInvite[]}
      />
    </div>
  );
}
