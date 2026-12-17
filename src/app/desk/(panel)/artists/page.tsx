import { publicImage } from "@/lib/media";
import { requireStaff } from "@/server/auth";
import Link from "next/link";

export default async function ArtistsDeskPage() {
  const { supabase } = await requireStaff();
  const { data } = await supabase
    .from("artists")
    .select("id, name, publish_state, city, portrait_path")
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
          <li key={artist.id} className="flex items-center justify-between gap-4 py-3 text-sm">
            <Link href={`/desk/artists/${artist.id}`} className="desk-name flex items-center gap-3">
              {publicImage(artist.portrait_path) ? (
                <img src={publicImage(artist.portrait_path)!} alt="" className="h-14 w-11 bg-cream object-cover" />
              ) : (
                <span className="h-14 w-11 bg-cream" />
              )}
              {artist.name}
            </Link>
            <span className="text-muted">
              {artist.city ? `${artist.city} · ` : ""}
              {artist.publish_state}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
