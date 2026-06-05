import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

const NAV_LINKS = [
  { name: "DASHBOARD", href: "/admin" },
  { name: "PROJECTS", href: "/admin/projects" },
  { name: "CERTIFICATES", href: "/admin/certificates" },
  { name: "TECH STACK", href: "/admin/techstack" },
  { name: "EDUCATION", href: "/admin/education" },
  { name: "EXPERIENCE", href: "/admin/experience" },
  { name: "ACHIEVEMENTS", href: "/admin/achievements" },
  { name: "SITE CONFIG", href: "/admin/siteconfig" },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;

  if (!token || !verifyToken(token)) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen text-xs md:text-sm">
      {/* Sidebar */}
      <aside className="w-64 border-r-4 border-green-500 bg-black flex flex-col p-4 shrink-0">
        <div className="mb-8 pb-4 border-b-4 border-green-500 text-center">
          <h2 className="text-xl text-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">ADMIN OS</h2>
          <p className="text-[10px] text-green-700 mt-2">v2.0 ONLINE</p>
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="py-2 px-4 hover:bg-green-500 hover:text-black transition-colors"
            >
              &gt; {link.name}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-4 border-t-4 border-green-500">
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 bg-black/95 overflow-y-auto">
        <div className="max-w-6xl mx-auto pixel-borders border-4 border-green-500 p-8 min-h-full">
          {children}
        </div>
      </main>
    </div>
  );
}
