import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next") ?? "/desk";

  if (code) {
    const supabase = await createClient();
    if (supabase) {
      await supabase.auth.exchangeCodeForSession(code);
      const {
        data: { user },
      } = await supabase.auth.getUser();
      const admin = createAdminClient();
      if (user?.email && admin) {
        const { data: existing } = await admin
          .from("staff_profiles")
          .select("id")
          .eq("id", user.id)
          .maybeSingle();
        if (!existing) {
          const { data: invite } = await admin
            .from("staff_invites")
            .select("role")
            .eq("email", user.email.toLowerCase())
            .maybeSingle();
          if (invite) {
            await admin.from("staff_profiles").insert({
              id: user.id,
              role: invite.role,
              display_name: user.email.split("@")[0] ?? "Staff",
            });
            await admin.from("staff_invites").delete().eq("email", user.email.toLowerCase());
          }
        }
      }
    }
  }

  return NextResponse.redirect(new URL(next, url.origin));
}
