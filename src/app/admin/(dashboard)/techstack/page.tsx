import { TechStack } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import TechStackManager from "./TechStackManager";

export const dynamic = "force-dynamic";

export default async function AdminSkillsPage() {
  await connectDB();
  const techStacks = await TechStack.find().sort({ order: 1 }).lean();
  
  const serialized = JSON.parse(JSON.stringify(techStacks));

  return (
    <div>
      <h1 className="text-4xl text-green-500 mb-8 font-black uppercase tracking-widest drop-shadow-[0_0_10px_rgba(34,197,94,0.8)] border-b-2 border-green-500/50 pb-4">
        &gt; TECH_STACK_CTRL
      </h1>
      <TechStackManager initialData={serialized} />
    </div>
  );
}
