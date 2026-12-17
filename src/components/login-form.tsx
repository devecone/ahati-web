"use client";

import { useActionState } from "react";
import { claimFirstAdmin, signIn, type ActionState } from "@/server/mutations";

export function SignInForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(signIn, null);
  return (
    <form action={action} className="grid gap-4">
      <label className="grid gap-1 text-sm">
        Email
        <input className="field" name="email" type="email" required autoComplete="username" />
      </label>
      <label className="grid gap-1 text-sm">
        Password
        <input className="field" name="password" type="password" required autoComplete="current-password" />
      </label>
      {state?.error ? <p className="text-sm text-sold">{state.error}</p> : null}
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Signing in" : "Sign in"}
      </button>
    </form>
  );
}

export function BootstrapForm() {
  const [state, action, pending] = useActionState<ActionState, FormData>(claimFirstAdmin, null);
  return (
    <form action={action} className="mt-8 grid gap-4 border-t border-line pt-8">
      <p className="kicker">First admin</p>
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
        Setup token
        <input className="field" name="token" type="password" required />
      </label>
      {state?.error ? <p className="text-sm text-sold">{state.error}</p> : null}
      <button className="btn btn-line" type="submit" disabled={pending}>
        {pending ? "Creating" : "Create the admin"}
      </button>
    </form>
  );
}
