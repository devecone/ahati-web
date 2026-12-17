import { ContactDetails } from "@/components/contact-details";
import { EnquiryForm } from "@/components/enquiry-form";
import { getDictionary, isLocale, localePath } from "@/i18n";
import { publicImage } from "@/lib/media";
import { formatEtb } from "@/lib/money";
import { getWorkBySlug } from "@/server/catalogue";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  return { title: work?.title ?? "Work" };
}

export default function WorkPage({ params }: Props) {
  return (
    <Suspense fallback={<WorkFallback params={params} />}>
      <WorkProfile params={params} />
    </Suspense>
  );
}

async function WorkFallback({ params }: Props) {
  const { locale } = await params;
  const label = isLocale(locale) ? getDictionary(locale).loadingWork : "Loading the work…";
  return <p className="px-[var(--gutter)] py-16 text-sm">{label}</p>;
}

async function WorkProfile({ params }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const work = await getWorkBySlug(slug);
  if (!work) notFound();
  const image = publicImage(work.image_path);
  const label = work.availability === "available" ? null : dict.sold;

  return (
    <div className="grid items-start gap-10 px-[var(--gutter)] py-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.7fr)] lg:py-16">
      <div className="relative min-h-[60vh] bg-[#f6f5f3]">
        {image ? (
          <img src={image} alt={work.image_alt || work.title} className="h-full max-h-[80vh] w-full object-contain p-6" />
        ) : null}
      </div>
      <div className="lg:sticky lg:top-24">
        {work.artists ? (
          <Link href={localePath(locale, `/artists/${work.artists.slug}`)} className="kicker">
            {work.artists.name}
          </Link>
        ) : (
          <p className="kicker">{dict.artistUnknown}</p>
        )}
        <h1 className="mt-3 text-3xl italic tracking-normal">{work.title}</h1>
        <p className="mt-3 text-sm uppercase tracking-[0.12em] text-muted">
          {[work.medium, work.year, work.dimensions].filter(Boolean).join(" · ")}
        </p>
        <div className="mt-6 flex items-baseline justify-between">
          <p>{formatEtb(work.price_minor)}</p>
          {label ? <p className="sold-label">{label}</p> : null}
        </div>
        {work.description ? <p className="mt-6 text-sm leading-7">{work.description}</p> : null}
        <div className="mt-10 border-t border-line pt-8">
          <h2 className="kicker">{dict.work.enquire}</h2>
          <p className="mt-3 text-sm leading-7">{dict.work.note}</p>
          <div className="mt-3">
            <ContactDetails />
          </div>
          <div className="mt-6">
            <EnquiryForm locale={locale} kind="work" workId={work.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
