import { requireStaff } from "@/server/auth";
import Link from "next/link";

export default async function ArtistsDeskPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase
    .from("artists")
    .select("id, name, publish_state, city")
    .order("name");

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-light">Artists</h1>
        <Link href="/desk/artists/new" className="btn">
          Add an artist
        </Link>
      </div>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {(data ?? []).map((artist) => (
          <li key={artist.id} className="flex items-center justify-between py-3 text-sm">
            <Link href={`/desk/artists/${artist.id}`} className="underline">
              {artist.name}
            </Link>
            <span>
              {artist.city ? `${artist.city} · ` : ""}
              {artist.publish_state}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
