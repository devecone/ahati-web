"use client";

import { getDictionary, type Locale } from "@/i18n";
import type { Artist } from "@/lib/types";
import { sendEnquiry, type ActionState } from "@/server/mutations";
import { useActionState } from "react";

export function EnquiryForm({
  locale,
  kind,
  workId,
  artists = [],
}: {
  locale: Locale;
  kind: "work" | "contact" | "commission";
  workId?: string;
  artists?: Pick<Artist, "id" | "name">[];
}) {
  const copy = getDictionary(locale).form;
  const [state, action, pending] = useActionState<ActionState, FormData>(sendEnquiry, null);

  if (state?.ok) {
    return <p className="text-sm">{state.ok}</p>;
  }

  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="kind" value={kind} />
      {workId ? <input type="hidden" name="work_id" value={workId} /> : null}
      <input className="hidden" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="grid gap-1 text-sm">
        {copy.name}
        <input className="field" name="name" required autoComplete="name" />
      </label>
      <label className="grid gap-1 text-sm">
        {copy.email}
        <input className="field" name="email" type="email" required autoComplete="email" />
      </label>
      <label className="grid gap-1 text-sm">
        {copy.phone}
        <input className="field" name="phone" autoComplete="tel" />
      </label>
      {kind === "commission" && artists.length > 0 ? (
        <label className="grid gap-1 text-sm">
          {copy.artist}
          <select className="field" name="artist_id" defaultValue="">
            <option value="">{copy.noArtist}</option>
            {artists.map((artist) => (
              <option key={artist.id} value={artist.id}>
                {artist.name}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label className="grid gap-1 text-sm">
        {copy.message}
        <textarea className="field min-h-32" name="message" required />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input className="mt-1" type="checkbox" name="marketing_opt_in" />
        {copy.news}
      </label>
      {state?.error ? <p className="text-sm text-sold">{state.error}</p> : null}
      <button className="btn" type="submit" disabled={pending}>
        {pending ? copy.sending : copy.send}
      </button>
    </form>
  );
}
