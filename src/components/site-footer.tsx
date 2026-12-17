import Image from "next/image";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      <div className="bg-cream px-[var(--gutter)] py-16 text-center">
        <p className="section-title">Write to the gallery</p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7">
          A work is purchased by writing to Ahati. The message is kept for the gallery to read.
        </p>
        <Link href="/contact" className="btn mt-8">
          Enquire
        </Link>
      </div>
      <div className="grid gap-10 px-[var(--gutter)] py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image src="/mark.jpg" alt="" width={64} height={64} className="h-16 w-16" />
          <p className="wordmark mt-4" style={{ justifySelf: "start", textAlign: "left" }}>
            AHATI
          </p>
          <p className="mt-4 max-w-sm text-sm leading-7">
            A gallery for original work. Prices are shown in Ethiopian birr.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <p className="kicker">Catalogue</p>
          <Link href="/artists">Artists</Link>
          <Link href="/custom">Custom Art</Link>
          <Link href="/contact">Enquire</Link>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <p className="kicker">Info</p>
          <Link href="/about">About</Link>
          <Link href="/shipping">Shipping</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
