import { availabilityLabel } from "@/lib/availability";
import { publicImage } from "@/lib/media";
import { formatEtb } from "@/lib/money";
import { requireStaff } from "@/server/auth";
import type { Work } from "@/lib/types";
import Link from "next/link";

export default async function WorksPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase
    .from("works")
    .select(
      "id, title, slug, price_minor, availability, publish_state, image_path, artists(name)",
    )
    .order("updated_at", { ascending: false });
  const works = (data ?? []) as unknown as Array<
    Pick<Work, "id" | "title" | "slug" | "price_minor" | "availability" | "publish_state" | "image_path"> & {
      artists: { name: string } | null;
    }
  >;

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-light">Works</h1>
        <Link href="/desk/works/new" className="btn">
          Add a work
        </Link>
      </div>
      <table className="mt-8 w-full text-left text-sm">
        <thead className="kicker border-b border-line">
          <tr>
            <th className="py-3 font-medium">Image</th>
            <th className="py-3 font-medium">Title</th>
            <th className="py-3 font-medium">Artist</th>
            <th className="py-3 font-medium">Price</th>
            <th className="py-3 font-medium">State</th>
            <th className="py-3 font-medium">Visibility</th>
          </tr>
        </thead>
        <tbody>
          {works.map((work) => (
            <tr key={work.id} className="border-b border-line">
              <td className="py-3">
                {publicImage(work.image_path) ? (
                  <img src={publicImage(work.image_path)!} alt="" className="h-14 w-11 bg-cream object-cover" />
                ) : (
                  <span className="block h-14 w-11 bg-cream" />
                )}
              </td>
              <td className="py-3">
                <Link href={`/desk/works/${work.id}`} className="desk-name">
                  {work.title}
                </Link>
              </td>
              <td className="py-3 text-muted">{work.artists?.name ?? "Unknown"}</td>
              <td className="py-3 text-muted">{formatEtb(work.price_minor)}</td>
              <td className="py-3 text-muted">{availabilityLabel(work.availability) ?? "Available"}</td>
              <td className="py-3 text-muted">{work.publish_state}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
