import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";
import Link from "next/link";
import LogoutButton from "./LogoutButton";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle";

const NAV_LINKS = [
  { name: "Ecosystem",       href: "/admin",              icon: "eco" },
  { name: "Project Bionics", href: "/admin/projects",     icon: "precision_manufacturing" },
  { name: "Certificates",    href: "/admin/certificates", icon: "workspace_premium" },
  { name: "Skill Orchard",   href: "/admin/techstack",    icon: "psychology" },
  { name: "Education",       href: "/admin/education",    icon: "school" },
  { name: "Growth Logs",     href: "/admin/experience",   icon: "timeline" },
  { name: "Achievements",    href: "/admin/achievements", icon: "emoji_events" },
  { name: "Hardware Settings",href: "/admin/siteconfig",  icon: "settings" },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_token")?.value;

  if (!token || !verifyToken(token)) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen">
      {/* ── Sidebar ───────────────────────────────────────── */}
      <aside className="admin-sidebar w-64 flex flex-col p-[var(--spacing-admin-gutter)] gap-4 shrink-0 z-50 fixed left-0 top-0 h-full overflow-y-auto">
        {/* Header */}
        <div className="mb-4">
          <h1 className="admin-heading-lg">CYBER-NATURE</h1>
          <p className="admin-body-md opacity-70 text-sm">Portfolio Admin v1.0</p>
        </div>

        {/* Navigation */}
        <nav className="flex-grow space-y-3">
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.name}
              href={link.href}
              className="admin-nav-link animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards] btn-hard-push"
              style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}
            >
              <span className="material-symbols-outlined text-[20px]">{link.icon}</span>
              <span>{link.name}</span>
            </Link>
          ))}
        </nav>

        {/* Decorative Hanging Frames */}
        <div className="flex gap-4 pointer-events-none mt-2 mb-2 justify-center">
          <div className="w-8 h-10 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] sway-animation" style={{ animationDelay: "-0.7s", animationDuration: "3s" }}></div>
          <div className="w-10 h-8 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-pink)] sway-animation" style={{ animationDelay: "-1.5s", animationDuration: "3.5s" }}></div>
          <div className="w-6 h-6 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-yellow)] sway-animation" style={{ animationDelay: "-2.2s", animationDuration: "2.8s" }}></div>
        </div>

        {/* Bottom Section */}
        <div className="mt-auto border-t-2 border-[var(--color-admin-border)] pt-4 space-y-3 animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ animationDelay: "0.5s", opacity: 0 }}>
          <div className="flex items-center justify-between">
            <a href="https://github.com/VivekYadav-77" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 admin-body-md text-xs hover:underline">
              <span className="material-symbols-outlined text-[18px]">menu_book</span>
              Docs
            </a>
            <ThemeToggle />
          </div>
          <LogoutButton />
        </div>
      </aside>

      {/* ── Top Header Bar ────────────────────────────────── */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <header className="admin-topbar sticky top-0 z-40 flex justify-between items-center px-[var(--spacing-admin-margin-desktop)] h-16">
          <div className="flex items-center gap-4">
            <span className="admin-heading-md text-black">BIO-ADMIN</span>
          </div>
          <div className="flex items-center gap-4">
            {/* Cyborg Bird Avatar */}
            <div className="w-10 h-10 border-2 border-black neo-shadow-xs overflow-hidden bg-white">
              <img
                src="/images/admin/cyborg-bird.png"
                alt="Cyber-Bird"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* ── Main Content Canvas ─────────────────────────── */}
        <main className="flex-1 p-[var(--spacing-admin-margin-desktop)] overflow-y-auto relative">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
