"use client";

import { IExperienceDoc } from "@/types";

interface ExperienceProps {
  experiences: IExperienceDoc[];
}

export default function Experience({ experiences }: ExperienceProps) {
  if (!experiences || experiences.length === 0) return null;

  return (
    <section className="py-24 bg-background relative overflow-hidden" id="experience">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }}></div>
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-secondary/10 blur-[120px] pointer-events-none rounded-full"></div>

      <div className="max-w-[90rem] mx-auto px-4 md:px-8 relative z-10">
        <div className="mb-20 flex flex-col items-center md:items-start gap-4 text-center md:text-left relative">
          <div className="font-mono text-xs tracking-[0.3em] text-secondary uppercase flex items-center gap-2">
            <span className="w-2 h-2 bg-secondary animate-pulse"></span>
            CAREER PATH
          </div>
          <h2 className="font-headline font-black text-5xl md:text-7xl tracking-tighter uppercase text-on-surface drop-shadow-sm">
            EXPERIENCE
          </h2>
          <div className="h-[2px] w-full max-w-md bg-gradient-to-r from-secondary via-tertiary to-transparent mt-2"></div>
        </div>

        <div className="relative w-full max-w-5xl mx-auto">
          {/* Main Vertical Data Stream (Timeline) */}
          <div className="absolute top-0 bottom-0 left-[28px] md:left-1/2 md:-translate-x-1/2 w-[2px] bg-white/5 z-0">
             <div className="w-full h-1/3 bg-gradient-to-b from-transparent via-secondary to-transparent animate-[scanline_4s_linear_infinite] opacity-60"></div>
          </div>

          <div className="flex flex-col gap-12 md:gap-24 relative z-10">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={exp._id} className={`relative flex flex-col md:flex-row items-start md:items-center w-full group ${isEven ? 'md:justify-start' : 'md:justify-end'}`}>
                  
                  {/* Timeline Node (Icon) */}
                  <div className={`absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0 md:top-1/2 md:-translate-y-1/2 w-14 h-14 rounded-full border-2 border-secondary/30 bg-background flex items-center justify-center shadow-[0_0_15px_rgba(var(--color-secondary-rgb),0.2)] group-hover:shadow-[0_0_30px_rgba(var(--color-secondary-rgb),0.6)] group-hover:border-secondary transition-all duration-500 z-20`}>
                    {exp.icon && (
                      exp.icon.startsWith("http") || exp.icon.startsWith("/") ? (
                        <img src={exp.icon || undefined} alt={exp.company} className="w-6 h-6 object-contain" />
                      ) : (
                        <i className={`material-symbols-outlined text-2xl text-secondary drop-shadow-[0_0_8px_currentColor] group-hover:scale-110 transition-transform duration-300`}>{exp.icon}</i>
                      )
                    )}
                  </div>

                  {/* Horizontal Connector Line for Desktop */}
                  <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[calc(50%-28px)] h-[2px] bg-white/5 z-0 ${isEven ? 'left-[calc(50%+28px)]' : 'right-[calc(50%+28px)]'}`}>
                     <div className={`absolute top-0 bottom-0 w-[50%] bg-gradient-to-r from-transparent via-secondary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isEven ? 'animate-[flow-right_2s_linear_infinite]' : 'animate-[flow-left_2s_linear_infinite]'}`}></div>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-[calc(50%-48px)] pl-20 md:pl-0 ${isEven ? 'md:pr-12' : 'md:pl-12'}`}>
                    <div className="relative tech-glass rounded-xl p-6 md:p-8 hover:-translate-y-2 transition-transform duration-500 overflow-hidden border border-white/5 hover:border-secondary/40 group-hover:shadow-[0_10px_40px_rgba(var(--color-secondary-rgb),0.15)]">
                      {/* Glow effect */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 blur-[50px] pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"></div>

                      <div className="flex flex-col gap-2 relative z-10">
                        <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-1">
                          <h3 className="font-headline font-bold text-2xl text-on-surface tracking-tight">
                            {exp.role}
                          </h3>
                          <div className="font-body text-on-surface-variant font-medium text-sm mt-1 md:mt-0">
                            {exp.duration}
                          </div>
                        </div>
                        <div className="text-primary font-bold text-lg mb-4">
                          {exp.company}
                        </div>

                        <ul className="flex flex-col gap-3 mt-2 list-none">
                          {exp.points.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-base text-on-surface/80 leading-relaxed font-body">
                              <span className="material-symbols-outlined text-primary text-[20px] shrink-0 mt-[2px]">play_arrow</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        {exp.technologies && exp.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-2 mt-6 pt-6 border-t border-outline/10">
                            {exp.technologies.map((tech, idx) => (
                              <span key={idx} className="px-3 py-1 text-xs font-semibold rounded-full border border-outline/20 text-on-surface-variant bg-surface-container">
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                        {exp.offerLetterUrl && (
                          <div className="mt-6">
                            <a 
                              href={exp.offerLetterUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 border border-secondary/30 text-secondary text-xs font-mono tracking-widest uppercase rounded hover:bg-secondary/10 hover:border-secondary transition-colors"
                            >
                              <span className="material-symbols-outlined text-[16px]">description</span>
                              View Offer Letter
                            </a>
                          </div>
                        )}
                      </div>
                      
                      {/* Cyber Decor */}
                      <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-secondary/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 m-2 pointer-events-none"></div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
