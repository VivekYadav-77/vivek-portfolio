import { SiteConfig } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import ConfigManager from "./ConfigManager";

export const dynamic = "force-dynamic";

export default async function AdminConfigPage() {
  await connectDB();
  const config = await SiteConfig.findOne().lean();
  
  const serialized = config ? JSON.parse(JSON.stringify(config)) : null;

  return (
    <div>
      <h1 className="text-4xl text-green-500 mb-8 font-black uppercase tracking-widest drop-shadow-[0_0_10px_rgba(34,197,94,0.8)] border-b-2 border-green-500/50 pb-4">
        &gt; SITE_CONFIG_CTRL
      </h1>
      <ConfigManager initialData={serialized} />
    </div>
  );
}
