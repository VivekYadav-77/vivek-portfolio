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
        <h3 className="admin-heading-md mb-6">
          {editingId === "new" ? "Add New Certificate" : "Edit Certificate"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 admin-body-md text-[var(--color-admin-text)]">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label-bold block mb-1">TITLE</label>
              <input 
                required 
                className="admin-input w-full" 
                value={formData.title || ""} 
                onChange={e => setFormData({ ...formData, title: e.target.value })} 
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-1">ISSUER</label>
              <input 
                required 
                className="admin-input w-full" 
                value={formData.issuer || ""} 
                onChange={e => setFormData({ ...formData, issuer: e.target.value })} 
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-1">DATE (e.g. Sep 2024)</label>
              <input 
                required 
                className="admin-input w-full" 
                value={formData.date || ""} 
                onChange={e => setFormData({ ...formData, date: e.target.value })} 
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-1">VERIFY URL</label>
              <input 
                className="admin-input w-full" 
                value={formData.verifyUrl || ""} 
                onChange={e => setFormData({ ...formData, verifyUrl: e.target.value })} 
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-1">COLOR THEME</label>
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
              <label className="admin-label-bold block mb-1">ORDER (Sort Number)</label>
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
                  className="admin-checkbox"
                  checked={formData.isVisible ?? true} 
                  onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} 
                />
                <span className="admin-label-bold">IS VISIBLE</span>
              </label>
            </div>
            <div className="col-span-2">
              <label className="admin-label-bold block mb-1">IMAGE UPLOAD (Cloudinary)</label>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <CloudinaryUpload 
                    folder="certificates" 
                    onUploadSuccess={(url) => setFormData({ ...formData, imageUrl: url })} 
                  />
                </div>
                {formData.imageUrl && (
                  <div className="admin-icon-frame w-32 h-24 overflow-hidden flex justify-center">
                    <img src={formData.imageUrl} className="h-full object-contain" alt="Preview" />
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-4 admin-border border-t-2 border-l-0 border-r-0 border-b-0">
            <button type="button" onClick={resetForm} className="admin-btn btn-hard-push flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">close</span> Cancel
            </button>
            <button type="submit" disabled={isLoading} className="admin-btn admin-btn-mint btn-hard-push flex items-center gap-2 disabled:opacity-50">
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
        <h2 className="admin-heading-lg">CERTIFICATES</h2>
        <button onClick={handleAdd} className="admin-btn admin-btn-mint btn-hard-push flex items-center gap-2 text-sm">
          <span className="material-symbols-outlined text-[18px]">add</span> Add New
        </button>
      </div>

      <div className="space-y-4">
        {certs.map((cert, i) => (
          <div key={cert._id} className="admin-card p-4 flex justify-between items-center sway-animation animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}>
            <div className="flex items-center gap-4">
              {cert.imageUrl && (
                <div className="admin-icon-frame w-16 h-12 overflow-hidden flex justify-center items-center">
                  <img src={cert.imageUrl} className="h-full object-contain" alt="" />
                </div>
              )}
              <div>
                <h3 className="admin-heading-md text-[var(--color-admin-text)]">{cert.title}</h3>
                <p className="admin-label-bold text-[var(--color-admin-muted)] mt-1 flex items-center gap-2 flex-wrap">
                  <span className="admin-body-md">{cert.issuer} | {cert.date}</span> <span className={`admin-badge sticker-rotate-left ${cert.isVisible ? 'admin-badge-mint' : 'admin-badge-yellow'}`}>{cert.isVisible ? "VISIBLE" : "HIDDEN"}</span> <span className="admin-body-md">ORDER: {cert.order}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <button onClick={() => handleEdit(cert)} className="admin-btn btn-hard-push flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">edit</span> Edit
              </button>
              <button onClick={() => handleDelete(cert._id)} className="admin-btn admin-btn-pink btn-hard-push flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">delete</span> Delete
              </button>
            </div>
          </div>
        ))}

        {certs.length === 0 && (
          <p className="text-[var(--color-admin-muted)] text-center py-8 admin-border border-dashed admin-body-md">NO CERTIFICATES FOUND.</p>
        )}
      </div>
    </div>
  );
}
