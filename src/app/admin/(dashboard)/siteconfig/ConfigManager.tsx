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
    <form onSubmit={handleSubmit} className="space-y-8 font-mono text-sm max-w-4xl animate-[pop-in_0.4s_ease-out_forwards]">
      {/* OWNER SECTION */}
      <div className="admin-card p-6">
        <h3 className="text-xl font-heading font-black uppercase tracking-widest mb-6">Owner Info</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 text-xs font-bold">NAME</label>
            <input required className="admin-input" value={formData.owner?.name || ""} onChange={e => handleOwnerChange("name", e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 text-xs font-bold">ROLE</label>
            <input required className="admin-input" value={formData.owner?.role || ""} onChange={e => handleOwnerChange("role", e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 text-xs font-bold">EMAIL</label>
            <input required type="email" className="admin-input" value={formData.owner?.email || ""} onChange={e => handleOwnerChange("email", e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 text-xs font-bold">LOCATION</label>
            <input className="admin-input" value={formData.owner?.location || ""} onChange={e => handleOwnerChange("location", e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 text-xs font-bold">GITHUB URL</label>
            <input className="admin-input" value={formData.owner?.github || ""} onChange={e => handleOwnerChange("github", e.target.value)} />
          </div>
          <div>
            <label className="block mb-1 text-xs font-bold">LINKEDIN URL</label>
            <input className="admin-input" value={formData.owner?.linkedin || ""} onChange={e => handleOwnerChange("linkedin", e.target.value)} />
          </div>
          <div className="col-span-2">
            <label className="block mb-1 text-xs font-bold">AVATAR UPLOAD (Cloudinary)</label>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <CloudinaryUpload folder="general" onUploadSuccess={(url) => handleOwnerChange("avatarUrl", url)} />
              </div>
              {formData.owner?.avatarUrl && (
                <div className="w-20 h-20 border-2 admin-border overflow-hidden bg-white/10 flex justify-center">
                  <img src={formData.owner.avatarUrl} className="h-full object-cover" alt="Preview" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI & RESUME SECTION */}
      <div className="admin-card p-6">
        <h3 className="text-xl font-heading font-black uppercase tracking-widest mb-6">AI & Resume Config</h3>
        <div className="space-y-4">
          <div>
            <label className="block mb-1 text-xs font-bold">AI SYSTEM PROMPT CONTEXT (Teach the bot about yourself)</label>
            <textarea 
              rows={8}
              className="admin-input" 
              value={formData.aiResumeContext || ""} 
              onChange={e => setFormData({ ...formData, aiResumeContext: e.target.value })} 
            />
          </div>
          <div>
            <label className="block mb-1 text-xs font-bold">RESUME PDF UPLOAD (Cloudinary)</label>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <CloudinaryUpload folder="general" type="pdf" buttonText="UPLOAD PDF RESUME" onUploadSuccess={(url) => setFormData({ ...formData, resumeUrl: url })} />
              </div>
              {formData.resumeUrl && (
                <div className="flex-1 text-xs break-all border-2 admin-border p-2 bg-[#FFE156]/20 text-black">
                  CURRENT RESUME: <a href={formData.resumeUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-black/60 font-bold">View PDF</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4 border-t-2 admin-border pb-20">
        <button type="submit" disabled={isLoading} className="admin-btn admin-btn-primary text-lg px-8 py-3 disabled:opacity-50">
          <span className="material-symbols-outlined text-[24px]">save</span>
          {isLoading ? "SAVING CONFIG..." : "Commit Configuration"}
        </button>
      </div>
    </form>
  );
}
