import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <article className="prose-ahati mx-auto w-full max-w-3xl px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl">Privacy</h1>
      <p className="mt-8">
        An enquiry stores your name, email, phone if you give one, and the message. If the message is about
        a work, the work is stored with it. News is sent only when you tick the box.
      </p>
      <p>Ahati does not take card numbers. Staff sign-in is separate from the public catalogue.</p>
    </article>
  );
}
