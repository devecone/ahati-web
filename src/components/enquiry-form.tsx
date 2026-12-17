"use client";

import { useActionState } from "react";
import { sendEnquiry, type ActionState } from "@/server/mutations";
import type { Artist } from "@/lib/types";

export function EnquiryForm({
  kind,
  workId,
  artists = [],
}: {
  kind: "work" | "contact" | "commission";
  workId?: string;
  artists?: Pick<Artist, "id" | "name">[];
}) {
  const [state, action, pending] = useActionState<ActionState, FormData>(sendEnquiry, null);

  if (state?.ok) {
    return <p className="text-sm">{state.ok}</p>;
  }

  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="kind" value={kind} />
      {workId ? <input type="hidden" name="work_id" value={workId} /> : null}
      <input className="hidden" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="grid gap-1 text-sm">
        Name
        <input className="field" name="name" required autoComplete="name" />
      </label>
      <label className="grid gap-1 text-sm">
        Email
        <input className="field" name="email" type="email" required autoComplete="email" />
      </label>
      <label className="grid gap-1 text-sm">
        Phone
        <input className="field" name="phone" autoComplete="tel" />
      </label>
      {kind === "commission" && artists.length > 0 ? (
        <label className="grid gap-1 text-sm">
          Artist
          <select className="field" name="artist_id" defaultValue="">
            <option value="">No particular artist</option>
            {artists.map((artist) => (
              <option key={artist.id} value={artist.id}>
                {artist.name}
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label className="grid gap-1 text-sm">
        Message
        <textarea className="field min-h-32" name="message" required />
      </label>
      <label className="flex items-start gap-3 text-sm">
        <input className="mt-1" type="checkbox" name="marketing_opt_in" />
        Send occasional news. Leave this off if you only want a reply about this message.
      </label>
      {state?.error ? <p className="text-sm text-sold">{state.error}</p> : null}
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Sending" : "Send"}
      </button>
    </form>
  );
}
