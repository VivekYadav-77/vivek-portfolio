import { Experience } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import ExperienceManager from "./ExperienceManager";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  await connectDB();
  const data = await Experience.find().sort({ order: 1 }).lean();
  
  const serialized = JSON.parse(JSON.stringify(data));

  return (
    <div className="animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
      <div className="mb-8 border-b-2 admin-border pb-4">
        <h1 className="text-4xl font-heading font-black">Experience</h1>
        <p className="text-[var(--color-admin-muted)] mt-2 font-mono text-sm">Manage your work experience timeline.</p>
      </div>
      <ExperienceManager initialData={serialized} />
    </div>
  );
}
