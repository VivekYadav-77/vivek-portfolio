"use client";

import { useState } from "react";
import { ICertificateDoc, ICertificate } from "@/types";
import CloudinaryUpload from "@/components/Admin/CloudinaryUpload";

export default function CertManager({ initialData }: { initialData: ICertificateDoc[] }) {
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
    if (!confirm("Are you sure you want to delete this certificate?")) return;
    try {
      const res = await fetch(`/api/admin/certificates/${id}`, { method: "DELETE" });
      if (res.ok) {
        setCerts(certs.filter(c => c._id !== id));
      } else {
        alert("Delete failed");
      }
    } catch (e) {
      alert("Error deleting certificate");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const isNew = editingId === "new";
      const url = isNew ? "/api/admin/certificates" : `/api/admin/certificates/${editingId}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const json = await res.json();

      if (res.ok && json.success) {
        if (isNew) {
          setCerts([...certs, json.data]);
        } else {
          setCerts(certs.map(c => c._id === editingId ? json.data : c));
        }
        resetForm();
      } else {
        alert("Failed to save: " + json.error);
      }
    } catch (err) {
      alert("Error saving certificate");
    } finally {
      setIsLoading(false);
    }
  };

  if (editingId) {
    return (
      <div className="admin-card p-6 animate-[pop-in_0.4s_ease-out_forwards]">
        <h3 className="text-xl mb-6 font-heading font-black uppercase tracking-widest text-[var(--color-admin-text)]">
          {editingId === "new" ? "Add New Certificate" : "Edit Certificate"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 font-mono text-sm text-[var(--color-admin-text)]">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-xs font-bold">TITLE</label>
              <input 
                required 
                className="admin-input w-full" 
                value={formData.title || ""} 
                onChange={e => setFormData({ ...formData, title: e.target.value })} 
              />
            </div>
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">ISSUER</label>
              <input 
                required 
                className="admin-input w-full" 
                value={formData.issuer || ""} 
                onChange={e => setFormData({ ...formData, issuer: e.target.value })} 
              />
            </div>
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">DATE (e.g. Sep 2024)</label>
              <input 
                required 
                className="admin-input w-full" 
                value={formData.date || ""} 
                onChange={e => setFormData({ ...formData, date: e.target.value })} 
              />
            </div>
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">VERIFY URL</label>
              <input 
                className="admin-input w-full" 
                value={formData.verifyUrl || ""} 
                onChange={e => setFormData({ ...formData, verifyUrl: e.target.value })} 
              />
            </div>
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">COLOR THEME</label>
              <select 
                className="admin-input w-full" 
                value={formData.color || "primary"} 
                onChange={e => setFormData({ ...formData, color: e.target.value as any })}
              >
                <option value="primary">PRIMARY (Blue)</option>
                <option value="secondary">SECONDARY (Cyan)</option>
                <option value="tertiary">TERTIARY (Orange/Pink)</option>
                <option value="error">ERROR (Red)</option>
              </select>
            </div>
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">ORDER (Sort Number)</label>
              <input 
                type="number"
                required
                className="admin-input w-full" 
                value={formData.order ?? 0} 
                onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} 
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer mt-5">
                <input 
                  type="checkbox" 
                  checked={formData.isVisible ?? true} 
                  onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} 
                />
                <span className="text-xs font-bold">IS VISIBLE</span>
              </label>
            </div>
            <div className="col-span-2">
              <label className="block mb-1 text-xs font-bold">IMAGE UPLOAD (Cloudinary)</label>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <CloudinaryUpload 
                    folder="certificates" 
                    onUploadSuccess={(url) => setFormData({ ...formData, imageUrl: url })} 
                  />
                </div>
                {formData.imageUrl && (
                  <div className="w-32 h-24 border-2 border-black dark:border-white/20 overflow-hidden bg-white/10 flex justify-center">
                    <img src={formData.imageUrl} className="h-full object-contain" alt="Preview" />
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-4 admin-border border-t-2 border-l-0 border-r-0 border-b-0">
            <button type="button" onClick={resetForm} className="admin-btn flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">close</span> Cancel
            </button>
            <button type="submit" disabled={isLoading} className="admin-btn admin-btn-primary flex items-center gap-2 disabled:opacity-50">
              <span className="material-symbols-outlined text-[18px]">save</span> {isLoading ? "SAVING..." : "Save Certificate"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-heading font-black text-[var(--color-admin-text)]">CERTIFICATES</h2>
        <button onClick={handleAdd} className="admin-btn admin-btn-primary flex items-center gap-2 text-sm">
          <span className="material-symbols-outlined text-[18px]">add</span> Add New
        </button>
      </div>

      <div className="space-y-4">
        {certs.map((cert) => (
          <div key={cert._id} className="admin-card p-4 flex justify-between items-center hover:-translate-y-0.5 transition-all">
            <div className="flex items-center gap-4">
              {cert.imageUrl && (
                <div className="w-16 h-12 bg-white/10 flex justify-center items-center admin-border">
                  <img src={cert.imageUrl} className="h-full object-contain" alt="" />
                </div>
              )}
              <div>
                <h3 className="text-lg font-heading font-bold text-[var(--color-admin-text)]">{cert.title}</h3>
                <p className="text-xs text-[var(--color-admin-muted)] font-mono mt-1 flex items-center gap-2 flex-wrap">
                  {cert.issuer} | {cert.date} | <span className={`admin-badge ${cert.isVisible ? 'admin-badge-lime' : 'admin-badge-cyan'}`}>{cert.isVisible ? "VISIBLE" : "HIDDEN"}</span> | ORDER: {cert.order}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm font-mono">
              <button onClick={() => handleEdit(cert)} className="admin-btn flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">edit</span> Edit
              </button>
              <button onClick={() => handleDelete(cert._id)} className="admin-btn admin-btn-danger flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">delete</span> Delete
              </button>
            </div>
          </div>
        ))}

        {certs.length === 0 && (
          <p className="text-[var(--color-admin-muted)] text-center py-8 admin-border border-dashed font-mono">NO CERTIFICATES FOUND.</p>
        )}
      </div>
    </div>
  );
}
