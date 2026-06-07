"use client";

import { useState } from "react";
import { IExperienceDoc, IExperience } from "@/types";

export default function ExperienceManager({ initialData }: { initialData: IExperienceDoc[] }) {
  const [data, setData] = useState<IExperienceDoc[]>(initialData);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<IExperience>>({});
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleEdit = (item: IExperienceDoc) => {
    setEditingId(item._id);
    setFormData({ ...item });
  };

  const handleAdd = () => {
    setEditingId("new");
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
    if (!confirm("Are you sure you want to delete this experience entry?")) return;
    try {
      const res = await fetch(`/api/admin/experience/${id}`, { method: "DELETE" });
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
      const url = isNew ? "/api/admin/experience" : `/api/admin/experience/${editingId}`;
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
      alert("Error saving experience");
    } finally {
      setIsLoading(false);
    }
  };

  if (editingId) {
    return (
      <div className="admin-card p-6 animate-[pop-in_0.4s_ease-out_forwards]">
        <h3 className="admin-heading-md mb-6">
          {editingId === "new" ? "Add New Experience" : "Edit Experience"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 admin-body-md">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label-bold block mb-1">ROLE / TITLE</label>
              <input required className="admin-input" value={formData.role || ""} onChange={e => setFormData({ ...formData, role: e.target.value })} />
            </div>
            <div>
              <label className="admin-label-bold block mb-1">COMPANY</label>
              <input required className="admin-input" value={formData.company || ""} onChange={e => setFormData({ ...formData, company: e.target.value })} />
            </div>
            <div>
              <label className="admin-label-bold block mb-1">DURATION</label>
              <input required className="admin-input" value={formData.duration || ""} onChange={e => setFormData({ ...formData, duration: e.target.value })} />
            </div>
            <div>
              <label className="admin-label-bold block mb-1">MATERIAL ICON</label>
              <input className="admin-input" value={formData.icon || "work"} onChange={e => setFormData({ ...formData, icon: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="admin-label-bold block mb-1">RESPONSIBILITIES / POINTS (one per line)</label>
              <textarea rows={5} className="admin-input" value={formData.points?.join("\n") || ""} onChange={e => setFormData({ ...formData, points: e.target.value.split("\n").map(t => t.trim()).filter(Boolean) })} />
            </div>
            <div className="col-span-2">
              <label className="admin-label-bold block mb-1">TECHNOLOGIES USED (comma separated)</label>
              <input className="admin-input" value={formData.technologies?.join(", ") || ""} onChange={e => setFormData({ ...formData, technologies: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })} />
            </div>
            <div>
              <label className="admin-label-bold block mb-1">ORDER (Sort Number)</label>
              <input type="number" required className="admin-input" value={formData.order ?? 0} onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer mt-5">
                <input type="checkbox" className="admin-checkbox" checked={formData.isVisible ?? true} onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} />
                <span className="admin-label-bold">IS VISIBLE</span>
              </label>
            </div>
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-4 border-t-2 admin-border">
            <button type="button" onClick={resetForm} className="admin-btn btn-hard-push">
              <span className="material-symbols-outlined text-[18px]">close</span>
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="admin-btn admin-btn-primary btn-hard-push disabled:opacity-50">
              <span className="material-symbols-outlined text-[18px]">save</span>
              {isLoading ? "SAVING..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="admin-heading-lg">EXPERIENCE</h2>
        <button onClick={handleAdd} className="admin-btn admin-btn-mint btn-hard-push">
          <span className="material-symbols-outlined text-[18px]">add</span>
          Add New
        </button>
      </div>

      <div className="space-y-4">
        {data.map((item, i) => (
          <div key={item._id} className="admin-card p-4 flex justify-between items-center sway-animation animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}>
            <div className="flex items-center gap-4">
              <div className="admin-icon-frame">
                <span className="material-symbols-outlined text-3xl">{item.icon}</span>
              </div>
              <div>
                <h3 className="admin-heading-md">{item.role} @ {item.company}</h3>
                <p className="admin-label-bold text-[var(--color-admin-muted)] mt-1">
                  {item.duration} | {item.points?.length || 0} POINTS | ORDER: {item.order}
                  <span className={`ml-3 admin-badge sticker-rotate-right ${item.isVisible ? "admin-badge-mint" : "admin-badge-yellow"}`}>
                    {item.isVisible ? "VISIBLE" : "HIDDEN"}
                  </span>
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={() => handleEdit(item)} className="admin-btn btn-hard-push">
                <span className="material-symbols-outlined text-[18px]">edit</span>
                Edit
              </button>
              <button onClick={() => handleDelete(item._id)} className="admin-btn admin-btn-pink btn-hard-push">
                <span className="material-symbols-outlined text-[18px]">delete</span>
                Delete
              </button>
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <p className="text-[var(--color-admin-muted)] text-center py-8 border-2 border-dashed admin-border admin-body-md">NO EXPERIENCE ENTRIES.</p>
        )}
      </div>
    </div>
  );
}
