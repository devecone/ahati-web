import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = { title: "About" };

function Page({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl">{title}</h1>
      <div className="prose-ahati mt-8">{children}</div>
    </article>
  );
}

export default function AboutPage() {
  return (
    <Page title="About">
      <p>
        Ahati is a gallery for original work. You can look through the catalogue without an account.
        Prices are in Ethiopian birr.
      </p>
      <p>
        Interest in a work is a message to the gallery. Staff publish artists and works from the desk,
        and they record who published each one.
      </p>
    </Page>
  );
}
