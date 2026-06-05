import { connectDB } from "@/lib/db/connection";
import { Project } from "@/lib/db/models";
import ProjectManager from "./ProjectManager";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  await connectDB();
  
  // Sort by order ascending
  const projects = await Project.find().sort({ order: 1 }).lean();
  
  // Serialize ObjectIds to strings
  const serializedProjects = projects.map(p => ({
    ...p,
    _id: p._id.toString(),
  }));

  return <ProjectManager initialData={serializedProjects as any} />;
}
