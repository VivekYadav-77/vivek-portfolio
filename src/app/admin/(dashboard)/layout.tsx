import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";
import Link from "next/link";
import LogoutButton from "./LogoutButton";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle";

const NAV_LINKS = [
  { name: "Dashboard", href: "/admin", icon: "dashboard" },
  { name: "Projects", href: "/admin/projects", icon: "folder" },
  { name: "Certificates", href: "/admin/certificates", icon: "workspace_premium" },
  { name: "Tech Stack", href: "/admin/techstack", icon: "terminal" },
  { name: "Education", href: "/admin/education", icon: "school" },
  { name: "Experience", href: "/admin/experience", icon: "work" },
  { name: "Achievements", href: "/admin/achievements", icon: "emoji_events" },
  { name: "Site Config", href: "/admin/siteconfig", icon: "settings" },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;

  if (!token || !verifyToken(token)) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen text-sm admin-bg">
      {/* Sidebar */}
      <aside className="w-64 admin-surface border-r-2 border-[var(--color-admin-border)] flex flex-col p-6 shrink-0 z-20">
        <div className="mb-8 pb-4 border-b-2 border-[var(--color-admin-border)] flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-heading font-black">ADMIN</h2>
            <div className="w-12 h-1.5 bg-[var(--color-admin-yellow)] mt-2"></div>
          </div>
          <ThemeToggle />
        </div>

        <nav className="flex-1 flex flex-col gap-2">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              className="group flex items-center gap-3 py-2.5 px-4 font-mono text-sm hover:bg-[var(--color-admin-yellow)] hover:text-black transition-colors rounded-none border-2 border-transparent hover:border-black animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]"
              style={{ animationDelay: `${i * 0.05}s`, opacity: 0 }}
            >
              <span className="material-symbols-outlined text-[20px]">{link.icon}</span>
              <span className="font-bold">{link.name}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t-2 border-[var(--color-admin-border)] animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ animationDelay: '0.4s', opacity: 0 }}>
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
