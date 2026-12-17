import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shipping" };

export default function ShippingPage() {
  return (
    <article className="prose-ahati mx-auto w-full max-w-3xl px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl">Shipping</h1>
      <p className="mt-8">
        Delivery is arranged with the gallery after you enquire. The catalogue does not collect a shipping
        payment. Tell us where the work would go, and the gallery will reply with the practical details.
      </p>
    </article>
  );
}
