import { requireStaff } from "@/server/auth";
import type { Enquiry } from "@/lib/types";

export default async function EnquiriesPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase
    .from("enquiries")
    .select("id, kind, name, email, phone, message, marketing_opt_in, created_at, work_id, artist_id, works(title, slug), artists(name, slug)")
    .order("created_at", { ascending: false });
  const enquiries = (data ?? []) as unknown as Enquiry[];

  return (
    <div>
      <h1 className="text-3xl font-light">Enquiries</h1>
      <div className="mt-8 grid gap-6">
        {enquiries.length === 0 ? <p className="text-sm">No messages yet.</p> : null}
        {enquiries.map((enquiry) => (
          <article key={enquiry.id} className="border border-line p-5">
            <p className="kicker">
              {enquiry.kind}
              {enquiry.works ? ` · ${enquiry.works.title}` : ""}
              {enquiry.artists ? ` · ${enquiry.artists.name}` : ""}
            </p>
            <h2 className="mt-3 text-xl font-light">{enquiry.name}</h2>
            <p className="mt-1 text-sm">
              {enquiry.email}
              {enquiry.phone ? ` · ${enquiry.phone}` : ""}
            </p>
            <p className="mt-4 text-sm leading-7 whitespace-pre-wrap">{enquiry.message}</p>
            <p className="mt-4 text-xs text-muted">
              {new Date(enquiry.created_at).toLocaleString()}
              {enquiry.marketing_opt_in ? " · News requested" : ""}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
