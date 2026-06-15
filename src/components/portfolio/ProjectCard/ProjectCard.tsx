"use client";

import { useState, useEffect } from "react";
import { IProjectDoc } from "@/types";

interface ProjectCardProps {
  project: IProjectDoc;
  index: number;
}

const colorStyles: Record<string, any> = {
  primary: {
    text: 'text-primary', bg: 'bg-primary', bg10: 'bg-primary/10',
    border: 'border-primary', border20: 'border-primary/20', border30: 'border-primary/30',
    hoverBg10: 'hover:bg-primary/10'
  },
  secondary: {
    text: 'text-secondary', bg: 'bg-secondary', bg10: 'bg-secondary/10',
    border: 'border-secondary', border20: 'border-secondary/20', border30: 'border-secondary/30',
    hoverBg10: 'hover:bg-secondary/10'
  },
  tertiary: {
    text: 'text-tertiary', bg: 'bg-tertiary', bg10: 'bg-tertiary/10',
    border: 'border-tertiary', border20: 'border-tertiary/20', border30: 'border-tertiary/30',
    hoverBg10: 'hover:bg-tertiary/10'
  },
  error: {
    text: 'text-error', bg: 'bg-error', bg10: 'bg-error/10',
    border: 'border-error', border20: 'border-error/20', border30: 'border-error/30',
    hoverBg10: 'hover:bg-error/10'
  },
  accent: {
    text: 'text-accent', bg: 'bg-accent', bg10: 'bg-accent/10',
    border: 'border-accent', border20: 'border-accent/20', border30: 'border-accent/30',
    hoverBg10: 'hover:bg-accent/10'
  },
  gold: {
    text: 'text-gold', bg: 'bg-gold', bg10: 'bg-gold/10',
    border: 'border-gold', border20: 'border-gold/20', border30: 'border-gold/30',
    hoverBg10: 'hover:bg-gold/10'
  },
  emerald: {
    text: 'text-emerald', bg: 'bg-emerald', bg10: 'bg-emerald/10',
    border: 'border-emerald', border20: 'border-emerald/20', border30: 'border-emerald/30',
    hoverBg10: 'hover:bg-emerald/10'
  },
  rose: {
    text: 'text-rose', bg: 'bg-rose', bg10: 'bg-rose/10',
    border: 'border-rose', border20: 'border-rose/20', border30: 'border-rose/30',
    hoverBg10: 'hover:bg-rose/10'
  }
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const [showModal, setShowModal] = useState(false);
  const { title, subtitle, description, tags, color, githubUrl, liveUrl, imageUrl } = project;

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [showModal]);
  
  // Use index to format the project number like '01', '02', etc.
  const numberStr = (index + 1).toString().padStart(2, '0');
  
  // Offset every alternating card down on desktop to create a masonry-like effect
  const offset = index % 2 !== 0;

  // Use a fallback to 'primary' just in case an invalid color is passed
  const theme = colorStyles[color] || colorStyles.primary;

  return (
    <>
      <div className={`group relative${offset ? ' md:mt-24' : ''} h-full`}>
      <div className="bg-surface-container-lowest border border-outline/20 overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
        <div className="relative overflow-hidden cursor-pointer" onClick={() => setShowModal(true)}>
          <img
            className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
            src={imageUrl || undefined}
            alt={title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>

        <div className="p-6 md:p-8 flex flex-col h-full bg-surface-container-lowest">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className={`font-headline font-black text-2xl md:text-3xl tracking-tight text-on-surface mb-1`}>{title}</h3>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">{subtitle}</p>
            </div>
            <span className={`font-label font-bold text-xs ${theme.text} border ${theme.border30} bg-surface px-2 py-1 rounded-sm`}>{numberStr}</span>
          </div>
          
          <p className="font-body text-sm text-on-surface/80 mb-6 leading-relaxed line-clamp-3 break-words flex-1">{description}</p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {(tags || []).map((tag, idx) => (
              <span key={idx} className={`px-2.5 py-1 ${theme.bg10} border ${theme.border20} ${theme.text} text-[11px] font-bold rounded-sm flex items-center gap-1.5`}>
                {tag.icon && tag.icon.startsWith("devicon-") && <i className={`${tag.icon} colored text-[14px]`}></i>}
                {tag.icon && !tag.icon.startsWith("devicon-") && !tag.icon.includes(" ") && <span className="material-symbols-outlined text-[14px]">{tag.icon}</span>}
                {tag.name}
              </span>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 mt-auto">
            <button 
              onClick={() => setShowModal(true)}
              className={`flex-1 flex justify-center items-center gap-2 py-2.5 border border-outline/20 text-on-surface hover:bg-surface-variant transition-colors font-bold text-xs tracking-wider rounded-lg shadow-sm`}
            >
              Details <span className="material-symbols-outlined text-sm">info</span>
            </button>
            {githubUrl && (
              <a 
                href={githubUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex-1 flex justify-center items-center gap-2 py-2.5 border ${theme.border30} ${theme.text} ${theme.hoverBg10} transition-colors font-bold text-xs tracking-wider rounded-lg`}
              >
                Code <span className="material-symbols-outlined text-sm">code</span>
              </a>
            )}
            {liveUrl && (
              <a 
                href={liveUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`flex-1 flex justify-center items-center gap-2 py-2.5 ${theme.bg} text-on-primary hover:opacity-90 transition-opacity font-bold text-xs tracking-wider rounded-lg shadow-sm`}
              >
                Visit <span className="material-symbols-outlined text-sm">open_in_new</span>
              </a>
            )}
          </div>
        </div>
      </div>
      </div>

      {/* Modal Popup */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
          <div 
            className="bg-surface-container border-4 border-outline rounded-xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-[8px_8px_0px_rgba(0,0,0,1)] animate-[pop-in_0.3s_ease-out_forwards]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`p-6 border-b border-outline/20 flex justify-between items-start ${theme.bg10}`}>
              <div>
                <h2 className={`font-headline font-black text-3xl uppercase tracking-tight ${theme.text}`}>{title}</h2>
                <p className="font-body text-sm text-on-surface-variant mt-1">{subtitle}</p>
              </div>
              <button 
                onClick={() => setShowModal(false)}
                className="text-on-surface-variant hover:text-on-surface bg-surface border border-outline/20 hover:border-outline p-2 rounded transition-all"
              >
                <span className="material-symbols-outlined text-2xl">close</span>
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto custom-scrollbar">
              {imageUrl && (
                <div className="mb-8 border-2 border-outline/20 rounded overflow-hidden">
                  <img src={imageUrl || undefined} alt={title} className="w-full h-auto object-cover max-h-[400px]" />
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="font-label text-sm uppercase tracking-[0.2em] text-outline mb-3 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">description</span>
                  Project Description
                </h3>
                <p className="font-body text-base text-on-surface leading-relaxed whitespace-pre-wrap break-words">{description}</p>
              </div>
              
              <div className="mb-8">
                <h3 className="font-label text-sm uppercase tracking-[0.2em] text-outline mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-base">build</span>
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(tags || []).map((tag, idx) => (
                    <span key={idx} className={`px-4 py-2 ${theme.bg10} border ${theme.border20} ${theme.text} text-xs uppercase font-bold rounded flex items-center gap-2`}>
                      {tag.icon && tag.icon.startsWith("devicon-") && <i className={`${tag.icon} colored text-lg`}></i>}
                      {tag.icon && !tag.icon.startsWith("devicon-") && !tag.icon.includes(" ") && <span className="material-symbols-outlined text-lg">{tag.icon}</span>}
                      {tag.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-outline/20 flex flex-col sm:flex-row gap-4 bg-surface-container-low">
              {githubUrl && (
                <a 
                  href={githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`flex-1 flex justify-center items-center gap-2 py-4 px-6 border-2 border-outline text-on-surface hover:bg-surface transition-colors uppercase text-sm font-bold tracking-widest rounded`}
                >
                  View Repository <span className="material-symbols-outlined text-xl">code</span>
                </a>
              )}
              {liveUrl && (
                <a 
                  href={liveUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={`flex-1 flex justify-center items-center gap-2 py-4 px-6 ${theme.bg} text-on-primary hover:opacity-90 transition-opacity uppercase text-sm font-bold tracking-widest rounded shadow-[4px_4px_0px_rgba(0,0,0,0.5)] active:shadow-none active:translate-x-1 active:translate-y-1`}
                >
                  Live Demo <span className="material-symbols-outlined text-xl">open_in_new</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
