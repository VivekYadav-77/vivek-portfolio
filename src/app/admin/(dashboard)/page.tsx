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
    { name: "PROJECTS", count: projectsCount, link: "/admin/projects" },
    { name: "CERTIFICATES", count: certificatesCount, link: "/admin/certificates" },
    { name: "TECH STACK", count: techStackCount, link: "/admin/techstack" },
    { name: "EDUCATION", count: educationCount, link: "/admin/education" },
    { name: "EXPERIENCE", count: experienceCount, link: "/admin/experience" },
    { name: "ACHIEVEMENTS", count: achievementsCount, link: "/admin/achievements" },
  ];

  return (
    <div>
      <div className="mb-12 border-b-4 border-green-500 pb-4">
        <h1 className="text-3xl drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">SYSTEM STATUS</h1>
        <p className="text-green-700 mt-2">ALL SYSTEMS NOMINAL.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {stats.map((stat) => (
          <a
            key={stat.name}
            href={stat.link}
            className="block border-2 border-green-500 p-6 hover:bg-green-500 hover:text-black transition-colors group relative"
          >
            {/* Decorator squares in corners */}
            <div className="absolute top-0 left-0 w-2 h-2 bg-green-500 group-hover:bg-black"></div>
            <div className="absolute top-0 right-0 w-2 h-2 bg-green-500 group-hover:bg-black"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 bg-green-500 group-hover:bg-black"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 bg-green-500 group-hover:bg-black"></div>

            <h3 className="text-xl mb-4 group-hover:text-black">{stat.name}</h3>
            <p className="text-4xl text-right drop-shadow-[0_0_8px_rgba(34,197,94,0.8)] group-hover:text-black group-hover:drop-shadow-none">
              {stat.count.toString().padStart(2, "0")}
            </p>
          </a>
        ))}
      </div>

      <div className="mt-16 border-2 border-green-500 p-6">
        <h2 className="text-xl mb-4">SYSTEM LOG</h2>
        <div className="text-xs text-green-700 space-y-2">
          <p>&gt; BOOT SEQUENCE INITIATED...</p>
          <p>&gt; CONNECTING TO MONGODB ATLAS... OK</p>
          <p>&gt; LOADING SECURE API ROUTES... OK</p>
          <p>&gt; INITIALIZING CLOUDINARY SDK... OK</p>
          <p className="text-green-500 animate-pulse">&gt; WAITING FOR USER INPUT...</p>
        </div>
      </div>
    </div>
  );
}
