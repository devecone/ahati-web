import { WorkGrid } from "@/components/work-card";
import { categoryLabel, formatWorksCount, getDictionary, isLocale, localePath } from "@/i18n";
import { getCategories, getPublishedWorks } from "@/server/catalogue";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ locale: string; slug: string }>; searchParams: Promise<{ q?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const categories = await getCategories();
  const category = categories.find((item) => item.slug === slug);
  const name = category && isLocale(locale) ? categoryLabel(getDictionary(locale), category.slug, category.name) : category?.name;
  return { title: name ?? "Catalogue" };
}

export default function CategoryPage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<CategoryFallback params={params} />}>
      <CategoryListing params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function CategoryFallback({ params }: Pick<Props, "params">) {
  const { locale } = await params;
  const label = isLocale(locale) ? getDictionary(locale).loadingCatalogue : "Loading the catalogue…";
  return <p className="px-[var(--gutter)] py-16 text-sm">{label}</p>;
}

async function CategoryListing({ params, searchParams }: Props) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const { q = "" } = await searchParams;
  const dict = getDictionary(locale);
  const [categories, works] = await Promise.all([getCategories(), getPublishedWorks()]);
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const query = q.trim().toLowerCase();
  const listed = works.filter((work) => {
    if (work.category_id !== category.id) return false;
    if (!query) return true;
    return (
      work.title.toLowerCase().includes(query) ||
      (work.artists?.name.toLowerCase().includes(query) ?? false) ||
      (work.medium?.toLowerCase().includes(query) ?? false)
    );
  });

  return (
    <div className="px-[var(--gutter)] py-12 md:py-16">
      <p className="kicker">{dict.catalogue.explore}</p>
      <h1 className="display mt-4 text-5xl md:text-6xl">{categoryLabel(dict, category.slug, category.name)}</h1>
      <form className="mt-8 max-w-md" action={localePath(locale, `/categories/${category.slug}`)}>
        <input
          className="w-full rounded-full border border-ink px-5 py-3 text-sm"
          name="q"
          defaultValue={q}
          placeholder={dict.catalogue.search}
          aria-label={dict.catalogue.search}
        />
      </form>
      <p className="mt-6 text-sm">{formatWorksCount(locale, listed.length)}</p>
      <div className="mt-8">
        <WorkGrid works={listed} locale={locale} />
      </div>
    </div>
  );
}
