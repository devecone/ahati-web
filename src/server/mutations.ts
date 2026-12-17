"use server";

import { getDictionary, resolveLocale } from "@/i18n";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";
import { etbToMinor } from "@/lib/money";
import { slugify } from "@/lib/slug";
import type { EnquiryKind, StaffRole } from "@/lib/types";
import { requireStaff } from "@/server/auth";

export type ActionState = { error?: string; ok?: string } | null;

const IMAGE_TYPES = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

function text(formData: FormData, key: string): string {
  return String(formData.get(key) ?? "").trim();
}

function optional(value: string): string | null {
  return value.length > 0 ? value : null;
}

async function storeImage(
  supabase: NonNullable<Awaited<ReturnType<typeof createClient>>>,
  file: FormDataEntryValue | null,
  folder: string,
): Promise<string | null> {
  if (!(file instanceof File) || file.size === 0) return null;
  const extension = IMAGE_TYPES.get(file.type);
  if (!extension) throw new Error("Use a JPEG, PNG, or WebP image.");
  if (file.size > 8 * 1024 * 1024) throw new Error("Images must be 8 MB or smaller.");
  const path = `${folder}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage
    .from("catalogue")
    .upload(path, file, { contentType: file.type });
  if (error) throw new Error(error.message);
  return path;
}

async function uniqueSlug(
  supabase: NonNullable<Awaited<ReturnType<typeof createClient>>>,
  table: "works" | "artists" | "categories",
  source: string,
  currentId?: string,
): Promise<string> {
  const base = slugify(source);
  for (let attempt = 0; attempt < 20; attempt += 1) {
    const slug = attempt === 0 ? base : `${base}-${attempt + 1}`;
    const { data } = await supabase.from(table).select("id").eq("slug", slug).maybeSingle();
    if (!data || data.id === currentId) return slug;
  }
  return `${base}-${crypto.randomUUID().slice(0, 8)}`;
}

export async function signIn(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const supabase = await createClient();
  if (!supabase || !isSupabaseConfigured()) {
    return { error: "Supabase is not configured yet." };
  }
  const email = text(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "The email or password is not right." };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "The email or password is not right." };

  const { data: profile } = await supabase
    .from("staff_profiles")
    .select("id")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile) {
    await supabase.auth.signOut();
    return { error: "This account is not on the desk." };
  }
  redirect("/desk");
}

export async function signOut(): Promise<void> {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/desk/login");
}

export async function claimFirstAdmin(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const expected = process.env.AHATI_BOOTSTRAP_TOKEN;
  if (!expected || text(formData, "token") !== expected) {
    return { error: "The setup token does not match." };
  }
  const admin = createAdminClient();
  const supabase = await createClient();
  if (!admin || !supabase) return { error: "Supabase is not configured yet." };

  const { count, error: countError } = await admin
    .from("staff_profiles")
    .select("id", { count: "exact", head: true });
  if (countError) return { error: countError.message };
  if ((count ?? 0) > 0) return { error: "An admin already exists." };

  const email = text(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const name = text(formData, "name");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8 || name.length < 2) {
    return { error: "Enter a name, a valid email, and a password of at least 8 characters." };
  }

  const { data: created, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error || !created.user) return { error: error?.message ?? "Could not create the account." };

  const { error: profileError } = await admin.from("staff_profiles").insert({
    id: created.user.id,
    role: "admin",
    display_name: name,
  });
  if (profileError) return { error: profileError.message };

  const { error: signInError } = await supabase.auth.signInWithPassword({ email, password });
  if (signInError) return { error: signInError.message };
  redirect("/desk");
}

export async function createStaff(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  await requireStaff("admin");
  const admin = createAdminClient();
  if (!admin) return { error: "The service role key is required to add staff." };

  const name = text(formData, "name");
  const email = text(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const role: StaffRole = text(formData, "role") === "admin" ? "admin" : "editor";

  if (name.length < 2) return { error: "Enter the person’s name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { error: "Enter a valid email." };
  }
  if (password.length < 8) {
    return { error: "Use a password of at least 8 characters." };
  }

  const { data: created, error } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (error || !created.user) return { error: error?.message ?? "Could not create the account." };

  const { error: profileError } = await admin.from("staff_profiles").insert({
    id: created.user.id,
    role,
    display_name: name,
  });
  if (profileError) {
    await admin.auth.admin.deleteUser(created.user.id);
    return { error: profileError.message };
  }

  await admin.from("staff_invites").delete().eq("email", email);
  revalidatePath("/desk/staff");
  return { ok: `${name} can sign in with that email and password.` };
}

export async function setStaffRole(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { supabase, profile } = await requireStaff("admin");
  const id = text(formData, "id");
  const role: StaffRole = text(formData, "role") === "admin" ? "admin" : "editor";

  if (profile.id === id && role !== "admin") {
    return { error: "You cannot remove your own admin role." };
  }

  if (role !== "admin") {
    const { count } = await supabase
      .from("staff_profiles")
      .select("id", { count: "exact", head: true })
      .eq("role", "admin");
    const { data: target } = await supabase
      .from("staff_profiles")
      .select("role")
      .eq("id", id)
      .maybeSingle();
    if (target?.role === "admin" && (count ?? 0) <= 1) {
      return { error: "The desk needs at least one admin." };
    }
  }

  const { error } = await supabase.from("staff_profiles").update({ role }).eq("id", id);
  if (error) return { error: error.message };
  return { ok: "The role is updated." };
}

export async function saveArtist(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { supabase, profile } = await requireStaff();
  const id = optional(text(formData, "id"));
  const name = text(formData, "name");
  if (name.length < 2) return { error: "Enter the artist’s name." };

  try {
    const slug = await uniqueSlug(supabase, "artists", name, id ?? undefined);
    const portrait = await storeImage(supabase, formData.get("portrait"), "artists");
    const payload: Record<string, unknown> = {
      name,
      slug,
      mediums: optional(text(formData, "mediums")),
      city: optional(text(formData, "city")),
      bio: optional(text(formData, "bio")),
      featured: formData.get("featured") === "on",
      accepts_commissions: formData.get("accepts_commissions") === "on",
    };
    if (portrait) payload.portrait_path = portrait;
    if (profile.role === "admin") {
      payload.publish_state = formData.get("publish") === "on" ? "published" : "draft";
    }

    const query = id
      ? supabase.from("artists").update(payload).eq("id", id)
      : supabase.from("artists").insert(payload);
    const { error } = await query;
    if (error) return { error: error.message };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not save the artist." };
  }

  updateTag("catalogue");
  redirect("/desk/artists");
}

export async function saveWork(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { supabase, profile } = await requireStaff();
  const id = optional(text(formData, "id"));
  const title = text(formData, "title");
  const categoryId = text(formData, "category_id");
  const price = etbToMinor(text(formData, "price"));
  if (title.length < 1) return { error: "Enter a title." };
  if (!categoryId) return { error: "Choose a category." };
  if (price === null) return { error: "Enter the price in birr." };

  const availability = text(formData, "availability") === "sold" ? "sold" : "available";
  const yearRaw = text(formData, "year");
  const year = yearRaw === "" ? null : Number(yearRaw);
  if (year !== null && (!Number.isInteger(year) || year < 1000 || year > 3000)) {
    return { error: "Enter a four-digit year." };
  }

  try {
    const slug = await uniqueSlug(supabase, "works", title, id ?? undefined);
    const image = await storeImage(supabase, formData.get("image"), "works");
    const secondary = await storeImage(supabase, formData.get("secondary_image"), "works");

    const payload: Record<string, unknown> = {
      title,
      slug,
      category_id: categoryId,
      artist_id: optional(text(formData, "artist_id")),
      medium: optional(text(formData, "medium")),
      year,
      dimensions: optional(text(formData, "dimensions")),
      description: optional(text(formData, "description")),
      price_minor: price,
      currency: "ETB",
      availability,
      featured: formData.get("featured") === "on",
      image_alt: optional(text(formData, "image_alt")) ?? title,
    };
    if (image) payload.image_path = image;
    if (secondary) payload.secondary_image_path = secondary;
    if (profile.role === "admin") {
      payload.publish_state = formData.get("publish") === "on" ? "published" : "draft";
    }

    const query = id
      ? supabase.from("works").update(payload).eq("id", id)
      : supabase.from("works").insert(payload);
    const { error } = await query;
    if (error) return { error: error.message };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "Could not save the work." };
  }

  updateTag("catalogue");
  redirect("/desk/works");
}

export async function setAvailability(formData: FormData): Promise<void> {
  const { supabase } = await requireStaff();
  const id = text(formData, "id");
  const availability = text(formData, "availability") === "sold" ? "sold" : "available";
  const { error } = await supabase.from("works").update({ availability }).eq("id", id);
  if (error) throw new Error(error.message);
  updateTag("catalogue");
}

export async function saveCategory(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const { supabase } = await requireStaff("admin");
  const name = text(formData, "name");
  if (name.length < 2) return { error: "Enter a category name." };
  const slug = await uniqueSlug(supabase, "categories", name);
  const { error } = await supabase.from("categories").insert({ name, slug });
  if (error) return { error: error.message };
  updateTag("catalogue");
  return { ok: `${name} is in the catalogue.` };
}

export async function sendEnquiry(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const copy = getDictionary(resolveLocale(text(formData, "locale"))).form;
  if (text(formData, "company")) return { ok: copy.sent };
  const supabase = await createClient();
  if (!supabase) return { error: copy.unavailable };

  const kind = text(formData, "kind") as EnquiryKind;
  if (kind !== "work" && kind !== "contact" && kind !== "commission") {
    return { error: copy.bad };
  }
  const name = text(formData, "name");
  const email = text(formData, "email").toLowerCase();
  const message = text(formData, "message");
  const phone = optional(text(formData, "phone"));
  const workId = optional(text(formData, "work_id"));
  const artistId = optional(text(formData, "artist_id"));

  if (name.length < 2 || name.length > 120) return { error: copy.needName };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: copy.needEmail };
  if (message.length < 10 || message.length > 4000) {
    return { error: copy.needMessage };
  }
  if (kind === "work" && !workId) return { error: copy.needWork };

  const { error } = await supabase.from("enquiries").insert({
    kind,
    name,
    email,
    phone,
    message,
    work_id: workId,
    artist_id: artistId,
    marketing_opt_in: formData.get("marketing_opt_in") === "on",
  });
  if (error) {
    if (error.message.toLowerCase().includes("enquiry_allowed") || error.code === "42501") {
      return { error: copy.rate };
    }
    return { error: copy.fail };
  }
  return { ok: copy.sent };
}
