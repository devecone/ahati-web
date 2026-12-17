import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <article className="prose-ahati mx-auto w-full max-w-3xl px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl">Terms</h1>
      <p className="mt-8">
        A price on a work is the gallery’s figure in Ethiopian birr. Sending an enquiry does not reserve the
        work and does not complete a purchase. A work marked Sold is not available.
      </p>
      <p>A custom-art request is a message to the gallery. It does not start an order.</p>
    </article>
  );
}
