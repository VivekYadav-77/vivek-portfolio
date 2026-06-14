"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IProjectDoc, IProject, ITechStackDoc } from "@/types";
import CloudinaryUpload from "@/components/Admin/CloudinaryUpload";
import { deleteCloudinaryAsset } from "@/components/Admin/cloudinary-utils";
import { useAdminNotification } from "@/components/Admin/AdminNotificationContext";
import { ALL_DEVICONS, CustomDropdown } from "@/components/Admin/TechDropdown";

export default function ProjectManager({ initialData }: { initialData: IProjectDoc[] }) {
  const { showAlert, showConfirm } = useAdminNotification();
  const [projects, setProjects] = useState<IProjectDoc[]>(initialData);
  const [techStacks, setTechStacks] = useState<ITechStackDoc[]>([]);
  const [editingId, setEditingId] = useState<string>("new");
  const [formData, setFormData] = useState<Partial<IProject>>({
    title: "", subtitle: "", description: "", tags: [],
    color: "primary", githubUrl: "", liveUrl: "", imageUrl: "",
    offset: false, isVisible: true
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetch("/api/admin/techstack")
      .then(res => res.json())
      .then(json => {
        if (json && Array.isArray(json.data)) {
          setTechStacks(json.data);
        }
      })
      .catch(err => console.error("Failed to fetch tech stacks in ProjectManager:", err));
  }, []);

  const dynamicOptions = useMemo(() => {
    const optionsMap = new Map<string, { icon: string; label: string }>();

    // 1. Add preset devicons
    ALL_DEVICONS.forEach(devicon => {
      optionsMap.set(devicon.label.toLowerCase(), devicon);
    });

    // 2. Add custom tags from current projects state
    projects.forEach(project => {
      project.tags?.forEach(tag => {
        if (tag.name) {
          const key = tag.name.toLowerCase();
          if (!optionsMap.has(key)) {
            optionsMap.set(key, { icon: tag.icon || "", label: tag.name });
          } else {
            const existing = optionsMap.get(key);
            if (existing && !existing.icon && tag.icon) {
              optionsMap.set(key, { icon: tag.icon, label: tag.name });
            }
          }
        }
      });
    });

    // 3. Add custom items from tech stacks
    techStacks.forEach(stack => {
      stack.items?.forEach(item => {
        if (item.name) {
          const key = item.name.toLowerCase();
          if (!optionsMap.has(key)) {
            optionsMap.set(key, { icon: item.icon || "", label: item.name });
          } else {
            const existing = optionsMap.get(key);
            if (existing && !existing.icon && item.icon) {
              optionsMap.set(key, { icon: item.icon, label: item.name });
            }
          }
        }
      });
    });

    return Array.from(optionsMap.values()).sort((a, b) => a.label.localeCompare(b.label));
  }, [projects, techStacks]);



  const initializeNewProject = () => {
    setEditingId("new");
    setFormData({
      title: "", subtitle: "", description: "", tags: [],
      color: "primary", githubUrl: "", liveUrl: "", imageUrl: "",
      offset: false, isVisible: true
    });
  };

  const handleEdit = (project: IProjectDoc) => {
    setEditingId(project._id);
    setFormData({ ...project });
    // scroll to top for easy editing
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    showConfirm("Are you sure you want to delete this archive?", async () => {
      try {
        const res = await fetch(`/api/admin/projects/${id}`, { method: "DELETE" });
        if (res.ok) {
          // Instead of just filtering, we should refetch to get updated orders, or manually shift.
          // Let's manually shift orders down for items that were after this one.
          setProjects(prev => {
            const deleted = prev.find(p => p._id === id);
            if (!deleted) return prev.filter(p => p._id !== id);
            return prev
              .filter(p => p._id !== id)
              .map(p => p.order > deleted.order ? { ...p, order: p.order - 1 } : p)
              .sort((a, b) => a.order - b.order);
          });
          if (editingId === id) initializeNewProject();
          showAlert("Project deleted successfully.", "success");
        } else {
          showAlert("Delete operation failed on API endpoint.", "error");
        }
      } catch (e) {
        showAlert("Error communicating with delete server pipeline.", "error");
      }
    });
  };

  const moveProject = async (project: IProjectDoc, direction: 'up' | 'down') => {
    const maxOrder = Math.max(0, ...projects.map(p => p.order));
    if (direction === 'up' && project.order <= 0) return;
    if (direction === 'down' && project.order >= maxOrder) return;

    const targetOrder = direction === 'up' ? project.order - 1 : project.order + 1;
    const currentOrder = project.order;
    
    try {
      const res = await fetch(`/api/admin/projects/${project._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ order: targetOrder })
      });
      
      if (res.ok) {
        setProjects(prev => {
          const newProjects = [...prev];
          const other = newProjects.find(p => p.order === targetOrder);
          if (other) other.order = currentOrder;
          const self = newProjects.find(p => p._id === project._id);
          if (self) self.order = targetOrder;
          return newProjects.sort((a, b) => a.order - b.order);
        });
        
        setTimeout(() => {
          const el = document.getElementById(`project-${project._id}`);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }, 150);
      } else {
        showAlert("Failed to move project.", "error");
      }
    } catch (e) {
      showAlert("Error moving project.", "error");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const isNew = editingId === "new";
      const url = isNew ? "/api/admin/projects" : `/api/admin/projects/${editingId}`;
      const method = isNew ? "POST" : "PATCH";

      const finalData = {
        ...formData,
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData)
      });
      const json = await res.json();

      if (res.ok && json.success) {
        if (isNew) {
          // A new project was added. Since it defaults to order 1, everything else shifts down.
          // The easiest way is to append it, increment everyone else, and re-sort.
          setProjects(prev => {
            const incremented = prev.map(p => ({ ...p, order: p.order + 1 }));
            return [...incremented, json.data].sort((a, b) => a.order - b.order);
          });
          showAlert("Project added successfully.", "success");
        } else {
          setProjects(projects.map(p => p._id === editingId ? json.data : p).sort((a, b) => a.order - b.order));
          showAlert("Project updated successfully.", "success");
        }
        initializeNewProject();
      } else {
        showAlert("Failed to save project: " + (json.error || "Schema Validation mismatch."), "error");
      }
    } catch (err) {
      showAlert("Error communicating with server upload pipeline.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--spacing-admin-gutter)]">
      {/* Project Editor Form (Add/Edit Project) */}
      <section className="col-span-1 lg:col-span-4 flex flex-col gap-[var(--spacing-admin-gutter)]">
        <div className="admin-card p-6 md:p-8 bg-[var(--color-admin-surface)]/80 backdrop-blur-md relative overflow-visible">
          <div className="absolute -top-4 -left-4 bg-[var(--color-admin-tertiary)] border-2 border-[var(--color-admin-border)] px-4 py-1 admin-label-bold text-white -rotate-3 z-10 neo-shadow-xs">
            {editingId === "new" ? "ADD_PROJECT" : "EDIT_MODE"}
          </div>
          <h3 className="admin-heading-md mb-6 uppercase border-b-2 border-[var(--color-admin-border)] pb-2 flex items-center gap-2 mt-2">
            <span className="material-symbols-outlined">{editingId === "new" ? "add_circle" : "edit"}</span>
            {editingId === "new" ? "ADD PROJECT" : "EDIT PROJECT"}
          </h3>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="admin-label-bold uppercase text-xs">Project Title</label>
              <input required className="admin-input focus:border-[var(--color-admin-mint)]" placeholder="ENTER PROJECT NAME" value={formData.title || ""} onChange={e => setFormData({ ...formData, title: e.target.value })} />
            </div>
            
            <div className="flex flex-col gap-1.5">
              <label className="admin-label-bold uppercase text-xs">Subtitle Prefix</label>
              <input required className="admin-input focus:border-[var(--color-admin-pink)]" placeholder="E.g. Web App, AI Tool" value={formData.subtitle || ""} onChange={e => setFormData({ ...formData, subtitle: e.target.value })} />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="admin-label-bold uppercase text-xs">Tech Stack (Tags)</label>
              <div className="flex flex-col gap-3 p-4 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-surface-container)]">
                {formData.tags && formData.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-2">
                    {formData.tags.map((tag, idx) => (
                      <div key={idx} className="bg-[var(--color-admin-surface)] border-2 border-black px-3 py-1.5 flex items-center gap-2 group">
                        {tag.icon && tag.icon.startsWith("devicon-") && <i className={`${tag.icon} colored text-lg`}></i>}
                        {tag.icon && !tag.icon.startsWith("devicon-") && !tag.icon.includes(" ") && <span className="material-symbols-outlined text-lg">{tag.icon}</span>}
                        <span className="admin-label-bold uppercase text-xs">{tag.name}</span>
                        <button 
                          type="button" 
                          onClick={() => {
                            const newTags = [...(formData.tags || [])];
                            newTags.splice(idx, 1);
                            setFormData({ ...formData, tags: newTags });
                          }}
                          className="ml-2 text-[var(--color-admin-muted)] hover:text-[var(--color-admin-error)]"
                        >
                          <span className="material-symbols-outlined text-[14px]">close</span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <CustomDropdown 
                      options={dynamicOptions} 
                      value="" 
                      onChange={(val, customIcon) => {
                        if (!val) return;
                        const option = dynamicOptions.find(o => o.label.toLowerCase() === val.toLowerCase());
                        const newTag = { 
                          name: val, 
                          icon: customIcon !== undefined ? customIcon : (option ? option.icon : undefined)
                        };
                        setFormData({ ...formData, tags: [...(formData.tags || []), newTag] });
                      }} 
                      placeholder="Search and add technology..." 
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="admin-label-bold uppercase text-xs">Project Description</label>
              <textarea required rows={4} className="admin-input focus:border-[var(--color-admin-tertiary)]" placeholder="DESCRIBE PROJECT FUNCTIONALITY..." value={formData.description || ""} onChange={e => setFormData({ ...formData, description: e.target.value })} />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="flex flex-col gap-1.5">
                 <label className="admin-label-bold uppercase text-xs">GitHub Link</label>
                 <input className="admin-input" placeholder="URL..." value={formData.githubUrl || ""} onChange={e => setFormData({ ...formData, githubUrl: e.target.value })} />
               </div>
               <div className="flex flex-col gap-1.5">
                 <label className="admin-label-bold uppercase text-xs">Live Link</label>
                 <input className="admin-input" placeholder="URL..." value={formData.liveUrl || ""} onChange={e => setFormData({ ...formData, liveUrl: e.target.value })} />
               </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="admin-label-bold uppercase text-xs">Theme Color</label>
                <div className="flex gap-3 items-center">
                  <div className="w-8 h-8 border-2 border-[var(--color-admin-border)] shrink-0" style={{ backgroundColor: `var(--color-${formData.color || 'primary'})` }} title="Live Preview"></div>
                  <select className="admin-input flex-1" value={formData.color || "primary"} onChange={e => setFormData({ ...formData, color: e.target.value as any })}>
                    <option value="primary">Theme Primary (Layer 1)</option>
                    <option value="secondary">Theme Secondary (Layer 2)</option>
                    <option value="tertiary">Theme Tertiary (Layer 3)</option>
                    <option value="accent">Theme Accent (Layer 4)</option>
                  </select>
                </div>
                <p className="text-[10px] mt-1 opacity-70 italic">
                  * Live color preview based on frontend global theme.
                </p>
              </div>
            </div>
            
            <div className="flex gap-6 mt-2">
               <label className="flex items-center gap-2 cursor-pointer group">
                 <input type="checkbox" className="admin-checkbox" checked={formData.isVisible ?? true} onChange={e => setFormData({ ...formData, isVisible: e.target.checked })} />
                 <span className="admin-label-bold text-sm group-hover:text-[var(--color-admin-mint)] transition-colors">VISIBLE</span>
               </label>
               <label className="flex items-center gap-2 cursor-pointer group">
                 <input type="checkbox" className="admin-checkbox" checked={formData.offset ?? false} onChange={e => setFormData({ ...formData, offset: e.target.checked })} />
                 <span className="admin-label-bold text-sm group-hover:text-[var(--color-admin-mint)] transition-colors">OFFSET LAYOUT</span>
               </label>
            </div>

            <div className="flex flex-col gap-1.5 mt-2">
              <label className="admin-label-bold uppercase text-xs border-b-2 border-black pb-1 mb-2">Thumbnail Uplink</label>
              <div className="flex flex-col gap-4">
                {!formData.imageUrl ? (
                  <div className="w-full">
                    <CloudinaryUpload folder="projects" onUploadSuccess={(url) => {
                      setFormData({ ...formData, imageUrl: url });
                    }} />
                  </div>
                ) : (
                  <div className="relative w-full h-48 overflow-hidden flex justify-center items-center bg-[var(--color-admin-surface)] border-2 border-[var(--color-admin-border)] group">
                    <img src={formData.imageUrl} className="h-full w-full object-cover" alt="Preview" />
                    <div className="absolute inset-0 bg-[var(--color-admin-text)]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-[2px]">
                      <button 
                        type="button" 
                        onClick={() => {
                          showAlert("Image marked for removal. Click Save to apply changes.", "success");
                          setFormData({...formData, imageUrl: ""});
                        }} 
                        className="bg-[var(--color-admin-error)] text-white font-label-bold uppercase px-4 py-2 flex items-center gap-2 border-2 border-[var(--color-admin-text)] shadow-[4px_4px_0_var(--color-admin-text)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                        title="Remove Image"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                        REMOVE
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <button type="submit" disabled={isLoading} className="flex-1 admin-btn admin-btn-mint btn-hard-push font-headline-md uppercase disabled:opacity-50 tracking-wide text-lg">
                {isLoading ? "SAVING..." : "SAVE PROJECT"}
              </button>
              <button type="button" onClick={initializeNewProject} className="admin-btn btn-hard-push font-label-bold uppercase px-6">
                RESET
              </button>
            </div>
          </form>
        </div>
        
        {/* System Status Decor */}
        <div className="border-2 border-[var(--color-admin-border)] h-48 relative overflow-hidden bg-white neo-shadow flex items-center justify-center p-4 hidden lg:flex">
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
           <div className="text-center z-10 relative sway-animation">
             <span className="material-symbols-outlined text-4xl mb-2 text-[var(--color-admin-mint)] drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">hub</span>
             <p className="admin-label-bold text-xs bg-black text-[var(--color-admin-mint)] px-3 py-1 border-2 border-[var(--color-admin-mint)]">SYSTEM_HEALTH: OPTIMAL<br/>UPLOAD_STRENGTH: 98%</p>
           </div>
        </div>
      </section>
      
      {/* Project Nodes Grid */}
      <section className="col-span-1 lg:col-span-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--spacing-admin-gutter)]">
          <AnimatePresence mode="popLayout">
           {projects.map((project, i) => (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                key={project._id} id={`project-${project._id}`} className="admin-card bg-white flex flex-col hover:-translate-y-2 transition-transform duration-300 sway-animation" style={{ animationDelay: `${i * 0.1}s` }}>
                 <div className="h-48 border-b-2 border-[var(--color-admin-border)] relative overflow-hidden bg-[var(--color-admin-surface-container)] flex items-center justify-center group">
                    {project.imageUrl ? (
                      <img src={project.imageUrl} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" alt={project.title} />
                    ) : (
                      <span className="material-symbols-outlined text-6xl opacity-20">biotech</span>
                    )}
                    <div className={`absolute top-4 right-4 border-2 border-black px-3 py-1 admin-label-bold text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${project.isVisible ? 'bg-[var(--color-admin-mint)] rotate-2 text-black' : 'bg-[var(--color-admin-yellow)] -rotate-2 text-black'}`}>
                      {project.isVisible ? "DEPLOYED" : "OFFLINE"}
                    </div>
                 </div>
                 
                 <div className="p-6 flex flex-col gap-4 flex-grow">
                   <div className="flex justify-between items-start gap-2">
                     <h4 className="admin-heading-md uppercase tracking-tight line-clamp-1" title={project.title}>{project.title}</h4>
                     <span className={`material-symbols-outlined shrink-0 text-[var(--color-admin-${project.color === 'primary' ? 'mint' : project.color === 'secondary' ? 'yellow' : project.color === 'tertiary' ? 'pink' : project.color || 'mint'})]`}>memory</span>
                   </div>
                   
                   <div className="flex flex-wrap gap-2">
                     {project.tags?.slice(0, 4).map((tag, tIdx) => (
                       <span key={tIdx} className={`bg-[var(--color-admin-surface)] border-2 border-black px-2 py-1 text-[10px] flex items-center gap-1 admin-label-bold uppercase cursor-default hover:bg-[var(--color-admin-mint)] transition-colors ${tIdx % 2 === 0 ? 'rotate-1' : '-rotate-1'}`}>
                         {tag.icon && tag.icon.startsWith("devicon-") && <i className={`${tag.icon} colored text-[12px]`}></i>}
                         {tag.icon && !tag.icon.startsWith("devicon-") && !tag.icon.includes(" ") && <span className="material-symbols-outlined text-[12px]">{tag.icon}</span>}
                         {tag.name}
                       </span>
                     ))}
                     {project.tags && project.tags.length > 4 && (
                       <span className="bg-black text-white border-2 border-black px-2 py-1 text-[10px] admin-label-bold uppercase cursor-default">
                         +{project.tags.length - 4}
                       </span>
                     )}
                   </div>
                   
                   <p className="admin-body-md text-sm opacity-80 line-clamp-3">
                     {project.description}
                   </p>
                   
                   <div className="mt-auto grid grid-cols-1 sm:grid-cols-2 gap-4 border-t-2 border-[var(--color-admin-border)] pt-4">
                     <div className="flex flex-col">
                       <span className="text-[10px] uppercase admin-label-bold opacity-50">Sort Order</span>
                       <div className="flex items-center gap-2">
                         <span className="admin-heading-md">{project.order}</span>
                         <div className="flex flex-col border border-black/20 rounded overflow-hidden">
                           <button 
                             onClick={() => moveProject(project, 'up')} 
                             disabled={project.order <= 0}
                             className="px-1.5 hover:bg-black hover:text-[var(--color-admin-mint)] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-black transition-colors border-b border-black/20 leading-none"
                             title="Move Up"
                           >
                             <span className="material-symbols-outlined text-[14px]">expand_less</span>
                           </button>
                           <button 
                             onClick={() => moveProject(project, 'down')} 
                             disabled={project.order >= Math.max(0, ...projects.map(p => p.order))}
                             className="px-1.5 hover:bg-black hover:text-[var(--color-admin-pink)] disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-black transition-colors leading-none"
                             title="Move Down"
                           >
                             <span className="material-symbols-outlined text-[14px]">expand_more</span>
                           </button>
                         </div>
                       </div>
                     </div>
                     <div className="flex flex-col">
                       <span className="text-[10px] uppercase admin-label-bold opacity-50">GitHub</span>
                       <span className={`admin-heading-md ${project.githubUrl ? 'text-[var(--color-admin-mint)]' : 'text-[var(--color-admin-pink)]'}`}>{project.githubUrl ? 'SYNCED' : 'N/A'}</span>
                     </div>
                   </div>
                   
                   <div className="flex flex-row gap-2 mt-4">
                     <button onClick={() => handleEdit(project)} className="flex-1 border-2 border-black p-2 admin-label-bold uppercase hover:bg-black hover:text-white transition-colors text-xs text-center">EDIT PROJECT</button>
                     <button onClick={() => handleDelete(project._id)} className="bg-[var(--color-admin-surface)] border-2 border-black p-2 admin-label-bold uppercase hover:bg-[var(--color-admin-pink)] hover:text-white transition-colors text-xs text-center group" title="Delete Project"><span className="material-symbols-outlined text-[16px] group-hover:scale-110 transition-transform block">delete</span></button>
                   </div>
                 </div>
              </motion.div>
           ))}
          </AnimatePresence>
           
           {projects.length === 0 && (
             <div className="col-span-full py-16 text-center border-2 border-dashed border-[var(--color-admin-border)] bg-[var(--color-admin-surface-container)] admin-body-md opacity-60">
               <span className="material-symbols-outlined text-4xl block mb-2 opacity-50">folder_off</span>
               NO PROJECTS FOUND. ADD A PROJECT.
             </div>
           )}
        </div>
      </section>
    </div>
  );
}
