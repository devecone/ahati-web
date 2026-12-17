import { CONTACT } from "@/lib/contact";

export function ContactDetails() {
  return (
    <p className="text-sm">
      <a className="underline underline-offset-4" href={`tel:${CONTACT.phone}`}>
        {CONTACT.phoneLabel}
      </a>
    </p>
  );
}
