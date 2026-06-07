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
      <div className="admin-card p-6 animate-[pop-in_0.4s_ease-out_forwards]">
        <h3 className="admin-heading-md mb-6">
          {editingId === "new" ? "Add New Project" : "Edit Project"}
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
              <label className="admin-label-bold block mb-1">SUBTITLE</label>
              <input 
                required 
                className="admin-input w-full" 
                value={formData.subtitle || ""} 
                onChange={e => setFormData({ ...formData, subtitle: e.target.value })} 
              />
            </div>
            <div className="col-span-2">
              <label className="admin-label-bold block mb-1">DESCRIPTION</label>
              <textarea 
                required 
                rows={4}
                className="admin-input w-full" 
                value={formData.description || ""} 
                onChange={e => setFormData({ ...formData, description: e.target.value })} 
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-1">TAGS (comma separated)</label>
              <input 
                className="admin-input w-full" 
                value={formData.tags?.join(", ") || ""} 
                onChange={e => setFormData({ ...formData, tags: e.target.value.split(",").map(t => t.trim()).filter(Boolean) })} 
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
              <label className="admin-label-bold block mb-1">GITHUB URL</label>
              <input 
                className="admin-input w-full" 
                value={formData.githubUrl || ""} 
                onChange={e => setFormData({ ...formData, githubUrl: e.target.value })} 
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-1">LIVE URL</label>
              <input 
                className="admin-input w-full" 
                value={formData.liveUrl || ""} 
                onChange={e => setFormData({ ...formData, liveUrl: e.target.value })} 
              />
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
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="admin-checkbox"
                  checked={formData.isVisible ?? true} 
                  onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} 
                />
                <span className="admin-label-bold">IS VISIBLE</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="admin-checkbox"
                  checked={formData.offset ?? false} 
                  onChange={e => setFormData({ ...formData, offset: e.target.checked })} 
                />
                <span className="admin-label-bold">OFFSET LAYOUT</span>
              </label>
            </div>
            <div className="col-span-2">
              <label className="admin-label-bold block mb-1">IMAGE UPLOAD (Cloudinary)</label>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <CloudinaryUpload 
                    folder="projects" 
                    onUploadSuccess={(url) => setFormData({ ...formData, imageUrl: url })} 
                  />
                </div>
                {formData.imageUrl && (
                  <div className="admin-icon-frame w-32 h-20 overflow-hidden">
                    <img src={formData.imageUrl} className="w-full h-full object-cover" alt="Preview" />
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
              <span className="material-symbols-outlined text-[18px]">save</span> {isLoading ? "SAVING..." : "Save Project"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="admin-heading-lg">PROJECTS</h2>
        <button onClick={handleAdd} className="admin-btn admin-btn-mint btn-hard-push flex items-center gap-2 text-sm">
          <span className="material-symbols-outlined text-[18px]">add</span> Add New
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((project, i) => (
          <div key={project._id} className="admin-card p-4 flex justify-between items-center sway-animation animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}>
            <div className="flex items-center gap-4">
              {project.imageUrl && (
                <div className="admin-icon-frame w-16 h-10 overflow-hidden">
                  <img src={project.imageUrl} className="w-full h-full object-cover" alt="" />
                </div>
              )}
              <div>
                <h3 className="admin-heading-md text-[var(--color-admin-text)]">{project.title}</h3>
                <p className="admin-label-bold text-[var(--color-admin-muted)] mt-1 flex items-center gap-2">
                  <span className={`admin-badge sticker-rotate-left ${project.isVisible ? 'admin-badge-mint' : 'admin-badge-yellow'}`}>{project.isVisible ? "VISIBLE" : "HIDDEN"}</span> <span className="admin-body-md">ORDER: {project.order}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <button onClick={() => handleEdit(project)} className="admin-btn btn-hard-push flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">edit</span> Edit
              </button>
              <button onClick={() => handleDelete(project._id)} className="admin-btn admin-btn-pink btn-hard-push flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">delete</span> Delete
              </button>
            </div>
          </div>
        ))}

        {projects.length === 0 && (
          <p className="text-[var(--color-admin-muted)] text-center py-8 admin-border border-dashed admin-body-md">NO PROJECTS FOUND.</p>
        )}
      </div>
    </div>
  );
}
