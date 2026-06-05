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
      <div className="border border-green-500 p-6 bg-black">
        <h3 className="text-xl text-green-500 mb-6 font-bold uppercase tracking-widest">
          {editingId === "new" ? "[ADD NEW EDUCATION]" : "[EDIT EDUCATION]"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 text-green-500 font-mono text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-xs">DEGREE</label>
              <input required className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.degree || ""} onChange={e => setFormData({ ...formData, degree: e.target.value })} />
            </div>
            <div>
              <label className="block mb-1 text-xs">INSTITUTION</label>
              <input required className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.institution || ""} onChange={e => setFormData({ ...formData, institution: e.target.value })} />
            </div>
            <div>
              <label className="block mb-1 text-xs">DURATION</label>
              <input required className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.duration || ""} onChange={e => setFormData({ ...formData, duration: e.target.value })} />
            </div>
            <div>
              <label className="block mb-1 text-xs">GRADE / CGPA</label>
              <input required className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.grade || ""} onChange={e => setFormData({ ...formData, grade: e.target.value })} />
            </div>
            <div className="col-span-2">
              <label className="block mb-1 text-xs">COURSEWORK (comma separated)</label>
              <textarea rows={3} className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.coursework?.join(", ") || ""} onChange={e => setFormData({ ...formData, coursework: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })} />
            </div>
            <div>
              <label className="block mb-1 text-xs">MATERIAL ICON</label>
              <input className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.icon || "school"} onChange={e => setFormData({ ...formData, icon: e.target.value })} />
            </div>
            <div>
              <label className="block mb-1 text-xs">ORDER (Sort Number)</label>
              <input type="number" required className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" value={formData.order ?? 0} onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer mt-5">
                <input type="checkbox" checked={formData.isVisible ?? true} onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} />
                <span className="text-xs">IS VISIBLE</span>
              </label>
            </div>
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-4 border-t border-green-500/30">
            <button type="button" onClick={resetForm} className="px-4 py-2 hover:bg-green-500/10 transition-colors">[CANCEL]</button>
            <button type="submit" disabled={isLoading} className="bg-green-500 text-black px-6 py-2 hover:bg-green-400 font-bold transition-colors disabled:opacity-50">{isLoading ? "SAVING..." : "[SAVE]"}</button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl text-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">EDUCATION</h2>
        <button onClick={handleAdd} className="bg-green-500 text-black px-4 py-2 hover:bg-green-400 font-bold text-sm">[+ ADD NEW]</button>
      </div>

      <div className="space-y-4">
        {data.map((item) => (
          <div key={item._id} className="border border-green-500/50 p-4 flex justify-between items-center bg-black hover:border-green-500 transition-colors">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-green-400 text-3xl">{item.icon}</span>
              <div>
                <h3 className="text-lg text-green-400">{item.degree}</h3>
                <p className="text-xs text-green-600">{item.institution} | {item.duration} | ORDER: {item.order}</p>
              </div>
            </div>
            <div className="space-x-4 text-sm font-mono">
              <button onClick={() => handleEdit(item)} className="text-green-500 hover:text-green-300 transition-colors">[EDIT]</button>
              <button onClick={() => handleDelete(item._id)} className="text-red-500 hover:text-red-400 transition-colors">[DELETE]</button>
            </div>
          </div>
        ))}

        {data.length === 0 && (
          <p className="text-green-700 text-center py-8 border border-dashed border-green-700/50">NO EDUCATION ENTRIES.</p>
        )}
      </div>
    </div>
  );
}
