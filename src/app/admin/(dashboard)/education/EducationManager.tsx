"use client";

import { useState } from "react";
import { IEducationDoc, IEducation } from "@/types";

export default function EducationManager({ initialData }: { initialData: IEducationDoc[] }) {
  const [data, setData] = useState<IEducationDoc[]>(initialData);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<IEducation>>({});
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleEdit = (item: IEducationDoc) => {
    setEditingId(item._id);
    setFormData({ ...item });
  };

  const handleAdd = () => {
    setEditingId("new");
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
    if (!confirm("Are you sure you want to delete this education entry?")) return;
    try {
      const res = await fetch(`/api/admin/education/${id}`, { method: "DELETE" });
      if (res.ok) {
        setData(data.filter(d => d._id !== id));
      } else {
        alert("Delete failed");
      }
    } catch (e) {
      alert("Error deleting entry");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const isNew = editingId === "new";
      const url = isNew ? "/api/admin/education" : `/api/admin/education/${editingId}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const json = await res.json();

      if (res.ok && json.success) {
        if (isNew) {
          setData([...data, json.data]);
        } else {
          setData(data.map(d => d._id === editingId ? json.data : d));
        }
        resetForm();
      } else {
        alert("Failed to save: " + json.error);
      }
    } catch (err) {
      alert("Error saving education");
    } finally {
      setIsLoading(false);
    }
  };

  if (editingId) {
    return (
      <div className="admin-card p-6 animate-[pop-in_0.4s_ease-out_forwards]">
        <h3 className="text-xl mb-6 font-heading font-black uppercase tracking-widest text-[var(--color-admin-text)]">
          {editingId === "new" ? "Add New Education" : "Edit Education"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 font-mono text-sm text-[var(--color-admin-text)]">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">DEGREE</label>
              <input required className="admin-input w-full" value={formData.degree || ""} onChange={e => setFormData({ ...formData, degree: e.target.value })} />
            </div>
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">INSTITUTION</label>
              <input required className="admin-input w-full" value={formData.institution || ""} onChange={e => setFormData({ ...formData, institution: e.target.value })} />
            </div>
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">DURATION</label>
              <input required className="admin-input w-full" value={formData.duration || ""} onChange={e => setFormData({ ...formData, duration: e.target.value })} />
            </div>
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">GRADE / CGPA</label>
              <input required className="admin-input w-full" value={formData.grade || ""} onChange={e => setFormData({ ...formData, grade: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">COURSEWORK (comma separated)</label>
              <textarea rows={3} className="admin-input w-full" value={formData.coursework?.join(", ") || ""} onChange={e => setFormData({ ...formData, coursework: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })} />
            </div>
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">MATERIAL ICON</label>
              <input className="admin-input w-full" value={formData.icon || "school"} onChange={e => setFormData({ ...formData, icon: e.target.value })} />
            </div>
            <div>
              <label className="block mb-1 text-xs font-bold text-[var(--color-admin-text)]">ORDER (Sort Number)</label>
              <input type="number" required className="admin-input w-full" value={formData.order ?? 0} onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer mt-5">
                <input type="checkbox" checked={formData.isVisible ?? true} onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} />
                <span className="text-xs font-bold">IS VISIBLE</span>
              </label>
            </div>
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-4 admin-border border-t-2 border-l-0 border-r-0 border-b-0">
            <button type="button" onClick={resetForm} className="admin-btn flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">close</span> Cancel
            </button>
            <button type="submit" disabled={isLoading} className="admin-btn admin-btn-primary flex items-center gap-2 disabled:opacity-50">
              <span className="material-symbols-outlined text-[18px]">save</span> {isLoading ? "SAVING..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-heading font-black text-[var(--color-admin-text)]">EDUCATION</h2>
        <button onClick={handleAdd} className="admin-btn admin-btn-primary flex items-center gap-2 text-sm">
          <span className="material-symbols-outlined text-[18px]">add</span> Add New
        </button>
      </div>

      <div className="space-y-4">
        {data.map((item) => (
          <div key={item._id} className="admin-card p-4 flex justify-between items-center hover:-translate-y-0.5 transition-all">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-[var(--color-admin-text)] text-3xl">{item.icon}</span>
              <div>
                <h3 className="text-lg font-heading font-bold text-[var(--color-admin-text)]">{item.degree}</h3>
                <p className="text-xs text-[var(--color-admin-muted)] font-mono mt-1 flex items-center gap-2">
                  {item.institution} | {item.duration} | <span className={`admin-badge ${item.isVisible ? 'admin-badge-lime' : 'admin-badge-cyan'}`}>{item.isVisible ? "VISIBLE" : "HIDDEN"}</span> | ORDER: {item.order}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm font-mono">
              <button onClick={() => handleEdit(item)} className="admin-btn flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">edit</span> Edit
              </button>
              <button onClick={() => handleDelete(item._id)} className="admin-btn admin-btn-danger flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">delete</span> Delete
              </button>
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <p className="text-[var(--color-admin-muted)] text-center py-8 admin-border border-dashed font-mono">NO EDUCATION ENTRIES.</p>
        )}
      </div>
    </div>
  );
}
