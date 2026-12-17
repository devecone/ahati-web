import Link from "next/link";
import { getPublishedArtists } from "@/server/catalogue";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Artists" };

export default async function ArtistsPage() {
  const artists = await getPublishedArtists();
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const grouped = letters
    .map((letter) => ({
      letter,
      artists: artists.filter((artist) => artist.name.toUpperCase().startsWith(letter)),
    }))
    .filter((group) => group.artists.length > 0);

  return (
    <div className="px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl md:text-6xl">Artists</h1>
      <nav className="mt-8 flex flex-wrap gap-3 text-sm" aria-label="Alphabet">
        {grouped.map((group) => (
          <a key={group.letter} href={`#letter-${group.letter}`}>
            {group.letter}
          </a>
        ))}
      </nav>
      <div className="mt-12 grid gap-12 md:grid-cols-2 xl:grid-cols-3">
        {grouped.map((group) => (
          <section key={group.letter} id={`letter-${group.letter}`}>
            <h2 className="display border-b border-line pb-3 text-3xl">{group.letter}</h2>
            <ul className="mt-4 grid gap-2">
              {group.artists.map((artist) => (
                <li key={artist.id}>
                  <Link href={`/artists/${artist.slug}`} className="text-xl font-light hover:underline">
                    {artist.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
