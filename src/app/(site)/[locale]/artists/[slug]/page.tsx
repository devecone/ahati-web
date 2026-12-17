import { WorkGrid } from "@/components/work-card";
import { getDictionary, isLocale } from "@/i18n";
import { publicImage } from "@/lib/media";
import { getArtistBySlug, getPublishedWorks } from "@/server/catalogue";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const artist = await getArtistBySlug(slug);
  return { title: artist?.name ?? "Artist" };
}

export default function ArtistPage({ params }: Props) {
  return (
    <Suspense fallback={<ArtistFallback params={params} />}>
      <ArtistProfile params={params} />
    </Suspense>
  );
}

async function ArtistFallback({ params }: Props) {
  const { locale } = await params;
  const label = isLocale(locale) ? getDictionary(locale).loadingArtist : "Loading the artist…";
  return <p className="px-[var(--gutter)] py-16 text-sm">{label}</p>;
}

async function ArtistProfile({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const artist = await getArtistBySlug(slug);
  if (!artist) notFound();
  const works = (await getPublishedWorks()).filter((work) => work.artist_id === artist.id);
  const portrait = publicImage(artist.portrait_path);

  return (
    <div className="px-[var(--gutter)] py-12 md:py-16">
      <div className="grid items-start gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="relative min-h-80 bg-[#e7e1d8]">
          {portrait ? (
            <img src={portrait} alt="" className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full min-h-80 items-end p-6">
              <span className="display text-4xl">{artist.name}</span>
            </div>
          )}
        </div>
        <div>
          <h1 className="display text-5xl md:text-6xl">{artist.name}</h1>
          <p className="mt-4 text-sm uppercase tracking-[0.14em]">
            {[artist.mediums, artist.city].filter(Boolean).join(" · ")}
          </p>
          {artist.bio ? <p className="mt-6 max-w-2xl text-justify text-sm leading-7">{artist.bio}</p> : null}
        </div>
      </div>
      <div className="mt-16">
        <WorkGrid works={works} locale={locale} />
      </div>
    </div>
  );
}
