import { BootstrapForm, SignInForm } from "@/components/login-form";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Desk" };

export default function LoginPage() {
  const ready = isSupabaseConfigured();
  const canBootstrap = Boolean(process.env.AHATI_BOOTSTRAP_TOKEN);
  return (
    <main className="mx-auto flex min-h-full w-full max-w-md flex-col justify-center px-6 py-16">
      <p className="wordmark">AHATI</p>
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
