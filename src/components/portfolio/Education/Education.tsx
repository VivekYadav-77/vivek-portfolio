"use client";

import { IEducationDoc } from "@/types";

interface EducationProps {
  educationList: IEducationDoc[];
}

export default function Education({ educationList }: EducationProps) {
  if (!educationList || educationList.length === 0) return null;

  return (
    <section className="py-24 bg-surface-container-low relative overflow-hidden" id="education">
      {/* Watermark Background */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none select-none -rotate-12 overflow-hidden w-full h-full">
        <div className="flex animate-marquee [animation-direction:reverse] whitespace-nowrap min-w-max">
          <span className="text-[20vw] text-on-surface font-headline px-8">EDUCATION EDUCATION EDUCATION EDUCATION</span>
          <span className="text-[20vw] text-on-surface font-headline px-8">EDUCATION EDUCATION EDUCATION EDUCATION</span>
        </div>
      </div>
      
      {/* Abstract Background Elements */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-tertiary/10 blur-[150px] pointer-events-none rounded-full -translate-y-1/2 translate-x-1/4"></div>
      
      <div className="max-w-[90rem] mx-auto px-4 md:px-8 relative z-10">
        <div className="mb-16 flex flex-col items-center md:items-start gap-4 text-center md:text-left relative">
          <div className="font-mono text-xs tracking-[0.3em] text-tertiary uppercase flex items-center gap-2">
            <span className="w-2 h-2 bg-tertiary animate-pulse"></span>
            KNOWLEDGE_BASE
          </div>
          <h2 className="font-headline font-black text-5xl md:text-7xl tracking-tighter uppercase text-on-surface drop-shadow-sm">
            EDUCATION
          </h2>
          <div className="h-[2px] w-full max-w-md bg-gradient-to-r from-tertiary via-secondary to-transparent mt-2"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 relative z-10">
          {educationList.map((edu, index) => (
            <div 
              key={edu._id} 
              className="group relative tech-glass rounded-2xl p-8 overflow-hidden transition-all duration-500 hover:scale-[1.02] border border-white/5 hover:border-tertiary/30 shadow-lg hover:shadow-[0_15px_50px_rgba(var(--color-tertiary-rgb),0.1)]"
            >
              {/* Scanline hover effect */}
              <div className="absolute top-0 bottom-0 left-0 w-1 bg-tertiary/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-tertiary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <div className="flex flex-col sm:flex-row gap-6 relative z-10">
                {/* Icon Box */}
                <div className="shrink-0 w-20 h-20 rounded-xl bg-background border border-tertiary/20 flex items-center justify-center shadow-[inset_0_0_20px_rgba(var(--color-tertiary-rgb),0.1)] group-hover:shadow-[inset_0_0_30px_rgba(var(--color-tertiary-rgb),0.3)] transition-shadow duration-500">
                  {edu.icon && (
                    edu.icon.startsWith("http") || edu.icon.startsWith("/") ? (
                      <img src={edu.icon || undefined} alt={edu.institution} className="w-10 h-10 object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.2)] group-hover:scale-110 transition-transform" />
                    ) : (
                      <i className={`material-symbols-outlined text-4xl text-tertiary drop-shadow-[0_0_12px_currentColor] group-hover:scale-110 transition-transform duration-300`}>{edu.icon}</i>
                    )
                  )}
                </div>

                <div className="flex-1 flex flex-col">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                    <h3 className="font-headline font-bold text-xl text-on-surface uppercase tracking-wide">
                      {edu.degree}
                    </h3>
                    <div className="font-mono text-[11px] text-tertiary/80 tracking-widest bg-tertiary/10 px-2.5 py-1 rounded border border-tertiary/20 self-start sm:self-auto">
                      {edu.duration}
                    </div>
                  </div>

                  <div className="text-on-surface/70 font-medium tracking-wide text-sm md:text-base mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-tertiary/60">account_balance</span>
                    {edu.institution}
                  </div>

                  <div className="inline-flex items-center gap-2 bg-black/40 px-3 py-1.5 rounded-lg border border-white/5 w-fit mb-6">
                    <span className="material-symbols-outlined text-[16px] text-gold">star</span>
                    <span className="font-mono text-sm text-gold font-bold">{edu.grade}</span>
                  </div>

                  {edu.coursework && edu.coursework.length > 0 && (
                    <div className="mt-auto">
                      <div className="font-mono text-[10px] text-white/40 uppercase tracking-widest mb-3 flex items-center gap-2">
                        <div className="w-8 h-[1px] bg-white/10"></div>
                        CORE_MODULES
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course, idx) => (
                          <span 
                            key={idx} 
                            className="px-3 py-1 text-[11px] font-bold tracking-wider uppercase rounded-full border border-white/10 bg-white/5 text-on-surface/80 hover:bg-tertiary/20 hover:text-white hover:border-tertiary/40 transition-colors cursor-default"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Sci-fi corner */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-tertiary/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 m-4 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
