import type { Metadata } from "next";

export const metadata: Metadata = { title: "FAQ" };

export default function FaqPage() {
  return (
    <article className="prose-ahati mx-auto w-full max-w-3xl px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl">FAQ</h1>
      <h2>How do I buy a work?</h2>
      <p>Open the work and send a message. The gallery reads it from the desk and replies to you.</p>
      <h2>Why do some works say Sold?</h2>
      <p>Sold is the label for a work that is not available. An available work has no label.</p>
      <h2>What currency are the prices?</h2>
      <p>Ethiopian birr.</p>
      <h2>Can I commission a piece?</h2>
      <p>Yes. Custom Art is a request. It is not an order and it does not take payment.</p>
    </article>
  );
}
