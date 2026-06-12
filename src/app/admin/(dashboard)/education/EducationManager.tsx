"use client";

import { useState } from "react";
import { IEducationDoc, IEducation, ISiteConfigDoc } from "@/types";
import { useAdminNotification } from "@/components/Admin/AdminNotificationContext";

export default function EducationManager({ initialData, siteConfig }: { initialData: IEducationDoc[], siteConfig?: ISiteConfigDoc }) {
  const { showAlert, showConfirm } = useAdminNotification();
  const [data, setData] = useState<IEducationDoc[]>(initialData);
  const [isSectionVisible, setIsSectionVisible] = useState(siteConfig?.showEducation !== false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<IEducation>>({});
  const [courseworkText, setCourseworkText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setCourseworkText("");
    setFormData({});
  };

  const handleEdit = (item: IEducationDoc) => {
    setEditingId(item._id);
    setCourseworkText(item.coursework?.join(", ") || "");
    setFormData({ ...item });
  };

  const handleAdd = () => {
    setEditingId("new");
    setCourseworkText("");
    setFormData({
      degree: "",
      institution: "",
      duration: "",
      grade: "",
      coursework: [],
      icon: "school",
      isVisible: true,
      order: data.length
    });
  };

  const handleDelete = async (id: string) => {
    showConfirm("Are you sure you want to delete this education entry?", async () => {
      try {
        const res = await fetch(`/api/admin/education/${id}`, { method: "DELETE" });
        if (res.ok) {
          setData(data.filter(d => d._id !== id));
          showAlert("Education entry deleted successfully.", "success");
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
        body: JSON.stringify({ showEducation: newValue })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to update site config");
      }
      showAlert(`Education section ${newValue ? 'visible' : 'hidden'} on frontend.`, 'success');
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
      const url = isNew ? "/api/admin/education" : `/api/admin/education/${editingId}`;
      const method = isNew ? "POST" : "PATCH";

      const finalData = {
        ...formData,
        coursework: courseworkText.split(",").map(t => t.trim()).filter(Boolean)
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
          showAlert("Education entry created successfully.", "success");
        } else {
          setData(data.map(d => d._id === editingId ? json.data : d));
          showAlert("Education entry updated successfully.", "success");
        }
        resetForm();
      } else {
        showAlert("Failed to save: " + (json.error || "Validation error"), "error");
      }
    } catch (err) {
      showAlert("Error saving education.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  if (editingId) {
    return (
      <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-8 relative neo-shadow mt-8 animate-[pop-in_0.4s_ease-out_forwards]">
        <div className="absolute top-0 right-0 p-4">
          <span className="material-symbols-outlined text-[var(--color-admin-text)] opacity-50 animate-pulse">terminal</span>
        </div>
        <h2 className="admin-heading-xl text-[var(--color-admin-text)] uppercase mb-8 transition-colors">
          {editingId === "new" ? "Initiate Education Sync" : "Modify Neural Node"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="admin-label-bold text-[var(--color-admin-text)] uppercase text-xs">Degree Title</label>
              <input required className="bg-[var(--color-admin-surface-container)] text-[var(--color-admin-text)] border-4 border-[var(--color-admin-border)] p-4 admin-body-md focus:border-[var(--color-admin-mint)] outline-none" placeholder="E.G. QUANTUM COMPUTING 101" value={formData.degree || ""} onChange={e => setFormData({ ...formData, degree: e.target.value })} />
            </div>
            <div className="flex flex-col gap-2">
              <label className="admin-label-bold text-[var(--color-admin-text)] uppercase text-xs">Knowledge Source (Institution)</label>
              <input required className="bg-[var(--color-admin-surface-container)] text-[var(--color-admin-text)] border-4 border-[var(--color-admin-border)] p-4 admin-body-md focus:border-[var(--color-admin-yellow)] outline-none" placeholder="SELECT NEURAL PROVIDER" value={formData.institution || ""} onChange={e => setFormData({ ...formData, institution: e.target.value })} />
            </div>
            <div className="flex flex-col gap-2">
              <label className="admin-label-bold text-[var(--color-admin-text)] uppercase text-xs">Duration</label>
              <input required className="bg-[var(--color-admin-surface-container)] text-[var(--color-admin-text)] border-4 border-[var(--color-admin-border)] p-4 admin-body-md focus:border-[var(--color-admin-pink)] outline-none" placeholder="2021-2023" value={formData.duration || ""} onChange={e => setFormData({ ...formData, duration: e.target.value })} />
            </div>
            <div className="flex flex-col gap-2">
              <label className="admin-label-bold text-[var(--color-admin-text)] uppercase text-xs">Grade / Evaluation</label>
              <input required className="bg-[var(--color-admin-surface-container)] text-[var(--color-admin-text)] border-4 border-[var(--color-admin-border)] p-4 admin-body-md focus:border-[var(--color-admin-mint)] outline-none" placeholder="A+ / 4.0" value={formData.grade || ""} onChange={e => setFormData({ ...formData, grade: e.target.value })} />
            </div>
            <div className="flex flex-col gap-2 md:col-span-2">
              <label className="admin-label-bold text-[var(--color-admin-text)] uppercase text-xs">Neural Sync Focus (Coursework - Comma Separated)</label>
              <textarea className="bg-[var(--color-admin-surface-container)] text-[var(--color-admin-text)] border-4 border-[var(--color-admin-border)] p-4 admin-body-md focus:border-[var(--color-admin-yellow)] outline-none" placeholder="DESCRIBE THE CORE DATA BLOCKS TO BE SYNCED..." rows={3} value={courseworkText} onChange={e => setCourseworkText(e.target.value)}></textarea>
            </div>
            <div className="flex flex-col gap-2">
              <label className="admin-label-bold text-[var(--color-admin-text)] uppercase text-xs">Material Icon</label>
              <input className="bg-[var(--color-admin-surface-container)] text-[var(--color-admin-text)] border-4 border-[var(--color-admin-border)] p-4 admin-body-md focus:border-[var(--color-admin-pink)] outline-none" placeholder="school" value={formData.icon || "school"} onChange={e => setFormData({ ...formData, icon: e.target.value })} />
            </div>
            <div className="flex flex-col gap-2">
              <label className="admin-label-bold text-[var(--color-admin-text)] uppercase text-xs">Chronological Order</label>
              <input type="number" required className="bg-[var(--color-admin-surface-container)] text-[var(--color-admin-text)] border-4 border-[var(--color-admin-border)] p-4 admin-body-md focus:border-[var(--color-admin-mint)] outline-none" value={formData.order ?? 0} onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-3 cursor-pointer mt-5 group">
                <div className="relative flex items-center justify-center">
                  <input type="checkbox" className="peer sr-only" checked={formData.isVisible ?? true} onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} />
                  <div className="w-8 h-8 border-4 border-[var(--color-admin-mint)] bg-[var(--color-admin-surface-container)] peer-checked:bg-[var(--color-admin-mint)] transition-colors"></div>
                  <span className="material-symbols-outlined absolute text-black opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
                </div>
                <span className="admin-label-bold text-[var(--color-admin-text)] group-hover:text-[var(--color-admin-pink)] transition-colors">IS VISIBLE NODE</span>
              </label>
            </div>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row justify-end gap-4">
            <button type="button" onClick={resetForm} className="bg-[var(--color-admin-surface)] w-full sm:w-auto justify-center text-[var(--color-admin-text)] admin-heading-md uppercase px-8 py-3 border-4 border-[var(--color-admin-border)] neo-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-2">
              CANCEL
            </button>
            <button type="submit" disabled={isLoading} className="bg-[var(--color-admin-mint)] w-full sm:w-auto justify-center text-[var(--color-admin-text)] admin-heading-md uppercase px-8 py-3 border-4 border-[var(--color-admin-border)] neo-shadow hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-4 disabled:opacity-50 disabled:cursor-not-allowed">
              {isLoading ? "SYNCING..." : "EXECUTE SYNC"} <span className="material-symbols-outlined">bolt</span>
            </button>
          </div>
        </form>
        {/* Cyborg Bird Mascot Sticker */}
        <div className="absolute -top-6 -left-6 parallax-sticker bg-[var(--color-admin-pink)] border-4 border-[var(--color-admin-border)] p-3 flex flex-col items-center neo-shadow z-20 sticker-rotate-left">
          <span className="material-symbols-outlined text-white text-4xl">cruelty_free</span>
          <span className="text-white admin-label-bold text-[10px] mt-1">BIO-UNIT-01</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* System Status Marquee */}
      <div className="bg-black text-[var(--color-admin-mint)] py-2 border-4 border-[var(--color-admin-border)] overflow-hidden relative z-10 mb-8 mt-4 -mx-2 md:mx-0 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        <div className="flex whitespace-nowrap animate-[marquee_30s_linear_infinite] w-fit">
          <div className="flex gap-20 px-10 admin-label-bold shrink-0">
            <span>SYSTEM STATUS: OPTIMAL</span>
            <span>NEURAL SYNC: 98.4%</span>
            <span>KNOWLEDGE SEEDS PLANTED: {data.length * 128}</span>
            <span>ACADEMIC NODES ACTIVE: {data.length}</span>
          </div>
          <div className="flex gap-20 px-10 admin-label-bold shrink-0">
            <span>SYSTEM STATUS: OPTIMAL</span>
            <span>NEURAL SYNC: 98.4%</span>
            <span>KNOWLEDGE SEEDS PLANTED: {data.length * 128}</span>
            <span>ACADEMIC NODES ACTIVE: {data.length}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-12">
        {/* Knowledge Stats Dashboard */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-6 neo-shadow relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <h3 className="admin-heading-md uppercase">Cognitive Expansion</h3>
              <span className="material-symbols-outlined text-[var(--color-admin-mint)] text-4xl">bolt</span>
            </div>
            <div className="text-6xl admin-heading-xl mb-4 text-[var(--color-admin-text)]">84%</div>
            <div className="w-full h-8 border-4 border-[var(--color-admin-border)] bg-[var(--color-admin-surface-container)] p-1">
              <div className="h-full bg-[var(--color-admin-mint)] transition-all duration-1000" style={{ width: "84%" }}></div>
            </div>
            <div className="mt-2 text-xs admin-label-bold uppercase opacity-60">Syncing to next neural level...</div>
            <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <span className="material-symbols-outlined text-[120px]">neurology</span>
            </div>
          </div>
          
          <div className="bg-[var(--color-admin-yellow)] border-4 border-[var(--color-admin-border)] p-6 neo-shadow relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <h3 className="admin-heading-md uppercase">Degrees Synced</h3>
              <span className="material-symbols-outlined text-[var(--color-admin-text)] text-4xl opacity-80">school</span>
            </div>
            <div className="text-6xl admin-heading-xl mb-4">{data.length < 10 ? `0${data.length}` : data.length}</div>
            <div className="flex gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className={`w-6 h-6 border-2 border-[var(--color-admin-border)] ${i < data.length ? "bg-[var(--color-admin-text)]" : "bg-[var(--color-admin-surface)] opacity-40"}`}></div>
              ))}
            </div>
            <div className="mt-4 text-xs admin-label-bold uppercase opacity-80">Academic sequence tracking</div>
          </div>

          <div className="bg-[var(--color-admin-pink)] border-4 border-[var(--color-admin-border)] p-6 neo-shadow relative overflow-hidden text-white group">
            <div className="flex justify-between items-start mb-4">
              <h3 className="admin-heading-md uppercase">Neural Credits</h3>
              <span className="material-symbols-outlined text-white text-4xl">token</span>
            </div>
            <div className="text-6xl admin-heading-xl mb-4">4.2K</div>
            <div className="flex items-center gap-2">
              <span className="bg-white text-[var(--color-admin-pink)] px-2 py-1 admin-label-bold text-xs uppercase">LEGENDARY RANK</span>
            </div>
            <div className="absolute top-0 right-0 p-2 bg-[var(--color-admin-yellow)] text-[var(--color-admin-text)] admin-label-bold text-[10px] border-4 border-[var(--color-admin-border)] sticker-rotate-left">TOP 1% SYNCER</div>
          </div>
        </section>

        {/* Academic Nodes Section */}
        <section>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
            <h2 className="admin-heading-xl uppercase tracking-tighter hover:text-[var(--color-admin-mint)] transition-colors glitch-text">Academic Nodes</h2>
            <div className="flex flex-wrap items-center gap-4">
              <button onClick={handleAdd} className="bg-[var(--color-admin-surface)] w-full sm:w-auto justify-center border-4 border-[var(--color-admin-border)] px-6 py-3 admin-label-bold uppercase hover:bg-[var(--color-admin-mint)] active:translate-y-1 transition-all flex items-center gap-2 neo-shadow-sm">
                INITIATE NEW <span className="material-symbols-outlined">add</span>
              </button>
              <label className="flex items-center gap-3 cursor-pointer group bg-[var(--color-admin-surface)] p-2 border-2 border-[var(--color-admin-border)] neo-shadow-sm hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all h-[52px]">
                <input type="checkbox" className="w-5 h-5 border-2 border-[var(--color-admin-border)] checked:bg-[var(--color-admin-pink)] appearance-none relative checked:after:content-[''] checked:after:absolute checked:after:w-1.5 checked:after:h-3 checked:after:border-r-2 checked:after:border-b-2 checked:after:border-white checked:after:rotate-45 checked:after:left-[5px] checked:after:top-[-1px] bg-[var(--color-admin-surface-container)] cursor-pointer" checked={isSectionVisible} onChange={handleToggleSectionVisibility} />
                <span className="admin-label-bold uppercase text-xs group-hover:text-[var(--color-admin-pink)] transition-colors">SHOW SECTION ON FRONTEND</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 relative">
            {data.map((item, i) => (
              <div key={item._id} className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] flex flex-col md:flex-row neo-shadow hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all group animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}>
                <div className="md:w-1/3 bg-[var(--color-admin-surface-dim)] overflow-hidden relative flex items-center justify-center p-8 border-b-4 md:border-b-0 md:border-r-4 border-[var(--color-admin-border)] min-h-[160px]">
                  <span className={`material-symbols-outlined text-[80px] ${i % 2 === 0 ? "text-[var(--color-admin-text)]" : "text-[var(--color-admin-muted)]"}`}>{item.icon || "school"}</span>
                  <div className={`absolute bottom-2 left-2 border-2 border-[var(--color-admin-border)] px-2 py-1 text-[10px] admin-label-bold uppercase ${item.isVisible ? "bg-[var(--color-admin-mint)] text-black sticker-rotate-left" : "bg-[var(--color-admin-yellow)] text-black sticker-rotate-right"}`}>
                    {item.isVisible ? "VERIFIED SYNC" : "ARCHIVED"}
                  </div>
                </div>
                
                <div className="p-6 md:w-2/3 flex flex-col h-full">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <h4 className="admin-heading-md uppercase text-[var(--color-admin-text)] leading-tight">{item.degree}</h4>
                    <div className="bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] flex gap-2 p-1 shrink-0">
                      <button type="button" onClick={() => handleEdit(item)} className="p-1 hover:bg-[var(--color-admin-yellow)] transition-colors flex items-center justify-center" title="Edit">
                        <span className="material-symbols-outlined text-sm">edit</span>
                      </button>
                      <button type="button" onClick={() => handleDelete(item._id)} className="p-1 hover:bg-[var(--color-admin-pink)] hover:text-white transition-colors flex items-center justify-center" title="Delete">
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-sm admin-label-bold text-[var(--color-admin-muted)] mb-4 uppercase">
                    {item.institution} | {item.duration}
                  </p>
                  
                  <div className="mb-6">
                    <div className="flex justify-between items-end mb-1">
                      <span className="admin-label-bold text-xs uppercase block">Neural Log (Grade)</span>
                      <span className="admin-label-bold text-xs uppercase">{item.grade}</span>
                    </div>
                    <div className="w-full h-4 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-surface-container)] overflow-hidden">
                      <div className={`h-full transition-all ${i % 2 === 0 ? "bg-[var(--color-admin-pink)]" : "bg-[var(--color-admin-mint)]"}`} style={{ width: "92%" }}></div>
                    </div>
                  </div>
                  
                  {item.coursework && item.coursework.length > 0 && (
                    <div className="p-4 bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] border-dashed mt-auto">
                      <span className="admin-label-bold text-xs uppercase block mb-2">Skill Nodes:</span>
                      <div className="flex flex-wrap gap-2">
                        {item.coursework.map((course, idx) => (
                          <span key={idx} className="text-[10px] admin-label-bold uppercase px-2 py-1 bg-[var(--color-admin-surface)] border border-[var(--color-admin-border)]">
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          {data.length === 0 && (
            <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] border-dashed p-12 flex flex-col items-center justify-center text-center neo-shadow mt-8">
              <span className="material-symbols-outlined text-6xl text-[var(--color-admin-muted)] mb-4">school</span>
              <p className="admin-heading-md text-[var(--color-admin-muted)] uppercase">No Academic Nodes Found</p>
              <button onClick={handleAdd} className="mt-6 bg-[var(--color-admin-mint)] w-full sm:w-auto justify-center text-black px-6 py-3 admin-label-bold uppercase flex items-center gap-2 border-4 border-[var(--color-admin-border)] neo-shadow-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                INITIATE FIRST SYNC
              </button>
            </div>
          )}
        </section>

        {/* Digital Tree Visualization Overlay/Footer Section */}
        <section className="relative mt-8 mb-4 border-4 border-[var(--color-admin-border)] bg-black overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-white">
          <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 opacity-20 pointer-events-none">
            <img 
              alt="Digital Tech Tree Illustration" 
              className="w-full h-full object-contain object-right-bottom scale-110" 
              src="/images/admin/digital-tree.png"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
          </div>
          <div className="relative p-8 md:p-12 z-10">
            <div className="font-display-lg text-[80px] md:text-[120px] leading-none text-white opacity-10 select-none absolute left-8 top-8">ROOTS</div>
            <div className="flex flex-col items-end pt-16 relative z-20">
              <div className="text-right max-w-lg">
                <h2 className="admin-heading-xl uppercase text-[var(--color-admin-mint)]">The Root of Knowledge</h2>
                <p className="admin-body-md text-gray-300 mt-2 mb-6">All bionic expansion begins here. Every node synced strengthens the core ecosystem. System integrity maintained at 100%.</p>
                <div className="flex gap-4 justify-end">
                  <div className="w-12 h-12 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-mint)] flex items-center justify-center hover:-translate-y-1 transition-transform cursor-pointer">
                    <span className="material-symbols-outlined text-black">settings</span>
                  </div>
                  <div className="w-12 h-12 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-pink)] flex items-center justify-center hover:-translate-y-1 transition-transform cursor-pointer">
                    <span className="material-symbols-outlined text-white">share</span>
                  </div>
                  <div className="w-12 h-12 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-yellow)] flex items-center justify-center hover:-translate-y-1 transition-transform cursor-pointer">
                    <span className="material-symbols-outlined text-black">download</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
