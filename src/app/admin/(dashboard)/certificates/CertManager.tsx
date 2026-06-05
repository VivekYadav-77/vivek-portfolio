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
      <div className="border border-green-500 p-6 bg-black">
        <h3 className="text-xl text-green-500 mb-6 font-bold uppercase tracking-widest">
          {editingId === "new" ? "[ADD NEW CERTIFICATE]" : "[EDIT CERTIFICATE]"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 text-green-500 font-mono text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-xs">TITLE</label>
              <input 
                required 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                value={formData.title || ""} 
                onChange={e => setFormData({ ...formData, title: e.target.value })} 
              />
            </div>
            <div>
              <label className="block mb-1 text-xs">ISSUER</label>
              <input 
                required 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                value={formData.issuer || ""} 
                onChange={e => setFormData({ ...formData, issuer: e.target.value })} 
              />
            </div>
            <div>
              <label className="block mb-1 text-xs">DATE (e.g. Sep 2024)</label>
              <input 
                required 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                value={formData.date || ""} 
                onChange={e => setFormData({ ...formData, date: e.target.value })} 
              />
            </div>
            <div>
              <label className="block mb-1 text-xs">VERIFY URL</label>
              <input 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                value={formData.verifyUrl || ""} 
                onChange={e => setFormData({ ...formData, verifyUrl: e.target.value })} 
              />
            </div>
            <div>
              <label className="block mb-1 text-xs">COLOR THEME</label>
              <select 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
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
              <label className="block mb-1 text-xs">ORDER (Sort Number)</label>
              <input 
                type="number"
                required
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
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
                <span className="text-xs">IS VISIBLE</span>
              </label>
            </div>
            <div className="col-span-2">
              <label className="block mb-1 text-xs">IMAGE UPLOAD (Cloudinary)</label>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <CloudinaryUpload 
                    folder="certificates" 
                    onUploadSuccess={(url) => setFormData({ ...formData, imageUrl: url })} 
                  />
                </div>
                {formData.imageUrl && (
                  <div className="w-32 h-24 border border-green-500/50 overflow-hidden bg-white/10 flex justify-center">
                    <img src={formData.imageUrl} className="h-full object-contain" alt="Preview" />
                  </div>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-4 border-t border-green-500/30">
            <button type="button" onClick={resetForm} className="px-4 py-2 hover:bg-green-500/10 transition-colors">
              [CANCEL]
            </button>
            <button type="submit" disabled={isLoading} className="bg-green-500 text-black px-6 py-2 hover:bg-green-400 font-bold transition-colors disabled:opacity-50">
              {isLoading ? "SAVING..." : "[SAVE CERTIFICATE]"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl text-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">CERTIFICATES</h2>
        <button onClick={handleAdd} className="bg-green-500 text-black px-4 py-2 hover:bg-green-400 font-bold text-sm">
          [+ ADD NEW]
        </button>
      </div>

      <div className="space-y-4">
        {certs.map((cert) => (
          <div key={cert._id} className="border border-green-500/50 p-4 flex justify-between items-center bg-black hover:border-green-500 transition-colors">
            <div className="flex items-center gap-4">
              {cert.imageUrl && (
                <div className="w-16 h-12 bg-white/10 flex justify-center items-center">
                  <img src={cert.imageUrl} className="h-full object-contain grayscale opacity-80" alt="" />
                </div>
              )}
              <div>
                <h3 className="text-lg text-green-400">{cert.title}</h3>
                <p className="text-xs text-green-600">
                  {cert.issuer} | {cert.date} | {cert.isVisible ? "VISIBLE" : "HIDDEN"} | ORDER: {cert.order}
                </p>
              </div>
            </div>
            <div className="space-x-4 text-sm font-mono">
              <button onClick={() => handleEdit(cert)} className="text-green-500 hover:text-green-300 transition-colors">[EDIT]</button>
              <button onClick={() => handleDelete(cert._id)} className="text-red-500 hover:text-red-400 transition-colors">[DELETE]</button>
            </div>
          </div>
        ))}

        {certs.length === 0 && (
          <p className="text-green-700 text-center py-8 border border-dashed border-green-700/50">NO CERTIFICATES FOUND.</p>
        )}
      </div>
    </div>
  );
}
