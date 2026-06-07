"use client";

import { useState } from "react";
import { ITechStackDoc, ITechStack, ITechItem } from "@/types";

export default function TechStackManager({ initialData }: { initialData: ITechStackDoc[] }) {
  const [stacks, setStacks] = useState<ITechStackDoc[]>(initialData);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<ITechStack>>({});
  const [itemsList, setItemsList] = useState<ITechItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setFormData({});
    setItemsList([]);
  };

  const handleEdit = (stack: ITechStackDoc) => {
    setEditingId(stack._id);
    setFormData({ ...stack });
    setItemsList(stack.items || []);
  };

  const handleAdd = () => {
    setEditingId("new");
    setFormData({
      category: "Frontend/UI",
      icon: "web",
      isVisible: true,
      order: stacks.length
    });
    setItemsList([]);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this tech stack category?")) return;
    try {
      const res = await fetch(`/api/admin/techstack/${id}`, { method: "DELETE" });
      if (res.ok) {
        setStacks(stacks.filter(s => s._id !== id));
      } else {
        alert("Delete failed");
      }
    } catch (e) {
      alert("Error deleting stack");
    }
  };

  const handleItemChange = (index: number, field: keyof ITechItem, value: string) => {
    const newItems = [...itemsList];
    newItems[index] = { ...newItems[index], [field]: value };
    setItemsList(newItems);
  };

  const handleAddItem = () => setItemsList([...itemsList, { name: "", icon: "" }]);
  const handleRemoveItem = (index: number) => setItemsList(itemsList.filter((_, i) => i !== index));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const isNew = editingId === "new";
      const url = isNew ? "/api/admin/techstack" : `/api/admin/techstack/${editingId}`;
      const method = isNew ? "POST" : "PUT";

      const payload = { ...formData, items: itemsList };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json();

      if (res.ok && json.success) {
        if (isNew) {
          setStacks([...stacks, json.data]);
        } else {
          setStacks(stacks.map(s => s._id === editingId ? json.data : s));
        }
        resetForm();
      } else {
        alert("Failed to save: " + json.error);
      }
    } catch (err) {
      alert("Error saving tech stack");
    } finally {
      setIsLoading(false);
    }
  };

  if (editingId) {
    return (
      <div className="admin-card p-6 animate-[pop-in_0.4s_ease-out_forwards]">
        <h3 className="admin-heading-md mb-6">
          {editingId === "new" ? "Add New Stack" : "Edit Stack"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 admin-body-md text-[var(--color-admin-text)]">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="admin-label-bold block mb-1 text-[var(--color-admin-text)]">CATEGORY</label>
              <select 
                required 
                className="admin-input w-full" 
                value={formData.category || "Frontend/UI"} 
                onChange={e => setFormData({ ...formData, category: e.target.value as any })}
              >
                <option value="Frontend/UI">Frontend/UI</option>
                <option value="Backend/DSA">Backend/DSA</option>
                <option value="Data Store">Data Store</option>
                <option value="Real-Time">Real-Time</option>
                <option value="DevOps/Infra">DevOps/Infra</option>
              </select>
            </div>
            <div>
              <label className="admin-label-bold block mb-1 text-[var(--color-admin-text)]">MATERIAL ICON</label>
              <input 
                required 
                className="admin-input w-full" 
                value={formData.icon || ""} 
                placeholder="e.g. web, database, cloud"
                onChange={e => setFormData({ ...formData, icon: e.target.value })} 
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-1 text-[var(--color-admin-text)]">ORDER (Sort Number)</label>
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
          </div>

          <div className="mt-8 pt-4 admin-border border-t-2 border-l-0 border-r-0 border-b-0">
            <div className="flex justify-between items-center mb-4">
              <label className="admin-label-bold block text-[var(--color-admin-text)]">TECHNOLOGY ITEMS</label>
              <button type="button" onClick={handleAddItem} className="admin-btn btn-hard-push text-xs py-1 px-3 flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">add</span> Add Item
              </button>
            </div>
            
            {itemsList.map((item, index) => (
              <div key={index} className="flex gap-2 mb-2 items-center">
                <input 
                  placeholder="Name (e.g. REACT)"
                  className="admin-input flex-1" 
                  value={item.name} 
                  onChange={e => handleItemChange(index, "name", e.target.value)} 
                />
                <input 
                  placeholder="Icon (optional)"
                  className="admin-input flex-1" 
                  value={item.icon || ""} 
                  onChange={e => handleItemChange(index, "icon", e.target.value)} 
                />
                <button type="button" onClick={() => handleRemoveItem(index)} className="admin-btn admin-btn-pink btn-hard-push px-3 py-2 flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">close</span>
                </button>
              </div>
            ))}
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-4 admin-border border-t-2 border-l-0 border-r-0 border-b-0">
            <button type="button" onClick={resetForm} className="admin-btn btn-hard-push flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">close</span> Cancel
            </button>
            <button type="submit" disabled={isLoading} className="admin-btn admin-btn-mint btn-hard-push flex items-center gap-2 disabled:opacity-50">
              <span className="material-symbols-outlined text-[18px]">save</span> {isLoading ? "SAVING..." : "Save Stack"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="admin-heading-lg">TECH STACKS</h2>
        <button onClick={handleAdd} className="admin-btn admin-btn-mint btn-hard-push flex items-center gap-2 text-sm">
          <span className="material-symbols-outlined text-[18px]">add</span> Add New
        </button>
      </div>

      <div className="space-y-4">
        {stacks.map((stack, i) => (
          <div key={stack._id} className="admin-card sway-animation p-4 flex justify-between items-center animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards]" style={{ animationDelay: `${i * 0.06}s`, opacity: 0 }}>
            <div className="flex items-center gap-4">
              <div className="admin-icon-frame">
                <span className="material-symbols-outlined text-[var(--color-admin-text)] text-2xl">{stack.icon}</span>
              </div>
              <div>
                <h3 className="admin-heading-md text-[var(--color-admin-text)]">{stack.category}</h3>
                <p className="admin-body-md text-[var(--color-admin-muted)] mt-1 flex items-center gap-2">
                  <span className="admin-badge admin-badge-yellow sticker-rotate-left">{stack.items?.length || 0} ITEMS</span>
                  <span className={`admin-badge sticker-rotate-right ${stack.isVisible ? 'admin-badge-mint' : 'admin-badge-yellow'}`}>{stack.isVisible ? "VISIBLE" : "HIDDEN"}</span>
                  <span className="admin-label-bold">ORDER: {stack.order}</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <button onClick={() => handleEdit(stack)} className="admin-btn admin-btn-yellow btn-hard-push flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">edit</span> Edit
              </button>
              <button onClick={() => handleDelete(stack._id)} className="admin-btn admin-btn-pink btn-hard-push flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">delete</span> Delete
              </button>
            </div>
          </div>
        ))}

        {stacks.length === 0 && (
          <p className="text-[var(--color-admin-muted)] text-center py-8 admin-border border-dashed admin-body-md">NO STACKS FOUND.</p>
        )}
      </div>
    </div>
  );
}
