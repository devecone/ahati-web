import { getDictionary, isLocale } from "@/i18n";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).faq.title };
}

export default async function FaqPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const copy = getDictionary(locale).faq;
  return (
    <article className="prose-ahati mx-auto w-full max-w-3xl px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl">{copy.title}</h1>
      <h2>{copy.buyQ}</h2>
      <p>{copy.buyA}</p>
      <h2>{copy.soldQ}</h2>
      <p>{copy.soldA}</p>
      <h2>{copy.currencyQ}</h2>
      <p>{copy.currencyA}</p>
      <h2>{copy.commissionQ}</h2>
      <p>{copy.commissionA}</p>
    </article>
  );
}
