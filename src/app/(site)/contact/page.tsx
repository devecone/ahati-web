import { EnquiryForm } from "@/components/enquiry-form";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-[var(--gutter)] py-12 md:py-16">
      <h1 className="display text-5xl">Contact</h1>
      <p className="mt-6 text-sm leading-7">
        Write about a work, a visit, or anything else. The message is stored for the gallery.
      </p>
      <div className="mt-10">
        <EnquiryForm kind="contact" />
      </div>
    </div>
  );
}
