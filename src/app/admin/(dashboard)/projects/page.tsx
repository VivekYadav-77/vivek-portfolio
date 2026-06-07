import { connectDB } from "@/lib/db/connection";
import { Project } from "@/lib/db/models";
import ProjectManager from "./ProjectManager";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  await connectDB();
  
  // Sort by order ascending
  const projects = await Project.find().sort({ order: 1 }).lean();
  
  const serializedProjects = JSON.parse(JSON.stringify(projects));

  return (
    <div className="animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
      {/* Header Section */}
      <div className="mb-12 relative">
        <h2 className="admin-heading-display uppercase glitch-hover inline-block cursor-default" data-text="PROJECT ARCHIVES">
          PROJECT ARCHIVES
        </h2>
        <p className="admin-body-lg text-[var(--color-admin-muted)] mt-2">
          Central Node for Repository Management & Portfolio Syncing
        </p>
        <img 
          src="/images/admin/cyborg-bird.png" 
          alt="Cyborg Bird Guardian" 
          className="absolute -right-12 -top-12 w-32 hidden xl:block pointer-events-none opacity-80 sway-animation" 
        />
      </div>

      <ProjectManager initialData={serializedProjects as any} />
    </div>
  );
}
