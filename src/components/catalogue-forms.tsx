"use client";

import { useActionState } from "react";
import { saveArtist, saveWork, type ActionState } from "@/server/mutations";
import type { Artist, Category, StaffRole, Work } from "@/lib/types";

function ErrorLine({ state }: { state: ActionState }) {
  return state?.error ? <p className="text-sm text-sold">{state.error}</p> : null;
}

export function ArtistForm({
  artist,
  role,
}: {
  artist?: Artist;
  role: StaffRole;
}) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveArtist, null);
  return (
    <form action={action} className="grid max-w-xl gap-4">
      {artist ? <input type="hidden" name="id" value={artist.id} /> : null}
      <label className="grid gap-1 text-sm">
        Name
        <input className="field" name="name" required defaultValue={artist?.name ?? ""} />
      </label>
      <label className="grid gap-1 text-sm">
        Mediums
        <input className="field" name="mediums" defaultValue={artist?.mediums ?? ""} />
      </label>
      <label className="grid gap-1 text-sm">
        City
        <input className="field" name="city" defaultValue={artist?.city ?? ""} />
      </label>
      <label className="grid gap-1 text-sm">
        Biography
        <textarea className="field min-h-32" name="bio" defaultValue={artist?.bio ?? ""} />
      </label>
      <label className="grid gap-1 text-sm">
        Portrait
        <input name="portrait" type="file" accept="image/jpeg,image/png,image/webp" />
      </label>
      <label className="flex gap-3 text-sm">
        <input type="checkbox" name="featured" defaultChecked={artist?.featured ?? false} />
        Feature on the homepage
      </label>
      <label className="flex gap-3 text-sm">
        <input
          type="checkbox"
          name="accepts_commissions"
          defaultChecked={artist?.accepts_commissions ?? false}
        />
        Accepts custom art requests
      </label>
      {role === "admin" ? (
        <label className="flex gap-3 text-sm">
          <input type="checkbox" name="publish" defaultChecked={artist?.publish_state === "published"} />
          Published
        </label>
      ) : (
        <p className="text-sm">An admin publishes this profile. You can still edit it.</p>
      )}
      <ErrorLine state={state} />
      <button className="btn" disabled={pending} type="submit">
        {pending ? "Saving" : "Save artist"}
      </button>
    </form>
  );
}

export function WorkForm({
  work,
  artists,
  categories,
  role,
}: {
  work?: Work;
  artists: Pick<Artist, "id" | "name">[];
  categories: Category[];
  role: StaffRole;
}) {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveWork, null);
  const price = work ? (work.price_minor / 100).toString() : "";
  return (
    <form action={action} className="grid max-w-xl gap-4">
      {work ? <input type="hidden" name="id" value={work.id} /> : null}
      <label className="grid gap-1 text-sm">
        Title
        <input className="field" name="title" required defaultValue={work?.title ?? ""} />
      </label>
      <label className="grid gap-1 text-sm">
        Artist
        <select className="field" name="artist_id" defaultValue={work?.artist_id ?? ""}>
          <option value="">Artist unknown</option>
          {artists.map((artist) => (
            <option key={artist.id} value={artist.id}>
              {artist.name}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Category
        <select className="field" name="category_id" required defaultValue={work?.category_id ?? ""}>
          <option value="">Choose</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Medium
        <input className="field" name="medium" defaultValue={work?.medium ?? ""} />
      </label>
      <label className="grid gap-1 text-sm">
        Year
        <input className="field" name="year" defaultValue={work?.year ?? ""} inputMode="numeric" />
      </label>
      <label className="grid gap-1 text-sm">
        Dimensions
        <input className="field" name="dimensions" defaultValue={work?.dimensions ?? ""} />
      </label>
      <label className="grid gap-1 text-sm">
        Price in ETB
        <input className="field" name="price" required defaultValue={price} inputMode="decimal" />
      </label>
      <label className="grid gap-1 text-sm">
        Availability
        <select className="field" name="availability" defaultValue={work?.availability ?? "available"}>
          <option value="available">Available</option>
          <option value="sold">Sold</option>
        </select>
      </label>
      <label className="grid gap-1 text-sm">
        Description
        <textarea className="field min-h-32" name="description" defaultValue={work?.description ?? ""} />
      </label>
      <label className="grid gap-1 text-sm">
        Image
        <input name="image" type="file" accept="image/jpeg,image/png,image/webp" />
      </label>
      <label className="grid gap-1 text-sm">
        Second image, shown on hover
        <input name="secondary_image" type="file" accept="image/jpeg,image/png,image/webp" />
      </label>
      <label className="grid gap-1 text-sm">
        Image description
        <input className="field" name="image_alt" defaultValue={work?.image_alt ?? ""} />
      </label>
      <label className="flex gap-3 text-sm">
        <input type="checkbox" name="featured" defaultChecked={work?.featured ?? false} />
        Feature on the homepage
      </label>
      {role === "admin" ? (
        <label className="flex gap-3 text-sm">
          <input type="checkbox" name="publish" defaultChecked={work?.publish_state === "published"} />
          Published
        </label>
      ) : (
        <p className="text-sm">
          An admin publishes this work. You can change its details and mark it sold or available.
        </p>
      )}
      <ErrorLine state={state} />
      <button className="btn" disabled={pending} type="submit">
        {pending ? "Saving" : "Save work"}
      </button>
    </form>
  );
}
