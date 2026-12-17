import { requireStaff } from "@/server/auth";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Desk" };

export default async function DeskHome() {
  const { supabase, profile } = await requireStaff();
  const [{ count: works }, { count: drafts }, { count: enquiries }] = await Promise.all([
    supabase.from("works").select("id", { count: "exact", head: true }),
    supabase.from("works").select("id", { count: "exact", head: true }).eq("publish_state", "draft"),
    supabase.from("enquiries").select("id", { count: "exact", head: true }),
  ]);

  return (
    <div>
      <h1 className="text-3xl font-light">Desk</h1>
      <p className="mt-3 max-w-xl text-sm leading-7">
        {profile.role === "admin"
          ? "You can edit, publish, and invite other staff. Publishing is written to the audit log."
          : "You can edit artists and works, including whether a work is available. An admin publishes."}
      </p>
      <dl className="mt-10 grid gap-6 sm:grid-cols-3">
        <div>
          <dt className="kicker">Works</dt>
          <dd className="mt-2 text-3xl font-light">{works ?? 0}</dd>
        </div>
        <div>
          <dt className="kicker">Drafts</dt>
          <dd className="mt-2 text-3xl font-light">{drafts ?? 0}</dd>
        </div>
        <div>
          <dt className="kicker">Enquiries</dt>
          <dd className="mt-2 text-3xl font-light">{enquiries ?? 0}</dd>
        </div>
      </dl>
      <Link href="/desk/works/new" className="btn mt-10">
        Add a work
      </Link>
    </div>
  );
}
