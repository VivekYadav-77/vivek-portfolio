"use client";

import { useState } from "react";
import { ITechStackDoc, ITechStack, ITechItem } from "@/types";
import { useAdminNotification } from "@/components/Admin/AdminNotificationContext";

const MATERIAL_ICONS = [
  { value: "web", label: "Frontend / UI (web)" },
  { value: "api", label: "Backend / API (api)" },
  { value: "database", label: "Database / Storage (database)" },
  { value: "cloud", label: "DevOps / Infra (cloud)" },
  { value: "terminal", label: "Tools / CLI (terminal)" },
  { value: "smartphone", label: "Mobile / App (smartphone)" },
  { value: "smart_toy", label: "AI / ML (smart_toy)" },
  { value: "language", label: "Languages / Core (language)" },
  { value: "hub", label: "Networking / Hub (hub)" },
  { value: "data_object", label: "Data & Logic (data_object)" },
];

const DEVICONS = [
  { value: "devicon-react-original", label: "React" },
  { value: "devicon-nextjs-plain", label: "Next.js" },
  { value: "devicon-javascript-plain", label: "JavaScript" },
  { value: "devicon-typescript-plain", label: "TypeScript" },
  { value: "devicon-nodejs-plain", label: "Node.js" },
  { value: "devicon-python-plain", label: "Python" },
  { value: "devicon-html5-plain", label: "HTML5" },
  { value: "devicon-css3-plain", label: "CSS3" },
  { value: "devicon-mongodb-plain", label: "MongoDB" },
  { value: "devicon-postgresql-plain", label: "PostgreSQL" },
  { value: "devicon-docker-plain", label: "Docker" },
  { value: "devicon-git-plain", label: "Git" },
  { value: "devicon-amazonwebservices-plain-wordmark", label: "AWS" },
  { value: "devicon-firebase-plain", label: "Firebase" },
  { value: "devicon-tailwindcss-original", label: "Tailwind CSS" },
];

const CATEGORY_PRESETS = [
  { value: "Frontend / UI", label: "Frontend / UI" },
  { value: "Backend / API", label: "Backend / API" },
  { value: "Database / Storage", label: "Database / Storage" },
  { value: "DevOps / Infra", label: "DevOps / Infra" },
  { value: "Tools / CLI", label: "Tools / CLI" },
  { value: "Mobile / App", label: "Mobile / App" },
  { value: "AI / ML", label: "AI / ML" },
  { value: "Languages / Core", label: "Languages / Core" },
  { value: "Networking / Hub", label: "Networking / Hub" },
  { value: "Data & Logic", label: "Data & Logic" }
];

