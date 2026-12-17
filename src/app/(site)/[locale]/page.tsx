import { Hero, type HeroSlide } from "@/components/hero";
import { WorkGrid } from "@/components/work-card";
import { categoryLabel, getDictionary, isLocale, localePath } from "@/i18n";
import { publicImage } from "@/lib/media";
import { getCategories, getPublishedArtists, getPublishedWorks } from "@/server/catalogue";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const [works, artists, categories] = await Promise.all([
    getPublishedWorks(),
    getPublishedArtists(),
    getCategories(),
  ]);
  const featuredWorks = works.filter((work) => work.featured).slice(0, 4);
  const slides: HeroSlide[] =
    featuredWorks.length > 0
      ? featuredWorks.map((work) => ({
          href: localePath(locale, `/works/${work.slug}`),
          title: work.title,
          kicker: work.artists?.name ?? "Ahati",
          image: publicImage(work.image_path),
          alt: work.image_alt || work.title,
        }))
      : [{ href: localePath(locale, "/artists"), title: "Ahati", kicker: dict.home.heroKicker, image: null, alt: "" }];
  const featuredArtists = artists.filter((artist) => artist.featured).slice(0, 4);
  const arrivals = works.slice(0, 8);

  return (
    <>
      <Hero slides={slides} slideLabel={dict.slide} />
      <section className="px-[var(--gutter)] py-14 md:py-20">
        <h2 className="section-title">{dict.home.arrivals}</h2>
        <div className="mt-10">
          <WorkGrid works={arrivals} locale={locale} />
        </div>
      </section>
      <section className="grid sm:grid-cols-2 xl:grid-cols-5">
        {categories.map((category, index) => {
          const image = publicImage(category.image_path);
          const lastOfOdd = categories.length % 2 === 1 && index === categories.length - 1;
          return (
            <Link
              key={category.id}
              href={localePath(locale, `/categories/${category.slug}`)}
              className={`relative flex min-h-72 items-center justify-center bg-[#1c1c1c] text-white ${lastOfOdd ? "sm:max-xl:col-span-2" : ""}`}
            >
              {image ? <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" /> : null}
              {image ? <span className="absolute inset-0 bg-black/35" /> : null}
              <span className="display relative z-10 px-6 text-center text-3xl text-white">
                {categoryLabel(dict, category.slug, category.name)}
              </span>
            </Link>
          );
        })}
      </section>
      {artists.length > 0 ? (
        <section className="px-[var(--gutter)] py-14 md:py-20">
          <h2 className="section-title">{dict.home.artists}</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {(featuredArtists.length > 0 ? featuredArtists : artists.slice(0, 4)).map((artist) => {
              const portrait = publicImage(artist.portrait_path);
              return (
                <Link key={artist.id} href={localePath(locale, `/artists/${artist.slug}`)}>
                  <div className="relative aspect-[4/5] bg-[#e7e1d8]">
                    {portrait ? <img src={portrait} alt="" className="absolute inset-0 h-full w-full object-cover" /> : null}
                    {portrait ? <span className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 to-transparent" /> : null}
                    <span className={`display absolute inset-x-0 bottom-0 z-10 p-4 text-2xl ${portrait ? "text-white" : "text-[#1c1c1c]"}`}>
                      {artist.name}
                    </span>
                  </div>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-muted">
                    {[artist.mediums, artist.city].filter(Boolean).join(" · ")}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}
      <section className="px-[var(--gutter)] py-14 md:py-20">
        <h2 className="section-title">{dict.home.custom}</h2>
        <p className="mt-4 max-w-xl text-sm leading-7">{dict.home.customBody}</p>
        <Link href={localePath(locale, "/custom")} className="btn mt-8">
          {dict.home.request}
        </Link>
      </section>
    </>
  );
}
