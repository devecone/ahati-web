import { EnquiryForm } from "@/components/enquiry-form";
import { getPublishedArtists } from "@/server/catalogue";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Custom Art" };

export default async function CustomPage() {
  const artists = (await getPublishedArtists())
    .filter((artist) => artist.accepts_commissions)
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="mx-auto w-full max-w-3xl px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl">Custom Art</h1>
      <p className="mt-6 text-sm leading-7">
        A request names the artist and the piece you have in mind. It confirms nothing and takes no payment.
        The gallery reads it from the desk.
      </p>
      {artists.length > 0 ? (
        <ul className="mt-8 grid gap-2">
          {artists.map((artist) => (
            <li key={artist.id}>
              <Link href={`/artists/${artist.slug}`} className="hover:underline">
                {artist.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="mt-12">
        <EnquiryForm kind="commission" artists={artists} />
      </div>
    </div>
  );
}
