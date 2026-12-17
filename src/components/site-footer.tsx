import { localePath, type Dictionary, type Locale } from "@/i18n";
import { ContactDetails } from "@/components/contact-details";
import Link from "next/link";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="mt-auto">
      <div className="bg-cream px-[var(--gutter)] py-16 text-center">
        <p className="section-title">{dict.footer.writeTitle}</p>
        <p className="mx-auto mt-4 max-w-md text-sm leading-7">{dict.footer.writeBody}</p>
        <Link href={localePath(locale, "/contact")} className="btn mt-8">
          {dict.nav.enquire}
        </Link>
      </div>
      <div className="grid gap-10 px-[var(--gutter)] py-14 md:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr_1.1fr_0.8fr]">
        <div>
          <Link href={localePath(locale, "/")} className="brand">
            <span className="brand-mark brand-mark-lg">
              <img src="/mark.jpg" alt="" />
            </span>
            <span className="wordmark">AHATI</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7">{dict.footer.blurb}</p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <p className="kicker">{dict.footer.catalogue}</p>
          <Link href={localePath(locale, "/artists")}>{dict.nav.artists}</Link>
          <Link href={localePath(locale, "/custom")}>{dict.nav.custom}</Link>
          <Link href={localePath(locale, "/contact")}>{dict.nav.enquire}</Link>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <p className="kicker">{dict.footer.contact}</p>
          <ContactDetails />
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <p className="kicker">{dict.footer.info}</p>
          <Link href={localePath(locale, "/about")}>{dict.nav.about}</Link>
          <Link href={localePath(locale, "/shipping")}>{dict.nav.shipping}</Link>
          <Link href={localePath(locale, "/faq")}>{dict.nav.faq}</Link>
          <Link href={localePath(locale, "/privacy")}>{dict.nav.privacy}</Link>
          <Link href={localePath(locale, "/terms")}>{dict.nav.terms}</Link>
        </div>
      </div>
    </footer>
  );
}
