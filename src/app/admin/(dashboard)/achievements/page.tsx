import { Achievement } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import AchievementManager from "./AchievementManager";

export const dynamic = "force-dynamic";

export default async function AdminAchievementsPage() {
  await connectDB();
  const data = await Achievement.find().sort({ order: 1 }).lean();
  
  const serialized = JSON.parse(JSON.stringify(data));

  return (
    <div className="animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
      <div className="mb-8 border-b-2 admin-border pb-4">
        <h1 className="text-4xl font-heading font-black">Achievements</h1>
        <p className="text-[var(--color-admin-muted)] mt-2 font-mono text-sm">Manage your awards, milestones, and achievements.</p>
      </div>
      <AchievementManager initialData={serialized} />
    </div>
  );
}
