"use client";

import { useState } from "react";
import { ISiteConfigDoc, ISiteConfig } from "@/types";
import CloudinaryUpload from "@/components/Admin/CloudinaryUpload";

export default function ConfigManager({ initialData }: { initialData: ISiteConfigDoc | null }) {
  const [formData, setFormData] = useState<Partial<ISiteConfig>>(initialData || {
    owner: { name: "", role: "", email: "", linkedin: "", github: "", location: "", avatarUrl: "" },
    resumeUrl: "",
    aiResumeContext: "",
    devQuotes: [],
    navLinks: [],
    socialLinks: []
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/admin/site-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const json = await res.json();

      if (res.ok && json.success) {
        alert("Site configuration saved successfully.");
      } else {
        alert("Failed to save: " + json.error);
      }
    } catch (err) {
      alert("Error saving configuration");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOwnerChange = (field: string, value: string) => {
    setFormData({
      ...formData,
      owner: { ...formData.owner, [field]: value } as any
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 text-green-500 font-mono text-sm max-w-4xl">
      {/* OWNER SECTION */}
      <div className="border border-green-500 p-6 bg-black">
        <h3 className="text-xl text-green-500 mb-6 font-bold uppercase tracking-widest">[OWNER INFO]</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-xs">NAME</label>
            <input required className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.owner?.name || ""} onChange={e => handleOwnerChange("name", e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 text-xs">ROLE</label>
            <input required className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.owner?.role || ""} onChange={e => handleOwnerChange("role", e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 text-xs">EMAIL</label>
            <input required type="email" className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.owner?.email || ""} onChange={e => handleOwnerChange("email", e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 text-xs">LOCATION</label>
            <input className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.owner?.location || ""} onChange={e => handleOwnerChange("location", e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 text-xs">GITHUB URL</label>
            <input className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.owner?.github || ""} onChange={e => handleOwnerChange("github", e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 text-xs">LINKEDIN URL</label>
            <input className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.owner?.linkedin || ""} onChange={e => handleOwnerChange("linkedin", e.target.value)} />
          </div>
          <div className="col-span-2">
            <label className="block mb-1 text-xs">AVATAR UPLOAD (Cloudinary)</label>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <CloudinaryUpload folder="general" onUploadSuccess={(url) => handleOwnerChange("avatarUrl", url)} />
              </div>
              {formData.owner?.avatarUrl && (
                <div className="w-20 h-20 border border-green-500/50 overflow-hidden bg-white/10 flex justify-center">
                  <img src={formData.owner.avatarUrl} className="h-full object-cover grayscale" alt="Preview" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI & RESUME SECTION */}
      <div className="border border-green-500 p-6 bg-black">
        <h3 className="text-xl text-green-500 mb-6 font-bold uppercase tracking-widest">[AI & RESUME CONFIG]</h3>
        <div className="space-y-4">
          <div>
            <label className="block mb-1 text-xs">AI SYSTEM PROMPT CONTEXT (Teach the bot about yourself)</label>
            <textarea 
              rows={8}
              className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
              value={formData.aiResumeContext || ""} 
              onChange={e => setFormData({ ...formData, aiResumeContext: e.target.value })} 
            />
          </div>
          <div>
            <label className="block mb-1 text-xs">RESUME PDF UPLOAD (Cloudinary)</label>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <CloudinaryUpload folder="general" type="pdf" buttonText="UPLOAD PDF RESUME" onUploadSuccess={(url) => setFormData({ ...formData, resumeUrl: url })} />
              </div>
              {formData.resumeUrl && (
                <div className="flex-1 text-xs break-all border border-green-500/50 p-2 bg-green-500/10">
                  CURRENT RESUME: <a href={formData.resumeUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-green-300">View PDF</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-green-500/30 pb-20">
        <button type="submit" disabled={isLoading} className="bg-green-500 text-black px-12 py-4 hover:bg-green-400 font-bold tracking-widest text-lg transition-colors disabled:opacity-50">
          {isLoading ? "SAVING SYS_CONFIG..." : ">>> COMMIT CONFIGURATION"}
        </button>
      </div>
    </form>
  );
}
