import { ITechStackDoc } from "@/types";

interface StackProps {
  techStacks: ITechStackDoc[];
}

export default function Stack({ techStacks }: StackProps) {
  // Define exactly 10 fixed positions perfectly orbiting the center hub (which spans col 2-3, row 2)
  const nodeClasses = [
    "md:col-start-1 md:row-start-1", // 1: Top Far Left
    "md:col-start-2 md:row-start-1", // 2: Top Mid Left
    "md:col-start-3 md:row-start-1", // 3: Top Mid Right
    "md:col-start-4 md:row-start-1", // 4: Top Far Right
    "md:col-start-1 md:row-start-2", // 5: Mid Far Left
    "md:col-start-4 md:row-start-2", // 6: Mid Far Right
    "md:col-start-1 md:row-start-3", // 7: Bottom Far Left
    "md:col-start-2 md:row-start-3", // 8: Bottom Mid Left
    "md:col-start-3 md:row-start-3", // 9: Bottom Mid Right
    "md:col-start-4 md:row-start-3", // 10: Bottom Far Right
  ];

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

  return (
    <section className="py-24 bg-surface-container-low px-8 md:px-12 relative overflow-hidden" id="stack">
      <div className="max-w-[90rem] mx-auto">
        <div className="mb-16 flex flex-col md:flex-row md:items-end gap-6">
          <h2 className="font-headline font-black text-6xl tracking-tighter uppercase text-on-surface">SYSTEM<br />TOPOLOGY</h2>
          <div className="h-px flex-grow bg-outline-variant/30 mb-4 hidden md:block"></div>
          <div className="font-label text-xs tracking-[0.2em] text-outline uppercase mb-4">[ TECHNICAL_INFRASTRUCTURE_GRAPH ]</div>
        </div>
        
        <div className="relative min-h-[600px] flex items-center justify-center">
          {/* Animated SVG Background Lines */}
          <svg 
            className="absolute inset-0 w-full h-full pointer-events-none opacity-60 dark:opacity-20 hidden md:block" 
            preserveAspectRatio="xMidYMid slice" 
            viewBox="0 0 1000 600"
          >
            <path className="topology-line stroke-secondary stroke-1 fill-none" d="M500 300 L125 100"></path>
            <path className="topology-line stroke-primary stroke-2 fill-none" d="M500 300 L375 100"></path>
            <path className="topology-line stroke-tertiary stroke-2 fill-none" d="M500 300 L625 100"></path>
            <path className="topology-line stroke-on-surface stroke-1 fill-none opacity-50" d="M500 300 L875 100"></path>
            <path className="topology-line stroke-secondary stroke-2 fill-none" d="M500 300 L125 300"></path>
            <path className="topology-line stroke-primary stroke-2 fill-none" d="M500 300 L875 300"></path>
            <path className="topology-line stroke-tertiary stroke-1 fill-none opacity-50" d="M500 300 L125 500"></path>
            <path className="topology-line stroke-primary stroke-2 fill-none" d="M500 300 L375 500"></path>
            <path className="topology-line stroke-secondary stroke-2 fill-none" d="M500 300 L625 500"></path>
            <path className="topology-line stroke-tertiary stroke-1 fill-none" d="M500 300 L875 500"></path>
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10 w-full max-w-full">
            {/* Center Hub */}
            <div className="md:col-start-2 md:col-span-2 md:row-start-2 flex justify-center items-center">
              <div className="w-40 h-40 rounded-full border-4 border-dashed border-outline-variant/50 flex items-center justify-center bg-surface/50 backdrop-blur-md hover:scale-110 transition-transform duration-500 group relative z-20">
                <span className="material-symbols-outlined text-4xl text-outline-variant group-hover:text-primary transition-colors">settings_input_component</span>
              </div>
            </div>

            {/* Dynamic Nodes from Database */}
            {techStacks.map((stack, index) => {
              // Nodes 1-10 get fixed radial positions, Nodes 11+ flow naturally (though limited to 10 by admin)
              const posClass = index < nodeClasses.length ? nodeClasses[index] : "";
              const color = colorMap[stack.color as string] || fallbackColors[index % fallbackColors.length];

              return (
                <div key={stack.category} className={`${posClass} flex justify-center items-center`}>
                  <div className={`p-6 bg-surface-container border ${color.border} rounded-xl ${color.shadow} ${color.hoverShadow} hover:scale-105 transition-all duration-300 w-full max-w-[240px]`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className={`material-symbols-outlined ${color.text}`}>{stack.icon || color.icon}</span>
                      <h3 className="font-headline font-bold tracking-tight uppercase">{stack.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {stack.items.map(item => (
                        <span key={item.name} className={`flex items-center gap-1.5 px-2 py-1 text-[10px] font-bold border rounded ${color.badge}`}>
                          {item.icon && (
                            item.icon.startsWith("http") || item.icon.startsWith("/") ? (
                              <img src={item.icon} alt={item.name} className="w-3.5 h-3.5 object-contain" />
                            ) : (
                              <i className={`${item.icon} text-[14px]`}></i>
                            )
                          )}
                          {item.name.toUpperCase()}
                        </span>
                      ))}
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
