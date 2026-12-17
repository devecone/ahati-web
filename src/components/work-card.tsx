import { getDictionary, localePath, type Locale } from "@/i18n";
import { publicImage } from "@/lib/media";
import { formatEtb } from "@/lib/money";
import type { Work } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

export function WorkCard({ work, locale }: { work: Work; locale: Locale }) {
  const dict = getDictionary(locale);
  const label = work.availability === "available" ? null : dict.sold;
  const image = publicImage(work.image_path);
  const secondary = publicImage(work.secondary_image_path);
  const alt = work.image_alt || work.title;

  return (
    <article>
      <Link href={localePath(locale, `/works/${work.slug}`)} className="group block">
        <div className="relative aspect-[4/5] bg-[#f6f5f3]">
          {image ? (
            <Image
              src={image}
              alt={alt}
              fill
              sizes="(min-width: 1000px) 25vw, 50vw"
              className={`object-contain p-6${secondary ? " transition-opacity duration-100 group-hover:opacity-0" : ""}`}
            />
          ) : (
            <div className="absolute inset-6 bg-[#e7e1d8]" />
          )}
          {secondary ? (
            <Image
              src={secondary}
              alt=""
              fill
              sizes="(min-width: 1000px) 25vw, 50vw"
              className="object-contain p-6 opacity-0 transition-opacity duration-100 group-hover:opacity-100"
            />
          ) : null}
        </div>
        <div className="mt-3 flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em]">
              {work.artists?.name ?? dict.artistUnknown}
            </p>
            <p className="mt-1 text-[13px] italic tracking-normal">{work.title}</p>
            {work.medium ? (
              <p className="mt-1 text-[11px] uppercase tracking-[0.12em] text-muted">{work.medium}</p>
            ) : null}
          </div>
          <div className="text-right">
            {label ? <p className="sold-label">{label}</p> : null}
            <p className="text-[11px]">{formatEtb(work.price_minor)}</p>
          </div>
        </div>
      </Link>
    </article>
  );
}

export function WorkGrid({ works, locale }: { works: Work[]; locale: Locale }) {
  const dict = getDictionary(locale);
  if (works.length === 0) {
    return <p className="text-sm">{dict.empty}</p>;
  }
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 xl:grid-cols-4">
      {works.map((work) => (
        <WorkCard key={work.id} locale={locale} work={work} />
      ))}
    </div>
  );
}
