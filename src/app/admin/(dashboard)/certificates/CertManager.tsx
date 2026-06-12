"use client";

import { useState } from "react";
import { ICertificateDoc, ICertificate } from "@/types";
import CloudinaryUpload from "@/components/Admin/CloudinaryUpload";
import { deleteCloudinaryAsset } from "@/components/Admin/cloudinary-utils";
import { useAdminNotification } from "@/components/Admin/AdminNotificationContext";

export default function CertManager({ initialData }: { initialData: ICertificateDoc[] }) {
  const { showAlert, showConfirm } = useAdminNotification();
  const [certs, setCerts] = useState<ICertificateDoc[]>(initialData);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<ICertificate>>({});
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleEdit = (cert: ICertificateDoc) => {
    setEditingId(cert._id);
    setFormData({ ...cert });
  };

  const handleAdd = () => {
    setEditingId("new");
    setFormData({
      title: "",
      issuer: "",
      date: "",
      verifyUrl: "",
      imageUrl: "",
      color: "primary",
      isVisible: true,
      order: certs.length
    });
  };

  const handleDelete = async (id: string) => {
    showConfirm("Are you sure you want to delete this certificate?", async () => {
      try {
        const res = await fetch(`/api/admin/certificates/${id}`, { method: "DELETE" });
        if (res.ok) {
          setCerts(certs.filter(c => c._id !== id));
          showAlert("Certificate deleted successfully.", "success");
        } else {
          showAlert("Delete failed.", "error");
        }
      } catch (e) {
        showAlert("Error deleting certificate.", "error");
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const isNew = editingId === "new";
      const url = isNew ? "/api/admin/certificates" : `/api/admin/certificates/${editingId}`;
      const method = isNew ? "POST" : "PATCH";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const json = await res.json();

      if (res.ok && json.success) {
        // Refetch all to get the updated order values
        try {
          const listRes = await fetch("/api/admin/certificates");
          if (listRes.ok) {
            const listJson = await listRes.json();
            if (listJson.success) {
              setCerts(listJson.data);
            }
          }
        } catch (e) {
          // Fallback if refetch fails
          if (isNew) {
            setCerts([...certs, json.data].sort((a, b) => (a.order || 0) - (b.order || 0)));
          } else {
            setCerts(certs.map(c => c._id === editingId ? json.data : c).sort((a, b) => (a.order || 0) - (b.order || 0)));
          }
        }

        if (isNew) {
          showAlert("Certificate created successfully.", "success");
        } else {
          showAlert("Certificate updated successfully.", "success");
        }
        resetForm();
      } else {
        showAlert("Failed to save: " + (json.error || "Validation error"), "error");
      }
    } catch (err) {
      showAlert("Error saving certificate.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  if (editingId) {
    return (
      <div className="bg-[var(--color-admin-surface)] admin-border p-8 neo-shadow animate-[pop-in_0.4s_ease-out_forwards]">
        <h3 className="admin-heading-lg mb-6 uppercase text-[var(--color-admin-text)]">
          {editingId === "new" ? "Initiate New Credential" : "Edit Credential Metadata"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-6 admin-body-md text-[var(--color-admin-text)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="admin-label-bold block mb-2 uppercase opacity-80">Title</label>
              <input 
                required 
                className="admin-input neo-shadow-xs" 
                value={formData.title || ""} 
                onChange={e => setFormData({ ...formData, title: e.target.value })} 
                placeholder="e.g. AWS Cloud Bionic Solutions"
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase opacity-80">Issuer</label>
              <input 
                required 
                className="admin-input neo-shadow-xs" 
                value={formData.issuer || ""} 
                onChange={e => setFormData({ ...formData, issuer: e.target.value })} 
                placeholder="e.g. Amazon Web Services"
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase opacity-80">Date</label>
              <input 
                required 
                className="admin-input neo-shadow-xs" 
                value={formData.date || ""} 
                onChange={e => setFormData({ ...formData, date: e.target.value })} 
                placeholder="e.g. Jan 2026"
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase opacity-80">Verify URL</label>
              <input 
                className="admin-input neo-shadow-xs" 
                value={formData.verifyUrl || ""} 
                onChange={e => setFormData({ ...formData, verifyUrl: e.target.value })} 
                placeholder="https://..."
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase opacity-80">Color Theme</label>
              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 border-2 border-[var(--color-admin-border)] shrink-0" style={{ backgroundColor: `var(--color-${formData.color || 'primary'})` }} title="Live Preview"></div>
                <select 
                  className="admin-input neo-shadow-xs flex-1" 
                  value={formData.color || "primary"} 
                  onChange={e => setFormData({ ...formData, color: e.target.value as any })}
                >
                  <option value="primary">Theme Primary (Layer 1)</option>
                  <option value="secondary">Theme Secondary (Layer 2)</option>
                  <option value="tertiary">Theme Tertiary (Layer 3)</option>
                  <option value="accent">Theme Accent (Layer 4)</option>
                </select>
              </div>
              <p className="text-xs mt-2 opacity-70 italic">
                * Live color preview based on active global frontend theme.
              </p>
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase opacity-80">Order (Sort Number)</label>
              <input 
                type="number"
                required
                className="admin-input neo-shadow-xs" 
                value={formData.order ?? 0} 
                onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} 
              />
            </div>
            <div className="flex items-center gap-4 pt-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="admin-checkbox"
                  checked={formData.isVisible ?? true} 
                  onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} 
                />
                <span className="admin-label-bold uppercase">Is Visible</span>
              </label>
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="admin-label-bold block mb-2 uppercase opacity-80">Image Upload (Cloudinary)</label>
              <div className="flex flex-col md:flex-row items-center gap-6 p-4 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-surface-container)] border-dashed">
                {!formData.imageUrl ? (
                  <div className="flex-1 w-full">
                    <CloudinaryUpload 
                      folder="certificates" 
                      onUploadSuccess={async (url) => {
                        if (formData.imageUrl && formData.imageUrl !== url) {
                          await deleteCloudinaryAsset(formData.imageUrl);
                        }
                        setFormData({ ...formData, imageUrl: url });
                      }} 
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-48 overflow-hidden flex justify-center items-center bg-[var(--color-admin-surface)] border-2 border-[var(--color-admin-border)] group">
                    <img src={formData.imageUrl} className="h-full w-full object-contain p-2" alt="Preview" />
                    <div className="absolute inset-0 bg-[var(--color-admin-text)]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                      <button 
                        type="button" 
                        onClick={async () => {
                          if (formData.imageUrl) {
                            await deleteCloudinaryAsset(formData.imageUrl);
                            showAlert("Image removed successfully. Click Save to apply changes.", "success");
                          }
                          setFormData({...formData, imageUrl: ""});
                        }} 
                        className="bg-[var(--color-admin-error)] text-white font-label-bold uppercase px-4 py-2 flex items-center gap-2 border-2 border-[var(--color-admin-text)] shadow-[4px_4px_0_var(--color-admin-text)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                        title="Remove Image"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                        REMOVE
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-6 border-t-4 border-[var(--color-admin-border)]">
            <button type="button" onClick={resetForm} className="bg-[var(--color-admin-surface)] text-[var(--color-admin-text)] px-6 py-3 font-label-bold uppercase hover:bg-[var(--color-admin-surface-dim)] transition-colors flex items-center gap-2 border-2 border-[var(--color-admin-border)] neo-shadow-xs active:translate-x-1 active:translate-y-1 active:shadow-none">
              <span className="material-symbols-outlined text-[18px]">close</span> Cancel
            </button>
            <button type="submit" disabled={isLoading} className="bg-[var(--color-admin-mint)] text-black px-6 py-3 font-label-bold uppercase hover:brightness-110 transition-colors flex items-center gap-2 border-2 border-[var(--color-admin-border)] neo-shadow-sm active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-50">
              <span className="material-symbols-outlined text-[18px]">save</span> {isLoading ? "SYNCING..." : "Save Credential"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  const featuredCert = certs.length > 0 ? certs[0] : null;
  const standardCerts = certs.length > 1 ? certs.slice(1) : [];

  return (
    <div className="animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]">
      
      {/* Metrics Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-6 neo-shadow flex flex-col justify-between">
          <div>
            <span className="admin-label-bold uppercase opacity-60">Global Rank</span>
            <h3 className="admin-heading-xl text-[var(--color-admin-text)]">#042</h3>
          </div>
          <div className="mt-4 h-4 bg-[var(--color-admin-surface-container)] border-2 border-[var(--color-admin-border)] overflow-hidden">
            <div className="h-full bg-[var(--color-admin-primary-container)] w-[72%] border-r-2 border-[var(--color-admin-border)]"></div>
          </div>
        </div>
        <div className="bg-[var(--color-admin-tertiary-container)] border-4 border-[var(--color-admin-border)] p-6 neo-shadow flex flex-col justify-between">
          <div>
            <span className="admin-label-bold uppercase opacity-60 text-[var(--color-admin-on-tertiary-container)]">Skill Points</span>
            <h3 className="admin-heading-xl text-[var(--color-admin-on-tertiary-container)]">12,840</h3>
          </div>
          <div className="mt-4 flex gap-1">
            <div className="w-full h-2 bg-[var(--color-admin-border)]"></div>
            <div className="w-full h-2 bg-[var(--color-admin-border)]"></div>
            <div className="w-full h-2 bg-[var(--color-admin-border)] opacity-20"></div>
          </div>
        </div>
        <div className="bg-[var(--color-admin-secondary-container)] border-4 border-[var(--color-admin-border)] p-6 neo-shadow flex flex-col justify-between text-white">
          <div>
            <span className="admin-label-bold uppercase opacity-80 text-white">Total Verifications</span>
            <h3 className="admin-heading-xl text-white">{certs.length}</h3>
          </div>
          <div className="mt-4 flex items-center gap-2 text-white">
            <span className="material-symbols-outlined text-3xl animate-pulse">check_circle</span>
            <span className="admin-label-bold">ALL SYSTEMS NOMINAL</span>
          </div>
        </div>
      </section>

      {/* Credentials Grid */}
      {certs.length > 0 && (
        <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-12">
          
          {/* Featured Credential */}
          {featuredCert && (
            <div className="bg-[var(--color-admin-primary-container)] border-4 border-[var(--color-admin-border)] p-8 neo-shadow relative overflow-hidden group float-animation h-fit">
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div className="bg-[var(--color-admin-text)] text-[var(--color-admin-mint)] px-4 py-2 admin-label-bold uppercase">Featured Node</div>
                  <div className="bg-[var(--color-admin-surface)] border-2 border-[var(--color-admin-border)] text-[var(--color-admin-text)] px-3 py-1 admin-label-bold text-sm sticker-rotate-right">TOP TIER</div>
                </div>
                <h4 className="admin-heading-lg mb-2 uppercase text-[var(--color-admin-on-primary-container)]">{featuredCert.title}</h4>
                <p className="admin-body-md text-[var(--color-admin-on-primary-container)] opacity-80 mb-6">Issued by: {featuredCert.issuer} • {featuredCert.date}</p>
                <div className="flex items-center gap-3 mb-8">
                  <span className="bg-[var(--color-admin-surface)] border-2 border-[var(--color-admin-border)] text-[var(--color-admin-text)] px-4 py-2 admin-label-bold flex items-center gap-2 animate-[pulse-glow_2s_infinite_alternate]">
                    <span className="w-3 h-3 rounded-full bg-[var(--color-admin-primary)]"></span>
                    VERIFICATION: {featuredCert.isVisible ? "STABLE" : "HIDDEN"}
                  </span>
                </div>
                <div className="flex gap-4 flex-wrap">
                  <button onClick={() => handleEdit(featuredCert)} className="bg-[var(--color-admin-text)] text-[var(--color-admin-surface)] px-6 py-3 admin-label-bold uppercase hover:bg-[var(--color-admin-primary)] transition-colors flex items-center gap-2 border-2 border-[var(--color-admin-border)]">
                    Review Metadata <span className="material-symbols-outlined">edit</span>
                  </button>
                  <button onClick={() => handleDelete(featuredCert._id)} className="bg-[var(--color-admin-surface)] text-[var(--color-admin-error)] p-3 border-2 border-[var(--color-admin-border)] hover:bg-[var(--color-admin-error-container)] transition-all flex items-center justify-center">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                  {featuredCert.verifyUrl && (
                     <a href={featuredCert.verifyUrl} target="_blank" rel="noopener noreferrer" className="bg-[var(--color-admin-surface)] text-[var(--color-admin-text)] p-3 border-2 border-[var(--color-admin-border)] hover:bg-[var(--color-admin-surface-dim)] transition-all flex items-center justify-center">
                       <span className="material-symbols-outlined">open_in_new</span>
                     </a>
                  )}
                </div>
              </div>
              <img 
                src="/images/admin/cyborg-bird.png" 
                alt="Cyborg Bird Sticker" 
                className="absolute -right-8 -bottom-8 w-48 h-48 opacity-90 group-hover:scale-110 transition-transform pointer-events-none drop-shadow-xl" 
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
          )}

          {/* Standard Grid Items */}
          <div className="grid grid-cols-1 gap-6">
            {standardCerts.map((cert) => (
              <div key={cert._id} className="bg-[var(--color-admin-surface)]/70 backdrop-blur-md border-4 border-[var(--color-admin-border)] p-6 neo-shadow flex flex-col md:flex-row gap-6 items-center group">
                <div className="w-24 h-24 bg-[var(--color-admin-surface)] border-2 border-[var(--color-admin-border)] flex items-center justify-center shrink-0">
                  {cert.imageUrl ? (
                     <img src={cert.imageUrl} alt={cert.title} className="w-full h-full object-contain p-2" />
                  ) : (
                     <span className="material-symbols-outlined text-5xl text-[var(--color-admin-text)]">cloud_done</span>
                  )}
                </div>
                <div className="flex-grow w-full">
                  <div className="flex justify-between items-start mb-2">
                    <h5 className="admin-heading-md uppercase text-[var(--color-admin-text)] line-clamp-1 pr-2">{cert.title}</h5>
                    <span className={`text-[10px] px-2 py-1 admin-label-bold uppercase sticker-rotate-left shrink-0 ${cert.isVisible ? 'bg-[var(--color-admin-secondary)] text-[var(--color-admin-on-secondary)]' : 'bg-[var(--color-admin-tertiary)] text-black'}`}>
                      {cert.isVisible ? "VERIFIED" : "HIDDEN"}
                    </span>
                  </div>
                  <p className="admin-body-md opacity-70 mb-4 text-sm text-[var(--color-admin-text)]">Issued by: {cert.issuer} • {cert.date}</p>
                  <div className="flex justify-between items-center">
                    <button onClick={() => handleEdit(cert)} className="text-[var(--color-admin-text)] admin-label-bold underline decoration-4 decoration-[var(--color-admin-primary-container)] underline-offset-4 hover:decoration-[var(--color-admin-primary)] transition-all uppercase text-sm">
                      Review Metadata
                    </button>
                    <div className="flex gap-2 text-[var(--color-admin-text)]">
                      {cert.verifyUrl && (
                        <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="cursor-pointer hover:text-[var(--color-admin-primary)] transition-colors">
                          <span className="material-symbols-outlined">open_in_new</span>
                        </a>
                      )}
                      <span onClick={() => handleDelete(cert._id)} className="material-symbols-outlined cursor-pointer hover:text-[var(--color-admin-error)] transition-colors">delete</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* New Node Upload */}
      <section className="mb-24">
        <div className="bg-[var(--color-admin-text)] text-[var(--color-admin-surface)] border-4 border-[var(--color-admin-mint)] p-8 neo-shadow flex flex-col md:flex-row items-center justify-between gap-8 group">
          <div className="max-w-xl">
            <h4 className="admin-heading-lg mb-2 uppercase text-[var(--color-admin-mint)]">Initiate New Credential Upload</h4>
            <p className="admin-body-md opacity-70">Synchronize your local achievement nodes with the global bionic registry. High-fidelity scan required.</p>
          </div>
          <div className="flex flex-col gap-4 w-full md:w-auto">
            <button onClick={handleAdd} className="bg-[var(--color-admin-mint)] text-black px-8 py-4 admin-label-bold uppercase flex items-center justify-center gap-3 border-4 border-transparent hover:bg-white hover:border-[var(--color-admin-text)] hover:text-[var(--color-admin-text)] transition-all active:translate-x-1 active:translate-y-1 active:shadow-none">
              <span className="material-symbols-outlined">upload_file</span>
              Select Node Data
            </button>
            <span className="text-xs admin-label-bold text-center opacity-50 uppercase text-[var(--color-admin-surface)]">Supports manual sync form</span>
          </div>
        </div>
      </section>

    </div>
  );
}
