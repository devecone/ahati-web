import { ContactDetails } from "@/components/contact-details";
import { EnquiryForm } from "@/components/enquiry-form";
import { getDictionary, isLocale } from "@/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).contact.title };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getDictionary(locale).contact;
  return (
    <div className="mx-auto w-full max-w-3xl px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl">{copy.title}</h1>
      <p className="mt-6 text-sm leading-7">{copy.lead}</p>
      <div className="mt-8">
        <ContactDetails />
      </div>
      <div className="mt-12">
        <EnquiryForm locale={locale} kind="contact" />
      </div>
    </div>
  );
}
