"use client";

import { useState } from "react";
import { ISiteConfigDoc, ISiteConfig } from "@/types";
import CloudinaryUpload from "@/components/Admin/CloudinaryUpload";
import { deleteCloudinaryAsset } from "@/components/Admin/cloudinary-utils";
import { useAdminNotification } from "@/components/Admin/AdminNotificationContext";

export default function ConfigManager({ initialData }: { initialData: ISiteConfigDoc | null }) {
  const { showAlert } = useAdminNotification();
  const [formData, setFormData] = useState<Partial<ISiteConfig>>(initialData || {
    owner: { name: "", role: "", email: "", linkedin: "", github: "", location: "", avatarUrl: "", mobile: "" },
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
      const res = await fetch("/api/admin/siteconfig", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const json = await res.json();

      if (res.ok && json.success) {
        showAlert("Site configuration saved successfully.", "success");
      } else {
        showAlert("Failed to save site configuration: " + (json.error || "Unknown validation error"), "error");
      }
    } catch (err) {
      showAlert("Error saving site configuration.", "error");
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
    <form onSubmit={handleSubmit} className="relative pb-8 animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
      {/* Header Section */}
      <div className="mb-12">
        <h2 className="admin-heading-display uppercase leading-none glitch-hover inline-block">GLOBAL SITE CONFIGURATION</h2>
        <p className="admin-body-lg mt-4 text-[var(--color-admin-muted)] max-w-2xl">Manage global portfolio parameters and AI context to ensure the site interface remains optimized.</p>
      </div>

      {/* Top Metrics Bar (Mock Data for immersion) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-[var(--color-admin-mint)] hover:text-black transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-4xl group-hover:scale-110 transition-transform">sensors</span>
            <span className="bg-[var(--color-admin-text)] text-[var(--color-admin-surface)] px-2 py-1 text-xs admin-label-bold uppercase">LIVE</span>
          </div>
          <h4 className="admin-label-bold text-sm uppercase mb-1">System Uptime</h4>
          <p className="admin-heading-md group-hover:scale-110 transition-transform origin-left">99.982%</p>
          <div className="mt-4 h-2 bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)]">
            <div className="h-full bg-[var(--color-admin-text)] w-[99%] group-hover:bg-black transition-colors"></div>
          </div>
        </div>
        <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-[var(--color-admin-yellow)] hover:text-black transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-4xl group-hover:scale-110 transition-transform">sync_saved_locally</span>
            <span className="bg-[var(--color-admin-text)] text-[var(--color-admin-surface)] px-2 py-1 text-xs admin-label-bold uppercase">STABLE</span>
          </div>
          <h4 className="admin-label-bold text-sm uppercase mb-1">System Status</h4>
          <p className="admin-heading-md group-hover:scale-110 transition-transform origin-left">ACTIVE</p>
          <div className="mt-4 flex gap-1 group-hover:[&>div]:bg-black">
            <div className="h-4 w-1 bg-[var(--color-admin-text)] animate-bounce" style={{ animationDelay: '-0.1s' }}></div>
            <div className="h-4 w-1 bg-[var(--color-admin-text)] animate-bounce" style={{ animationDelay: '-0.3s' }}></div>
            <div className="h-4 w-1 bg-[var(--color-admin-text)] animate-bounce" style={{ animationDelay: '-0.5s' }}></div>
          </div>
        </div>
        <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:bg-[var(--color-admin-pink)] hover:text-white transition-colors group">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-4xl group-hover:scale-110 transition-transform">memory</span>
            <span className="bg-[var(--color-admin-text)] text-[var(--color-admin-surface)] px-2 py-1 text-xs admin-label-bold uppercase">LOAD_HIGH</span>
          </div>
          <h4 className="admin-label-bold text-sm uppercase mb-1">Cache Usage</h4>
          <p className="admin-heading-md group-hover:scale-110 transition-transform origin-left">14.2 TB / 20 TB</p>
          <div className="mt-4 h-2 bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)]">
            <div className="h-full bg-[var(--color-admin-text)] w-[71%] group-hover:bg-white transition-colors"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 mb-20">
        {/* Identity Node */}
        <section className="bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative mt-8 lg:mt-0">
          <div className="absolute -top-5 -left-4 bg-[var(--color-admin-yellow)] text-black border-4 border-[var(--color-admin-border)] px-4 py-1 admin-heading-md sticker-rotate-left z-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            PROFILE SETTINGS
          </div>
          <div className="space-y-6 mt-6">
            <div>
              <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">Primary Entity Name</label>
              <input required className="w-full bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-lg focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" type="text" value={formData.owner?.name || ""} onChange={e => handleOwnerChange("name", e.target.value)} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">Role Protocol</label>
                <input required className="w-full bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-lg focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" type="text" value={formData.owner?.role || ""} onChange={e => handleOwnerChange("role", e.target.value)} />
              </div>
              <div>
                <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">Base Coordinates</label>
                <input className="w-full bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-lg focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" type="text" value={formData.owner?.location || ""} onChange={e => handleOwnerChange("location", e.target.value)} />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">Comms Channel (Email)</label>
                <input required className="w-full bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-lg focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" type="email" value={formData.owner?.email || ""} onChange={e => handleOwnerChange("email", e.target.value)} />
              </div>
              <div>
                <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">Mobile Number</label>
                <input className="w-full bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-lg focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" type="tel" value={formData.owner?.mobile || ""} onChange={e => handleOwnerChange("mobile", e.target.value)} />
              </div>
            </div>
          </div>
        </section>

        {/* Digital Presence Node */}
        <section className="bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative mt-12 lg:mt-0">
          <div className="absolute -top-5 -right-4 bg-[var(--color-admin-pink)] text-white border-4 border-[var(--color-admin-border)] px-4 py-1 admin-heading-md sticker-rotate-right z-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            SOCIAL LINKS
          </div>
          <div className="space-y-6 mt-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-24 h-24 shrink-0 border-4 border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] p-1 relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group overflow-hidden">
                {formData.owner?.avatarUrl ? (
                  <>
                    <img alt="Avatar Profile" className="w-full h-full object-cover group-hover:opacity-80 transition-opacity" src={formData.owner.avatarUrl} />
                    <div className="absolute inset-0 bg-[var(--color-admin-text)]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                      <button 
                        type="button" 
                        onClick={async () => {
                          if (formData.owner?.avatarUrl) {
                            await deleteCloudinaryAsset(formData.owner.avatarUrl);
                            showAlert("Avatar removed successfully.", "success");
                          }
                          handleOwnerChange("avatarUrl", "");
                        }} 
                        className="bg-[var(--color-admin-error)] text-white font-label-bold uppercase p-2 flex items-center justify-center border-2 border-[var(--color-admin-text)] hover:scale-110 transition-transform"
                        title="Remove Avatar"
                      >
                        <span className="material-symbols-outlined text-[16px]">delete</span>
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full bg-[var(--color-admin-surface-container-high)] flex items-center justify-center">
                    <span className="material-symbols-outlined text-4xl text-[var(--color-admin-muted)]">person</span>
                  </div>
                )}
              </div>
              <div className="flex-grow w-full">
                <h4 className="admin-heading-md mb-2 text-[var(--color-admin-text)] uppercase">Avatar_Upload</h4>
                <CloudinaryUpload folder="general" onUploadSuccess={async (url) => {
                  if (formData.owner?.avatarUrl && formData.owner.avatarUrl !== url) {
                    await deleteCloudinaryAsset(formData.owner.avatarUrl);
                  }
                  handleOwnerChange("avatarUrl", url);
                }} />
                <p className="text-xs admin-label-bold text-[var(--color-admin-muted)] mt-2">ENCODING: PNG/JPG | 1024x1024</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 group">
                <div className="flex-grow w-full md:w-auto">
                  <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">GitHub Repository</label>
                  <input className="w-full bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-lg focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" type="text" value={formData.owner?.github || ""} onChange={e => handleOwnerChange("github", e.target.value)} />
                </div>
                <div className={`mt-2 md:mt-8 flex items-center gap-2 ${formData.owner?.github ? "bg-[var(--color-admin-mint)] text-black" : "bg-[var(--color-admin-surface-container-high)] text-[var(--color-admin-muted)]"} border-4 border-[var(--color-admin-border)] px-3 py-2 text-xs admin-label-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] whitespace-nowrap`}>
                  <span className="material-symbols-outlined text-[16px]">{formData.owner?.github ? "verified" : "warning"}</span>
                  {formData.owner?.github ? "ACTIVE" : "PENDING"}
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 group">
                <div className="flex-grow w-full md:w-auto">
                  <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">LinkedIn Uplink</label>
                  <input className="w-full bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-lg focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" placeholder="NOT_CONNECTED" type="text" value={formData.owner?.linkedin || ""} onChange={e => handleOwnerChange("linkedin", e.target.value)} />
                </div>
                <div className={`mt-2 md:mt-8 flex items-center gap-2 ${formData.owner?.linkedin ? "bg-[var(--color-admin-mint)] text-black" : "bg-[var(--color-admin-surface-container-high)] text-[var(--color-admin-muted)]"} border-4 border-[var(--color-admin-border)] px-3 py-2 text-xs admin-label-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] whitespace-nowrap`}>
                  <span className="material-symbols-outlined text-[16px]">{formData.owner?.linkedin ? "verified" : "warning"}</span>
                  {formData.owner?.linkedin ? "ACTIVE" : "PENDING"}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Profile Config Node */}
        <section className="lg:col-span-2 bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative mt-12 mb-4">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[var(--color-admin-blue)] text-black border-4 border-[var(--color-admin-border)] px-6 py-1 admin-heading-md whitespace-nowrap z-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            HERO IDENTITY DATA
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="md:col-span-2">
              <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">Hero Subtitle</label>
              <textarea className="w-full h-20 bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-md focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all resize-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" placeholder="Full-Stack Software Engineer..." value={formData.heroSubtitle || ""} onChange={e => setFormData({ ...formData, heroSubtitle: e.target.value })}></textarea>
            </div>
            <div>
              <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">WhoAmI Mission</label>
              <textarea className="w-full h-24 bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-md focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all resize-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" placeholder="Crafting scalable..." value={formData.whoamiMission || ""} onChange={e => setFormData({ ...formData, whoamiMission: e.target.value })}></textarea>
            </div>
            <div>
              <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">WhoAmI Philosophy</label>
              <textarea className="w-full h-24 bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-md focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all resize-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" placeholder="Code should be clean..." value={formData.whoamiPhilosophy || ""} onChange={e => setFormData({ ...formData, whoamiPhilosophy: e.target.value })}></textarea>
            </div>
            <div className="md:col-span-2">
              <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">WhoAmI Status</label>
              <input className="w-full bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-3 admin-body-lg focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" type="text" placeholder="Open to creating..." value={formData.whoamiStatus || ""} onChange={e => setFormData({ ...formData, whoamiStatus: e.target.value })} />
            </div>
          </div>
        </section>

        {/* Neural Core Config Node */}
        <section className="lg:col-span-2 bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] relative mt-12 mb-8">
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[var(--color-admin-mint)] text-black border-4 border-[var(--color-admin-border)] px-6 py-1 admin-heading-md whitespace-nowrap z-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            SYSTEM CONFIGURATION
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
            <div className="lg:col-span-2">
              <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">AI Context (System Prompt)</label>
              <textarea className="w-full h-32 bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] p-4 admin-body-md focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all resize-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6" placeholder="ENTER AI BEHAVIOR CONTEXT..." value={formData.aiResumeContext || ""} onChange={e => setFormData({ ...formData, aiResumeContext: e.target.value })}></textarea>
              
              <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">Terminal Boot Sequence (One per line)</label>
              <textarea className="w-full h-32 bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] p-4 admin-body-md focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all resize-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mb-6" placeholder="vyp-terminal — version 2.0.0..." value={formData.terminalBootLines?.join('\n') || ""} onChange={e => setFormData({ ...formData, terminalBootLines: e.target.value ? e.target.value.split('\n') : [] })}></textarea>

              <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">Terminal Welcome Message (One per line)</label>
              <textarea className="w-full h-32 bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] p-4 admin-body-md focus:outline-none focus:border-[var(--color-admin-mint)] focus:shadow-[4px_4px_0px_0px_var(--color-admin-mint)] transition-all resize-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" placeholder="[VYP]\nHi! I'm Vivek's AI Assistant..." value={formData.terminalWelcomeMessage?.join('\n') || ""} onChange={e => setFormData({ ...formData, terminalWelcomeMessage: e.target.value ? e.target.value.split('\n') : [] })}></textarea>
            </div>
            <div className="flex flex-col gap-6">
              <div>
                <label className="block admin-label-bold uppercase text-sm mb-2 text-[var(--color-admin-text)]">Resume (PDF)</label>
                {!formData.resumeUrl ? (
                  <div className="border-4 border-dashed border-[var(--color-admin-border)] p-6 flex flex-col items-center justify-center bg-[var(--color-admin-surface-container-high)] hover:bg-[var(--color-admin-surface-container)] transition-colors min-h-40 group">
                    <CloudinaryUpload folder="general" type="pdf" buttonText="UPLOAD RESUME" onUploadSuccess={(url) => {
                      setFormData({ ...formData, resumeUrl: url });
                    }} />
                    <p className="text-[10px] uppercase text-[var(--color-admin-muted)] mt-4 text-center admin-label-bold">MAX_CAPACITY: 15MB</p>
                  </div>
                ) : (
                  <div className="border-4 border-[var(--color-admin-border)] p-6 flex flex-col items-center justify-center bg-[var(--color-admin-yellow)] text-black transition-colors min-h-40 relative shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                    <span className="material-symbols-outlined text-4xl mb-2">description</span>
                    <span className="admin-label-bold uppercase text-sm mb-4">Resume Active</span>
                    <div className="flex flex-col sm:flex-row gap-4 w-full mt-4">
                      <a href={formData.resumeUrl} target="_blank" rel="noopener noreferrer" className="bg-black text-[var(--color-admin-yellow)] px-4 py-2 admin-label-bold uppercase text-xs hover:bg-black/80 transition-colors flex items-center justify-center gap-2 border-2 border-black w-full sm:w-auto">
                        <span className="material-symbols-outlined text-[16px]">visibility</span> View PDF
                      </a>
                      <button 
                        type="button" 
                        onClick={() => {
                          showAlert("Resume marked for removal. Click Save to apply changes.", "success");
                          setFormData({ ...formData, resumeUrl: "" });
                        }}
                        className="bg-[var(--color-admin-error)] text-white px-4 py-2 admin-label-bold uppercase text-xs hover:bg-[var(--color-admin-error)]/90 transition-colors flex items-center justify-center gap-2 border-2 border-black w-full sm:w-auto"
                        title="Remove Resume"
                      >
                        <span className="material-symbols-outlined text-[16px]">delete</span> Remove
                      </button>
                    </div>
                  </div>
                )}
              </div>
              <div className="bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] mt-auto">
                <h5 className="admin-label-bold text-xs mb-2 text-[var(--color-admin-yellow)] uppercase">SYSTEM NOTES:</h5>
                <p className="text-xs leading-relaxed italic text-[var(--color-admin-muted)]">Updating the AI training data will restart the context for all public-facing interfaces. Responses might fluctuate during the update phase.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer / Commit Actions */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 border-t-4 border-[var(--color-admin-border)] pt-12 relative mb-8">
        <div className="flex items-end gap-4">
          <div className="w-32 h-32 relative">
             <img alt="Digital Tree Mascot" className="w-full h-full object-contain filter drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]" src="/images/admin/digital-tree.png" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          </div>
          <div className="hidden md:block mb-4">
            <p className="admin-label-bold text-[var(--color-admin-muted)] text-xs uppercase tracking-tighter mb-2">DATA STREAMING FROM SERVER</p>
            <div className="flex gap-1 mt-1">
              <div className="w-2 h-2 bg-[var(--color-admin-mint)] animate-[bounce_1s_infinite]"></div>
              <div className="w-2 h-2 bg-[var(--color-admin-mint)] opacity-50 animate-[bounce_1s_infinite]" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-2 bg-[var(--color-admin-mint)] opacity-20 animate-[bounce_1s_infinite]" style={{ animationDelay: '0.4s' }}></div>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row items-center gap-6 bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] w-full md:w-auto relative z-20">
          <div className="flex items-center gap-4">
            <img alt="System Validator Bird" className="w-16 h-16 animate-[float-animation_3s_ease-in-out_infinite]" src="/images/admin/cyborg-bird.png" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            <div>
              <p className="admin-label-bold text-xs text-[var(--color-admin-muted)] uppercase">SYSTEM CHECK</p>
              <p className="admin-body-md text-sm uppercase">Status: <span className="text-[var(--color-admin-mint)] font-bold">{isLoading ? "SAVING..." : "READY"}</span></p>
            </div>
          </div>
          <button type="submit" disabled={isLoading} className="bg-[var(--color-admin-mint)] text-black border-4 border-[var(--color-admin-border)] px-8 py-4 admin-heading-md uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:scale-95 disabled:opacity-50 w-full sm:w-auto text-center justify-center">
            {isLoading ? "SAVING..." : "SAVE CONFIGURATION"}
          </button>
        </div>
      </div>
    </form>
  );
}
