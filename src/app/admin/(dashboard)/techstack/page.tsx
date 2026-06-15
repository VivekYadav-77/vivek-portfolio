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
      <TechStackManager initialData={serialized} />
    </div>
  );
}
