import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { StaffProfile, StaffRole } from "@/lib/types";

export async function getSessionStaff(): Promise<{
  supabase: NonNullable<Awaited<ReturnType<typeof createClient>>>;
  profile: StaffProfile;
} | null> {
  const supabase = await createClient();
  if (!supabase) return null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;
  const { data } = await supabase
    .from("staff_profiles")
    .select("id, role, display_name, created_at")
    .eq("id", user.id)
    .maybeSingle();
  if (!data) return null;
  return { supabase, profile: data as StaffProfile };
}

export async function requireStaff(role?: StaffRole) {
  const session = await getSessionStaff();
  if (!session) redirect("/desk/login");
  if (role === "admin" && session.profile.role !== "admin") {
    redirect("/desk");
  }
  return session;
}
