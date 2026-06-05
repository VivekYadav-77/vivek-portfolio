"use client";

import { useState } from "react";
import { IProjectDoc } from "@/types";

export default function ProjectManager({ initialData }: { initialData: IProjectDoc[] }) {
  const [projects, setProjects] = useState<IProjectDoc[]>(initialData);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Note: Drag and drop reordering and full form implementation is left for later iterations.
  
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl text-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">PROJECTS</h2>
        <button className="bg-green-500 text-black px-4 py-2 hover:bg-green-400 font-bold text-sm">
          [+ ADD NEW]
        </button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project._id} className="border-2 border-green-500 p-4 flex justify-between items-center">
            <div>
              <h3 className="text-lg">{project.title}</h3>
              <p className="text-xs text-green-700">{project.isVisible ? "VISIBLE" : "HIDDEN"}</p>
            </div>
            <div className="space-x-4">
              <button className="hover:text-white transition-colors">[EDIT]</button>
              <button className="text-red-500 hover:text-red-400 transition-colors">[DELETE]</button>
            </div>
          </div>
        ))}

        {projects.length === 0 && (
          <p className="text-green-700 text-center py-8">NO PROJECTS FOUND.</p>
        )}
      </div>
    </div>
  );
}
