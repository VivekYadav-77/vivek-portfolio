import { Education } from "@/lib/db/models";
import { connectDB } from "@/lib/db/connection";
import EducationManager from "./EducationManager";

export const dynamic = "force-dynamic";

export default async function AdminEducationPage() {
  await connectDB();
  const data = await Education.find().sort({ order: 1 }).lean();
  
  const serialized = JSON.parse(JSON.stringify(data));

  return (
    <div>
      <h1 className="text-4xl text-green-500 mb-8 font-black uppercase tracking-widest drop-shadow-[0_0_10px_rgba(34,197,94,0.8)] border-b-2 border-green-500/50 pb-4">
        &gt; EDUCATION_CTRL
      </h1>
      <EducationManager initialData={serialized} />
    </div>
  );
}