function CustomDropdown({ options, value, onChange, placeholder }: { options: {value: string, label: string}[], value: string, onChange: (v: string) => void, placeholder: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const isPreset = !value || options.some(o => o.value === value);
  const [isCustom, setIsCustom] = useState(!isPreset);

  if (isCustom) {
    return (
      <div className="flex gap-2 w-full">
         <input 
           className="admin-input neo-shadow-xs flex-1 w-full"
           value={value}
           onChange={e => onChange(e.target.value)}
           placeholder="Type custom class or URL..."
           autoFocus
         />
         <button 
           type="button" 
           onClick={() => { setIsCustom(false); onChange(""); }}
           className="bg-[var(--color-admin-surface)] text-[var(--color-admin-text)] border-2 border-[var(--color-admin-border)] w-12 flex items-center justify-center hover:bg-[var(--color-admin-pink)] transition-colors"
           title="Cancel Custom Input"
         >
           <span className="material-symbols-outlined">close</span>
         </button>
      </div>
    );
  }

  return (
    <div className="relative w-full">
       <div 
         className="admin-input neo-shadow-xs flex justify-between items-center w-full text-left cursor-pointer bg-[var(--color-admin-surface)] text-[var(--color-admin-text)] select-none"
         onClick={() => setIsOpen(!isOpen)}
       >
         <span className="truncate opacity-90">
           {value ? options.find(o => o.value === value)?.label || value : placeholder}
         </span>
         <span className="material-symbols-outlined">{isOpen ? 'expand_less' : 'expand_more'}</span>
       </div>
       
       {isOpen && (
         <>
           <div className="fixed inset-0 z-[100]" onClick={() => setIsOpen(false)}></div>
           <div className="absolute z-[101] mt-2 w-full max-h-64 overflow-y-auto bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] neo-shadow">
              <div 
                className="p-3 border-b-2 border-[var(--color-admin-border)] hover:bg-[var(--color-admin-surface-dim)] cursor-pointer admin-label-bold transition-colors opacity-70"
                onClick={() => { onChange(""); setIsOpen(false); setIsCustom(false); }}
              >
                (Blank / Clear)
              </div>
              {options.map(o => (
                 <div 
                   key={o.value} 
                   className="p-3 border-b-2 border-[var(--color-admin-border)] hover:bg-[var(--color-admin-primary-container)] hover:text-black cursor-pointer admin-label-bold transition-colors"
                   onClick={() => { onChange(o.value); setIsOpen(false); }}
                 >
                   {o.label}
                 </div>
              ))}
              <div 
                className="p-3 bg-[var(--color-admin-surface-container)] hover:bg-[var(--color-admin-mint)] hover:text-black cursor-pointer admin-label-bold transition-colors text-center uppercase"
                onClick={() => { setIsCustom(true); setIsOpen(false); onChange(""); }}
              >
                + Type Custom Value
              </div>
           </div>
         </>
       )}
    </div>
  );
}

export default function TechStackManager({ initialData }: { initialData: ITechStackDoc[] }) {
  const { showAlert, showConfirm } = useAdminNotification();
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
    if (stacks.length >= 10) {
      showAlert("Maximum capacity reached. Cannot initialize more than 10 nodes.", "error");
      return;
    }
    setEditingId("new");
    setFormData({
      category: "Frontend/UI",
      icon: "web",
      color: "primary",
      isVisible: true,
      order: stacks.length
    });
    setItemsList([]);
  };

  const handleDelete = async (id: string) => {
    showConfirm("Are you sure you want to delete this infrastructure node?", async () => {
      try {
        const res = await fetch(`/api/admin/techstack/${id}`, { method: "DELETE" });
        if (res.ok) {
          setStacks(stacks.filter(s => s._id !== id));
          showAlert("Infrastructure node deleted successfully.", "success");
        } else {
          showAlert("Delete failed.", "error");
        }
      } catch (e) {
        showAlert("Error deleting node.", "error");
      }
    });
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
      const method = isNew ? "POST" : "PATCH";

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
          showAlert("Tech stack category created successfully.", "success");
        } else {
          setStacks(stacks.map(s => s._id === editingId ? json.data : s));
          showAlert("Tech stack category updated successfully.", "success");
        }
        resetForm();
      } else {
        showAlert("Failed to save: " + (json.error || "Validation error"), "error");
      }
    } catch (err) {
      showAlert("Error saving tech stack node.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  if (editingId) {
    return (
      <div className="bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-8 neo-shadow animate-[pop-in_0.4s_ease-out_forwards] mb-12">
        <h3 className="admin-heading-lg mb-6 uppercase text-[var(--color-admin-text)]">
          {editingId === "new" ? "Initialize New Node" : "Edit Node Metadata"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-6 admin-body-md text-[var(--color-admin-text)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="admin-label-bold block mb-2 uppercase opacity-80 text-[var(--color-admin-text)]">Category</label>
              <CustomDropdown 
                options={CATEGORY_PRESETS}
                value={formData.category || ""}
                onChange={(val) => setFormData({ ...formData, category: val as any })}
                placeholder="-- Select Category --"
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase opacity-80 text-[var(--color-admin-text)]">Material Icon</label>
              <CustomDropdown 
                options={MATERIAL_ICONS}
                value={formData.icon || ""}
                onChange={(val) => setFormData({ ...formData, icon: val })}
                placeholder="-- Select Icon --"
              />
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase opacity-80 text-[var(--color-admin-text)]">Theme Color</label>
              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 border-2 border-[var(--color-admin-border)] shrink-0" style={{ backgroundColor: `var(--color-${formData.color || 'primary'})` }} title="Live Preview"></div>
                <select 
                  className="admin-input neo-shadow-xs flex-1" 
                  value={formData.color || "primary"} 
                  onChange={e => setFormData({ ...formData, color: e.target.value as any })}
                >
                  <option value="primary">Theme Primary (Layer 1)</option>
                  <option value="secondary">Theme Secondary (Layer 2)</option>
                  <option value="tertiary">Theme Tertiary (Layer 3)</option>
                  <option value="accent">Theme Accent (Layer 4)</option>
                </select>
              </div>
              <p className="text-xs mt-2 opacity-70 italic text-[var(--color-admin-text)]">
                * Live color preview based on active global frontend theme.
              </p>
            </div>
            <div>
              <label className="admin-label-bold block mb-2 uppercase opacity-80 text-[var(--color-admin-text)]">Order (Sort Number)</label>
              <input 
                type="number"
                required
                className="admin-input neo-shadow-xs" 
                value={formData.order ?? 0} 
                onChange={e => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })} 
              />
            </div>
            <div className="flex items-center gap-4 pt-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="admin-checkbox"
                  checked={formData.isVisible ?? true} 
                  onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} 
                />
                <span className="admin-label-bold uppercase">Is Visible</span>
              </label>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t-4 border-[var(--color-admin-border)] border-dashed">
            <div className="flex justify-between items-center mb-6">
              <label className="admin-label-bold block uppercase opacity-80 text-[var(--color-admin-text)]">Technology Synapses (Items)</label>
              <button type="button" onClick={handleAddItem} className="bg-[var(--color-admin-surface)] text-[var(--color-admin-text)] px-4 py-2 admin-label-bold uppercase flex items-center gap-2 border-2 border-[var(--color-admin-border)] neo-shadow-xs hover:bg-[var(--color-admin-primary-container)] hover:text-black transition-colors active:translate-x-1 active:translate-y-1 active:shadow-none">
                <span className="material-symbols-outlined text-[18px]">add</span> Add Item
              </button>
            </div>
            
            <div className="space-y-3">
              {itemsList.map((item, index) => (
                <div key={index} className="flex flex-col lg:flex-row gap-3 items-start lg:items-center bg-[var(--color-admin-surface-container)] p-3 border-2 border-[var(--color-admin-border)]">
                  <span className="admin-label-bold opacity-50 px-2 mt-2 lg:mt-0">#{index + 1}</span>
                  <input 
                    placeholder="Name (e.g. React)"
                    className="admin-input flex-1 neo-shadow-xs w-full lg:w-auto" 
                    value={item.name} 
                    onChange={e => handleItemChange(index, "name", e.target.value)} 
                  />
                  
                  <div className="flex-1 flex w-full">
                    <CustomDropdown 
                      options={DEVICONS}
                      value={item.icon || ""}
                      onChange={(val) => handleItemChange(index, "icon", val)}
                      placeholder="No Icon (Blank)"
                    />
                  </div>

                  <button type="button" onClick={() => handleRemoveItem(index)} className="bg-[var(--color-admin-pink)] text-black p-3 border-2 border-[var(--color-admin-border)] neo-shadow-xs hover:bg-red-500 transition-colors flex items-center justify-center active:translate-x-1 active:translate-y-1 active:shadow-none w-full lg:w-auto">
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                </div>
              ))}
              {itemsList.length === 0 && (
                <p className="admin-body-md text-center opacity-50 py-4 italic border-2 border-[var(--color-admin-border)] border-dashed">No synapses added yet.</p>
              )}
            </div>
          </div>
          
          <div className="flex justify-end gap-4 mt-8 pt-6 border-t-4 border-[var(--color-admin-border)]">
            <button type="button" onClick={resetForm} className="bg-[var(--color-admin-surface)] text-[var(--color-admin-text)] px-6 py-3 admin-label-bold uppercase hover:bg-[var(--color-admin-surface-dim)] transition-colors flex items-center gap-2 border-2 border-[var(--color-admin-border)] neo-shadow-xs active:translate-x-1 active:translate-y-1 active:shadow-none">
              <span className="material-symbols-outlined text-[18px]">close</span> Cancel
            </button>
            <button type="submit" disabled={isLoading} className="bg-[var(--color-admin-mint)] text-black px-6 py-3 admin-label-bold uppercase hover:brightness-110 transition-colors flex items-center gap-2 border-2 border-[var(--color-admin-border)] neo-shadow-sm active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-50">
              <span className="material-symbols-outlined text-[18px]">save</span> {isLoading ? "SYNCING..." : "Save Node"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  // Mapping from ProjectColor to neo-brutalism classes
  const colorMap: Record<string, { bg: string; text: string; dot: string; badgeText: string; hoverBorder: string; hoverShadow: string }> = {
    primary: { bg: "bg-[var(--color-admin-primary-container)]", text: "text-[var(--color-admin-on-primary-container)]", dot: "bg-[var(--color-admin-primary)]", badgeText: "text-black", hoverBorder: "hover:border-[var(--color-admin-primary)]", hoverShadow: "hover:shadow-[6px_6px_0px_0px_var(--color-admin-primary)]" },
    secondary: { bg: "bg-[var(--color-admin-secondary-container)]", text: "text-white", dot: "bg-[var(--color-admin-secondary)]", badgeText: "text-white", hoverBorder: "hover:border-[var(--color-admin-secondary)]", hoverShadow: "hover:shadow-[6px_6px_0px_0px_var(--color-admin-secondary)]" },
    tertiary: { bg: "bg-[var(--color-admin-tertiary-container)]", text: "text-[var(--color-admin-on-tertiary-container)]", dot: "bg-[var(--color-admin-tertiary)]", badgeText: "text-black", hoverBorder: "hover:border-[var(--color-admin-tertiary)]", hoverShadow: "hover:shadow-[6px_6px_0px_0px_var(--color-admin-tertiary)]" },
    accent: { bg: "bg-[var(--color-admin-accent)]", text: "text-white", dot: "bg-[var(--color-admin-accent)]", badgeText: "text-white", hoverBorder: "hover:border-[var(--color-admin-accent)]", hoverShadow: "hover:shadow-[6px_6px_0px_0px_var(--color-admin-accent)]" },
    gold: { bg: "bg-[var(--color-admin-gold)]", text: "text-black", dot: "bg-[var(--color-admin-gold)]", badgeText: "text-black", hoverBorder: "hover:border-[var(--color-admin-gold)]", hoverShadow: "hover:shadow-[6px_6px_0px_0px_var(--color-admin-gold)]" },
    emerald: { bg: "bg-[var(--color-admin-emerald)]", text: "text-white", dot: "bg-[var(--color-admin-emerald)]", badgeText: "text-white", hoverBorder: "hover:border-[var(--color-admin-emerald)]", hoverShadow: "hover:shadow-[6px_6px_0px_0px_var(--color-admin-emerald)]" },
    rose: { bg: "bg-[var(--color-admin-rose)]", text: "text-white", dot: "bg-[var(--color-admin-rose)]", badgeText: "text-white", hoverBorder: "hover:border-[var(--color-admin-rose)]", hoverShadow: "hover:shadow-[6px_6px_0px_0px_var(--color-admin-rose)]" },
  };

  return (
    <div className="animate-[slide-up-stagger_0.5s_cubic-bezier(0.16,1,0.3,1)_forwards] space-y-12">
      
      {/* Neural Capacity Header */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-8 neo-shadow relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="admin-heading-xl uppercase mb-6 text-[var(--color-admin-text)]">Neural Capacity</h2>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2 admin-label-bold uppercase text-[var(--color-admin-text)]">
                  <span>Frontend Synapse</span>
                  <span>94%</span>
                </div>
                <div className="h-8 bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] overflow-hidden relative">
                  <div className="h-full bg-[var(--color-admin-primary-container)] w-[94%] border-r-4 border-[var(--color-admin-border)] relative">
                    <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)", backgroundSize: "200% 100%", animation: "shimmer 2s infinite linear" }}></div>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2 admin-label-bold uppercase text-[var(--color-admin-text)]">
                  <span>Backend Core</span>
                  <span>81%</span>
                </div>
                <div className="h-8 bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] overflow-hidden relative">
                  <div className="h-full bg-[var(--color-admin-secondary-container)] w-[81%] border-r-4 border-[var(--color-admin-border)] relative">
                    <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)", backgroundSize: "200% 100%", animation: "shimmer 2s infinite linear", animationDelay: "-0.5s" }}></div>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2 admin-label-bold uppercase text-[var(--color-admin-text)]">
                  <span>AI/Data Cortex</span>
                  <span>67%</span>
                </div>
                <div className="h-8 bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] overflow-hidden relative">
                  <div className="h-full bg-[var(--color-admin-tertiary-container)] w-[67%] border-r-4 border-[var(--color-admin-border)] relative">
                    <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)", backgroundSize: "200% 100%", animation: "shimmer 2s infinite linear", animationDelay: "-1s" }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative Sticker overlap */}
          <div className="absolute -right-4 -bottom-4 rotate-12 float-animation hidden lg:block">
            <img alt="Energy Sticker" className="w-32 h-32 opacity-20" src="/images/admin/cyborg-bird.png" />
          </div>
        </div>

        {/* Mascot System Monitor */}
        <div className="bg-[var(--color-admin-surface-container)] border-4 border-[var(--color-admin-border)] p-8 neo-shadow flex flex-col items-center justify-center text-center relative group overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[5px] bg-[var(--color-admin-mint)] opacity-0 group-hover:opacity-80 transition-opacity pointer-events-none z-20" style={{ boxShadow: "0 0 15px var(--color-admin-mint)", animation: "scan-line 3s ease-in-out infinite" }}></div>
          <img 
            alt="Cyborg Bird Mascot" 
            className="w-48 h-48 drop-shadow-[8px_8px_0px_rgba(0,0,0,1)] hover:scale-105 transition-transform duration-300 relative z-10" 
            src="/images/admin/cyborg-bird.png"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
          <div className="mt-4 relative z-10">
            <span className="bg-[var(--color-admin-text)] text-[var(--color-admin-surface)] px-4 py-1 admin-label-bold uppercase sticker-rotate-left inline-block mb-2">SYSTEM_MONITOR</span>
            <p className="admin-heading-md uppercase text-[var(--color-admin-text)]">ALL SYSTEMS OPTIMAL</p>
          </div>
          {/* Hover Effect: Glitch Background */}
          <div className="absolute inset-0 bg-[var(--color-admin-primary-container)] opacity-0 group-hover:opacity-10 mix-blend-overlay transition-opacity pointer-events-none"></div>
        </div>
      </section>

      {/* Infrastructure Nodes Grid */}
      <section id="infrastructure-section">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b-4 border-[var(--color-admin-border)] pb-4 gap-4">
          <div>
            <h2 className="admin-heading-xl uppercase text-[var(--color-admin-text)]">Infrastructure Nodes</h2>
            <p className="admin-body-md text-[var(--color-admin-muted)] uppercase mt-2">Capacity: {stacks.length} / 10</p>
          </div>
          <button 
            onClick={handleAdd} 
            disabled={stacks.length >= 10}
            className={`text-black border-4 border-[var(--color-admin-border)] px-6 py-2 admin-heading-md uppercase flex items-center gap-2 transition-all ${
              stacks.length >= 10 
              ? 'bg-gray-500 opacity-50 cursor-not-allowed shadow-none' 
              : 'bg-[var(--color-admin-tertiary-container)] neo-shadow-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:scale-95'
            }`}
            title={stacks.length >= 10 ? "Maximum 10 nodes allowed" : ""}
          >
            <span className="material-symbols-outlined">add_circle</span> Initialize Node
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {stacks.map((stack, i) => {
            const colorTheme = colorMap[stack.color || "primary"] || colorMap["primary"];
            const rotations = ["-rotate-3", "rotate-2", "-rotate-1", "rotate-3", "-rotate-2"];
            const rotation = rotations[i % rotations.length];

            return (
              <div key={stack._id} className={`bg-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] neo-shadow p-6 group transition-all hover:translate-x-[-2px] hover:translate-y-[2px] ${colorTheme.hoverShadow} ${colorTheme.hoverBorder} animate-[slide-up-stagger_0.6s_cubic-bezier(0.23,1,0.32,1)_forwards]`} style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}>
                <div className="flex justify-between items-start mb-6 gap-2">
                  <span className={`${colorTheme.bg} ${colorTheme.badgeText} border-2 border-[var(--color-admin-border)] px-3 py-1 admin-label-bold uppercase ${rotation}`}>
                    #{stack.category.replace(/[^a-zA-Z0-9]/g, "").substring(0, 8)}
                  </span>
                  <span className="admin-label-bold text-[var(--color-admin-muted)] text-right">
                    {stack.items?.length || 0} SYNAPSES
                  </span>
                </div>
                
                <h3 className="admin-heading-lg uppercase mb-2 group-hover:text-[var(--color-admin-secondary)] transition-colors text-[var(--color-admin-text)] flex items-center gap-3">
                  <span className="material-symbols-outlined text-[32px] opacity-80">{stack.icon}</span>
                  {stack.category} NODE
                </h3>
                
                <p className="admin-body-md text-[var(--color-admin-muted)] mb-6 min-h-[48px] line-clamp-2">
                  {stack.items && stack.items.length > 0 
                    ? stack.items.map(item => item.name).join(" • ")
                    : "No active synapses installed."}
                </p>
                
                <div className="flex justify-between items-center pt-4 border-t-2 border-[var(--color-admin-border)] border-dashed">
                  <div className="flex items-center gap-3">
                    <button onClick={() => handleEdit(stack)} className="text-[var(--color-admin-text)] hover:text-[var(--color-admin-primary)] transition-colors" title="Edit Node Metadata">
                      <span className="material-symbols-outlined">edit_square</span>
                    </button>
                    <button onClick={() => handleDelete(stack._id)} className="text-[var(--color-admin-text)] hover:text-[var(--color-admin-error)] transition-colors" title="Decommission Node">
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${stack.isVisible ? colorTheme.dot : 'bg-[var(--color-admin-muted)]'}`} style={{ animation: stack.isVisible ? "pulse-glow 2s infinite" : "none" }}></span>
                    <span className={`admin-label-bold uppercase ${stack.isVisible ? 'text-[var(--color-admin-text)]' : 'text-[var(--color-admin-muted)]'}`}>
                      {stack.isVisible ? "SYNC_OK" : "OFFLINE"}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
          
          {stacks.length === 0 && (
            <div className="col-span-full py-12 text-center border-4 border-[var(--color-admin-border)] border-dashed">
              <p className="admin-heading-md text-[var(--color-admin-muted)] uppercase">NO INFRASTRUCTURE NODES FOUND.</p>
              <p className="admin-body-md text-[var(--color-admin-muted)] mt-2">Initialize a new node to begin synchronization.</p>
            </div>
          )}
        </div>
      </section>

      {/* Active Ecosystem Visualization Footer */}
      <section className="relative bg-[var(--color-admin-text)] text-[var(--color-admin-surface)] border-4 border-[var(--color-admin-border)] p-8 md:p-12 overflow-hidden neo-shadow group" id="ecosystem-viz">
        <div className="relative z-10 max-w-2xl">
          <h2 className="admin-heading-xl uppercase mb-4 text-[var(--color-admin-primary-container)]">Active Ecosystem</h2>
          <p className="admin-body-lg mb-8 opacity-90">Infrastructure roots are currently synchronized with the Global Data Tree. Pulse frequency is holding steady at 432Hz.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-[var(--color-admin-surface)] text-[var(--color-admin-text)] px-8 py-3 admin-heading-md uppercase border-4 border-[var(--color-admin-surface)] hover:bg-transparent hover:text-[var(--color-admin-surface)] transition-all">VIEW_ARCHIVE</button>
            <button className="border-4 border-[var(--color-admin-surface)] text-[var(--color-admin-surface)] px-8 py-3 admin-heading-md uppercase hover:bg-[var(--color-admin-surface)] hover:text-[var(--color-admin-text)] transition-all">REMAP_ROOTS</button>
          </div>
        </div>
        
        {/* Digital Tree Visualization Overlay */}
        <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/2 opacity-20 md:opacity-40 group-hover:opacity-80 transition-opacity pointer-events-none">
          <img 
            alt="Digital Tech Tree Illustration" 
            className="w-full h-full object-contain object-right-bottom scale-110" 
            src="/images/admin/digital-tree.png"
            onError={(e) => { e.currentTarget.style.display = 'none'; }}
          />
        </div>
        
        {/* Animated Sync Dots */}
        <div className="absolute bottom-4 left-4 flex gap-1">
          <div className="w-2 h-2 bg-[var(--color-admin-primary-container)] rounded-full animate-ping"></div>
          <div className="w-2 h-2 bg-[var(--color-admin-primary-container)] rounded-full animate-ping" style={{ animationDelay: "0.3s" }}></div>
          <div className="w-2 h-2 bg-[var(--color-admin-primary-container)] rounded-full animate-ping" style={{ animationDelay: "0.6s" }}></div>
        </div>
      </section>
      
    </div>
  );
}
