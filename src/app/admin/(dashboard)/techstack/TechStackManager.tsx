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
      <div className="border border-green-500 p-6 bg-black">
        <h3 className="text-xl text-green-500 mb-6 font-bold uppercase tracking-widest">
          {editingId === "new" ? "[ADD NEW STACK]" : "[EDIT STACK]"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4 text-green-500 font-mono text-sm">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-xs">CATEGORY</label>
              <select 
                required 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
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
              <label className="block mb-1 text-xs">MATERIAL ICON</label>
              <input 
                required 
                className="w-full bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                value={formData.icon || ""} 
                placeholder="e.g. web, database, cloud"
                onChange={e => setFormData({ ...formData, icon: e.target.value })} 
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
              <label className="flex items-center gap-2 cursor-pointer mt-5">
                <input 
                  type="checkbox" 
                  checked={formData.isVisible ?? true} 
                  onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} 
                />
                <span className="text-xs">IS VISIBLE</span>
              </label>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-green-500/30">
            <div className="flex justify-between items-center mb-4">
              <label className="block text-xs font-bold">TECHNOLOGY ITEMS</label>
              <button type="button" onClick={handleAddItem} className="text-xs border border-green-500/50 px-2 py-1 hover:bg-green-500/20">
                [+ ADD ITEM]
              </button>
            </div>
            
            {itemsList.map((item, index) => (
              <div key={index} className="flex gap-2 mb-2 items-center">
                <input 
                  placeholder="Name (e.g. REACT)"
                  className="flex-1 bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                  value={item.name} 
                  onChange={e => handleItemChange(index, "name", e.target.value)} 
                />
                <input 
                  placeholder="Icon (optional)"
                  className="flex-1 bg-black border border-green-500/50 p-2 outline-none focus:border-green-400" 
                  value={item.icon || ""} 
                  onChange={e => handleItemChange(index, "icon", e.target.value)} 
                />
                <button type="button" onClick={() => handleRemoveItem(index)} className="text-red-500 px-2 py-2 border border-red-500/50 hover:bg-red-500/20">
                  X
                </button>
              </div>
            ))}
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-4 border-t border-green-500/30">
            <button type="button" onClick={resetForm} className="px-4 py-2 hover:bg-green-500/10 transition-colors">
              [CANCEL]
            </button>
            <button type="submit" disabled={isLoading} className="bg-green-500 text-black px-6 py-2 hover:bg-green-400 font-bold transition-colors disabled:opacity-50">
              {isLoading ? "SAVING..." : "[SAVE STACK]"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl text-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">TECH STACKS</h2>
        <button onClick={handleAdd} className="bg-green-500 text-black px-4 py-2 hover:bg-green-400 font-bold text-sm">
          [+ ADD NEW]
        </button>
      </div>

      <div className="space-y-4">
        {stacks.map((stack) => (
          <div key={stack._id} className="border border-green-500/50 p-4 flex justify-between items-center bg-black hover:border-green-500 transition-colors">
            <div className="flex items-center gap-4">
              <span className="material-symbols-outlined text-green-400 text-3xl">{stack.icon}</span>
              <div>
                <h3 className="text-lg text-green-400 uppercase font-bold">{stack.category}</h3>
                <p className="text-xs text-green-600">
                  {stack.items?.length || 0} ITEMS | {stack.isVisible ? "VISIBLE" : "HIDDEN"} | ORDER: {stack.order}
                </p>
              </div>
            </div>
            <div className="space-x-4 text-sm font-mono">
              <button onClick={() => handleEdit(stack)} className="text-green-500 hover:text-green-300 transition-colors">[EDIT]</button>
              <button onClick={() => handleDelete(stack._id)} className="text-red-500 hover:text-red-400 transition-colors">[DELETE]</button>
            </div>
          </div>
        ))}

        {stacks.length === 0 && (
          <p className="text-green-700 text-center py-8 border border-dashed border-green-700/50">NO STACKS FOUND.</p>
        )}
      </div>
    </div>
  );
}
