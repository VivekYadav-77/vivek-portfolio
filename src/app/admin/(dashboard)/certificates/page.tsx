import { Certificate } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import CertManager from "./CertManager";

export const dynamic = "force-dynamic";

export default async function AdminCertsPage() {
  await connectDB();
  const certs = await Certificate.find().sort({ order: 1 }).lean();
  
  const serialized = JSON.parse(JSON.stringify(certs));

  return (
    <div className="animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
      <h1 className="text-4xl font-heading font-black">Certificates</h1>
      <p className="text-[var(--color-admin-muted)] mt-2 font-mono text-sm mb-8">Manage your certifications and achievements.</p>
      <CertManager initialData={serialized} />
    </div>
  );
}
