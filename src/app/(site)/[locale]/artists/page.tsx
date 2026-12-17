import { getDictionary, isLocale, localePath } from "@/i18n";
import { publicImage } from "@/lib/media";
import { getPublishedArtists } from "@/server/catalogue";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).nav.artists };
}

export default async function ArtistsPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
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
      <h1 className="display text-5xl md:text-6xl">{dict.nav.artists}</h1>
      <nav className="mt-8 flex flex-wrap gap-3 text-sm" aria-label={dict.catalogue.alphabet}>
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
            <ul className="mt-4 grid gap-8">
              {group.artists.map((artist) => {
                const portrait = publicImage(artist.portrait_path);
                return (
                  <li key={artist.id}>
                    <Link href={localePath(locale, `/artists/${artist.slug}`)} className="block">
                      <div className="relative aspect-[4/5] bg-[#e7e1d8]">
                        {portrait ? <img src={portrait} alt="" className="absolute inset-0 h-full w-full object-cover" /> : null}
                      </div>
                      <p className="mt-3 text-xl font-light">{artist.name}</p>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">
                        {[artist.mediums, artist.city].filter(Boolean).join(" · ")}
                      </p>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
