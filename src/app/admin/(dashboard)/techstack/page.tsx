import { TechStack } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import TechStackManager from "./TechStackManager";

export const dynamic = "force-dynamic";

export default async function AdminSkillsPage() {
  await connectDB();
  const techStacks = await TechStack.find().sort({ order: 1 }).lean();
  
  const serialized = JSON.parse(JSON.stringify(techStacks));

  return (
    <div className="animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
      <h1 className="admin-heading-display">Tech Stack</h1>
      <p className="admin-body-lg text-[var(--color-admin-muted)] mt-2 mb-8">Manage your skills and technologies.</p>
      <TechStackManager initialData={serialized} />
    </div>
  );
}
