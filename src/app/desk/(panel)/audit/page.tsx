import { requireStaff } from "@/server/auth";
import type { AuditEntry } from "@/lib/types";

export default async function AuditPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase
    .from("audit_log")
    .select("id, actor_id, action, entity, entity_id, created_at, staff_profiles(display_name)")
    .order("created_at", { ascending: false })
    .limit(100);
  const entries = (data ?? []) as unknown as AuditEntry[];

  return (
    <div>
      <h1 className="text-3xl font-light">Audit</h1>
      <p className="mt-3 max-w-xl text-sm leading-7">
        Every create, edit, publish, and availability change is stored with the staff member who made it.
      </p>
      <table className="mt-8 w-full text-left text-sm">
        <thead className="border-b border-line">
          <tr>
            <th className="py-3 font-medium">When</th>
            <th className="py-3 font-medium">Who</th>
            <th className="py-3 font-medium">Action</th>
            <th className="py-3 font-medium">Record</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.id} className="border-b border-line">
              <td className="py-3">{new Date(entry.created_at).toLocaleString()}</td>
              <td className="py-3">{entry.staff_profiles?.display_name ?? "Unknown"}</td>
              <td className="py-3">{entry.action}</td>
              <td className="py-3">
                {entry.entity}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
