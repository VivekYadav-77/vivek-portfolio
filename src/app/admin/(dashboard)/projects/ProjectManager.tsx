"use client";

import { useState } from "react";
import { IProjectDoc, IProject } from "@/types";
import CloudinaryUpload from "@/components/Admin/CloudinaryUpload";

export default function ProjectManager({ initialData }: { initialData: IProjectDoc[] }) {
  const [projects, setProjects] = useState<IProjectDoc[]>(initialData);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<IProject>>({});
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setFormData({});
  };

  const handleEdit = (project: IProjectDoc) => {
    setEditingId(project._id);
    setFormData({ ...project });
  };

  const handleAdd = () => {
    setEditingId("new");
    setFormData({
      title: "",
      subtitle: "",
      description: "",
      tags: [],
      number: "001",
      color: "primary",
      githubUrl: "",
      liveUrl: "",
      imageUrl: "",
      offset: false,
      isVisible: true,
      order: projects.length
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProjects(projects.filter(p => p._id !== id));
      } else {
        alert("Delete failed");
      }
    } catch (e) {
      alert("Error deleting project");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const isNew = editingId === "new";
      const url = isNew ? "/api/admin/projects" : `/api/admin/projects/${editingId}`;
      const method = isNew ? "POST" : "PUT";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const json = await res.json();

      if (res.ok && json.success) {
        if (isNew) {
          setProjects([...projects, json.data]);
        } else {
          setProjects(projects.map(p => p._id === editingId ? json.data : p));
        }
        resetForm();
      } else {
        alert("Failed to save project: " + json.error);
      }
    } catch (err) {
      alert("Error saving project");
    } finally {
      setIsLoading(false);
    }
  };

  if (editingId) {
    return (
      <div className="border border-green-500 p-6 bg-black">
        <h3 className="text-xl text-green-500 mb-6 font-bold uppercase tracking-widest">
          {editingId === "new" ? "[ADD NEW PROJECT]" : "[EDIT PROJECT]"}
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
              <label className="block mb-1 text-xs">SUBTITLE</label>
              <input 
                required 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                value={formData.subtitle || ""} 
                onChange={e => setFormData({ ...formData, subtitle: e.target.value })} 
              />
            </div>
            <div className="col-span-2">
              <label className="block mb-1 text-xs">DESCRIPTION</label>
              <textarea 
                required 
                rows={4}
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                value={formData.description || ""} 
                onChange={e => setFormData({ ...formData, description: e.target.value })} 
              />
            </div>
            <div>
              <label className="block mb-1 text-xs">TAGS (comma separated)</label>
              <input 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                value={formData.tags?.join(", ") || ""} 
                onChange={e => setFormData({ ...formData, tags: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })} 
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
              <label className="block mb-1 text-xs">GITHUB URL</label>
              <input 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                value={formData.githubUrl || ""} 
                onChange={e => setFormData({ ...formData, githubUrl: e.target.value })} 
              />
            </div>
            <div>
              <label className="block mb-1 text-xs">LIVE URL</label>
              <input 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                value={formData.liveUrl || ""} 
                onChange={e => setFormData({ ...formData, liveUrl: e.target.value })} 
              />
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
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.isVisible ?? true} 
                  onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} 
                />
                <span className="text-xs">IS VISIBLE</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={formData.offset ?? false} 
                  onChange={e => setFormData({ ...formData, offset: e.target.checked })} 
                />
                <span className="text-xs">OFFSET LAYOUT</span>
              </label>
            </div>
            <div className="col-span-2">
              <label className="block mb-1 text-xs">IMAGE UPLOAD (Cloudinary)</label>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <CloudinaryUpload 
                    folder="projects" 
                    onUploadSuccess={(url) => setFormData({ ...formData, imageUrl: url })} 
                  />
                </div>
                {formData.imageUrl && (
                  <div className="w-32 h-20 border border-green-500/50 overflow-hidden">
                    <img src={formData.imageUrl} className="w-full h-full object-cover" alt="Preview" />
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
              {isLoading ? "SAVING..." : "[SAVE PROJECT]"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl text-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">PROJECTS</h2>
        <button onClick={handleAdd} className="bg-green-500 text-black px-4 py-2 hover:bg-green-400 font-bold text-sm">
          [+ ADD NEW]
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project._id} className="border border-green-500/50 p-4 flex justify-between items-center bg-black hover:border-green-500 transition-colors">
            <div className="flex items-center gap-4">
              {project.imageUrl && (
                <img src={project.imageUrl} className="w-16 h-10 object-cover grayscale opacity-80" alt="" />
              )}
              <div>
                <h3 className="text-lg text-green-400">{project.title}</h3>
                <p className="text-xs text-green-600">
                  {project.isVisible ? "VISIBLE" : "HIDDEN"} | ORDER: {project.order}
                </p>
              </div>
            </div>
            <div className="space-x-4 text-sm font-mono">
              <button onClick={() => handleEdit(project)} className="text-green-500 hover:text-green-300 transition-colors">[EDIT]</button>
              <button onClick={() => handleDelete(project._id)} className="text-red-500 hover:text-red-400 transition-colors">[DELETE]</button>
            </div>
          </div>
        ))}

        {projects.length === 0 && (
          <p className="text-green-700 text-center py-8 border border-dashed border-green-700/50">NO PROJECTS FOUND.</p>
        )}
      </div>
    </div>
  );
}
