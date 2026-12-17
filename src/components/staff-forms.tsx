"use client";

import { useActionState } from "react";
import { inviteStaff, saveCategory, setStaffRole, type ActionState } from "@/server/mutations";
import type { StaffInvite, StaffProfile } from "@/lib/types";

function Note({ state }: { state: ActionState }) {
  if (state?.error) return <p className="text-sm text-sold">{state.error}</p>;
  if (state?.ok) return <p className="text-sm">{state.ok}</p>;
  return null;
}

export function StaffManager({
  staff,
  invites,
}: {
  staff: StaffProfile[];
  invites: StaffInvite[];
}) {
  const [inviteState, inviteAction, invitePending] = useActionState<ActionState, FormData>(inviteStaff, null);
  const [roleState, roleAction, rolePending] = useActionState<ActionState, FormData>(setStaffRole, null);

  return (
    <div className="grid max-w-xl gap-12">
      <form action={inviteAction} className="grid gap-4">
        <h2 className="text-xl font-light">Invite</h2>
        <input className="field" name="email" type="email" required placeholder="Email" />
        <select className="field" name="role" defaultValue="editor">
          <option value="editor">Editor</option>
          <option value="admin">Admin</option>
        </select>
        <Note state={inviteState} />
        <button className="btn" disabled={invitePending} type="submit">
          {invitePending ? "Sending" : "Send invite"}
        </button>
      </form>
      <div>
        <h2 className="text-xl font-light">People</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {staff.map((person) => (
            <li key={person.id} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span>{person.display_name}</span>
              <form action={roleAction} className="flex items-center gap-3">
                <input type="hidden" name="id" value={person.id} />
                <select className="border border-line bg-transparent px-2 py-1" name="role" defaultValue={person.role}>
                  <option value="editor">Editor</option>
                  <option value="admin">Admin</option>
                </select>
                <button type="submit" disabled={rolePending}>
                  Save
                </button>
              </form>
            </li>
          ))}
        </ul>
        <Note state={roleState} />
      </div>
      {invites.length > 0 ? (
        <div>
          <h2 className="text-xl font-light">Waiting to accept</h2>
          <ul className="mt-4 text-sm">
            {invites.map((invite) => (
              <li key={invite.email}>
                {invite.email} · {invite.role}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function CategoryForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(saveCategory, null);
  return (
    <form action={action} className="mt-8 grid max-w-md gap-4">
      <input className="field" name="name" required placeholder="Category name" />
      <Note state={state} />
      <button className="btn" disabled={pending} type="submit">
        {pending ? "Adding" : "Add category"}
      </button>
    </form>
  );
}
