"use client";

import { useState } from "react";
import { IAchievementDoc, IAchievement, ISiteConfigDoc } from "@/types";
import { useAdminNotification } from "@/components/Admin/AdminNotificationContext";
import CloudinaryUpload from "@/components/Admin/CloudinaryUpload";

export default function AchievementManager({ initialData, siteConfig }: { initialData: IAchievementDoc[], siteConfig?: ISiteConfigDoc }) {
  const { showAlert, showConfirm } = useAdminNotification();
  const [data, setData] = useState<IAchievementDoc[]>(initialData);
  const [isSectionVisible, setIsSectionVisible] = useState(siteConfig?.showAchievements !== false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<IAchievement>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleRemoveProof = async () => {
    const url = formData.imageUrl;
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

    setFormData({ ...formData, imageUrl: "" });
    showAlert("Image removed! Click Save to apply changes.", "success");
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleEdit = (item: IAchievementDoc) => {
    setEditingId(item._id);
    setFormData({ ...item });
  };

  const handleAdd = () => {
    setEditingId("new");
    setFormData({
      text: "",
      year: "",
      icon: "emoji_events",
      isVisible: true,
      order: data.length
    });
  };

  const handleDelete = async (id: string) => {
    showConfirm("Are you sure you want to delete this achievement?", async () => {
      try {
        const res = await fetch(`/api/admin/achievements/${id}`, { method: "DELETE" });
        if (res.ok) {
          setData(data.filter(d => d._id !== id));
          showAlert("Achievement deleted successfully.", "success");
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
        body: JSON.stringify({ showAchievements: newValue })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) {
        throw new Error(json.error || "Failed to update site config");
      }
      showAlert(`Achievements section ${newValue ? 'visible' : 'hidden'} on frontend.`, 'success');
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
      const url = isNew ? "/api/admin/achievements" : `/api/admin/achievements/${editingId}`;
      const method = isNew ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const json = await res.json();

      if (res.ok && json.success) {
        if (isNew) {
          setData([...data, json.data]);
          showAlert("Achievement created successfully.", "success");
        } else {
          setData(data.map(d => d._id === editingId ? json.data : d));
          showAlert("Achievement updated successfully.", "success");
        }
        resetForm();
      } else {
        showAlert("Failed to save: " + (json.error || "Validation error"), "error");
      }
    } catch (err) {
      showAlert("Error saving achievement.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const trophyCount = data.length;
  const impactScore = (data.length * 1.5).toFixed(1) + "k";

  if (editingId) {
    return (
      <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] animate-[pop-in_0.4s_ease-out_forwards] mb-12 relative z-20">
        <h3 className="admin-heading-lg mb-8 uppercase text-[var(--color-admin-text)]">
          {editingId === "new" ? "Initialize Trophy Node" : "Modify Trophy Node"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-6 admin-body-md">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1 md:col-span-2">
              <label className="admin-label-bold block mb-2 uppercase">ACHIEVEMENT DESCRIPTION / TEXT</label>
              <textarea rows={3} required className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={formData.text || ""} onChange={e => setFormData({ ...formData, text: e.target.value })} />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase">YEAR</label>
              <input required className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={formData.year || ""} onChange={e => setFormData({ ...formData, year: e.target.value })} />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase">MATERIAL ICON</label>
              <input className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={formData.icon || "emoji_events"} onChange={e => setFormData({ ...formData, icon: e.target.value })} />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase">NODE INDEX (Order)</label>
              <input type="number" required className="w-full bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] px-4 py-3 font-bold focus:outline-none focus:border-[var(--color-admin-mint)] transition-colors" value={formData.order ?? 0} onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} />
            </div>

            <div className="col-span-1 md:col-span-2 mt-4 p-6 border-2 border-dashed border-[var(--color-admin-mint)] bg-[var(--color-admin-surface-container)] relative">
              <label className="admin-label-bold block mb-4 uppercase text-[var(--color-admin-mint)]">ACHIEVEMENT IMAGE / PROOF (Optional)</label>
              {formData.imageUrl ? (
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="w-48 h-32 relative border-4 border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] overflow-hidden neo-shadow-sm group">
                    <img src={formData.imageUrl} alt="Achievement Preview" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  </div>
                  <button type="button" onClick={handleRemoveProof} className="bg-[var(--color-admin-pink)] text-white px-6 py-2 admin-label-bold uppercase border-2 border-[var(--color-admin-border)] neo-shadow-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">delete</span> REMOVE PROOF
                  </button>
                </div>
              ) : (
                <CloudinaryUpload folder="achievements" onUploadSuccess={(url) => setFormData({ ...formData, imageUrl: url })} />
              )}
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer mt-8 group">
                <input type="checkbox" className="w-6 h-6 border-2 border-[var(--color-admin-border)] checked:bg-[var(--color-admin-mint)] appearance-none relative checked:after:content-[''] checked:after:absolute checked:after:w-2 checked:after:h-4 checked:after:border-r-4 checked:after:border-b-4 checked:after:border-[var(--color-admin-text)] checked:after:rotate-45 checked:after:left-[6px] checked:after:top-[-2px] bg-[var(--color-admin-surface-container)] cursor-pointer" checked={formData.isVisible ?? true} onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} />
                <span className="admin-label-bold uppercase group-hover:text-[var(--color-admin-mint)] transition-colors">TROPHY IS VISIBLE</span>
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
              {isLoading ? "SYNCING..." : "COMMIT TROPHY"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-12 relative min-h-screen pb-12 overflow-x-hidden">
      <style>{`
        @keyframes glitch {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        .glitch-hover:hover {
          animation: glitch 0.3s cubic-bezier(.25,.46,.45,.94) both infinite;
        }
      `}</style>

      {/* Hero Section: Bionic Trophy Vault */}
      <section className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-8 z-10">
        <div className="lg:col-span-8 space-y-6">
          <div className="flex justify-between items-start">
            <h2 className="font-display-lg text-[48px] lg:text-[64px] uppercase leading-none tracking-tighter text-[var(--color-admin-text)]">
              NEURAL<br/><span className="text-[var(--color-admin-pink)]">ACHIEVEMENTS</span>
            </h2>
            <div className="flex flex-col items-end gap-4 mt-4 md:mt-0">
              <button onClick={handleAdd} className="bg-[var(--color-admin-mint)] text-black border-4 border-[var(--color-admin-border)] px-6 py-3 admin-label-bold shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase flex items-center gap-2">
                <span className="material-symbols-outlined">add</span> Decode New
              </button>
              <label className="flex items-center gap-3 cursor-pointer group bg-[var(--color-admin-surface)] p-2 border-2 border-[var(--color-admin-border)] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all">
                <input type="checkbox" className="w-5 h-5 border-2 border-[var(--color-admin-border)] checked:bg-[var(--color-admin-pink)] appearance-none relative checked:after:content-[''] checked:after:absolute checked:after:w-1.5 checked:after:h-3 checked:after:border-r-2 checked:after:border-b-2 checked:after:border-white checked:after:rotate-45 checked:after:left-[5px] checked:after:top-[-1px] bg-[var(--color-admin-surface-container)] cursor-pointer" checked={isSectionVisible} onChange={handleToggleSectionVisibility} />
                <span className="admin-label-bold uppercase text-xs group-hover:text-[var(--color-admin-pink)] transition-colors">SHOW SECTION ON FRONTEND</span>
              </label>
            </div>
          </div>

          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[var(--color-admin-mint)] p-6 border-4 border-[var(--color-admin-border)] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              <p className="admin-label-bold text-black uppercase opacity-80">Trophy Count</p>
              <p className="admin-heading-display text-black">{trophyCount}</p>
            </div>
            <div className="bg-[var(--color-admin-yellow)] p-6 border-4 border-[var(--color-admin-border)] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              <p className="admin-label-bold text-black uppercase opacity-80">Recognition Rank</p>
              <p className="admin-heading-display text-black">#004</p>
            </div>
            <div className="bg-[var(--color-admin-pink)] p-6 border-4 border-[var(--color-admin-border)] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              <p className="admin-label-bold text-white uppercase opacity-80">Impact Score</p>
              <p className="admin-heading-display text-white">{impactScore}</p>
            </div>
          </div>
        </div>

        {/* Guardian Mascot */}
        <div className="lg:col-span-4 flex justify-center relative hidden lg:flex">
          <div className="absolute -top-10 -right-4 bg-[var(--color-admin-surface-container)] p-2 border-4 border-[var(--color-admin-border)] admin-label-bold text-[var(--color-admin-text)] sticker-rotate-right z-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            VAULT_GUARDIAN_v2
          </div>
          <img alt="Guardian Bionic Bird" className="w-64 h-64 object-contain animate-[float-animation_4s_ease-in-out_infinite]" src="/images/admin/cyborg-bird.png" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
        </div>
      </section>

      {/* Achievement Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 pb-16 z-20 relative">
        {data.map((item, index) => {
          const recruiterInt = Math.max(50, 98 - index * 5) + "%";
          const syncVal = (Math.max(0.4, 0.99 - index * 0.1)).toFixed(2);

          return (
            <div key={item._id} className="bg-[var(--color-admin-surface)]/80 backdrop-blur-md p-6 border-4 border-[var(--color-admin-border)] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all group overflow-hidden relative flex flex-col h-full animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ animationDelay: `${index * 0.06}s`, opacity: 0 }}>
              <div className={`absolute top-0 right-0 ${item.isVisible ? "bg-[var(--color-admin-mint)] text-black" : "bg-[var(--color-admin-surface-container)] text-[var(--color-admin-muted)]"} px-4 py-1 admin-label-bold uppercase border-l-4 border-b-4 border-[var(--color-admin-border)] z-10`}>
                {item.isVisible ? "VERIFIED" : "PENDING"}
              </div>
              
              <div className="mb-4">
                <span className="material-symbols-outlined text-4xl text-[var(--color-admin-pink)] group-hover:scale-125 transition-transform">{item.icon}</span>
              </div>
              
              <h3 className="admin-heading-md mb-2 glitch-hover uppercase text-[var(--color-admin-text)]">{item.text}</h3>
              <p className="admin-body-md text-[var(--color-admin-muted)] mb-6 flex-grow">
                Achievement unlocked in {item.year}. Order index: {item.order}.
              </p>
              
              <div className="flex justify-between items-center border-t-4 border-[var(--color-admin-border)] pt-4 mt-auto">
                <span className="admin-label-bold text-[var(--color-admin-mint)] uppercase">RECRUITER INT: {recruiterInt}</span>
                <span className="admin-label-bold text-[var(--color-admin-pink)] uppercase">SYNC: {syncVal}</span>
              </div>

              {/* Action Buttons Overlay */}
              <div className="absolute bottom-16 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleEdit(item)} className="bg-[var(--color-admin-surface)] border-2 border-[var(--color-admin-border)] p-2 hover:bg-[var(--color-admin-mint)] transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="material-symbols-outlined text-[16px]">edit</span>
                </button>
                <button onClick={() => handleDelete(item._id)} className="bg-[var(--color-admin-surface)] border-2 border-[var(--color-admin-border)] p-2 hover:bg-[var(--color-admin-pink)] hover:text-white transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="material-symbols-outlined text-[16px]">delete</span>
                </button>
              </div>
            </div>
          );
        })}

        {data.length === 0 && (
          <div className="col-span-full bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] border-dashed p-12 flex flex-col items-center justify-center text-center mt-8">
            <span className="material-symbols-outlined text-6xl text-[var(--color-admin-muted)] mb-4">emoji_events</span>
            <p className="admin-heading-md text-[var(--color-admin-muted)] uppercase">No Trophies Decoded</p>
            <button onClick={handleAdd} className="mt-6 bg-[var(--color-admin-mint)] text-black px-6 py-3 admin-label-bold uppercase flex items-center gap-2 border-4 border-[var(--color-admin-border)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              DECODE FIRST TROPHY
            </button>
          </div>
        )}
      </section>

      {/* Footer Section: System Connectivity */}
      <footer className="relative mt-20 border-t-4 border-[var(--color-admin-border)] bg-[var(--color-admin-surface-container)] p-8 md:p-12 overflow-hidden min-h-[400px]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
          <div className="md:w-1/2 space-y-4">
            <h4 className="admin-heading-xl uppercase text-[var(--color-admin-text)]">SYSTEM_CONNECTIVITY</h4>
            <p className="admin-body-lg text-[var(--color-admin-muted)]">
              The digital roots are deep. Data flows from the ecosystem directly into your neural nodes, cementing each achievement as a permanent part of the CYBER-NATURE mesh.
            </p>
            <div className="flex gap-4 mt-6 flex-wrap">
              <button className="bg-[var(--color-admin-pink)] px-6 py-3 text-white admin-label-bold border-4 border-[var(--color-admin-border)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase">SYNC_CORE</button>
              <button className="bg-[var(--color-admin-surface)] px-6 py-3 text-[var(--color-admin-text)] admin-label-bold border-4 border-[var(--color-admin-border)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all uppercase">EXCHANGE_DATA</button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-end relative">
            <img alt="Digital Tree System" className="max-w-md border-4 border-[var(--color-admin-border)] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] sticker-rotate-left bg-[var(--color-admin-surface)]" src="/images/admin/digital-tree.png" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 admin-heading-display text-[var(--color-admin-text)] opacity-10 pointer-events-none select-none">
          ROOT_ACCESS_GRANTED
        </div>
      </footer>
    </div>
  );
}
