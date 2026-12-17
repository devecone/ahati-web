import Link from "next/link";
import { Hero, type HeroSlide } from "@/components/hero";
import { WorkGrid } from "@/components/work-card";
import { publicImage } from "@/lib/media";
import { getCategories, getPublishedArtists, getPublishedWorks } from "@/server/catalogue";

export default async function HomePage() {
  const [works, artists, categories] = await Promise.all([
    getPublishedWorks(),
    getPublishedArtists(),
    getCategories(),
  ]);
  const featuredWorks = works.filter((work) => work.featured).slice(0, 4);
  const slides: HeroSlide[] =
    featuredWorks.length > 0
      ? featuredWorks.map((work) => ({
          href: `/works/${work.slug}`,
          title: work.title,
          kicker: work.artists?.name ?? "Ahati",
          image: publicImage(work.image_path),
          alt: work.image_alt || work.title,
        }))
      : [{ href: "/artists", title: "Ahati", kicker: "The gallery", image: null, alt: "" }];
  const featuredArtists = artists.filter((artist) => artist.featured).slice(0, 4);
  const arrivals = works.slice(0, 8);

  return (
    <>
      <Hero slides={slides} />
      <section className="px-[var(--gutter)] py-14 md:py-20">
        <h2 className="section-title">New arrivals</h2>
        <div className="mt-10">
          <WorkGrid works={arrivals} />
        </div>
      </section>
      <section className="grid md:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => {
          const sample = works.find((work) => work.categories?.slug === category.slug);
          const image = publicImage(sample?.image_path ?? null);
          return (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="relative flex min-h-64 items-center justify-center bg-[#1c1c1c] text-white"
            >
              {image ? (
                <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : null}
              <span className="absolute inset-0 bg-black/10" />
              <span className="display relative px-6 text-center text-3xl">{category.name}</span>
            </Link>
          );
        })}
      </section>
      <section className="px-[var(--gutter)] py-14 md:py-20">
        <h2 className="section-title">Artists</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {(featuredArtists.length > 0 ? featuredArtists : artists.slice(0, 4)).map((artist) => (
            <Link key={artist.id} href={`/artists/${artist.slug}`}>
              <div className="flex aspect-[4/5] items-end bg-[#e7e1d8] p-4">
                <span className="display text-2xl text-[#1c1c1c]">{artist.name}</span>
              </div>
              <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-muted">
                {[artist.mediums, artist.city].filter(Boolean).join(" · ")}
              </p>
            </Link>
          ))}
        </div>
      </section>
      <section className="px-[var(--gutter)] pb-16">
        <h2 className="section-title">Custom art</h2>
        <p className="mt-4 max-w-xl text-sm leading-7">
          Choose an artist and send a request. The gallery keeps the message. A commission is not an order.
        </p>
        <Link href="/custom" className="btn mt-8">
          Request a piece
        </Link>
      </section>
    </>
  );
}
