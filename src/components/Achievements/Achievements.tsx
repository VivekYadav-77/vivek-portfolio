"use client";

import { IAchievementDoc } from "@/types";

interface AchievementsProps {
  achievements: IAchievementDoc[];
}

export default function Achievements({ achievements }: AchievementsProps) {
  if (!achievements || achievements.length === 0) return null;

  return (
    <section className="py-24 bg-background relative overflow-hidden" id="achievements">
      {/* Abstract Background Patterns */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
         <div className="absolute top-10 left-10 w-64 h-64 border border-gold/10 rounded-full animate-[spin_60s_linear_infinite]"></div>
         <div className="absolute bottom-10 right-10 w-96 h-96 border border-primary/10 rounded-full animate-[spin_40s_linear_infinite_reverse]"></div>
      </div>
      
      <div className="max-w-[90rem] mx-auto px-4 md:px-8 relative z-10">
        <div className="mb-16 flex flex-col items-center md:items-end gap-4 text-center md:text-right relative">
          <div className="font-mono text-xs tracking-[0.3em] text-gold uppercase flex items-center gap-2">
            MILESTONES
            <span className="w-2 h-2 bg-gold animate-pulse"></span>
          </div>
          <h2 className="font-headline font-black text-5xl md:text-7xl tracking-tighter uppercase text-on-surface drop-shadow-sm">
            ACHIEVEMENTS
          </h2>
          <div className="h-[2px] w-full max-w-md bg-gradient-to-l from-gold via-primary to-transparent mt-2"></div>
        </div>

        <div className="flex flex-wrap justify-center md:justify-end gap-6 relative z-10">
          {achievements.map((achievement, index) => (
            <div 
              key={achievement._id} 
              className="group relative w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] tech-glass rounded-xl p-6 overflow-hidden transition-all duration-500 hover:-translate-y-2 border border-white/5 hover:border-gold/30 hover:shadow-[0_10px_40px_rgba(var(--color-gold-rgb),0.15)] flex flex-col justify-between"
            >
              {/* Subtle animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
              
              <div className="flex items-start justify-between mb-6 relative z-10">
                <div className="w-12 h-12 rounded-lg bg-black/40 border border-gold/20 flex items-center justify-center group-hover:bg-gold/10 group-hover:border-gold/50 transition-colors duration-500 shadow-[inset_0_0_15px_rgba(var(--color-gold-rgb),0.1)]">
                  {achievement.icon && (
                    achievement.icon.startsWith("http") || achievement.icon.startsWith("/") ? (
                      <img src={achievement.icon || undefined} alt="Achievement" className="w-6 h-6 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] group-hover:scale-110 transition-transform" />
                    ) : (
                      <i className={`material-symbols-outlined text-2xl text-gold drop-shadow-[0_0_10px_currentColor] group-hover:scale-110 transition-transform duration-300`}>{achievement.icon}</i>
                    )
                  )}
                </div>
                
                <div className="font-mono text-xs tracking-widest text-gold/80 bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
                  {achievement.year}
                </div>
              </div>

              <div className="relative z-10 mt-auto flex flex-col h-full justify-between">
                <p className="text-on-surface/90 font-medium leading-relaxed text-sm md:text-base group-hover:text-white transition-colors">
                  {achievement.text}
                </p>

                {achievement.imageUrl && (
                  <div className="mt-6">
                    <a 
                      href={achievement.imageUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-gold/30 text-gold text-xs font-mono tracking-widest uppercase rounded hover:bg-gold/10 hover:border-gold transition-colors"
                    >
                      <span className="material-symbols-outlined text-[16px]">image</span>
                      View Proof
                    </a>
                  </div>
                )}
              </div>

              {/* Decor corners */}
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-gold/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 m-3 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
