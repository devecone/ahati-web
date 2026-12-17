import { BootstrapForm, SignInForm } from "@/components/login-form";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Desk" };
export const instant = false;

async function needsFirstAdmin(): Promise<boolean> {
  if (!process.env.AHATI_BOOTSTRAP_TOKEN) return false;
  const admin = createAdminClient();
  if (!admin) return false;
  const { count, error } = await admin
    .from("staff_profiles")
    .select("id", { count: "exact", head: true });
  if (error) return false;
  return (count ?? 0) === 0;
}

export default async function LoginPage() {
  const ready = isSupabaseConfigured();
  const canBootstrap = ready ? await needsFirstAdmin() : false;
  return (
    <main className="mx-auto flex min-h-full w-full max-w-md flex-col justify-center px-6 py-16">
      <p className="brand">
        <span className="brand-mark">
          <img src="/mark.jpg" alt="" />
        </span>
        <span className="wordmark">AHATI</span>
      </p>
      <h1 className="mt-6 text-3xl font-light">Gallery desk</h1>
      {ready ? (
        <div className="mt-10">
          <SignInForm />
          {canBootstrap ? <BootstrapForm /> : null}
        </div>
      ) : (
        <p className="mt-6 text-sm leading-7">
          Add the Supabase URL and anon key to the environment before anyone can sign in.
        </p>
      )}
    </main>
  );
}
