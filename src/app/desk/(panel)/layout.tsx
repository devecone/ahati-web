import { DeskLoader } from "@/components/desk-loader";
import { signOut } from "@/server/mutations";
import { requireStaff } from "@/server/auth";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";

export const instant = false;

async function DeskFrame({ children }: { children: ReactNode }) {
  const { profile } = await requireStaff();
  const links = [
    ["/desk", "Overview"],
    ["/desk/works", "Works"],
    ["/desk/artists", "Artists"],
    ["/desk/enquiries", "Enquiries"],
    ["/desk/audit", "Audit"],
  ];
  if (profile.role === "admin") {
    links.push(["/desk/categories", "Categories"], ["/desk/staff", "Staff"]);
  }

  return (
    <div className="min-h-full">
      <header className="flex items-center justify-between border-b border-line px-6 py-4">
        <Link href="/desk" className="wordmark brand">
          <span className="brand-mark">
            <img src="/mark.jpg" alt="" />
          </span>
          AHATI
        </Link>
        <div className="flex items-center gap-4 text-sm">
          <span>
            {profile.display_name} · {profile.role}
          </span>
          <form action={signOut}>
            <button type="submit">Sign out</button>
          </form>
        </div>
      </header>
      <div className="grid md:grid-cols-[13rem_minmax(0,1fr)]">
        <nav className="flex flex-col gap-3 border-b border-line px-6 py-6 text-sm md:min-h-[calc(100vh-62px)] md:border-r md:border-b-0">
          {links.map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
          <Link href="/">View the site</Link>
        </nav>
        <div className="px-6 py-8 md:px-10">{children}</div>
      </div>
    </div>
  );
}

export default function DeskLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<DeskLoader />}>
      <DeskFrame>{children}</DeskFrame>
    </Suspense>
  );
}
