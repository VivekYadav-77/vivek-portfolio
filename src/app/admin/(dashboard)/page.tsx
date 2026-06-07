import { connectDB } from "@/lib/db/connection";
import {
  Project,
  Certificate,
  TechStack,
  Education,
  Experience,
  Achievement,
} from "@/lib/db/models";

export const dynamic = "force-dynamic";

const ACCENT_COLORS = [
  "bg-[#FFE156]", // yellow
  "bg-[#FF6B9D]", // pink
  "bg-[#7DF9FF]", // cyan
  "bg-[#B8FF57]", // lime
  "bg-[#FFE156]", // yellow
  "bg-[#FF6B9D]", // pink
];

export default async function AdminDashboard() {
  await connectDB();

  const [
    projectsCount,
    certificatesCount,
    techStackCount,
    educationCount,
    experienceCount,
    achievementsCount,
  ] = await Promise.all([
    Project.countDocuments(),
    Certificate.countDocuments(),
    TechStack.countDocuments(),
    Education.countDocuments(),
    Experience.countDocuments(),
    Achievement.countDocuments(),
  ]);

  const stats = [
    { name: "Projects", count: projectsCount, link: "/admin/projects" },
    { name: "Certificates", count: certificatesCount, link: "/admin/certificates" },
    { name: "Tech Stack", count: techStackCount, link: "/admin/techstack" },
    { name: "Education", count: educationCount, link: "/admin/education" },
    { name: "Experience", count: experienceCount, link: "/admin/experience" },
    { name: "Achievements", count: achievementsCount, link: "/admin/achievements" },
  ];

  return (
    <div>
      <div className="mb-10 animate-[pop-in_0.4s_ease-out_forwards]">
        <h1 className="text-4xl font-heading font-black">Dashboard</h1>
        <p className="text-[var(--color-admin-muted)] mt-2 font-mono text-sm">Overview of all content</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stats.map((stat, index) => (
          <a
            key={stat.name}
            href={stat.link}
            className="admin-card group animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards] flex flex-col justify-between overflow-hidden relative"
            style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}
          >
            {/* Background Pattern for depth */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(var(--color-admin-border) 2px, transparent 2px)', backgroundSize: '16px 16px' }}></div>
            
            <div className={`relative z-10 ${ACCENT_COLORS[index]} border-b-2 border-[var(--color-admin-border)] px-6 py-4 flex justify-between items-center`}>
              <h3 className="text-sm font-mono font-bold text-black uppercase">{stat.name}</h3>
              <span className="material-symbols-outlined text-black opacity-80 group-hover:scale-125 transition-transform">arrow_outward</span>
            </div>

            <div className="px-6 py-8 relative z-10 flex justify-end">
              <p className="text-6xl font-heading font-black tracking-tighter">
                {stat.count.toString().padStart(2, "0")}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
