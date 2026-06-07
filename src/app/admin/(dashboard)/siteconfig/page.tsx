import { SiteConfig } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import ConfigManager from "./ConfigManager";

export const dynamic = "force-dynamic";

export default async function AdminConfigPage() {
  await connectDB();
  const config = await SiteConfig.findOne().lean();
  
  const serialized = config ? JSON.parse(JSON.stringify(config)) : null;

  return (
    <div className="animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
      <div className="mb-8 border-b-2 admin-border pb-4">
        <h1 className="admin-heading-display">Site Config</h1>
        <p className="admin-body-lg text-[var(--color-admin-muted)] mt-2">Manage global settings, owner info, and AI prompt context.</p>
      </div>
      <ConfigManager initialData={serialized} />
    </div>
  );
}
