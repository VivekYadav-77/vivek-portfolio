import { Experience } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import ExperienceManager from "./ExperienceManager";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  await connectDB();
  const data = await Experience.find().sort({ order: 1 }).lean();
  
  const serialized = JSON.parse(JSON.stringify(data));

  return (
    <div>
      <h1 className="text-4xl text-green-500 mb-8 font-black uppercase tracking-widest drop-shadow-[0_0_10px_rgba(34,197,94,0.8)] border-b-2 border-green-500/50 pb-4">
        &gt; EXPERIENCE_CTRL
      </h1>
      <ExperienceManager initialData={serialized} />
    </div>
  );
}
