import { Education } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import EducationManager from "./EducationManager";

export const dynamic = "force-dynamic";

export default async function AdminEducationPage() {
  await connectDB();
  const data = await Education.find().sort({ order: 1 }).lean();
  
  const serialized = JSON.parse(JSON.stringify(data));

  return (
    <div className="animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
      <h1 className="admin-heading-display">Education</h1>
      <p className="admin-body-lg text-[var(--color-admin-muted)] mt-2 mb-8">Manage your educational background.</p>
      <EducationManager initialData={serialized} />
    </div>
  );
}
