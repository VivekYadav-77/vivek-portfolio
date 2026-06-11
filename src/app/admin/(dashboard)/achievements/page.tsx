import { Achievement, SiteConfig } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import AchievementManager from "./AchievementManager";

export const dynamic = "force-dynamic";

export default async function AdminAchievementsPage() {
  await connectDB();
  const data = await Achievement.find().sort({ order: 1 }).lean();
  const config = await SiteConfig.findOne().lean();
  
  const serialized = JSON.parse(JSON.stringify(data));
  const serializedConfig = JSON.parse(JSON.stringify(config || {}));

  return (
    <div className="animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
      <AchievementManager initialData={serialized} siteConfig={serializedConfig} />
    </div>
  );
}
