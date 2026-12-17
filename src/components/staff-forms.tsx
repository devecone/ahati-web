"use client";

import { useActionState } from "react";
import { createStaff, saveCategory, setStaffRole, type ActionState } from "@/server/mutations";
import type { StaffProfile } from "@/lib/types";

function Note({ state }: { state: ActionState }) {
  if (state?.error) return <p className="text-sm text-sold">{state.error}</p>;
  if (state?.ok) return <p className="text-sm">{state.ok}</p>;
  return null;
}

export function StaffManager({ staff }: { staff: StaffProfile[] }) {
  const [createState, createAction, createPending] = useActionState<ActionState, FormData>(createStaff, null);
  const [roleState, roleAction, rolePending] = useActionState<ActionState, FormData>(setStaffRole, null);

  return (
    <div className="grid max-w-xl gap-12">
      <form action={createAction} className="grid gap-4">
        <h2 className="text-xl font-light">Add staff</h2>
        <label className="grid gap-1 text-sm">
          Name
          <input className="field" name="name" required />
        </label>
        <label className="grid gap-1 text-sm">
          Email
          <input className="field" name="email" type="email" required />
        </label>
        <label className="grid gap-1 text-sm">
          Password
          <input className="field" name="password" type="password" required minLength={8} />
        </label>
        <label className="grid gap-1 text-sm">
          Role
          <select className="field" name="role" defaultValue="editor">
            <option value="editor">Editor</option>
            <option value="admin">Admin</option>
          </select>
        </label>
        <Note state={createState} />
        <button className="btn" disabled={createPending} type="submit">
          {createPending ? "Adding" : "Add staff"}
        </button>
      </form>
      <div>
        <h2 className="text-xl font-light">People</h2>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {staff.map((person) => (
            <li key={person.id} className="flex items-center justify-between gap-4 py-3 text-sm">
              <span className="desk-name">{person.display_name}</span>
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
