"use client";

import { useState } from "react";
import { ITechStackDoc } from "@/types";

interface StackProps {
  techStacks: ITechStackDoc[];
}

export default function Stack({ techStacks }: StackProps) {
  const [selectedStack, setSelectedStack] = useState<ITechStackDoc | null>(null);


  const colorMap: Record<string, { text: string; border: string; shadow: string; hoverShadow: string; badge: string; icon: string }> = {
    primary: { text: "text-primary", border: "border-primary/20", shadow: "shadow-[0_0_20px_color-mix(in_srgb,var(--color-primary)_10%,transparent)]", hoverShadow: "hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-primary)_20%,transparent)]", badge: "bg-primary/5 text-primary border-primary/10", icon: "data_object" },
    secondary: { text: "text-secondary", border: "border-secondary/20", shadow: "shadow-[0_0_20px_color-mix(in_srgb,var(--color-secondary)_10%,transparent)]", hoverShadow: "hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-secondary)_20%,transparent)]", badge: "bg-secondary/5 text-secondary border-secondary/10", icon: "web" },
    tertiary: { text: "text-tertiary", border: "border-tertiary/20", shadow: "shadow-[0_0_20px_color-mix(in_srgb,var(--color-tertiary)_10%,transparent)]", hoverShadow: "hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-tertiary)_20%,transparent)]", badge: "bg-tertiary/5 text-tertiary border-tertiary/10", icon: "cloud" },
    accent: { text: "text-accent", border: "border-accent/20", shadow: "shadow-[0_0_20px_color-mix(in_srgb,var(--color-accent)_10%,transparent)]", hoverShadow: "hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-accent)_20%,transparent)]", badge: "bg-accent/5 text-accent border-accent/10", icon: "api" },
    gold: { text: "text-gold", border: "border-gold/20", shadow: "shadow-[0_0_20px_color-mix(in_srgb,var(--color-gold)_10%,transparent)]", hoverShadow: "hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-gold)_20%,transparent)]", badge: "bg-gold/5 text-gold border-gold/10", icon: "database" },
    emerald: { text: "text-emerald", border: "border-emerald/20", shadow: "shadow-[0_0_20px_color-mix(in_srgb,var(--color-emerald)_10%,transparent)]", hoverShadow: "hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-emerald)_20%,transparent)]", badge: "bg-emerald/5 text-emerald border-emerald/10", icon: "terminal" },
    rose: { text: "text-rose", border: "border-rose/20", shadow: "shadow-[0_0_20px_color-mix(in_srgb,var(--color-rose)_10%,transparent)]", hoverShadow: "hover:shadow-[0_0_30px_color-mix(in_srgb,var(--color-rose)_20%,transparent)]", badge: "bg-rose/5 text-rose border-rose/10", icon: "hub" },
  };

  const fallbackColors = Object.values(colorMap);

  const total = techStacks.length;
  const mid = Math.ceil(total / 2);
  const leftStacks = techStacks.slice(0, mid);
  const rightStacks = techStacks.slice(mid);
  const colorKeys = Object.keys(colorMap);

  const CardContent = ({ stack, color, colorName }: { stack: typeof techStacks[0], color: typeof fallbackColors[0], colorName: string }) => (
    <div 
      className="relative w-full h-[140px] rounded-xl overflow-hidden tech-glass group transition-all duration-500 hover:scale-[1.03] cursor-pointer flex flex-col"
      style={{ '--glow-color': `var(--color-${colorName})` } as React.CSSProperties}
      onClick={() => setSelectedStack(stack)}
    >
      {/* Animated glow on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.15] transition-opacity duration-700 pointer-events-none"
           style={{ background: `radial-gradient(circle at 50% 50%, var(--glow-color) 0%, transparent 70%)` }}></div>
           
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] opacity-40 group-hover:opacity-100 transition-opacity duration-500"
           style={{ background: `linear-gradient(90deg, transparent, var(--glow-color), transparent)` }}></div>

      <div className="relative z-10 p-5 md:p-6 h-full flex flex-col">
        <div className="flex items-center justify-between mb-5">
           <div className="flex items-center gap-3">
             <span className="material-symbols-outlined text-[var(--glow-color)] drop-shadow-[0_0_12px_var(--glow-color)] text-2xl transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
               {stack.icon || color.icon}
             </span>
             <h3 className="font-label font-bold tracking-[0.15em] uppercase text-xs md:text-sm text-on-surface">
               // {stack.category}
             </h3>
           </div>
           <div className="font-mono text-[10px] opacity-30 group-hover:opacity-80 transition-opacity duration-500 text-[var(--glow-color)] hidden md:block border border-[var(--glow-color)]/30 px-2 py-0.5 rounded backdrop-blur-sm">
             NO_{stack.order?.toString().padStart(2, '0') || '00'}
           </div>
        </div>
        
        <div className="overflow-hidden mt-auto relative w-full pb-2">
          {/* Gradient masks for smooth fading at edges */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[rgba(var(--color-surface-container-rgb),1)] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[rgba(var(--color-surface-container-low-rgb),1)] to-transparent z-10 pointer-events-none"></div>
          
          <div className="flex gap-2 w-max animate-[marquee_15s_linear_infinite] hover:[animation-play-state:paused]">
            {/* Render array three times to create a seamless infinite loop */}
            {[...stack.items, ...stack.items, ...stack.items].map((item, idx) => (
              <span 
                key={`${item.name}-${idx}`} 
                className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] md:text-[11px] font-bold rounded bg-black/30 hover:bg-black/60 text-on-surface cursor-pointer transition-all duration-300 uppercase tracking-wider border border-white/5 group-hover:border-[var(--glow-color)]/30 relative overflow-hidden group/item whitespace-nowrap shrink-0"
              >
                {/* Subtle item hover effect */}
                <div className="absolute inset-0 opacity-0 group-hover/item:opacity-20 transition-opacity duration-300 pointer-events-none" style={{ backgroundColor: 'var(--glow-color)' }}></div>
                
                {item.icon && (
                  item.icon.startsWith("http") || item.icon.startsWith("/") ? (
                    <img src={item.icon || undefined} alt={item.name} className="w-3.5 h-3.5 object-contain relative z-10 drop-shadow-md group-hover/item:scale-110 transition-transform" />
                  ) : (
                    <i className={`${item.icon} colored text-[14px] relative z-10 group-hover/item:scale-110 transition-transform`}></i>
                  )
                )}
                <span className="relative z-10 group-hover/item:text-white">{item.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      
      {/* Sci-fi corners */}
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 opacity-20 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ borderColor: 'var(--glow-color)' }}></div>
      <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 opacity-20 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ borderColor: 'var(--glow-color)' }}></div>
    </div>
  );

  return (
    <section className="py-24 bg-surface-container-low px-4 md:px-8 relative overflow-hidden" id="stack">
      {/* Custom Animations */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.3333%); }
        }
        @keyframes scanline {
          0% { transform: translateY(-100%); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(1000%); opacity: 0; }
        }
        @keyframes flow-left {
          0% { transform: translateX(100%); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(-100%); opacity: 0; }
        }
        @keyframes flow-right {
          0% { transform: translateX(-100%); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(100%); opacity: 0; }
        }
        @keyframes pulse-core {
          0%, 100% { opacity: 0.8; transform: scale(0.95); box-shadow: 0 0 20px rgba(var(--color-primary-rgb), 0.2); }
          50% { opacity: 1; transform: scale(1.05); box-shadow: 0 0 50px rgba(var(--color-primary-rgb), 0.6); }
        }
        @keyframes rotate-slow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes rotate-slow-reverse {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        .tech-glass {
          background: linear-gradient(135deg, rgba(var(--color-surface-container-rgb), 0.8) 0%, rgba(var(--color-surface-container-low-rgb), 0.4) 100%);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.05);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
        }
      `}</style>

      {/* Decorative Background Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-5 dark:opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-96 bg-primary/5 blur-[100px] pointer-events-none rounded-full"></div>

      <div className="max-w-[90rem] mx-auto relative z-10">
        <div className="mb-20 flex flex-col items-center md:items-start gap-4 text-center md:text-left relative">
          <div className="font-mono text-xs tracking-[0.3em] text-primary uppercase flex items-center gap-2">
            <span className="w-2 h-2 bg-primary animate-pulse"></span>
            CORE TECHNOLOGIES
          </div>
          <h2 className="font-headline font-black text-5xl md:text-7xl tracking-tighter uppercase text-on-surface drop-shadow-sm">
            TECH STACK
          </h2>
          <div className="h-[2px] w-full max-w-md bg-gradient-to-r from-primary via-secondary to-transparent mt-2"></div>
        </div>
        
        {/* --- MOBILE VIEW (< md) --- */}
        <div className="flex md:hidden flex-col items-center relative w-full pt-4">
          {/* Central Data Spine */}
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-outline-variant/10 z-0"></div>
          <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] overflow-hidden z-0">
             <div className="w-full h-48 bg-gradient-to-b from-transparent via-primary to-transparent animate-[scanline_4s_linear_infinite] opacity-60"></div>
          </div>
          
          {/* Reactor Core Hub */}
          <div className="relative z-10 mb-12 flex items-center justify-center bg-surface-container-low/60 backdrop-blur-md rounded-full shadow-[0_0_30px_rgba(var(--color-primary-rgb),0.1)] p-4">
            <div className="relative w-32 h-32 flex items-center justify-center group cursor-crosshair">
               {/* Orbit 1 */}
               <div className="absolute inset-0 rounded-full border border-primary/20 border-t-primary/60 animate-[rotate-slow_15s_linear_infinite]"></div>
               {/* Orbit 2 */}
               <div className="absolute inset-2 rounded-full border border-secondary/20 border-b-secondary/60 animate-[rotate-slow-reverse_10s_linear_infinite]"></div>
               {/* Orbit 3 (Inner dashed) */}
               <div className="absolute inset-4 rounded-full border border-dashed border-tertiary/30 animate-[rotate-slow_20s_linear_infinite]"></div>
               
               {/* Core */}
               <div className="absolute inset-8 rounded-full bg-surface-container-highest border border-primary/30 flex items-center justify-center animate-[pulse-core_4s_ease-in-out_infinite] z-10">
                  <span className="material-symbols-outlined text-3xl text-primary drop-shadow-[0_0_10px_rgba(var(--color-primary-rgb),0.8)]">
                    hub
                  </span>
               </div>
               
               {/* Ambient Core Glow */}
               <div className="absolute inset-10 rounded-full bg-primary/20 blur-xl pointer-events-none group-hover:bg-primary/30 transition-colors duration-700"></div>
            </div>
          </div>

          <div className="flex flex-col gap-8 w-full max-w-[340px] relative z-10">
            {techStacks.map((stack, index) => {
              const colorName = stack.color && colorKeys.includes(stack.color as string) ? stack.color as string : colorKeys[index % colorKeys.length];
              const color = colorMap[colorName] || fallbackColors[index % fallbackColors.length];
              return (
                <div key={stack.category} className="w-full relative group">
                  <CardContent stack={stack} color={color} colorName={colorName} />
                </div>
              );
            })}
          </div>
        </div>

        {/* --- TABLET & DESKTOP VIEW (>= md) --- */}
        <div className="hidden md:grid grid-cols-[1fr_auto_1fr] gap-x-4 lg:gap-x-12 w-full max-w-7xl mx-auto relative mt-8">
          
          {/* Left Column */}
          <div className="flex flex-col gap-8 lg:gap-12 items-end justify-center py-8 relative z-10">
            {leftStacks.map((stack, index) => {
              const colorName = stack.color && colorKeys.includes(stack.color as string) ? stack.color as string : colorKeys[index % colorKeys.length];
              const color = colorMap[colorName] || fallbackColors[index % fallbackColors.length];
              return (
                <div key={stack.category} className="relative flex w-full max-w-[340px] lg:max-w-[420px] justify-end group">
                  {/* Animated Data Flow Line */}
                  <div className="absolute top-1/2 -right-[32px] lg:-right-[80px] w-[32px] lg:w-[80px] h-[2px] z-0 overflow-hidden rounded-full">
                     <div className="absolute inset-0 bg-outline-variant/10"></div>
                     <div 
                       className="absolute top-0 bottom-0 w-[50%] opacity-70 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_8px_currentColor]"
                       style={{ 
                         background: `linear-gradient(90deg, transparent, var(--color-${colorName}))`,
                         animation: `flow-right 3s linear infinite`,
                         animationDelay: `${index * 0.4}s` 
                       }}
                     ></div>
                  </div>
                  <div className="relative z-10 w-full">
                    <CardContent stack={stack} color={color} colorName={colorName} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Center Column (Futuristic Core) */}
          <div className="relative flex flex-col items-center justify-center w-8 lg:w-16 z-0">
             {/* Central Data Spine */}
             <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-outline-variant/10"></div>
             <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] overflow-hidden">
                <div className="w-full h-48 bg-gradient-to-b from-transparent via-primary to-transparent animate-[scanline_4s_linear_infinite] opacity-60"></div>
             </div>
             
             {/* Reactor Core Hub */}
             <div className="relative z-20 py-12 flex items-center justify-center bg-surface-container-low/60 backdrop-blur-md rounded-full shadow-[0_0_50px_rgba(var(--color-primary-rgb),0.1)]">
                <div className="relative w-32 h-32 lg:w-48 lg:h-48 flex items-center justify-center group cursor-crosshair">
                   {/* Orbit 1 */}
                   <div className="absolute inset-0 rounded-full border border-primary/20 border-t-primary/60 animate-[rotate-slow_15s_linear_infinite]"></div>
                   {/* Orbit 2 */}
                   <div className="absolute inset-2 rounded-full border border-secondary/20 border-b-secondary/60 animate-[rotate-slow-reverse_10s_linear_infinite]"></div>
                   {/* Orbit 3 (Inner dashed) */}
                   <div className="absolute inset-5 rounded-full border border-dashed border-tertiary/30 animate-[rotate-slow_20s_linear_infinite]"></div>
                   
                   {/* Core */}
                   <div className="absolute inset-10 lg:inset-12 rounded-full bg-surface-container-highest border border-primary/30 flex items-center justify-center animate-[pulse-core_4s_ease-in-out_infinite] z-10">
                      <span className="material-symbols-outlined text-3xl lg:text-5xl text-primary drop-shadow-[0_0_10px_rgba(var(--color-primary-rgb),0.8)]">
                        hub
                      </span>
                   </div>
                   
                   {/* Ambient Core Glow */}
                   <div className="absolute inset-12 rounded-full bg-primary/20 blur-2xl pointer-events-none group-hover:bg-primary/30 transition-colors duration-700"></div>
                </div>
             </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8 lg:gap-12 items-start justify-center py-8 relative z-10">
            {rightStacks.map((stack, index) => {
              const actualIndex = index + mid;
              const colorName = stack.color && colorKeys.includes(stack.color as string) ? stack.color as string : colorKeys[actualIndex % colorKeys.length];
              const color = colorMap[colorName] || fallbackColors[actualIndex % fallbackColors.length];
              return (
                <div key={stack.category} className="relative flex w-full max-w-[340px] lg:max-w-[420px] justify-start group">
                  {/* Animated Data Flow Line */}
                  <div className="absolute top-1/2 -left-[32px] lg:-left-[80px] w-[32px] lg:w-[80px] h-[2px] z-0 overflow-hidden rounded-full">
                     <div className="absolute inset-0 bg-outline-variant/10"></div>
                     <div 
                       className="absolute top-0 bottom-0 w-[50%] opacity-70 group-hover:opacity-100 transition-opacity duration-300 shadow-[0_0_8px_currentColor]"
                       style={{ 
                         background: `linear-gradient(-90deg, transparent, var(--color-${colorName}))`,
                         animation: `flow-left 3s linear infinite`,
                         animationDelay: `${index * 0.4}s` 
                       }}
                     ></div>
                  </div>
                  <div className="relative z-10 w-full">
                    <CardContent stack={stack} color={color} colorName={colorName} />
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

      {/* Interactive Modal Popup */}
      {selectedStack && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-md" 
            onClick={() => setSelectedStack(null)}
          ></div>
          
          <div 
            className="relative w-full max-w-2xl max-h-[80vh] flex flex-col rounded-2xl tech-glass border-2 border-[var(--glow-color)]/30 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] animate-[slide-up-stagger_0.3s_ease-out_forwards]"
            style={{ 
              '--glow-color': `var(--color-${selectedStack.color && colorKeys.includes(selectedStack.color as string) ? selectedStack.color : 'primary'})` 
            } as React.CSSProperties}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10 bg-black/20">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-[var(--glow-color)] text-4xl drop-shadow-[0_0_15px_var(--glow-color)]">
                  {selectedStack.icon || 'hub'}
                </span>
                <div>
                  <h2 className="font-headline font-bold text-2xl tracking-widest uppercase text-white">
                    {selectedStack.category}
                  </h2>
                  <div className="font-mono text-xs text-[var(--glow-color)]/70 uppercase tracking-widest mt-1">
                    NO_{selectedStack.order?.toString().padStart(2, '0') || '00'} // ALL TECHNOLOGIES
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setSelectedStack(null)}
                className="text-white/50 hover:text-white transition-colors p-2 rounded-full hover:bg-white/5"
              >
                <span className="material-symbols-outlined text-3xl">close</span>
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 md:p-8 overflow-y-auto">
              <div className="flex flex-wrap gap-3 md:gap-4 justify-center md:justify-start">
                {selectedStack.items.map((item, index) => (
                  <span 
                    key={`${item.name}-${index}`} 
                    className="flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-bold rounded-lg bg-black/40 text-white uppercase tracking-wider border border-[var(--glow-color)]/20 hover:border-[var(--glow-color)] hover:bg-[var(--glow-color)]/10 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_var(--glow-color)]"
                  >
                    {item.icon && (
                      item.icon.startsWith("http") || item.icon.startsWith("/") ? (
                        <img src={item.icon || undefined} alt={item.name} className="w-5 h-5 object-contain" />
                      ) : (
                        <i className={`${item.icon} colored text-lg md:text-xl`}></i>
                      )
                    )}
                    {item.name}
                  </span>
                ))}
                {selectedStack.items.length === 0 && (
                  <div className="w-full text-center py-8 opacity-50 font-mono text-sm uppercase">
                    No active technologies listed.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
