import { WorkGrid } from "@/components/work-card";
import { getCategories, getPublishedWorks } from "@/server/catalogue";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ q?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const category = categories.find((item) => item.slug === slug);
  return { title: category?.name ?? "Catalogue" };
}

export default function CategoryPage({ params, searchParams }: Props) {
  return (
    <Suspense fallback={<p className="px-[var(--gutter)] py-16 text-sm">Loading the catalogue…</p>}>
      <CategoryListing params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function CategoryListing({ params, searchParams }: Props) {
  const { slug } = await params;
  const { q = "" } = await searchParams;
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
      <p className="kicker">Explore</p>
      <h1 className="display mt-4 text-5xl md:text-6xl">{category.name}</h1>
      <form className="mt-8 max-w-md" action={`/categories/${category.slug}`}>
        <input
          className="w-full rounded-full border border-ink px-5 py-3 text-sm"
          name="q"
          defaultValue={q}
          placeholder="Search artwork"
          aria-label="Search artwork"
        />
      </form>
      <p className="mt-6 text-sm">{listed.length} works</p>
      <div className="mt-8">
        <WorkGrid works={listed} />
      </div>
    </div>
  );
}
