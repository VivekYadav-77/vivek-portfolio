import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken } from "@/lib/auth";
import AdminClientShell from "./AdminClientShell";

const NAV_LINKS = [
  { name: "Ecosystem",       href: "/admin",              icon: "eco" },
  { name: "Analytics",       href: "/admin/analytics",    icon: "analytics" },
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
    <AdminClientShell navLinks={NAV_LINKS}>
      {children}
    </AdminClientShell>
  );
}
