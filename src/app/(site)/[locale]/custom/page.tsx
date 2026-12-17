import { EnquiryForm } from "@/components/enquiry-form";
import { getDictionary, isLocale, localePath } from "@/i18n";
import { getPublishedArtists } from "@/server/catalogue";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).custom.title };
}

export default async function CustomPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getDictionary(locale).custom;
  const artists = (await getPublishedArtists())
    .filter((artist) => artist.accepts_commissions)
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="mx-auto w-full max-w-3xl px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl">{copy.title}</h1>
      <p className="mt-6 text-sm leading-7">{copy.lead}</p>
      {artists.length > 0 ? (
        <ul className="mt-8 grid gap-2">
          {artists.map((artist) => (
            <li key={artist.id}>
              <Link href={localePath(locale, `/artists/${artist.slug}`)} className="hover:underline">
                {artist.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-12">
        <EnquiryForm locale={locale} kind="commission" artists={artists} />
      </div>
    </div>
  );
}
