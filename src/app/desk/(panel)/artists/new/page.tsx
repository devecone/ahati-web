import { ArtistForm } from "@/components/catalogue-forms";
import { requireStaff } from "@/server/auth";

export default async function NewArtistPage() {
  const { profile } = await requireStaff();
  return (
    <div>
      <h1 className="mb-8 text-3xl font-light">New artist</h1>
      <ArtistForm role={profile.role} />
    </div>
  );
}
