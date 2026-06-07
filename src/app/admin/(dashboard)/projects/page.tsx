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
      <h1 className="text-4xl font-heading font-black">Projects</h1>
      <p className="text-[var(--color-admin-muted)] mt-2 font-mono text-sm mb-8">Manage your portfolio projects and case studies.</p>
      <ProjectManager initialData={serializedProjects as any} />
    </div>
  );
}
