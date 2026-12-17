export type StaffRole = "editor" | "admin";
export type PublishState = "draft" | "published";
export type Availability = "available" | "sold";
export type EnquiryKind = "work" | "contact" | "commission";

export type Category = {
  id: string;
  slug: string;
  name: string;
  sort_order: number;
  image_path: string | null;
};

export type Artist = {
  id: string;
  slug: string;
  name: string;
  mediums: string | null;
  city: string | null;
  bio: string | null;
  portrait_path: string | null;
  featured: boolean;
  accepts_commissions: boolean;
  publish_state: PublishState;
  published_at: string | null;
  published_by: string | null;
  updated_at: string;
};

export type Work = {
  id: string;
  slug: string;
  artist_id: string | null;
  category_id: string;
  title: string;
  medium: string | null;
  year: number | null;
  dimensions: string | null;
  description: string | null;
  price_minor: number;
  currency: "ETB";
  availability: Availability;
  featured: boolean;
  image_path: string | null;
  image_alt: string | null;
  secondary_image_path: string | null;
  publish_state: PublishState;
  published_at: string | null;
  published_by: string | null;
  updated_at: string;
  artists: Pick<Artist, "id" | "slug" | "name"> | null;
  categories: Pick<Category, "id" | "slug" | "name"> | null;
};

export type Enquiry = {
  id: string;
  kind: EnquiryKind;
  work_id: string | null;
  artist_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  marketing_opt_in: boolean;
  created_at: string;
  works: { title: string; slug: string } | null;
  artists: { name: string; slug: string } | null;
};

export type AuditEntry = {
  id: number;
  actor_id: string | null;
  action: string;
  entity: string;
  entity_id: string;
  created_at: string;
  staff_profiles: { display_name: string } | null;
};

export type StaffProfile = {
  id: string;
  role: StaffRole;
  display_name: string;
  created_at: string;
};

export type StaffInvite = {
  email: string;
  role: StaffRole;
  created_at: string;
};
