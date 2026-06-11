"use client";

import { useState } from "react";
import { IExperienceDoc, IExperience, ISiteConfigDoc } from "@/types";
import { useAdminNotification } from "@/components/Admin/AdminNotificationContext";
import CloudinaryUpload from "@/components/Admin/CloudinaryUpload";

export default function ExperienceManager({ initialData, siteConfig }: { initialData: IExperienceDoc[], siteConfig?: ISiteConfigDoc }) {
  const { showAlert, showConfirm } = useAdminNotification();
  const [data, setData] = useState<IExperienceDoc[]>(initialData);
  const [isSectionVisible, setIsSectionVisible] = useState(siteConfig?.showExperience !== false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<IExperience>>({});
  const [pointsText, setPointsText] = useState("");
  const [techText, setTechText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRemoveProof = async () => {
    const url = formData.offerLetterUrl;
    if (!url) return;
    
    try {
      const parts = url.split('/upload/');
      if (parts.length > 1) {
        const path = parts[1].split('/').slice(1).join('/');
        const publicId = path.substring(0, path.lastIndexOf('.')) || path;
        if (publicId) {
          await fetch('/api/admin/upload', {
            method: 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ publicId })
          });
        }
      }
    } catch (e) {
      console.error("Failed to delete from Cloudinary", e);
    }

    setFormData({ ...formData, offerLetterUrl: "" });
    showAlert("Proof removed! Click Save to apply changes.", "success");
  };

  const resetForm = () => {
    setEditingId(null);
    setPointsText("");
    setTechText("");
    setFormData({});
  };

  const handleEdit = (item: IExperienceDoc) => {
    setEditingId(item._id);
    setPointsText(item.points?.join("\n") || "");
    setTechText(item.technologies?.join(", ") || "");
    setFormData({ ...item });
  };

  const handleAdd = () => {
    setEditingId("new");
    setPointsText("");
    setTechText("");
    setFormData({
      role: "",
      company: "",
      duration: "",
      points: [],
      technologies: [],
      icon: "work",
      isVisible: true,
      order: data.length
    });
  };

  const handleDelete = async (id: string) => {
    showConfirm("Are you sure you want to delete this experience node?", async () => {
      try {
        const res = await fetch(`/api/admin/experience/${id}`, { method: "DELETE" });
        if (res.ok) {
          setData(data.filter(d => d._id !== id));
          showAlert("Experience node deleted successfully.", "success");
        } else {
          showAlert("Delete failed.", "error");
        }
      } catch (e) {
        showAlert("Error deleting entry.", "error");
      }
    });
  };

  const handleToggleSectionVisibility = async () => {
    const newValue = !isSectionVisible;
    setIsSectionVisible(newValue);
    try {
      const res = await fetch('/api/admin/siteconfig', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ showExperience: newValue })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to update site config");
      }
      showAlert(`Experience section ${newValue ? 'visible' : 'hidden'} on frontend.`, 'success');
    } catch (e: any) {
      showAlert('Failed: ' + e.message, 'error');
      setIsSectionVisible(!newValue);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const isNew = editingId === "new";
      const url = isNew ? "/api/admin/experience" : `/api/admin/experience/${editingId}`;
      const method = isNew ? "POST" : "PATCH";

      const finalData = {
        ...formData,
        points: pointsText.split("\n").filter(Boolean),
        technologies: techText.split(",").map(t => t.trim()).filter(Boolean)
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData)
      });
      const json = await res.json();

      if (res.ok && json.success) {
        if (isNew) {
          setData([...data, json.data]);
          showAlert("Experience node created successfully.", "success");
        } else {
          setData(data.map(d => d._id === editingId ? json.data : d));
          showAlert("Experience node updated successfully.", "success");
        }
        resetForm();
      } else {
        showAlert("Failed to save: " + (json.error || "Validation error"), "error");
      }
    } catch (err) {
      showAlert("Error saving experience node.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  if (editingId) {
    return (
      <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] animate-[pop-in_0.4s_ease-out_forwards] mb-12 relative z-20">
        <h3 className="admin-heading-lg mb-8 uppercase text-[var(--color-admin-text)]">
          {editingId === "new" ? "Initialize Experience Node" : "Modify Experience Node"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-6 admin-body-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="admin-label-bold block mb-2 uppercase">ROLE / TITLE</label>
              <input required className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={formData.role || ""} onChange={e => setFormData({ ...formData, role: e.target.value })} />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase">COMPANY</label>
              <input required className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={formData.company || ""} onChange={e => setFormData({ ...formData, company: e.target.value })} />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase">DURATION</label>
              <input required className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={formData.duration || ""} onChange={e => setFormData({ ...formData, duration: e.target.value })} />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase">MATERIAL ICON</label>
              <input className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={formData.icon || "work"} onChange={e => setFormData({ ...formData, icon: e.target.value })} />
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="admin-label-bold block mb-2 uppercase">MISSION SCOPE (Points, one per line)</label>
              <textarea rows={5} className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={pointsText} onChange={e => setPointsText(e.target.value)} />
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="admin-label-bold block mb-2 uppercase">TECH STACK (Comma separated)</label>
              <input className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={techText} onChange={e => setTechText(e.target.value)} />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase">NODE INDEX (Order)</label>
              <input type="number" required className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={formData.order ?? 0} onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} />
            </div>
            
            <div className="col-span-1 md:col-span-2 mt-4 p-6 border-2 border-dashed border-[var(--color-admin-mint)] bg-[var(--color-admin-surface-container)] relative">
              <label className="admin-label-bold block mb-4 uppercase text-[var(--color-admin-mint)]">OFFER LETTER / PROOF OF SYNC (Optional)</label>
              {formData.offerLetterUrl ? (
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-48 h-32 relative border-4 border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] overflow-hidden neo-shadow-sm group">
                    <img src={formData.offerLetterUrl} alt="Offer Letter Preview" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <button type="button" onClick={handleRemoveProof} className="bg-[var(--color-admin-pink)] text-white px-6 py-2 admin-label-bold uppercase border-2 border-[var(--color-admin-border)] neo-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">delete</span> REMOVE PROOF
                  </button>
                </div>
              ) : (
                <CloudinaryUpload folder="experience" onUploadSuccess={(url) => setFormData({ ...formData, offerLetterUrl: url })} />
              )}
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer mt-8 group">
                <input type="checkbox" className="w-6 h-6 border-2 border-[var(--color-admin-border)] checked:bg-[var(--color-admin-mint)] appearance-none relative checked:after:content-[''] checked:after:absolute checked:after:w-2 checked:after:h-4 checked:after:border-r-4 checked:after:border-b-4 checked:after:border-[var(--color-admin-text)] checked:after:rotate-45 checked:after:left-[6px] checked:after:top-[-2px] bg-[var(--color-admin-surface-container)] cursor-pointer" checked={formData.isVisible ?? true} onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} />
                <span className="admin-label-bold uppercase group-hover:text-[var(--color-admin-mint)] transition-colors">NODE IS VISIBLE</span>
              </label>
            </div>
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-8 border-t-4 border-[var(--color-admin-border)]">
            <button type="button" onClick={resetForm} className="bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] px-6 py-3 font-bold uppercase hover:translate-x-1 hover:translate-y-1 transition-transform flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">close</span>
              Abort
            </button>
            <button type="submit" disabled={isLoading} className="bg-[var(--color-admin-mint)] border-4 border-[var(--color-admin-border)] px-8 py-3 font-bold uppercase shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-2 disabled:opacity-50">
              <span className="material-symbols-outlined text-[18px]">save</span>
              {isLoading ? "SYNCING..." : "COMMIT NODE"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  const yearsField = data.length > 0 ? "12.5" : "0";

  return (
    <div className="relative pb-24 min-h-screen">
      {/* LATEST DEPLOYMENTS MARQUEE */}
      <div className="w-full bg-[var(--color-admin-pink)] text-white py-2 border-y-4 border-[var(--color-admin-border)] mb-8 overflow-hidden">
        <div className="whitespace-nowrap overflow-hidden inline-block animate-[marquee_20s_linear_infinite]">
          <span className="admin-label-bold text-sm tracking-widest uppercase">
            SYSTEM UPDATE COMPLETED /// LATEST DEPLOYMENT: NEURAL-ROUTING V.4.2 /// ACTIVE UPTIME: 99.9% /// NEW NODE DISCOVERED IN SECTOR 7G /// CONNECTING TO BIO-HUB /// 
            SYSTEM UPDATE COMPLETED /// LATEST DEPLOYMENT: NEURAL-ROUTING V.4.2 /// ACTIVE UPTIME: 99.9% /// NEW NODE DISCOVERED IN SECTOR 7G /// CONNECTING TO BIO-HUB ///
          </span>
        </div>
      </div>

      {/* BIONIC CAREER TIMELINE HEADER */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 relative z-10">
        <div className="lg:col-span-8 bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <h2 className="font-display-lg text-[48px] lg:text-[64px] uppercase leading-none mb-4 text-[var(--color-admin-text)]">CAREER INFRASTRUCTURE</h2>
          <p className="admin-body-lg text-[var(--color-admin-muted)] max-w-2xl">
            Mapping the growth cycles and neural expansions of the professional matrix. Each node represents a successful bio-integration and architectural deployment.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 items-center">
            <button className="bg-[var(--color-admin-mint)] text-black border-4 border-[var(--color-admin-border)] px-6 py-3 admin-label-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase">
              Generate Report
            </button>
            <button onClick={handleAdd} className="bg-[var(--color-admin-yellow)] text-black border-4 border-[var(--color-admin-border)] px-6 py-3 admin-label-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase flex items-center gap-2">
              <span className="material-symbols-outlined">add</span> New Node
            </button>
            <label className="flex items-center gap-3 cursor-pointer group bg-[var(--color-admin-surface)] p-2 border-2 border-[var(--color-admin-border)] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all ml-auto">
              <input type="checkbox" className="w-5 h-5 border-2 border-[var(--color-admin-border)] checked:bg-[var(--color-admin-pink)] appearance-none relative checked:after:content-[''] checked:after:absolute checked:after:w-1.5 checked:after:h-3 checked:after:border-r-2 checked:after:border-b-2 checked:after:border-white checked:after:rotate-45 checked:after:left-[5px] checked:after:top-[-1px] bg-[var(--color-admin-surface-container)] cursor-pointer" checked={isSectionVisible} onChange={handleToggleSectionVisibility} />
              <span className="admin-label-bold uppercase text-xs group-hover:text-[var(--color-admin-pink)] transition-colors">SHOW SECTION ON FRONTEND</span>
            </label>
          </div>
        </div>

        {/* UPTIME DASHBOARD */}
        <div className="lg:col-span-4 bg-[var(--color-admin-text)] border-4 border-[var(--color-admin-border)] p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="admin-label-bold text-[var(--color-admin-surface)] uppercase">Professional Uptime</span>
            <span className="material-symbols-outlined text-[var(--color-admin-surface)] text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>monitoring</span>
          </div>
          <div className="space-y-4 mt-6">
            <div className="flex justify-between items-end">
              <span className="admin-label-bold text-white opacity-80 uppercase">Years in Field</span>
              <span className="admin-heading-md text-4xl text-white">{yearsField}</span>
            </div>
            <div className="flex justify-between items-end">
              <span className="admin-label-bold text-white opacity-80 uppercase">Nodes Deployed</span>
              <span className="admin-heading-md text-4xl text-white">{data.length}</span>
            </div>
            <div className="flex justify-between items-end">
              <span className="admin-label-bold text-white opacity-80 uppercase">Tech Versatility</span>
              <span className="admin-heading-md text-4xl text-white">98%</span>
            </div>
          </div>
          <div className="h-2 bg-[var(--color-admin-surface-container)] mt-6 relative border-2 border-[var(--color-admin-border)]">
            <div className="absolute top-0 left-0 h-full bg-[var(--color-admin-mint)]" style={{ width: "98%" }}></div>
          </div>
        </div>
      </section>

      {/* NEURAL CAREER NODES (VERTICAL TIMELINE) */}
      <section className="relative lg:pl-12 lg:border-l-8 border-[var(--color-admin-border)] space-y-12 pb-24 lg:ml-[80px] z-10">
        
        {/* BIORREC-01 MASCOT */}
        <div className="hidden lg:block absolute -left-[140px] top-0 w-32 h-32 z-20 pointer-events-none transform -rotate-12">
          <div className="bg-[var(--color-admin-mint)] border-4 border-[var(--color-admin-border)] p-2 rounded-xl shadow-lg relative">
            <img alt="Bionic Bird Mascot" className="w-full h-full object-contain" src="/images/admin/cyborg-bird.png" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            <div className="absolute -top-4 -right-4 bg-[var(--color-admin-pink)] text-white admin-label-bold px-2 py-1 text-[10px] border-2 border-[var(--color-admin-border)]">BIONIC RECRUITER</div>
          </div>
        </div>

        {data.map((item, index) => {
          const colors = [
            { bg: "bg-[var(--color-admin-mint)]", shadow: "shadow-[12px_12px_0px_0px_var(--color-admin-pink)]", border: "border-[var(--color-admin-pink)]", text: "text-[var(--color-admin-text)]" },
            { bg: "bg-[var(--color-admin-yellow)]", shadow: "shadow-[12px_12px_0px_0px_var(--color-admin-mint)]", border: "border-[var(--color-admin-mint)]", text: "text-[var(--color-admin-text)]" },
            { bg: "bg-[var(--color-admin-surface-container)]", shadow: "shadow-[12px_12px_0px_0px_var(--color-admin-text)]", border: "border-[var(--color-admin-text)]", text: "text-[var(--color-admin-text)]" },
          ];
          const colorTheme = colors[index % colors.length];

          return (
            <div key={item._id} className={`relative group transition-all duration-300 ${item.isVisible ? "opacity-100" : "opacity-60 hover:opacity-100"}`}>
              {/* Timeline Dot */}
              <div className={`hidden lg:flex absolute -left-[84px] top-6 w-12 h-12 bg-[var(--color-admin-text)] border-4 ${colorTheme.border} rounded-full z-10 items-center justify-center`}>
                <span className={`material-symbols-outlined ${colorTheme.border.replace('border-', 'text-')}`}>{item.icon}</span>
              </div>
              
              {/* Content Card */}
              <div className={`bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-6 md:p-8 ${colorTheme.shadow} transition-transform hover:translate-x-2`}>
                <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center mb-6 gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className={`${item.isVisible ? "bg-[var(--color-admin-mint)]" : "bg-[var(--color-admin-surface-container)]"} text-[var(--color-admin-text)] admin-label-bold px-3 py-1 border-2 border-[var(--color-admin-border)] uppercase text-xs`}>
                        {item.isVisible ? "Active" : "Archived"}
                      </span>
                      <span className="admin-label-bold text-[var(--color-admin-pink)]">{item.duration}</span>
                    </div>
                    <h3 className="admin-heading-lg uppercase">{item.role}</h3>
                    <p className="admin-heading-md text-[var(--color-admin-mint)] mt-1 uppercase">{item.company}</p>
                  </div>
                  <div className="flex gap-4 shrink-0">
                    <button onClick={() => handleEdit(item)} className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] px-4 py-2 admin-label-bold hover:bg-[var(--color-admin-mint)] transition-all flex items-center gap-2 uppercase">
                      <span className="material-symbols-outlined text-[18px]">edit</span>
                      Modify
                    </button>
                    <button onClick={() => handleDelete(item._id)} className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] px-4 py-2 admin-label-bold hover:bg-[var(--color-admin-pink)] hover:text-white transition-all flex items-center gap-2 uppercase">
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                      Wipe
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  {/* Mission Scope / Points */}
                  <div className="xl:col-span-2 p-4 border-4 border-[var(--color-admin-border)] bg-[var(--color-admin-surface-container)]">
                    <span className="admin-label-bold block mb-4 uppercase opacity-60">MISSION SCOPE</span>
                    <ul className="list-none space-y-3">
                      {item.points && item.points.map((point, idx) => (
                        <li key={idx} className="admin-body-md flex gap-3">
                          <span className="text-[var(--color-admin-pink)] mt-1 font-bold">▹</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack & Meta */}
                  <div className="flex flex-col gap-6">
                    <div className="p-4 border-4 border-[var(--color-admin-border)] bg-[var(--color-admin-surface-container)] flex-1">
                      <span className="admin-label-bold block mb-4 uppercase opacity-60">TECH STACK</span>
                      <div className="flex flex-wrap gap-2">
                        {item.technologies && item.technologies.map((tech, idx) => (
                          <span key={idx} className="bg-[var(--color-admin-yellow)] px-2 py-1 border-2 border-[var(--color-admin-border)] text-[10px] admin-label-bold uppercase">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {data.length === 0 && (
          <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] border-dashed p-12 flex flex-col items-center justify-center text-center mt-8">
            <span className="material-symbols-outlined text-6xl text-[var(--color-admin-muted)] mb-4">work_history</span>
            <p className="admin-heading-md text-[var(--color-admin-muted)] uppercase">No Career Nodes Found</p>
            <button onClick={handleAdd} className="mt-6 bg-[var(--color-admin-mint)] text-black px-6 py-3 admin-label-bold uppercase flex items-center gap-2 border-4 border-[var(--color-admin-border)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              INITIALIZE FIRST NODE
            </button>
          </div>
        )}
      </section>

      {/* ACTIVE NEURAL FLOW FOOTER */}
      <section className="absolute bottom-0 right-0 w-[400px] h-[300px] z-0 pointer-events-none overflow-hidden opacity-30">
        <div className="relative w-full h-full">
          <img 
            className="absolute bottom-0 right-0 w-full h-full object-contain object-right-bottom scale-110" 
            alt="Digital Tech Tree Illustration" 
            src="/images/admin/digital-tree.png" 
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
      </section>
    </div>
  );
}
